import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Splits text into words that slide up out of a mask. Plain text on first paint and without script.
 *  `marks` lists phrases (matched word for word) that get a gold highlighter stripe. */
export function Words({ text, offset = 0, step = 70, marks = [] }: { text: string; offset?: number; step?: number; marks?: string[] }) {
  const words = text.split(" ").filter(Boolean);
  const marked = new Array<boolean>(words.length).fill(false);
  for (const phrase of marks) {
    const parts = phrase.split(" ").filter(Boolean);
    for (let start = 0; start + parts.length <= words.length; start += 1) {
      if (parts.every((part, k) => words[start + k] === part)) parts.forEach((_, k) => (marked[start + k] = true));
    }
  }

  const render = (word: string, index: number) => (
    <span className="w" key={`${word}-${index}`}>
      <span style={{ "--d": `${(offset + index) * step}ms` } as CSSProperties}>{word}</span>
    </span>
  );

  const out: ReactNode[] = [];
  let index = 0;
  while (index < words.length) {
    if (marked[index]) {
      const group: ReactNode[] = [];
      const first = index;
      while (index < words.length && marked[index]) {
        group.push(<Fragment key={`${words[index]}-${index}`}>{render(words[index], index)}{index + 1 < words.length && marked[index + 1] ? " " : ""}</Fragment>);
        index += 1;
      }
      out.push(<span className="hl" key={`hl-${first}`}>{group}</span>);
    } else {
      out.push(render(words[index], index));
      index += 1;
    }
    if (index < words.length) out.push(" ");
  }
  return <>{out}</>;
}
