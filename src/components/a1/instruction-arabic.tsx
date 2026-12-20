import { cn } from "@/lib/utils";

type Block = { kind: "text"; text: string } | { kind: "item"; num: string; text: string };

// A number of the book's list ("١)" or "١ –") after a space or at the start, followed by a space.
const MARKER = /(?<=^|\s)([٠-٩]{1,2})\s?(?:\)|–)(?=\s)/g;

/** The Arabic instruction as blocks: texts and numbered points ("١) … ٢) …" each on its own line). */
export function instructionBlocks(arabic: string): Block[] {
  const blocks: Block[] = [];
  for (const line of arabic.split(/\n| · /)) {
    const marks = [...line.matchAll(MARKER)];
    const lead = line.slice(0, marks[0]?.index ?? line.length).trim();
    if (lead) blocks.push({ kind: "text", text: lead });
    marks.forEach((mark, i) => {
      const end = marks[i + 1]?.index ?? line.length;
      const text = line.slice(mark.index + mark[0].length, end).trim();
      if (text) blocks.push({ kind: "item", num: mark[1]!, text });
    });
  }
  return blocks;
}

/** The Arabic part of an exercise's instruction: a heading, further lines, and the numbered points as a list. */
export function InstructionArabic({ arabic }: { arabic: string }) {
  const blocks = instructionBlocks(arabic);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    const block = blocks[i]!;
    if (block.kind === "text") {
      out.push(
        <p key={i} className={cn("font-arabic font-bold leading-[1.9]", i === 0 ? "text-2xl text-primary sm:text-3xl" : "mt-1 text-xl text-foreground/80 sm:text-2xl")}>
          {block.text}
        </p>
      );
      i++;
      continue;
    }
    const start = i;
    const items: Array<Extract<Block, { kind: "item" }>> = [];
    while (blocks[i]?.kind === "item") items.push(blocks[i++] as Extract<Block, { kind: "item" }>);
    out.push(
      <ol key={start} className="mx-auto mt-3 max-w-2xl space-y-2 text-start">
        {items.map((item, n) => (
          <li key={n} className="flex items-start gap-3 rounded-2xl bg-card/80 px-3 py-2">
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">{item.num}</span>
            <span className="font-arabic text-xl font-semibold leading-[2.2] text-foreground sm:text-2xl">{item.text}</span>
          </li>
        ))}
      </ol>
    );
  }
  return <>{out}</>;
}
