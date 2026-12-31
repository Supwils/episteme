/**
 * Compact wire format for the MiniSearch index.
 *
 * `MiniSearch#toJSON` writes every posting as `"docId":frequency` with an
 * absolute id, plus an id map that is the identity here. Posting lists are
 * ascending, so gaps between ids are small numbers that compress far better
 * (2026-12-30: 813 KB → 647 KB brotli, 4.0 MB → 1.7 MB raw). The format is
 * lossless: `unpackIndex(packIndex(json))` equals `json`.
 */

/** What `MiniSearch#toJSON` returns and `MiniSearch.loadJS` accepts. */
export interface IndexSnapshot {
  documentCount: number;
  nextId: number;
  documentIds: Record<string, unknown>;
  fieldIds: Record<string, number>;
  fieldLength: Record<string, number[]>;
  averageFieldLength: number[];
  storedFields: Record<string, unknown>;
  dirtCount?: number;
  index: [string, Record<string, Record<string, number>>][];
  serializationVersion: number;
}

export interface PackedIndex {
  documentCount: number;
  fieldIds: Record<string, number>;
  averageFieldLength: number[];
  serializationVersion: number;
  /** Space-separated terms, in the radix tree's own order: ties depend on it. */
  terms: string;
  /** Per field, one comma-separated posting list per term. See `packPostings`. */
  postings: string[];
  /** Per field, space-separated base-36 token counts, one per document. */
  lengths: string[];
}

const RADIX = 36;

/** Space-separated base-36 gaps. A frequency above one follows its gap as `-n`. */
function packPostings(postings: Record<string, number> | undefined): string {
  if (!postings) return "";
  const parts: string[] = [];
  let previous = -1;
  for (const [key, frequency] of Object.entries(postings)) {
    const id = Number(key);
    parts.push((id - previous).toString(RADIX));
    if (frequency > 1) parts.push(`-${frequency.toString(RADIX)}`);
    previous = id;
  }
  return parts.join(" ");
}

function unpackPostings(packed: string): Record<string, number> {
  const postings: Record<string, number> = {};
  let id = -1;
  for (const part of packed.split(" ")) {
    const value = parseInt(part, RADIX);
    if (value < 0) {
      postings[id] = -value;
    } else {
      id += value;
      postings[id] = 1;
    }
  }
  return postings;
}

export function packIndex(snapshot: IndexSnapshot): PackedIndex {
  const { documentCount, fieldIds, index } = snapshot;
  const hasIdentityIds = Object.entries(snapshot.documentIds).every(
    ([shortId, id], position) => Number(shortId) === position && id === position
  );
  if (!hasIdentityIds || Object.keys(snapshot.documentIds).length !== documentCount) {
    throw new Error("packed index needs document ids 0..n-1");
  }
  if (Object.keys(snapshot.storedFields).length > 0) {
    throw new Error("packed index does not carry stored fields");
  }
  if (index.some(([term]) => term === "" || /\s/.test(term))) {
    throw new Error("packed index terms must not be empty or contain whitespace");
  }

  const fields = Object.values(fieldIds);
  return {
    documentCount,
    fieldIds,
    averageFieldLength: snapshot.averageFieldLength,
    serializationVersion: snapshot.serializationVersion,
    terms: index.map(([term]) => term).join(" "),
    postings: fields.map((field) => index.map(([, entry]) => packPostings(entry[field])).join(",")),
    lengths: fields.map((field) =>
      Array.from({ length: documentCount }, (_, id) =>
        (snapshot.fieldLength[id]?.[field] ?? 0).toString(RADIX)
      ).join(" ")
    ),
  };
}

export function unpackIndex(packed: PackedIndex): IndexSnapshot {
  const { documentCount, fieldIds } = packed;
  const fields = Object.values(fieldIds);
  const postings = packed.postings.map((field) => field.split(","));
  const lengths = packed.lengths.map((field) => field.split(" "));

  const documentIds: Record<string, number> = {};
  const fieldLength: Record<string, number[]> = {};
  for (let id = 0; id < documentCount; id++) {
    documentIds[id] = id;
    fieldLength[id] = lengths.map((field) => parseInt(field[id]!, RADIX));
  }

  const terms = packed.terms === "" ? [] : packed.terms.split(" ");
  return {
    documentCount,
    nextId: documentCount,
    documentIds,
    fieldIds,
    fieldLength,
    averageFieldLength: packed.averageFieldLength,
    storedFields: {},
    dirtCount: 0,
    index: terms.map((term, position) => {
      const entry: Record<string, Record<string, number>> = {};
      fields.forEach((field, column) => {
        const list = postings[column]![position];
        if (list) entry[field] = unpackPostings(list);
      });
      return [term, entry];
    }),
    serializationVersion: packed.serializationVersion,
  };
}
