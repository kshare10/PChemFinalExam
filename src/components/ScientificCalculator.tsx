"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowDownLeft, Check, Copy, Delete, Plus, X } from "lucide-react";
import {
  applyTemplateAction,
  deleteAtCursor,
  emptyCursor,
  MathCursor,
  MathExpressionInput,
  MathNode,
  nodesToEvalString,
  parsePlainTextToNodes,
  TemplateAction,
} from "@/components/MathExpressionInput";

type CalcValue = number | number[];

interface UserFunc {
  params: string[];
  bodyTokens: Token[];
}

interface Env {
  vars: Record<string, CalcValue>;
  funcs: Record<string, UserFunc>;
  ans: CalcValue | null;
  degMode: boolean;
}

type Token =
  | { type: "num"; value: number }
  | { type: "id"; value: string }
  | { type: "op"; value: string }
  | { type: "paren"; value: "(" | ")" }
  | { type: "bracket"; value: "[" | "]" }
  | { type: "comma" };

const BUILTIN_FUNCS = new Set([
  "ln",
  "log",
  "exp",
  "sqrt",
  "abs",
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "mean",
  "stdev",
  "stdevp",
  "total",
  "min",
  "max",
  "length",
  "ncr",
  "npr",
]);

const PCHEM_CONSTANTS = [
  { label: "R = 8.314", expr: "R = 8.314", val: "8.314", hint: "J K⁻¹ mol⁻¹" },
  { label: "R_L = 0.08206", expr: "R_L = 0.08206", val: "0.08206", hint: "L atm K⁻¹ mol⁻¹" },
  { label: "F = 96485", expr: "F = 96485", val: "96485", hint: "C mol⁻¹" },
  { label: "V_T = 0.0257", expr: "V_T = 0.0257", val: "0.0257", hint: "RT/F at 298 K" },
  { label: "k_B = 1.381e-23", expr: "k_B = 1.381e-23", val: "1.381e-23", hint: "J K⁻¹" },
  { label: "N_A = 6.022e23", expr: "N_A = 6.022e23", val: "6.022e23", hint: "mol⁻¹" },
  { label: "h = 6.626e-34", expr: "h = 6.626e-34", val: "6.626e-34", hint: "J s" },
  { label: "101.3", expr: "101.3", val: "101.3", hint: "J per L·atm" },
  { label: "4.184", expr: "4.184", val: "4.184", hint: "J per cal" },
  { label: "273.15", expr: "273.15", val: "273.15", hint: "°C → K" },
];

const BUILTIN_WORDS = [...BUILTIN_FUNCS, "pi", "theta", "ans"].sort(
  (a, b) => b.length - a.length
);

function tokenize(raw: string, knownIds: Set<string> = new Set()): Token[] {
  const s = raw
    .replace(/×/g, "*")
    .replace(/·/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "pi")
    .replace(/θ/g, "theta");

  // Sort user multi-letter identifiers longest-first so defined names like E0 or kB stay intact
  const knownList = [...knownIds]
    .filter((k) => k.length > 1)
    .sort((a, b) => b.length - a.length);

  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/\d|\./.test(ch)) {
      const match = s.slice(i).match(/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
      if (!match) throw new Error("Invalid number");
      const val = Number(match[0]);
      if (!Number.isFinite(val)) throw new Error("Overflow");
      tokens.push({ type: "num", value: val });
      i += match[0].length;
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      const rest = s.slice(i);

      // 1. Subscripted variable like V_c, k_1, k_B stays a single identifier
      const subMatch = rest.match(/^[a-zA-Z]_[a-zA-Z0-9]+/);
      if (subMatch) {
        tokens.push({ type: "id", value: subMatch[0] });
        i += subMatch[0].length;
        continue;
      }

      // 2. Exact match against multi-char user-defined variables / functions / params
      const exactKnown = knownList.find((k) => rest.startsWith(k));
      if (exactKnown) {
        tokens.push({ type: "id", value: exactKnown });
        i += exactKnown.length;
        continue;
      }

      // 3. Case-insensitive match against built-in function/constant names (sqrt, sin, pi, ans...)
      const lowerRest = rest.toLowerCase();
      const builtinMatch = BUILTIN_WORDS.find((w) => lowerRest.startsWith(w));
      if (builtinMatch) {
        tokens.push({ type: "id", value: rest.slice(0, builtinMatch.length) });
        i += builtinMatch.length;
        continue;
      }

      // 4. Single-letter variable (allows nRT -> n * R * T like desmos.com/scientific)
      if (/[a-zA-Z]/.test(ch)) {
        tokens.push({ type: "id", value: ch });
        i++;
        continue;
      }
      throw new Error("Unexpected underscore");
    }
    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i++;
      continue;
    }
    if (ch === "[" || ch === "]") {
      tokens.push({ type: "bracket", value: ch });
      i++;
      continue;
    }
    if (ch === ",") {
      tokens.push({ type: "comma" });
      i++;
      continue;
    }
    if ("+-*/^!%".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }
    throw new Error(`Unexpected char: ${ch}`);
  }
  return tokens;
}

