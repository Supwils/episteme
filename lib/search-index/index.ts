import MiniSearch from "minisearch";
import type { SearchDocument } from "./types";
import { ENTITY_COLLECTORS } from "./collectors";

export type { SearchDocument } from "./types";

let index: MiniSearch<SearchDocument> | null = null;
let documents: SearchDocument[] = [];

function createIndex(docs: SearchDocument[]): MiniSearch<SearchDocument> {
  const ms = new MiniSearch<SearchDocument>({
    fields: ["title", "subtitle", "content"],
    storeFields: ["title", "subtitle", "content", "section", "url", "type"],
    searchOptions: {
      boost: { title: 3, subtitle: 2 },
      fuzzy: 0.2,
      prefix: true,
    },
  });
  ms.addAll(docs);
  return ms;
}

export async function collectEntityDocuments(): Promise<SearchDocument[]> {
  const collections = await Promise.all(
    Object.entries(ENTITY_COLLECTORS).map(async ([name, collect]) => {
      const records = await collect();
      if (!records.length) throw new Error(`Required entity collection is empty: ${name}`);
      return records;
    })
  );
  return [
    ...collections.flat(),
    {
      id: "knowledge-graph",
      title: "知识图谱",
      subtitle: "Knowledge Graph",
      content: "以节点与连线呈现知识之间的深层关联，发现跨领域的隐性联系",
      section: "physics",
      url: "/knowledge-graph",
      type: "page",
    },
  ];
}

export async function getSearchIndex(): Promise<{
  index: MiniSearch<SearchDocument>;
  documents: SearchDocument[];
}> {
  if (index) return { index, documents };
  const collected = await collectEntityDocuments();
  const built = createIndex(collected);
  documents = collected;
  index = built;
  return { index, documents };
}
