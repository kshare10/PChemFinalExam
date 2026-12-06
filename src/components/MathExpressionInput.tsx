"use client";

import React from "react";

export type SlotName = "num" | "den" | "exp" | "sub" | "index" | "body";

export interface PathSegment {
  nodeId: string;
  slot: SlotName;
}

export interface MathCursor {
  path: PathSegment[];
  offset: number;
}

export type MathNode =
  | { id: string; type: "char"; ch: string }
  | { id: string; type: "frac"; num: MathNode[]; den: MathNode[] }
  | { id: string; type: "sup"; exp: MathNode[] }
  | { id: string; type: "sub"; sub: MathNode[] }
  | { id: string; type: "root"; index?: MathNode[]; body: MathNode[] }
  | { id: string; type: "abs"; body: MathNode[] };

let nodeCounter = 1;
function nextNodeId(): string {
  return `mn_${nodeCounter++}`;
}

export function charNode(ch: string): MathNode {
  return { id: nextNodeId(), type: "char", ch };
}

export function emptyCursor(): MathCursor {
  return { path: [], offset: 0 };
}

function getSlotArray(node: MathNode, slot: SlotName): MathNode[] | undefined {
  if (node.type === "frac") {
    if (slot === "num") return node.num;
    if (slot === "den") return node.den;
  } else if (node.type === "sup" && slot === "exp") {
    return node.exp;
  } else if (node.type === "sub" && slot === "sub") {
    return node.sub;
  } else if (node.type === "root") {
    if (slot === "index") return node.index;
    if (slot === "body") return node.body;
  } else if (node.type === "abs" && slot === "body") {
    return node.body;
  }
  return undefined;
}

function setSlotArray(node: MathNode, slot: SlotName, arr: MathNode[]): MathNode {
  if (node.type === "frac") {
    if (slot === "num") return { ...node, num: arr };
    if (slot === "den") return { ...node, den: arr };
  } else if (node.type === "sup" && slot === "exp") {
    return { ...node, exp: arr };
  } else if (node.type === "sub" && slot === "sub") {
    return { ...node, sub: arr };
  } else if (node.type === "root") {
    if (slot === "index") return { ...node, index: arr };
    if (slot === "body") return { ...node, body: arr };
  } else if (node.type === "abs" && slot === "body") {
    return { ...node, body: arr };
  }
  return node;
}

function getListAtPath(root: MathNode[], path: PathSegment[]): MathNode[] {
  let curr = root;
  for (const seg of path) {
    const found = curr.find((n) => n.id === seg.nodeId);
    if (!found) return curr;
    const slotArr = getSlotArray(found, seg.slot);
    if (!slotArr) return curr;
    curr = slotArr;
  }
  return curr;
}

function updateListAtPath(
  root: MathNode[],
  path: PathSegment[],
  updater: (list: MathNode[]) => MathNode[]
): MathNode[] {
  if (path.length === 0) {
    return updater(root);
  }
  const [head, ...rest] = path;
  return root.map((n) => {
    if (n.id !== head.nodeId) return n;
    const target = getSlotArray(n, head.slot);
    if (!target) return n;
    return setSlotArray(n, head.slot, updateListAtPath(target, rest, updater));
  });
}

function clampCursor(root: MathNode[], cursor: MathCursor): MathCursor {
  const validPath: PathSegment[] = [];
  let curr = root;
  for (const seg of cursor.path) {
    const found = curr.find((n) => n.id === seg.nodeId);
    if (!found) break;
    const arr = getSlotArray(found, seg.slot);
    if (!arr) break;
    validPath.push(seg);
    curr = arr;
  }
  const offset = Math.max(0, Math.min(cursor.offset, curr.length));
  return { path: validPath, offset };
}

function isLetterChar(ch: string): boolean {
  return /^[a-zA-Z]$/.test(ch);
}

function isNumeratorAtom(node: MathNode): boolean {
  if (node.type === "sup" || node.type === "sub" || node.type === "root" || node.type === "abs") {
    return true;
  }
  if (node.type === "char") {
    return /[a-zA-Z0-9._πθ]/.test(node.ch);
  }
  return false;
}

/**
 * Grabs the contiguous preceding expression atom (number, identifier, scripts,
 * root, abs, or balanced parenthesized group) to populate a fraction numerator
 * when `/` is typed directly after an expression.
 */