function insertImplicitMul(rawTokens: Token[], env: Env): Token[] {
  const tokens: Token[] = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const curr = rawTokens[i];
    if (i > 0) {
      const prev = rawTokens[i - 1];
      const prevIsFuncName =
        prev.type === "id" &&
        (BUILTIN_FUNCS.has(prev.value.toLowerCase()) || Boolean(env.funcs[prev.value]));
      const prevEndsValue =
        prev.type === "num" ||
        (prev.type === "paren" && prev.value === ")") ||
        (prev.type === "bracket" && prev.value === "]") ||
        (prev.type === "op" && (prev.value === "!" || prev.value === "%")) ||
        (prev.type === "id" && !prevIsFuncName);
      const currStartsValue =
        curr.type === "num" ||
        (curr.type === "paren" && curr.value === "(") ||
        (curr.type === "bracket" && curr.value === "[") ||
        curr.type === "id";
      if (prevEndsValue && currStartsValue) {
        tokens.push({ type: "op", value: "*" });
      }
    }
    tokens.push(curr);
  }
  return tokens;
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n) || n > 170) throw new Error("Domain");
  let res = 1;
  for (let k = 2; k <= n; k++) res *= k;
  return res;
}

function nCr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || n < r) throw new Error("Domain");
  return Math.round(factorial(n) / (factorial(r) * factorial(n - r)));
}

function nPr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || n < r) throw new Error("Domain");
  return Math.round(factorial(n) / factorial(n - r));
}

function applyElementwise(a: CalcValue, b: CalcValue, fn: (x: number, y: number) => number): CalcValue {
  if (typeof a === "number" && typeof b === "number") return fn(a, b);
  if (Array.isArray(a) && typeof b === "number") return a.map((x) => fn(x, b));
  if (typeof a === "number" && Array.isArray(b)) return b.map((y) => fn(a, y));
  if (Array.isArray(a) && Array.isArray(b)) {
    const len = Math.min(a.length, b.length);
    return Array.from({ length: len }, (_, i) => fn(a[i], b[i]));
  }
  throw new Error("Type error");
}

function mapUnary(a: CalcValue, fn: (x: number) => number): CalcValue {
  if (typeof a === "number") return fn(a);
  return a.map(fn);
}

function flattenNumbers(args: CalcValue[]): number[] {
  const out: number[] = [];
  for (const a of args) {
    if (typeof a === "number") out.push(a);
    else out.push(...a);
  }
  return out;
}

