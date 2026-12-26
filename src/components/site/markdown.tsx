import React from "react";

// Small safe markdown renderer for blog content: headings, paragraphs,
// lists, bold, inline code, links. No raw HTML passthrough.
function inline(text: string, keyBase: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyBase}-${i}`;
    if (part.startsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={key} href={link[2]}>{link[1]}</a>;
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function Markdown({ content }: { content: string }) {
  const blocks = content.trim().split(/\n{2,}/);
  return (
    <div className="prose-site">
      {blocks.map((block, i) => {
        const b = block.trim();
        if (!b) return null;
        if (b.startsWith("### ")) return <h3 key={i}>{inline(b.slice(4), `h3-${i}`)}</h3>;
        if (b.startsWith("## ")) return <h2 key={i}>{inline(b.slice(3), `h2-${i}`)}</h2>;
        if (b.startsWith("# ")) return <h2 key={i}>{inline(b.slice(2), `h1-${i}`)}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2), `li-${i}-${j}`)}</li>)}</ul>;
        }
        return <p key={i}>{inline(b.replace(/\n/g, " "), `p-${i}`)}</p>;
      })}
    </div>
  );
}