function takePrecedingNumerator(list: MathNode[], endOffset: number): {
  remaining: MathNode[];
  numerator: MathNode[];
  insertIndex: number;
} {
  if (endOffset <= 0) {
    return { remaining: list, numerator: [], insertIndex: 0 };
  }

  let start = endOffset;
  const last = list[endOffset - 1];

  // Trailing balanced (...) or [...] plus any preceding function name / coefficient?
  // Grab just the parenthesized group and optional attached identifier (e.g. sin(x) or (a+b))
  if (last.type === "char" && (last.ch === ")" || last.ch === "]")) {
    const closeCh = last.ch;
    const openCh = closeCh === ")" ? "(" : "[";
    let depth = 0;
    let i = endOffset - 1;
    while (i >= 0) {
      const n = list[i];
      if (n.type === "char" && n.ch === closeCh) depth++;
      else if (n.type === "char" && n.ch === openCh) {
        depth--;
        if (depth === 0) break;
      }
      i--;
    }
    if (depth === 0) {
      start = i;
      // Also grab leading function name like sin(...) or ln(...)
      while (start > 0) {
        const prev = list[start - 1];
        if (prev.type === "char" && isLetterChar(prev.ch)) start--;
        else break;
      }
    }
  } else {
    // Grab contiguous atom/script/factor chain
    while (start > 0 && isNumeratorAtom(list[start - 1])) {
      start--;
    }
  }

  // Edge case: if cursor immediately follows an existing fraction/operator, leave numerator empty
  if (start === endOffset) {
    return { remaining: list, numerator: [], insertIndex: endOffset };
  }

  const numerator = list.slice(start, endOffset);
  const remaining = [...list.slice(0, start), ...list.slice(endOffset)];
  return { remaining, numerator, insertIndex: start };
}

function matchTrailingLetters(list: MathNode[], endOffset: number): string {
  let letters = "";
  for (let i = endOffset - 1; i >= 0; i--) {
    const n = list[i];
    if (n.type === "char" && isLetterChar(n.ch)) {
      letters = n.ch + letters;
    } else {
      break;
    }
  }
  return letters;
}

const KEYWORD_TRIGGERS: Array<{
  keyword: string;
  create: () => { nodes: MathNode[]; enter?: { nodeId: string; slot: SlotName } };
}> = [
  {
    keyword: "nthroot",
    create: () => {
      const id = nextNodeId();
      return {
        nodes: [{ id, type: "root", index: [], body: [] }],
        enter: { nodeId: id, slot: "index" },
      };
    },
  },
  {
    keyword: "sqrt",
    create: () => {
      const id = nextNodeId();
      return {
        nodes: [{ id, type: "root", body: [] }],
        enter: { nodeId: id, slot: "body" },
      };
    },
  },
  {
    keyword: "cbrt",
    create: () => {
      const id = nextNodeId();
      return {
        nodes: [{ id, type: "root", index: [charNode("3")], body: [] }],
        enter: { nodeId: id, slot: "body" },
      };
    },
  },
  {
    keyword: "frac",
    create: () => {
      const id = nextNodeId();
      return {
        nodes: [{ id, type: "frac", num: [], den: [] }],
        enter: { nodeId: id, slot: "num" },
      };
    },
  },
  {
    keyword: "theta",
    create: () => ({ nodes: [charNode("θ")] }),
  },
  {
    keyword: "pi",
    create: () => ({ nodes: [charNode("π")] }),
  },
];

export interface EditResult {
  nodes: MathNode[];
  cursor: MathCursor;
}