function evalTokens(rawTokens: Token[], env: Env): CalcValue {
  const tokens = insertImplicitMul(rawTokens, env);
  if (tokens.length === 0) throw new Error("Empty");

  let pos = 0;
  const peek = (): Token | undefined => tokens[pos];
  const consume = () => tokens[pos++];
  const peekIs = (
    type: "op" | "paren" | "bracket",
    ...vals: string[]
  ): boolean => {
    const tok = tokens[pos];
    return !!tok && tok.type === type && vals.includes(tok.value);
  };

  const toRad = (x: number) => (env.degMode ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (env.degMode ? (x * 180) / Math.PI : x);

  function parseExpr(): CalcValue {
    let val = parseTerm();
    while (peekIs("op", "+", "-")) {
      const op = (consume() as { type: "op"; value: string }).value;
      const rhs = parseTerm();
      val = applyElementwise(val, rhs, (x, y) => (op === "+" ? x + y : x - y));
    }
    return val;
  }

  function parseTerm(): CalcValue {
    let val = parseUnary();
    while (peekIs("op", "*", "/")) {
      const op = (consume() as { type: "op"; value: string }).value;
      const rhs = parseUnary();
      val = applyElementwise(val, rhs, (x, y) => {
        if (op === "/") {
          if (y === 0) throw new Error("Div0");
          return x / y;
        }
        return x * y;
      });
    }
    return val;
  }

  function parseUnary(): CalcValue {
    if (peekIs("op", "+", "-")) {
      const op = (consume() as { type: "op"; value: string }).value;
      const v = parseUnary();
      return op === "-" ? mapUnary(v, (x) => -x) : v;
    }
    return parsePower();
  }

  function parsePower(): CalcValue {
    let base = parsePostfix();
    if (peekIs("op", "^")) {
      consume();
      const exp = parseUnary();
      base = applyElementwise(base, exp, Math.pow);
    }
    return base;
  }

  function parsePostfix(): CalcValue {
    let val = parsePrimary();
    while (peekIs("op", "!", "%")) {
      const op = (consume() as { type: "op"; value: string }).value;
      if (op === "!") {
        val = mapUnary(val, factorial);
      } else {
        val = mapUnary(val, (x) => x / 100);
      }
    }
    return val;
  }

  function parseArgList(): CalcValue[] {
    const args: CalcValue[] = [];
    if (peekIs("paren", ")")) {
      consume();
      return args;
    }
    args.push(parseExpr());
    while (peek()?.type === "comma") {
      consume();
      args.push(parseExpr());
    }
    const close = consume();
    if (!close || close.type !== "paren" || close.value !== ")") {
      throw new Error("Missing )");
    }
    return args;
  }

  function parsePrimary(): CalcValue {
    const t = peek();
    if (!t) throw new Error("Unexpected end");

    if (t.type === "num") {
      consume();
      return t.value;
    }

    if (t.type === "paren" && t.value === "(") {
      consume();
      const val = parseExpr();
      const closing = consume();
      if (!closing || closing.type !== "paren" || closing.value !== ")") {
        throw new Error("Missing )");
      }
      return val;
    }

    if (t.type === "bracket" && t.value === "[") {
      consume();
      const items: number[] = [];
      if (!peekIs("bracket", "]")) {
        const first = parseExpr();
        items.push(...flattenNumbers([first]));
        while (peek()?.type === "comma") {
          consume();
          const next = parseExpr();
          items.push(...flattenNumbers([next]));
        }
      }
      const close = consume();
      if (!close || close.type !== "bracket" || close.value !== "]") {
        throw new Error("Missing ]");
      }
      return items;
    }

    if (t.type === "id") {
      consume();
      const name = t.value;
      const lower = name.toLowerCase();

      // Custom user-defined function
      if (env.funcs[name] && peekIs("paren", "(")) {
        consume();
        const args = parseArgList();
        const fnDef = env.funcs[name];
        if (args.length !== fnDef.params.length) throw new Error("Arity mismatch");
        const localVars = { ...env.vars };
        fnDef.params.forEach((p, idx) => {
          localVars[p] = args[idx];
        });
        return evalTokens(fnDef.bodyTokens, { ...env, vars: localVars });
      }

      // Built-in function
      if (BUILTIN_FUNCS.has(lower)) {
        let args: CalcValue[];
        if (peekIs("paren", "(")) {
          consume();
          args = parseArgList();
        } else {
          args = [parseUnary()];
        }
        const nums = flattenNumbers(args);
        switch (lower) {
          case "ln":
            return mapUnary(args[0], Math.log);
          case "log":
            return mapUnary(args[0], Math.log10);
          case "exp":
            return mapUnary(args[0], Math.exp);
          case "sqrt":
            return mapUnary(args[0], Math.sqrt);
          case "abs":
            return mapUnary(args[0], Math.abs);
          case "sin":
            return mapUnary(args[0], (x) => Math.sin(toRad(x)));
          case "cos":
            return mapUnary(args[0], (x) => Math.cos(toRad(x)));
          case "tan":
            return mapUnary(args[0], (x) => Math.tan(toRad(x)));
          case "asin":
            return mapUnary(args[0], (x) => fromRad(Math.asin(x)));
          case "acos":
            return mapUnary(args[0], (x) => fromRad(Math.acos(x)));
          case "atan":
            return mapUnary(args[0], (x) => fromRad(Math.atan(x)));
          case "total":
            return nums.reduce((a, b) => a + b, 0);
          case "length":
            return nums.length;
          case "min":
            if (nums.length === 0) throw new Error("Empty");
            return Math.min(...nums);
          case "max":
            if (nums.length === 0) throw new Error("Empty");
            return Math.max(...nums);
          case "mean":
            if (nums.length === 0) throw new Error("Empty");
            return nums.reduce((a, b) => a + b, 0) / nums.length;
          case "stdev": {
            if (nums.length < 2) throw new Error("Need >=2");
            const mu = nums.reduce((a, b) => a + b, 0) / nums.length;
            const s2 = nums.reduce((a, b) => a + (b - mu) ** 2, 0) / (nums.length - 1);
            return Math.sqrt(s2);
          }
          case "stdevp": {
            if (nums.length === 0) throw new Error("Empty");
            const mu = nums.reduce((a, b) => a + b, 0) / nums.length;
            const s2 = nums.reduce((a, b) => a + (b - mu) ** 2, 0) / nums.length;
            return Math.sqrt(s2);
          }
          case "ncr":
            return nCr(Number(args[0]), Number(args[1]));
          case "npr":
            return nPr(Number(args[0]), Number(args[1]));
        }
      }

      // User-defined variable (takes priority over built-in e/ans if shadowed, except pi)
      if (Object.prototype.hasOwnProperty.call(env.vars, name)) {
        return env.vars[name];
      }
      if (lower === "pi") return Math.PI;
      if (lower === "e") return Math.E;
      if (lower === "ans") {
        if (env.ans === null) throw new Error("No ans yet");
        return env.ans;
      }

      throw new Error(`Undefined: ${name}`);
    }

    throw new Error("Unexpected token");
  }

  const result = parseExpr();
  if (pos < tokens.length) throw new Error("Trailing syntax");
  if (typeof result === "number" && !Number.isFinite(result)) throw new Error("Undefined");
  if (Array.isArray(result) && result.some((n) => !Number.isFinite(n))) throw new Error("Undefined");
  return result;
}

function formatNumber(val: number): string {
  if (Object.is(val, -0) || Math.abs(val) < 1e-14) return "0";
  const abs = Math.abs(val);
  if (abs >= 1e6 || abs < 1e-4) {
    return val.toExponential(5).replace(/\.?0+e/, "e");
  }
  return Number(val.toPrecision(8)).toString();
}

function formatCalcValue(val: CalcValue): string {
  if (typeof val === "number") return formatNumber(val);
  return `[${val.map(formatNumber).join(", ")}]`;
}

interface ExprRow {
  id: number;
  nodes: MathNode[];
  cursor: MathCursor;
}

interface EvaluatedRow {
  id: number;
  nodes: MathNode[];
  cursor: MathCursor;
  evalText: string;
  kind: "empty" | "value" | "var" | "func" | "error";
  display?: string;
  numericValue?: number;
}

interface ScientificCalculatorProps {
  onClose?: () => void;
  onInsertValue?: (val: string) => void;
  canInsert?: boolean;
  compact?: boolean;
}

export function ScientificCalculator({
  onClose,
  onInsertValue,
  canInsert = false,
  compact = false,
}: ScientificCalculatorProps) {
  const [rows, setRows] = useState<ExprRow[]>([
    { id: 1, nodes: [], cursor: emptyCursor() },
  ]);
  const [activeId, setActiveId] = useState<number>(1);
  const [nextId, setNextId] = useState<number>(2);
  const [degMode, setDegMode] = useState(false);
  const [panelTab, setPanelTab] = useState<"main" | "abc" | "func" | "const">("main");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const inputRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Evaluate all rows top-to-bottom dynamically (Desmos reactive worksheet model!)
  const evaluatedRows: EvaluatedRow[] = useMemo(() => {
    const env: Env = { vars: {}, funcs: {}, ans: null, degMode };
    return rows.map((row) => {
      const evalText = nodesToEvalString(row.nodes);
      const trimmed = evalText.trim();
      if (!trimmed) {
        return {
          id: row.id,
          nodes: row.nodes,
          cursor: row.cursor,
          evalText,
          kind: "empty",
        };
      }

      const knownIds = new Set([
        ...Object.keys(env.vars),
        ...Object.keys(env.funcs),
      ]);

      try {
        const eqIdx = trimmed.indexOf("=");
        if (eqIdx !== -1) {
          const lhs = trimmed.slice(0, eqIdx).trim();
          const rhs = trimmed.slice(eqIdx + 1).trim();
          if (!rhs) throw new Error("Incomplete");

          // Check function definition: f(x) = ... or g(x, y) = ...
          const fnMatch = lhs.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)$/);
          if (fnMatch) {
            const fnName = fnMatch[1];
            const params = fnMatch[2]
              .split(",")
              .map((p) => p.trim())
              .filter(Boolean);
            if (params.length === 0) throw new Error("Need parameter");
            const bodyKnown = new Set([...knownIds, ...params]);
            const bodyTokens = tokenize(rhs, bodyKnown);
            env.funcs[fnName] = { params, bodyTokens };
            return {
              id: row.id,
              nodes: row.nodes,
              cursor: row.cursor,
              evalText,
              kind: "func",
              display: `${fnName}(${params.join(", ")})`,
            };
          }

          // Check variable assignment: a = ...
          const varMatch = lhs.match(/^([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (varMatch) {
            const varName = varMatch[1];
            if (varName.toLowerCase() === "pi" || varName.toLowerCase() === "ans") {
              throw new Error("Reserved");
            }
            const val = evalTokens(tokenize(rhs, knownIds), env);
            env.vars[varName] = val;
            env.ans = val;
            return {
              id: row.id,
              nodes: row.nodes,
              cursor: row.cursor,
              evalText,
              kind: "var",
              display: formatCalcValue(val),
              numericValue: typeof val === "number" ? val : undefined,
            };
          }
          throw new Error("Invalid assignment");
        }

        const val = evalTokens(tokenize(trimmed, knownIds), env);
        env.ans = val;
        return {
          id: row.id,
          nodes: row.nodes,
          cursor: row.cursor,
          evalText,
          kind: "value",
          display: formatCalcValue(val),
          numericValue: typeof val === "number" ? val : undefined,
        };
      } catch {
        return {
          id: row.id,
          nodes: row.nodes,
          cursor: row.cursor,
          evalText,
          kind: "error",
        };
      }
    });
  }, [rows, degMode]);

  const updateRowExpr = (id: number, nodes: MathNode[], cursor: MathCursor) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, nodes, cursor } : r))
    );
  };

  const applyToActive = (action: TemplateAction) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== activeId) return r;
        const res = applyTemplateAction(r.nodes, r.cursor, action);
        return { ...r, nodes: res.nodes, cursor: res.cursor };
      })
    );
    inputRefs.current[activeId]?.focus();
  };

  const appendText = (text: string) => applyToActive({ kind: "text", text });

  const handleBackspace = () => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== activeId) return r;
        const res = deleteAtCursor(r.nodes, r.cursor);
        return { ...r, nodes: res.nodes, cursor: res.cursor };
      })
    );
    inputRefs.current[activeId]?.focus();
  };

  const addRowAfter = (afterId?: number) => {
    const newId = nextId;
    setNextId((n) => n + 1);
    setRows((prev) => {
      const blank: ExprRow = { id: newId, nodes: [], cursor: emptyCursor() };
      if (afterId === undefined) return [...prev, blank];
      const idx = prev.findIndex((r) => r.id === afterId);
      if (idx === -1) return [...prev, blank];
      const copy = [...prev];
      copy.splice(idx + 1, 0, blank);
      return copy;
    });
    setActiveId(newId);
    setTimeout(() => inputRefs.current[newId]?.focus(), 0);
  };

  const removeRow = (id: number) => {
    setRows((prev) => {
      if (prev.length === 1) {
        return [{ id: prev[0].id, nodes: [], cursor: emptyCursor() }];
      }
      const next = prev.filter((r) => r.id !== id);
      if (activeId === id && next.length > 0) {
        setActiveId(next[next.length - 1].id);
      }
      return next;
    });
  };

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1400);
  };

  const insertPChemConstant = (expr: string, val: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== activeId) return r;
        const isEmpty = nodesToEvalString(r.nodes).trim() === "";
        if (isEmpty) {
          const parsed = parsePlainTextToNodes(expr);
          return { ...r, nodes: parsed, cursor: { path: [], offset: parsed.length } };
        }
        const res = applyTemplateAction(r.nodes, r.cursor, { kind: "text", text: val });
        return { ...r, nodes: res.nodes, cursor: res.cursor };
      })
    );
    inputRefs.current[activeId]?.focus();
  };

  return (
    <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-sm overflow-hidden w-full text-[var(--ink)]">
      {/* Header matching desmos.com/scientific simplicity */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-tight text-[var(--ink)]">
            desmos <span className="font-normal text-[var(--muted)]">scientific</span>
          </span>
          <button
            type="button"
            onClick={() => setDegMode(!degMode)}
            className="px-2 py-0.5 rounded border border-[var(--border-strong)] bg-[var(--surface)] text-[10px] font-mono font-semibold text-[var(--ink)] cursor-pointer"
            title="Toggle Radians / Degrees"
          >
            {degMode ? "DEG" : "RAD"}
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => addRowAfter()}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[11px] text-[var(--ink-soft)] cursor-pointer"
            title="Add expression line"
          >
            <Plus className="w-3 h-3" />
            Line
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close calculator"
              className="p-1 rounded hover:bg-[var(--border)] text-[var(--muted)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Multi-line Expression Worksheet */}
      <div
        className={`${
          compact ? "max-h-48" : "max-h-60"
        } overflow-y-auto divide-y divide-[var(--border)] bg-[var(--plot-bg)]`}
      >
        {evaluatedRows.map((row, idx) => {
          const isFocused = row.id === activeId;
          return (
            <div
              key={row.id}
              onClick={() => {
                setActiveId(row.id);
                inputRefs.current[row.id]?.focus();
              }}
              className={`px-2.5 py-1.5 transition ${
                isFocused ? "bg-[var(--surface)] border-l-2 border-l-[var(--accent)]" : ""
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono text-[var(--muted)] w-4 shrink-0 select-none">
                  {idx + 1}
                </span>
                <MathExpressionInput
                  inputRef={(el) => {
                    inputRefs.current[row.id] = el;
                  }}
                  nodes={row.nodes}
                  cursor={row.cursor}
                  focused={isFocused}
                  onFocus={() => setActiveId(row.id)}
                  onChange={(nextNodes, nextCursor) =>
                    updateRowExpr(row.id, nextNodes, nextCursor)
                  }
                  onEnter={() => addRowAfter(row.id)}
                  placeholder={
                    idx === 0
                      ? "Try: /, ^, sqrt, nRT, or f(x)=x^2"
                      : "Expression, variable, or f(x)..."
                  }
                />
                {rows.length > 1 || row.nodes.length > 0 ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRow(row.id);
                    }}
                    className="p-0.5 text-[var(--muted)] hover:text-[var(--err)] cursor-pointer shrink-0"
                    title="Delete line"
                  >
                    <X className="w-3 h-3" />
                  </button>
                ) : null}
              </div>

              {/* Live row output */}
              {row.kind !== "empty" && row.kind !== "error" && row.display && (
                <div className="flex items-center justify-end gap-1.5 mt-0.5 pl-5">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)] truncate">
                    {row.kind === "func" ? `defined ${row.display}` : `= ${row.display}`}
                  </span>
                  {row.kind !== "func" && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(row.id, row.display!);
                        }}
                        className="px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[10px] font-mono text-[var(--muted)] cursor-pointer"
                        title="Copy value"
                      >
                        {copiedId === row.id ? (
                          <Check className="w-2.5 h-2.5 text-[var(--ok)] inline" />
                        ) : (
                          <Copy className="w-2.5 h-2.5 inline" />
                        )}
                      </button>
                      {canInsert && onInsertValue && row.numericValue !== undefined && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInsertValue(row.display!);
                          }}
                          className="px-1.5 py-0.5 rounded bg-[var(--accent)] text-white text-[10px] font-medium cursor-pointer"
                          title="Insert into answer box"
                        >
                          Use
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Keypad Tabs */}
      <div className="flex items-center justify-between px-2.5 py-1.5 border-y border-[var(--border)] bg-[var(--surface-alt)] text-[11px]">
        <div className="flex gap-1">
          {(
            [
              ["main", "main"],
              ["abc", "abc"],
              ["func", "func"],
              ["const", "pchem"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPanelTab(id)}
              className={`px-2 py-0.5 rounded font-medium cursor-pointer ${
                panelTab === id
                  ? "bg-[var(--surface)] text-[var(--accent)] border border-[var(--border)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setRows([{ id: 1, nodes: [], cursor: emptyCursor() }]);
            setActiveId(1);
            setNextId(2);
          }}
          className="text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          clear all
        </button>
      </div>

      {/* Keypad Content (preserve input focus on mouseDown) */}
      <div onMouseDown={(e) => e.preventDefault()}>
        {panelTab === "const" ? (
          <div className="p-2 grid grid-cols-2 gap-1.5 bg-[var(--surface-alt)] max-h-52 overflow-y-auto">
            {PCHEM_CONSTANTS.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => insertPChemConstant(c.expr, c.val)}
                className="text-left rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] px-2 py-1.5 cursor-pointer"
              >
                <div className="text-[11px] font-mono font-semibold text-[var(--accent)]">
                  {c.label}
                </div>
                <div className="text-[10px] text-[var(--muted)]">{c.hint}</div>
              </button>
            ))}
          </div>
        ) : panelTab === "abc" ? (
          <div className="p-2 space-y-1.5 bg-[var(--surface-alt)] text-xs font-mono">
            {[
              ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
              ["a", "s", "d", "f", "g", "h", "j", "k", "l", "="],
              ["z", "x", "c", "v", "b", "n", "m", "(", ")", ","],
            ].map((rowKeys, rIdx) => (
              <div key={rIdx} className="grid grid-cols-10 gap-1">
                {rowKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => appendText(k)}
                    className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] cursor-pointer"
                  >
                    {k}
                  </button>
                ))}
              </div>
            ))}
            <div className="grid grid-cols-6 gap-1">
              <button type="button" onClick={() => appendText("[")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] cursor-pointer">[</button>
              <button type="button" onClick={() => appendText("]")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] cursor-pointer">]</button>
              <button type="button" onClick={() => applyToActive({ kind: "sub" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] cursor-pointer" title="Subscript">aₙ</button>
              <button type="button" onClick={() => appendText(" ")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] cursor-pointer">space</button>
              <button type="button" onClick={handleBackspace} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center cursor-pointer">
                <Delete className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={() => addRowAfter(activeId)} className="py-1.5 rounded bg-[var(--accent)] text-white font-semibold cursor-pointer">
                ↵
              </button>
            </div>
          </div>
        ) : panelTab === "func" ? (
          <div className="p-2 grid grid-cols-4 gap-1.5 bg-[var(--surface-alt)] text-xs font-mono">
            {(
              [
                [{ kind: "text", text: "sin(" }, "sin"],
                [{ kind: "text", text: "cos(" }, "cos"],
                [{ kind: "text", text: "tan(" }, "tan"],
                [{ kind: "text", text: "ln(" }, "ln"],
                [{ kind: "text", text: "asin(" }, "sin⁻¹"],
                [{ kind: "text", text: "acos(" }, "cos⁻¹"],
                [{ kind: "text", text: "atan(" }, "tan⁻¹"],
                [{ kind: "text", text: "log(" }, "log₁₀"],
                [{ kind: "exp_e" }, "eˣ"],
                [{ kind: "pow10" }, "10ˣ"],
                [{ kind: "sqrt" }, "√"],
                [{ kind: "nthroot" }, "ⁿ√"],
                [{ kind: "abs" }, "|x|"],
                [{ kind: "frac" }, "a/b"],
                [{ kind: "sub" }, "aₙ"],
                [{ kind: "text", text: "θ" }, "θ"],
                [{ kind: "text", text: "mean(" }, "mean"],
                [{ kind: "text", text: "stdev(" }, "stdev"],
                [{ kind: "text", text: "total(" }, "total"],
                [{ kind: "text", text: "nCr(" }, "nCr"],
                [{ kind: "text", text: "nPr(" }, "nPr"],
                [{ kind: "text", text: "!" }, "n!"],
                [{ kind: "text", text: "π" }, "π"],
                [{ kind: "text", text: "ans" }, "ans"],
              ] as Array<[TemplateAction, string]>
            ).map(([action, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => applyToActive(action)}
                className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        ) : (
          <div className="p-2 grid grid-cols-6 gap-1.5 bg-[var(--surface-alt)] text-xs font-mono">
            <button type="button" onClick={() => applyToActive({ kind: "sq" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">a²</button>
            <button type="button" onClick={() => applyToActive({ kind: "sup" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">aᵇ</button>
            <button type="button" onClick={() => appendText("7")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">7</button>
            <button type="button" onClick={() => appendText("8")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">8</button>
            <button type="button" onClick={() => appendText("9")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">9</button>
            <button type="button" onClick={() => applyToActive({ kind: "frac" })} title="Fraction (a/b)" className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">÷</button>

            <button type="button" onClick={() => applyToActive({ kind: "sqrt" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">√</button>
            <button type="button" onClick={() => appendText("ln(")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">ln</button>
            <button type="button" onClick={() => appendText("4")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">4</button>
            <button type="button" onClick={() => appendText("5")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">5</button>
            <button type="button" onClick={() => appendText("6")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">6</button>
            <button type="button" onClick={() => appendText("*")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">×</button>

            <button type="button" onClick={() => appendText("log(")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">log</button>
            <button type="button" onClick={() => applyToActive({ kind: "sci10" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">×10ⁿ</button>
            <button type="button" onClick={() => appendText("1")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">1</button>
            <button type="button" onClick={() => appendText("2")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">2</button>
            <button type="button" onClick={() => appendText("3")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">3</button>
            <button type="button" onClick={() => appendText("-")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">−</button>

            <button type="button" onClick={() => appendText("(")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">(</button>
            <button type="button" onClick={() => appendText(")")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">)</button>
            <button type="button" onClick={() => appendText("0")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">0</button>
            <button type="button" onClick={() => appendText(".")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">.</button>
            <button type="button" onClick={() => appendText("ans")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[11px] cursor-pointer">ans</button>
            <button type="button" onClick={() => appendText("+")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">+</button>

            <button type="button" onClick={() => appendText("=")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-semibold cursor-pointer">=</button>
            <button type="button" onClick={() => appendText("%")} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">%</button>
            <button type="button" onClick={() => applyToActive({ kind: "exp_e" })} className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer">eˣ</button>
            <button type="button" onClick={handleBackspace} title="Backspace" className="py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] flex items-center justify-center cursor-pointer">
              <Delete className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => addRowAfter(activeId)}
              className="col-span-2 py-1.5 rounded bg-[var(--accent)] hover:opacity-90 text-white font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              New Line
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
