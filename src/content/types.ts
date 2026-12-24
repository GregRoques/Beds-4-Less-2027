export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: readonly string[]; ordered?: boolean }
  | { kind: "definitions"; items: readonly { term: string; text: string }[] }
  | { kind: "table"; caption: string; columns: readonly [string, string]; rows: readonly (readonly [string, string])[] };

export interface ContentSection {
  id: string;
  heading: string;
  blocks: readonly ContentBlock[];
}