export function insertCharAtCursor(
  root: MathNode[],
  rawCursor: MathCursor,
  ch: string
): EditResult {
  let cursor = clampCursor(root, rawCursor);

  // Inside a variable subscript, space or '=' naturally returns to baseline first
  if (
    (ch === " " || ch === "=") &&
    cursor.path.length > 0 &&
    cursor.path[cursor.path.length - 1].slot === "sub"
  ) {
    cursor = moveCursor(root, cursor, "right").cursor;
    if (ch === " ") {
      return { nodes: root, cursor };
    }
  }

  // Special structural keys
  if (ch === "/") {
    return insertFractionAtCursor(root, cursor);
  }
  if (ch === "^") {
    const id = nextNodeId();
    const supNode: MathNode = { id, type: "sup", exp: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      supNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "exp" }], offset: 0 },
    };
  }
  if (ch === "_") {
    const id = nextNodeId();
    const subNode: MathNode = { id, type: "sub", sub: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      subNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "sub" }], offset: 0 },
    };
  }
  if (ch === "|") {
    const id = nextNodeId();
    const absNode: MathNode = { id, type: "abs", body: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      absNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "body" }], offset: 0 },
    };
  }

  // Standard character insertion + keyword auto-formatting (sqrt, frac, cbrt, nthroot, pi, theta)
  const normalized = ch === "*" ? "·" : ch === "-" ? "-" : ch;
  const newChar = charNode(normalized);
  let enterSlot: PathSegment | null = null;
  let newOffset = cursor.offset + 1;

  const nextNodes = updateListAtPath(root, cursor.path, (list) => {
    const withChar = [
      ...list.slice(0, cursor.offset),
      newChar,
      ...list.slice(cursor.offset),
    ];

    if (isLetterChar(normalized)) {
      const trailing = matchTrailingLetters(withChar, newOffset).toLowerCase();
      for (const trig of KEYWORD_TRIGGERS) {
        if (trailing.endsWith(trig.keyword)) {
          const cutStart = newOffset - trig.keyword.length;
          const built = trig.create();
          const replaced = [
            ...withChar.slice(0, cutStart),
            ...built.nodes,
            ...withChar.slice(newOffset),
          ];
          if (built.enter) {
            enterSlot = built.enter;
            newOffset = 0;
          } else {
            newOffset = cutStart + built.nodes.length;
          }
          return replaced;
        }
      }
    }
    return withChar;
  });

  return {
    nodes: nextNodes,
    cursor: enterSlot
      ? { path: [...cursor.path, enterSlot], offset: 0 }
      : { path: cursor.path, offset: newOffset },
  };
}

export function insertFractionAtCursor(root: MathNode[], rawCursor: MathCursor): EditResult {
  const cursor = clampCursor(root, rawCursor);
  const id = nextNodeId();
  let targetSlot: SlotName = "num";

  const nextNodes = updateListAtPath(root, cursor.path, (list) => {
    const { remaining, numerator, insertIndex } = takePrecedingNumerator(
      list,
      cursor.offset
    );
    targetSlot = numerator.length > 0 ? "den" : "num";
    const fracNode: MathNode = { id, type: "frac", num: numerator, den: [] };
    return [
      ...remaining.slice(0, insertIndex),
      fracNode,
      ...remaining.slice(insertIndex),
    ];
  });

  return {
    nodes: nextNodes,
    cursor: { path: [...cursor.path, { nodeId: id, slot: targetSlot }], offset: 0 },
  };
}

export type TemplateAction =
  | { kind: "frac" }
  | { kind: "sup" }
  | { kind: "sq" }
  | { kind: "sub" }
  | { kind: "sqrt" }
  | { kind: "nthroot" }
  | { kind: "abs" }
  | { kind: "exp_e" }
  | { kind: "pow10" }
  | { kind: "sci10" }
  | { kind: "text"; text: string };

