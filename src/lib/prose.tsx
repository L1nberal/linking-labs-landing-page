import Link from "next/link";
import type { ReactNode } from "react";

/** Inline marks: [text](url) and **bold**. */
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]}>{link[1]}</Link>
      ) : (
        <a key={i} href={link[2]}>{link[1]}</a>
      );
    }
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

/** Renders our own article text: blank-line blocks, "## " headings, "- " and "1. " lists. */
export function Prose({ text }: { text: string }) {
  return text.trim().split(/\n{2,}/).map((block, i) => {
    if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
    const lines = block.split("\n");
    if (lines.every((l) => l.startsWith("- "))) {
      return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
    }
    if (lines.every((l) => /^\d+\. /.test(l))) {
      return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
    }
    return <p key={i}>{inline(lines.join(" "))}</p>;
  });
}
