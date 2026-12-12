import { Fragment, type CSSProperties } from "react";

/** Splits text into words that slide up out of a mask. Plain text on first paint and without script. */
export function Words({ text, offset = 0, step = 70 }: { text: string; offset?: number; step?: number }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="w">
            <span style={{ "--d": `${(offset + index) * step}ms` } as CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}
