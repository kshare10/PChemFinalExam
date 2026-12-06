"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export function MathBlock({ latex, display = true, className = "" }: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Formats any residual plain-text subscript notation (e.g. P_ext, Δ_hydr, k_B, V_max, γ_±)
 * outside KaTeX spans into proper HTML <sub> elements.
 */
function renderPlainWithSubscripts(segment: string): React.ReactNode {
  const subRegex = /([A-Za-zΔγμεκνρηθĀĒĪŌŪāēīōū̄]+)_([A-Za-z0-9±₊₋∞‡]+|\([^)]+\))/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;

  while ((m = subRegex.exec(segment)) !== null) {
    if (m.index > last) {
      nodes.push(segment.slice(last, m.index));
    }
    const base = m[1];
    const sub = m[2].startsWith("(") && m[2].endsWith(")") ? m[2].slice(1, -1) : m[2];
    nodes.push(
      <React.Fragment key={k++}>
        {base}
        <sub className="text-[0.75em] leading-none">{sub}</sub>
      </React.Fragment>
    );
    last = subRegex.lastIndex;
  }

  if (last === 0) return segment;
  if (last < segment.length) nodes.push(segment.slice(last));
  return nodes;
}

/**
 * Renders prose containing inline $...$ or display $$...$$ LaTeX safely with KaTeX,
 * and ensures any remaining plain-text subscripts render as true HTML subscripts.
 */
export function MathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const parts = useMemo(() => {
    const tokens: { type: "text" | "inline" | "display"; value: string }[] = [];
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: "text", value: text.slice(lastIndex, match.index) });
      }
      if (match[1] !== undefined) {
        tokens.push({ type: "display", value: match[1] });
      } else if (match[2] !== undefined) {
        tokens.push({ type: "inline", value: match[2] });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({ type: "text", value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === "text") {
          return <React.Fragment key={idx}>{renderPlainWithSubscripts(part.value)}</React.Fragment>;
        }
        return (
          <MathBlock
            key={idx}
            latex={part.value}
            display={part.type === "display"}
          />
        );
      })}
    </span>
  );
}