export function applyTemplateAction(
  root: MathNode[],
  rawCursor: MathCursor,
  action: TemplateAction
): EditResult {
  const cursor = clampCursor(root, rawCursor);

  if (action.kind === "frac") {
    return insertFractionAtCursor(root, cursor);
  }
  if (action.kind === "sup") {
    return insertCharAtCursor(root, cursor, "^");
  }
  if (action.kind === "sub") {
    return insertCharAtCursor(root, cursor, "_");
  }
  if (action.kind === "abs") {
    return insertCharAtCursor(root, cursor, "|");
  }
  if (action.kind === "sq") {
    const id = nextNodeId();
    const supNode: MathNode = { id, type: "sup", exp: [charNode("2")] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      supNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: cursor.path, offset: cursor.offset + 1 },
    };
  }
  if (action.kind === "sqrt") {
    const id = nextNodeId();
    const node: MathNode = { id, type: "root", body: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      node,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "body" }], offset: 0 },
    };
  }
  if (action.kind === "nthroot") {
    const id = nextNodeId();
    const node: MathNode = { id, type: "root", index: [], body: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      node,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "index" }], offset: 0 },
    };
  }
  if (action.kind === "exp_e") {
    const id = nextNodeId();
    const eNode = charNode("e");
    const supNode: MathNode = { id, type: "sup", exp: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      eNode,
      supNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "exp" }], offset: 0 },
    };
  }
  if (action.kind === "pow10") {
    const id = nextNodeId();
    const n1 = charNode("1");
    const n0 = charNode("0");
    const supNode: MathNode = { id, type: "sup", exp: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      n1,
      n0,
      supNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "exp" }], offset: 0 },
    };
  }
  if (action.kind === "sci10") {
    const id = nextNodeId();
    const listNow = getListAtPath(root, cursor.path);
    const prev = cursor.offset > 0 ? listNow[cursor.offset - 1] : null;
    const prefix =
      prev && prev.type === "char" && /[0-9.)π]/.test(prev.ch)
        ? [charNode("·"), charNode("1"), charNode("0")]
        : [charNode("1"), charNode("0")];
    const supNode: MathNode = { id, type: "sup", exp: [] };
    const nextNodes = updateListAtPath(root, cursor.path, (list) => [
      ...list.slice(0, cursor.offset),
      ...prefix,
      supNode,
      ...list.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: [...cursor.path, { nodeId: id, slot: "exp" }], offset: 0 },
    };
  }

  // Insert raw text characters cleanly WITHOUT keyword trigger surprises if inserting function names
  const chars = [...action.text].map((c) => charNode(c === "*" ? "·" : c));
  const nextNodes = updateListAtPath(root, cursor.path, (list) => [
    ...list.slice(0, cursor.offset),
    ...chars,
    ...list.slice(cursor.offset),
  ]);
  return {
    nodes: nextNodes,
    cursor: { path: cursor.path, offset: cursor.offset + chars.length },
  };
}

function getSlotOrder(node: MathNode): SlotName[] {
  if (node.type === "frac") return ["num", "den"];
  if (node.type === "root") return node.index !== undefined ? ["index", "body"] : ["body"];
  if (node.type === "sup") return ["exp"];
  if (node.type === "sub") return ["sub"];
  if (node.type === "abs") return ["body"];
  return [];
}

export function deleteAtCursor(root: MathNode[], rawCursor: MathCursor): EditResult {
  const cursor = clampCursor(root, rawCursor);

  if (cursor.offset > 0) {
    const list = getListAtPath(root, cursor.path);
    const target = list[cursor.offset - 1];
    // If deleting a structural node that has content, enter its last slot instead of nuking it at once
    const slots = getSlotOrder(target);
    if (slots.length > 0) {
      const lastSlot = slots[slots.length - 1];
      const slotArr = getSlotArray(target, lastSlot) ?? [];
      if (slotArr.length > 0) {
        return {
          nodes: root,
          cursor: {
            path: [...cursor.path, { nodeId: target.id, slot: lastSlot }],
            offset: slotArr.length,
          },
        };
      }
    }
    const nextNodes = updateListAtPath(root, cursor.path, (l) => [
      ...l.slice(0, cursor.offset - 1),
      ...l.slice(cursor.offset),
    ]);
    return {
      nodes: nextNodes,
      cursor: { path: cursor.path, offset: cursor.offset - 1 },
    };
  }

  // At offset 0 inside a child slot: unwrap / step out cleanly
  if (cursor.path.length > 0) {
    const parentPath = cursor.path.slice(0, -1);
    const currentSeg = cursor.path[cursor.path.length - 1];
    const parentList = getListAtPath(root, parentPath);
    const parentIdx = parentList.findIndex((n) => n.id === currentSeg.nodeId);
    const parentNode = parentIdx >= 0 ? parentList[parentIdx] : null;
    if (!parentNode) return { nodes: root, cursor };

    if (parentNode.type === "frac" && currentSeg.slot === "den") {
      // Backspace at start of denominator unwraps fraction if den is empty: keeps numerator inline
      if (parentNode.den.length === 0) {
        const num = parentNode.num;
        const nextNodes = updateListAtPath(root, parentPath, (l) => [
          ...l.slice(0, parentIdx),
          ...num,
          ...l.slice(parentIdx + 1),
        ]);
        return {
          nodes: nextNodes,
          cursor: { path: parentPath, offset: parentIdx + num.length },
        };
      }
      // Otherwise jump back to end of numerator
      return {
        nodes: root,
        cursor: {
          path: [...parentPath, { nodeId: parentNode.id, slot: "num" }],
          offset: parentNode.num.length,
        },
      };
    }

    // Backspace at start of an empty slot removes/unwraps that structure
    const curSlotArr = getSlotArray(parentNode, currentSeg.slot) ?? [];
    if (curSlotArr.length === 0) {
      let leftover: MathNode[] = [];
      if (parentNode.type === "frac" && currentSeg.slot === "num") {
        leftover = parentNode.den;
      } else if (parentNode.type === "root" && currentSeg.slot === "index") {
        leftover = parentNode.body;
      }
      const nextNodes = updateListAtPath(root, parentPath, (l) => [
        ...l.slice(0, parentIdx),
        ...leftover,
        ...l.slice(parentIdx + 1),
      ]);
      return {
        nodes: nextNodes,
        cursor: { path: parentPath, offset: parentIdx },
      };
    }

    // Non-empty slot: step out before the node
    return {
      nodes: root,
      cursor: { path: parentPath, offset: parentIdx },
    };
  }

  return { nodes: root, cursor };
}

