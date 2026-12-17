import { z } from "zod";
import { getDomainIdentity } from "@/lib/domain-identity";
import { PASSAGE_SEPARATOR } from "@/lib/search/corpus";
import { getPhraseCorpus, isEmptyPhraseCorpus } from "@/lib/search/corpus-store";
import { getDomainStats } from "@/lib/site-stats";

const contents = z.array(z.object({ title: z.string(), url: z.string() }));
const passages = z.array(z.string());
export type Entry = z.infer<typeof contents>[number];

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const domain = getDomainIdentity(query.get("domain") ?? "");
  if (!domain) return new Response(null, { status: 404 });

  const source = await getPhraseCorpus();
  if (isEmptyPhraseCorpus(source)) return new Response(null, { status: 503 });

  const { docs, corpus } = source;
  const prefix = `/${domain.id}/`;
  const article = query.get("article");
  if (article !== null) {
    const index = docs.findIndex(({ u }) => u.startsWith(prefix) && u === article);
    if (index < 0) return new Response(null, { status: 404 });
    const next = corpus.offsets[index + 1];
    const text = corpus.text.slice(
      corpus.offsets[index],
      next === undefined ? undefined : next - 1
    );
    return Response.json(passages.parse(text.split(PASSAGE_SEPARATOR)));
  }

  // Lead with well-connected introductions, then keep the source's section order.
  const { hubs } = getDomainStats(domain.id);
  const rank = new Map(hubs.map(({ url }, position) => [url, position]));
  const entries = docs
    .filter(({ u }) => u.startsWith(prefix))
    .map(({ t, u }) => ({ title: t, url: u }))
    .sort((a, b) => (rank.get(a.url) ?? hubs.length) - (rank.get(b.url) ?? hubs.length));
  return Response.json(contents.parse(entries));
}
