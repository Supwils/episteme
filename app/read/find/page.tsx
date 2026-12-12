import { normalizeSearchQuery } from "@/lib/search/query";
import { ReadingDirectory } from "../ReadingDirectory";

export const metadata = { robots: { index: false, follow: true } };

export default async function FilteredReadingPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  return (
    <ReadingDirectory initialQuery={normalizeSearchQuery((Array.isArray(q) ? q[0] : q) ?? "")} />
  );
}
