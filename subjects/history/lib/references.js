import { resolveHistoryReferences } from './history-references';

export function renderReferences(refKeys) {
  if (!refKeys || refKeys.length === 0) return '';
  const items = resolveHistoryReferences(refKeys);

  if (items.length === 0) return '';

  const rows = items.map(ref => {
    const year = ref.year < 0 ? `前${Math.abs(ref.year)}` : ref.year;
    const titleEn = ref.titleEn ? ` <span class="ref-en">${ref.titleEn}</span>` : '';
    return `<div class="ref-item"><span class="ref-year">${year}</span><span class="ref-author">${ref.author}</span><span class="ref-title">${ref.title}</span>${titleEn}</div>`;
  }).join('');

  return `<div class="ref-section"><div class="ref-section-title">参考文献</div><div class="ref-list">${rows}</div></div>`;
}