export function moveCursor(
  root: MathNode[],
  rawCursor: MathCursor,
  dir: "left" | "right" | "up" | "down" | "tab" | "home" | "end"
): { cursor: MathCursor; handled: boolean } {
  const cursor = clampCursor(root, rawCursor);
  const list = getListAtPath(root, cursor.path);

  if (dir === "home") {
    return { cursor: { path: cursor.path, offset: 0 }, handled: true };
  }
  if (dir === "end") {
    return { cursor: { path: cursor.path, offset: list.length }, handled: true };
  }

  if (dir === "left") {
    if (cursor.offset > 0) {
      const prev = list[cursor.offset - 1];
      const slots = getSlotOrder(prev);
      if (slots.length > 0) {
        const lastSlot = slots[slots.length - 1];
        const arr = getSlotArray(prev, lastSlot) ?? [];
        return {
          cursor: {
            path: [...cursor.path, { nodeId: prev.id, slot: lastSlot }],
            offset: arr.length,
          },
          handled: true,
        };
      }
      return { cursor: { path: cursor.path, offset: cursor.offset - 1 }, handled: true };
    }
    if (cursor.path.length > 0) {
      const parentPath = cursor.path.slice(0, -1);
      const seg = cursor.path[cursor.path.length - 1];
      const parentList = getListAtPath(root, parentPath);
      const idx = parentList.findIndex((n) => n.id === seg.nodeId);
      const node = idx >= 0 ? parentList[idx] : null;
      if (node) {
        const slots = getSlotOrder(node);
        const sIdx = slots.indexOf(seg.slot);
        if (sIdx > 0) {
          const prevSlot = slots[sIdx - 1];
          const arr = getSlotArray(node, prevSlot) ?? [];
          return {
            cursor: {
              path: [...parentPath, { nodeId: node.id, slot: prevSlot }],
              offset: arr.length,
            },
            handled: true,
          };
        }
        return { cursor: { path: parentPath, offset: idx }, handled: true };
      }
    }
    return { cursor, handled: true };
  }

  if (dir === "right" || dir === "tab") {
    if (dir === "right" && cursor.offset < list.length) {
      const next = list[cursor.offset];
      const slots = getSlotOrder(next);
      if (slots.length > 0) {
        return {
          cursor: {
            path: [...cursor.path, { nodeId: next.id, slot: slots[0] }],
            offset: 0,
          },
          handled: true,
        };
      }
      return { cursor: { path: cursor.path, offset: cursor.offset + 1 }, handled: true };
    }

    // At end of current slot (or Tab inside a nested slot)
    if (cursor.path.length > 0) {
      const parentPath = cursor.path.slice(0, -1);
      const seg = cursor.path[cursor.path.length - 1];
      const parentList = getListAtPath(root, parentPath);
      const idx = parentList.findIndex((n) => n.id === seg.nodeId);
      const node = idx >= 0 ? parentList[idx] : null;
      if (node) {
        const slots = getSlotOrder(node);
        const sIdx = slots.indexOf(seg.slot);
        // Move numerator -> denominator or root index -> root body cleanly
        if (sIdx >= 0 && sIdx < slots.length - 1) {
          const nextSlot = slots[sIdx + 1];
          const nextArr = getSlotArray(node, nextSlot) ?? [];
          if (dir === "tab" || nextArr.length === 0 || node.type === "root") {
            return {
              cursor: {
                path: [...parentPath, { nodeId: node.id, slot: nextSlot }],
                offset: 0,
              },
              handled: true,
            };
          }
        }
        return { cursor: { path: parentPath, offset: idx + 1 }, handled: true };
      }
    }
    return { cursor, handled: dir === "right" };
  }

  if (dir === "up" || dir === "down") {
    // Search upward along cursor path for a fraction to move num <-> den
    for (let p = cursor.path.length - 1; p >= 0; p--) {
      const seg = cursor.path[p];
      if (dir === "down" && seg.slot === "num") {
        const prefix = cursor.path.slice(0, p);
        const node = getListAtPath(root, prefix).find((n) => n.id === seg.nodeId);
        if (node && node.type === "frac") {
          return {
            cursor: {
              path: [...prefix, { nodeId: seg.nodeId, slot: "den" }],
              offset: Math.min(cursor.offset, node.den.length),
            },
            handled: true,
          };
        }
      }
      if (dir === "up" && seg.slot === "den") {
        const prefix = cursor.path.slice(0, p);
        const node = getListAtPath(root, prefix).find((n) => n.id === seg.nodeId);
        if (node && node.type === "frac") {
          return {
            cursor: {
              path: [...prefix, { nodeId: seg.nodeId, slot: "num" }],
              offset: Math.min(cursor.offset, node.num.length),
            },
            handled: true,
          };
        }
      }
    }
    return { cursor, handled: false };
  }

  return { cursor, handled: false };
}

