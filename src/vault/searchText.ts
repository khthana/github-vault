/** Turning an Entry's text into something that can be searched and quoted. Browser-safe. */
import { marked, type Token, type Tokens } from "marked";

/**
 * Case-insensitive, and one form per character: Thai SARA AM (ำ) may be typed as one code point or as
 * NIKHAHIT + SARA AA, and NFKC turns both into the same sequence. The result can be longer or shorter
 * than the text.
 */
export function fold(text: string): string {
  return text.normalize("NFKC").toLowerCase();
}

/**
 * A Description as plain text, one line per block, followed by the addresses it links to. Read with the
 * parser that displays it, so what can be found is what can be seen.
 */
export function plainLines(markdown: string): string[] {
  const tokens = readBlocks(markdown);
  const addresses: string[] = [];
  marked.walkTokens(tokens, (token) => {
    if (token.type === "link" && token.href !== token.text) addresses.push(token.href);
  });
  return [...textOf(tokens).split("\n"), ...addresses].map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean);
}

/** An HTML block hides all Markdown up to the next blank line, so its tags are dropped and the rest is read again. */
function readBlocks(markdown: string): Token[] {
  return marked.lexer(markdown).flatMap((token) => {
    if (token.type !== "html") return [token];
    const inside = withoutTags(token.raw, "\n");
    return inside === token.raw ? [token] : readBlocks(inside);
  });
}

function withoutTags(html: string, replacement: string): string {
  return html.replace(/<!--[\s\S]*?-->|<[^>]*>/g, replacement);
}

function textOf(tokens: Token[]): string {
  return tokens.map(textOfToken).join("");
}

function textOfToken(token: Token): string {
  switch (token.type) {
    case "paragraph":
    case "heading":
    case "list_item":
    case "blockquote":
      return `\n${textOf(token.tokens ?? [])}\n`;
    case "list":
      return textOf((token as Tokens.List).items);
    case "table": {
      const { header, rows } = token as Tokens.Table;
      return [header, ...rows].flat().map((cell) => `\n${textOf(cell.tokens)}\n`).join("");
    }
    case "code":
      return `\n${token.text}\n`;
    case "br":
      return "\n";
    case "html":
      return withoutTags(token.raw, token.block || /^<br\b/i.test(token.raw) ? "\n" : "");
    case "codespan":
    case "escape":
    case "image":
      return onOneLine(token.text);
    case "text":
      return token.tokens ? textOf(token.tokens) : withoutEmphasis(onOneLine(token.text));
    default:
      return "tokens" in token && token.tokens ? textOf(token.tokens) : "";
  }
}

/** A line break inside a paragraph is only a space. */
function onOneLine(text: string): string {
  return text.replaceAll("\n", " ");
}

/** Markdown leaves `**` unread next to some punctuation, common in Thai where no space follows a word. */
function withoutEmphasis(text: string): string {
  return text.replaceAll("**", "");
}

/** A piece of a passage; `matched` pieces are what was searched for. */
export interface PassagePart {
  text: string;
  matched: boolean;
}

/** Characters shown before the first match, and in the whole passage. */
const LEAD = 50;
const PASSAGE_LENGTH = 160;

const characters = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** A line prepared for quoting. */
export interface QuotableLine {
  /** The line in whole characters, as a reader sees them. */
  shown: string[];
  folded: string;
  /** For each position in `folded`, the character of `shown` it came from. */
  source: number[];
}

/** Folds each character on its own, so that a match in the folded text leads back to the right place. */
export function quotable(line: string): QuotableLine {
  const shown = Array.from(characters.segment(line), ({ segment }) => segment);
  const pieces = shown.map(fold);
  return { shown, folded: pieces.join(""), source: pieces.flatMap((piece, i) => Array<number>(piece.length).fill(i)) };
}

/** The part of a line around the first of the (folded) words, with all of them marked. */
export function passageAround(line: QuotableLine, words: string[]): PassagePart[] {
  const { shown } = line;
  const matched = markMatches(line, words);
  const first = Math.max(0, matched.indexOf(true));
  const firstEnd = matched.indexOf(false, first);
  const start = cutBefore(shown, first);
  const end = cutAfter(shown, firstEnd === -1 ? shown.length : firstEnd, start + PASSAGE_LENGTH);

  const parts: PassagePart[] = [];
  const add = (text: string, isMatch: boolean) => {
    const last = parts.at(-1);
    if (last?.matched === isMatch) last.text += text;
    else parts.push({ text, matched: isMatch });
  };
  if (start > 0) add("…", false);
  for (let i = start; i < end; i++) add(shown[i]!, matched[i]!);
  if (end < shown.length) add("…", false);
  return parts;
}

/** For each character, whether it is part of a match. */
function markMatches({ shown, folded, source }: QuotableLine, words: string[]): boolean[] {
  const matched = shown.map(() => false);
  for (const word of words) {
    for (let at = folded.indexOf(word); at !== -1; at = folded.indexOf(word, at + word.length)) {
      matched.fill(true, source[at]!, source[at + word.length - 1]! + 1);
    }
  }
  return matched;
}

/** Where to start: up to LEAD characters early, after a space if there is one. */
function cutBefore(shown: string[], first: number): number {
  const earliest = first - LEAD;
  if (earliest <= 0) return 0;
  const space = shown.indexOf(" ", earliest - 1);
  return space !== -1 && space < first ? space + 1 : earliest;
}

/** Where to stop: near `latest` but never inside the first match, before a space if there is one. */
function cutAfter(shown: string[], firstEnd: number, latest: number): number {
  if (latest >= shown.length) return shown.length;
  if (latest <= firstEnd) return firstEnd;
  const space = shown.lastIndexOf(" ", latest);
  return space >= firstEnd ? space : latest;
}
