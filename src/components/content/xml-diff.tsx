import { cn } from "cn";

// Tiny server-side XML highlighter + line diff (no client JS, no dependency).
// Lines starting with "+" in `fixed` / "-" in `wrong` are the changed ones.

function highlight(line: string) {
  const parts = line.split(/(<\/?[\w:.-]+|\/?>|\s[\w:.-]+="[^"]*")/g).filter(Boolean);
  return parts.map((p, i) => {
    if (/^<\/?[\w:.-]+$/.test(p) || /^\/?>$/.test(p))
      return (
        <span key={i} className="text-[oklch(0.78_0.08_245)]">
          {p}
        </span>
      );
    if (/^\s[\w:.-]+="/.test(p))
      return (
        <span key={i} className="text-[oklch(0.82_0.11_80)]">
          {p}
        </span>
      );
    return (
      <span key={i} className="text-[oklch(0.9_0.01_85)]">
        {p}
      </span>
    );
  });
}

function Pane({
  label,
  code,
  mark,
  tone,
}: {
  label: string;
  code: string;
  mark: "-" | "+";
  tone: "bad" | "good";
}) {
  const lines = code.replace(/^\n+|\n+$/g, "").split("\n");
  return (
    <figure className="min-w-0">
      <figcaption
        className={cn(
          "mb-2 text-xs font-semibold tracking-[0.12em] uppercase",
          tone === "bad" ? "text-destructive" : "text-success",
        )}
      >
        {label}
      </figcaption>
      <pre className="overflow-x-auto rounded-xl bg-[oklch(0.22_0.035_252)] py-3 font-mono text-[12.5px] leading-relaxed">
        {lines.map((l, i) => {
          const changed = l.startsWith(mark);
          const text = changed ? ` ${l.slice(1)}` : l.startsWith(" ") || !l ? l : ` ${l}`;
          return (
            <div
              key={i}
              className={cn(
                "px-4 whitespace-pre",
                changed &&
                  (tone === "bad"
                    ? "bg-[oklch(0.55_0.18_28/0.25)]"
                    : "bg-[oklch(0.6_0.13_150/0.25)]"),
              )}
            >
              <span aria-hidden="true" className="mr-2 inline-block w-3 opacity-60 select-none">
                {changed ? mark : " "}
              </span>
              {changed && (
                <span className="sr-only">{tone === "bad" ? "fehlerhaft: " : "korrigiert: "}</span>
              )}
              {highlight(text.slice(1))}
            </div>
          );
        })}
      </pre>
    </figure>
  );
}

export function XmlDiff({ wrong, fixed }: { wrong: string; fixed: string }) {
  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <Pane label="Fehlerhaft" code={wrong} mark="-" tone="bad" />
      <Pane label="Korrigiert" code={fixed} mark="+" tone="good" />
    </div>
  );
}