export function nodesToEvalString(nodes: MathNode[]): string {
  return nodes
    .map((n) => {
      switch (n.type) {
        case "char":
          if (n.ch === "·") return "*";
          if (n.ch === "π") return "pi";
          if (n.ch === "θ") return "theta";
          return n.ch;
        case "frac":
          return `((${nodesToEvalString(n.num)})/(${nodesToEvalString(n.den)}))`;
        case "sup":
          return `^(${nodesToEvalString(n.exp)})`;
        case "sub":
          return `_${nodesToEvalString(n.sub)}`;
        case "root": {
          const inner = nodesToEvalString(n.body);
          if (n.index) {
            const idxStr = nodesToEvalString(n.index);
            return `((${inner})^(1/(${idxStr})))`;
          }
          return `sqrt(${inner})`;
        }
        case "abs":
          return `abs(${nodesToEvalString(n.body)})`;
      }
    })
    .join("");
}

export function nodesToLatex(nodes: MathNode[]): string {
  return nodes
    .map((n) => {
      switch (n.type) {
        case "char":
          if (n.ch === "·") return "\\cdot ";
          if (n.ch === "π") return "\\pi ";
          if (n.ch === "θ") return "\\theta ";
          return n.ch;
        case "frac":
          return `\\frac{${nodesToLatex(n.num)}}{${nodesToLatex(n.den)}}`;
        case "sup":
          return `^{${nodesToLatex(n.exp)}}`;
        case "sub":
          return `_{${nodesToLatex(n.sub)}}`;
        case "root": {
          const inner = nodesToLatex(n.body);
          if (n.index) return `\\sqrt[${nodesToLatex(n.index)}]{${inner}}`;
          return `\\sqrt{${inner}}`;
        }
        case "abs":
          return `\\left|${nodesToLatex(n.body)}\\right|`;
      }
    })
    .join("");
}

export function parsePlainTextToNodes(raw: string): MathNode[] {
  let nodes: MathNode[] = [];
  let cursor = emptyCursor();
  for (const ch of raw) {
    if (ch === "\n" || ch === "\r") continue;
    // Exit subscript automatically on space or '=' when parsing plain text
    if (
      (ch === " " || ch === "=") &&
      cursor.path.length > 0 &&
      cursor.path[cursor.path.length - 1].slot === "sub"
    ) {
      cursor = moveCursor(nodes, cursor, "right").cursor;
    }
    const res = insertCharAtCursor(nodes, cursor, ch);
    nodes = res.nodes;
    cursor = res.cursor;
  }
  return nodes;
}

interface MathExpressionInputProps {
  nodes: MathNode[];
  cursor: MathCursor;
  focused: boolean;
  placeholder?: string;
  inputRef?: (el: HTMLDivElement | null) => void;
  onFocus: () => void;
  onChange: (nodes: MathNode[], cursor: MathCursor) => void;
  onEnter: () => void;
}

export function MathExpressionInput({
  nodes,
  cursor,
  focused,
  placeholder,
  inputRef,
  onFocus,
  onChange,
  onEnter,
}: MathExpressionInputProps) {
  const safeCursor = clampCursor(nodes, cursor);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === "Enter") {
      e.preventDefault();
      onEnter();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      const res = deleteAtCursor(nodes, safeCursor);
      onChange(res.nodes, res.cursor);
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      const res = moveCursor(nodes, safeCursor, "left");
      onChange(nodes, res.cursor);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const res = moveCursor(nodes, safeCursor, "right");
      onChange(nodes, res.cursor);
      return;
    }
    if (e.key === "ArrowUp") {
      const res = moveCursor(nodes, safeCursor, "up");
      if (res.handled) {
        e.preventDefault();
        onChange(nodes, res.cursor);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      const res = moveCursor(nodes, safeCursor, "down");
      if (res.handled) {
        e.preventDefault();
        onChange(nodes, res.cursor);
      }
      return;
    }
    if (e.key === "Tab") {
      const res = moveCursor(nodes, safeCursor, "tab");
      if (res.handled) {
        e.preventDefault();
        onChange(nodes, res.cursor);
      }
      return;
    }
    if (e.key === "Home") {
      e.preventDefault();
      onChange(nodes, moveCursor(nodes, safeCursor, "home").cursor);
      return;
    }
    if (e.key === "End") {
      e.preventDefault();
      onChange(nodes, moveCursor(nodes, safeCursor, "end").cursor);
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      const res = insertCharAtCursor(nodes, safeCursor, e.key);
      onChange(res.nodes, res.cursor);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const pasted = e.clipboardData.getData("text/plain");
    if (!pasted) return;
    e.preventDefault();
    let nextNodes = nodes;
    let nextCur = safeCursor;
    for (const ch of pasted) {
      if (ch === "\n" || ch === "\r") continue;
      const res = insertCharAtCursor(nextNodes, nextCur, ch);
      nextNodes = res.nodes;
      nextCur = res.cursor;
    }
    onChange(nextNodes, nextCur);
  };

  const pathsEqual = (a: PathSegment[], b: PathSegment[]) =>
    a.length === b.length &&
    a.every((seg, i) => seg.nodeId === b[i].nodeId && seg.slot === b[i].slot);

  const renderCaret = () => (
    <span
      aria-hidden="true"
      className="inline-block w-[1.5px] h-[1.15em] -mx-[0.75px] bg-[var(--accent)] align-middle animate-pulse"
    />
  );

  const renderSlot = (
    slotNodes: MathNode[],
    path: PathSegment[],
    emptyClass = "min-w-[0.7em] min-h-[1em] border border-dashed border-[var(--border-strong)] rounded-[2px] bg-[var(--surface-alt)]/50"
  ): React.ReactNode => {
    const isHere = focused && pathsEqual(safeCursor.path, path);

    if (slotNodes.length === 0) {
      return (
        <span
          onClick={(e) => {
            e.stopPropagation();
            onFocus();
            onChange(nodes, { path, offset: 0 });
          }}
          className={`inline-flex items-center justify-center cursor-text px-0.5 ${
            path.length > 0 ? emptyClass : "min-w-[0.5em]"
          }`}
        >
          {isHere ? renderCaret() : path.length > 0 ? <span className="opacity-0">0</span> : null}
        </span>
      );
    }

    return (
      <span
        onClick={(e) => {
          e.stopPropagation();
          onFocus();
          onChange(nodes, { path, offset: slotNodes.length });
        }}
        className="inline-flex items-baseline cursor-text"
      >
        {slotNodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            {isHere && safeCursor.offset === idx && renderCaret()}
            <span
              onClick={(e) => {
                e.stopPropagation();
                onFocus();
                const rect = e.currentTarget.getBoundingClientRect();
                const after = e.clientX - rect.left > rect.width / 2;
                onChange(nodes, { path, offset: after ? idx + 1 : idx });
              }}
              className="inline-flex items-baseline"
            >
              {renderNode(node, path)}
            </span>
          </React.Fragment>
        ))}
        {isHere && safeCursor.offset === slotNodes.length && renderCaret()}
      </span>
    );
  };

  const renderNode = (node: MathNode, path: PathSegment[]): React.ReactNode => {
    switch (node.type) {
      case "char":
        return (
          <span
            className={
              node.ch === "·"
                ? "px-[1px] font-bold text-[var(--ink-soft)]"
                : node.ch === "+" || node.ch === "-" || node.ch === "="
                  ? "px-[2px] text-[var(--ink-soft)]"
                  : ""
            }
          >
            {node.ch}
          </span>
        );
      case "frac":
        return (
          <span className="inline-flex flex-col items-center align-middle mx-1 leading-tight text-[0.86em]">
            <span className="px-1.5 pb-[2px] border-b border-[var(--ink)] min-w-[1.2em] text-center flex justify-center">
              {renderSlot(node.num, [...path, { nodeId: node.id, slot: "num" }])}
            </span>
            <span className="px-1.5 pt-[2px] min-w-[1.2em] text-center flex justify-center">
              {renderSlot(node.den, [...path, { nodeId: node.id, slot: "den" }])}
            </span>
          </span>
        );
      case "sup":
        return (
          <sup className="text-[0.72em] leading-none align-super ml-[1px] mr-[1px]">
            {renderSlot(node.exp, [...path, { nodeId: node.id, slot: "exp" }])}
          </sup>
        );
      case "sub":
        return (
          <sub className="text-[0.72em] leading-none align-sub ml-[1px] mr-[1px]">
            {renderSlot(node.sub, [...path, { nodeId: node.id, slot: "sub" }])}
          </sub>
        );
      case "root":
        return (
          <span className="inline-flex items-stretch align-middle mx-0.5">
            {node.index !== undefined && (
              <sup className="text-[0.66em] leading-none -mr-0.5 self-start mt-0.5">
                {renderSlot(node.index, [...path, { nodeId: node.id, slot: "index" }])}
              </sup>
            )}
            <span className="inline-flex items-stretch">
              <span
                aria-hidden="true"
                className="font-serif text-[1.15em] leading-none text-[var(--ink)] select-none pr-[1px] flex items-center"
              >
                √
              </span>
              <span className="border-t border-[var(--ink)] pt-[1px] px-1 inline-flex items-baseline">
                {renderSlot(node.body, [...path, { nodeId: node.id, slot: "body" }])}
              </span>
            </span>
          </span>
        );
      case "abs":
        return (
          <span className="inline-flex items-baseline mx-0.5">
            <span className="text-[var(--ink-soft)] font-light pr-[1px] select-none">|</span>
            {renderSlot(node.body, [...path, { nodeId: node.id, slot: "body" }])}
            <span className="text-[var(--ink-soft)] font-light pl-[1px] select-none">|</span>
          </span>
        );
    }
  };

  return (
    <div
      ref={inputRef}
      role="textbox"
      aria-label="Desmos mathematical expression input"
      tabIndex={0}
      onFocus={onFocus}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onClick={(e) => {
        e.stopPropagation();
        onFocus();
        onChange(nodes, { path: [], offset: nodes.length });
      }}
      className="flex-1 min-w-0 min-h-[28px] flex items-center flex-wrap font-mono text-xs sm:text-sm text-[var(--ink)] focus:outline-none cursor-text py-0.5 select-none"
    >
      {nodes.length === 0 && (!focused || safeCursor.path.length === 0) ? (
        <span className="inline-flex items-center">
          {focused && renderCaret()}
          {placeholder && (
            <span className="text-[var(--muted)]/55 text-[11px] sm:text-xs ml-0.5 truncate">
              {placeholder}
            </span>
          )}
        </span>
      ) : (
        renderSlot(nodes, [])
      )}
    </div>
  );
}
