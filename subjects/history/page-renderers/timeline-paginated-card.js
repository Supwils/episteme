import { gsap } from 'gsap';
import { el, prefersReducedMotion } from '../lib/dom.js';
import { saveReadingProgress } from '../lib/reading-progress.js';
import { CAT_ICONS, DETAIL_ICONS } from '../lib/icon-names';
import { timelineIcon as icon } from '../lib/timeline-icons';
import { escapeHtml } from '../lib/escape-html';
import { formatYear } from '../lib/format-year';

export function renderPaginatedCard(ev, record, { savedPage, era, catColor, catLabel, regionLabel, onClose }) {
  const detail = record?.detail;

  const pages = detail?.pages || [{ title: ev.title, body: record?.longDesc || ev.desc }];
  const hasFacts = detail?.facts && detail.facts.length > 0;
  const hasQuote = !!detail?.quote;
  const totalPages = pages.length + (hasFacts ? 1 : 0) + (hasQuote ? 1 : 0);
  const lastPage = Math.max(0, totalPages - 1);
  let currentPage = Number.isInteger(savedPage) ? Math.max(0, Math.min(savedPage, lastPage)) : 0;

  function buildPage(idx) {
    if (idx < pages.length) {
      const p = pages[idx];
      return `<h3 class="pc-page-title">${escapeHtml(p.title)}</h3><div class="pc-page-body">${escapeHtml(p.body)}</div>`;
    }
    if (hasFacts && idx === pages.length) {
      return `<h3 class="pc-page-title">${icon(DETAIL_ICONS.facts, 16)} 鲜为人知的历史细节</h3>
        <div class="pc-facts-list">${detail.facts.map(f => `<div class="pc-fact">▸ ${escapeHtml(f)}</div>`).join('')}</div>`;
    }
    if (hasQuote && idx === totalPages - 1) {
      return `<h3 class="pc-page-title">${icon(DETAIL_ICONS.quote, 16)} 历史之声</h3>
        <blockquote class="pc-quote">"${escapeHtml(detail.quote.text)}"<cite>—— ${escapeHtml(detail.quote.author)}</cite></blockquote>`;
    }
    return '';
  }

  const card = el('div', { class: 'paginated-card' });
  card.innerHTML = `
    <div class="pc-header">
      <div class="pc-meta">
        <span class="tl-year">${formatYear(ev.year)}</span>
        <span class="tl-cat" style="color:${catColor};background:${catColor}15">${icon(CAT_ICONS[ev.cat] || 'mdi:tag', 12)} ${catLabel}</span>
        <span class="tl-region">${regionLabel}</span>
        ${era ? `<span class="tag" style="color:${era.color};border-color:${era.color}30;background:${era.color}10;font-size:0.65rem">${escapeHtml(era.name)}</span>` : ''}
      </div>
      <div class="pc-title-row">
        <h2 class="pc-title">${escapeHtml(ev.title)}</h2>
        <button class="pc-close" aria-label="收起">${icon('mdi:close', 16)}</button>
      </div>
    </div>
    <div class="pc-body"><div class="pc-content">${buildPage(currentPage)}</div></div>
    <div class="pc-footer">
      <button class="pc-nav pc-prev" ${currentPage === 0 ? 'disabled' : ''}>${icon('mdi:chevron-left', 18)} 上一页</button>
      <div class="pc-dots"></div>
      <button class="pc-nav pc-next" ${currentPage === lastPage ? 'disabled' : ''}>${currentPage < lastPage ? '下一页 ' + icon('mdi:chevron-right', 18) : ''}</button>
    </div>`;

  const dots = card.querySelector('.pc-dots');
  for (let i = 0; i < totalPages; i++) {
    const dot = el('button', {
      type: 'button',
      class: `pc-dot${i === currentPage ? ' active' : ''}`,
      'aria-label': `第 ${i + 1} 页`,
    });
    if (i === currentPage) dot.setAttribute('aria-current', 'page');
    dot.addEventListener('click', () => goTo(i));
    dots.appendChild(dot);
  }

  const content = card.querySelector('.pc-content');
  const prev = card.querySelector('.pc-prev');
  const next = card.querySelector('.pc-next');

  function goTo(idx) {
    if (idx < 0 || idx >= totalPages || idx === currentPage) return;
    const old = currentPage;
    currentPage = idx;
    saveReadingProgress({ title: ev.title, page: idx, type: 'timeline' });
    const reduce = prefersReducedMotion();
    if (!reduce) {
      gsap.to(content, {
        opacity: 0, x: idx > old ? -20 : 20, duration: 0.15,
        onComplete: () => {
          content.innerHTML = buildPage(idx);
          gsap.fromTo(content, { opacity: 0, x: idx > old ? 20 : -20 }, { opacity: 1, x: 0, duration: 0.2 });
        },
      });
    } else {
      content.innerHTML = buildPage(idx);
    }
    prev.disabled = idx === 0;
    next.innerHTML = idx === totalPages - 1 ? '' : '下一页 ' + icon('mdi:chevron-right', 18);
    next.disabled = idx === totalPages - 1;
    dots.querySelectorAll('.pc-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
      if (i === idx) d.setAttribute('aria-current', 'page');
      else d.removeAttribute('aria-current');
    });
  }

  prev.addEventListener('click', () => goTo(currentPage - 1));
  next.addEventListener('click', () => goTo(currentPage + 1));
  card.querySelector('.pc-close').addEventListener('click', (e) => { e.stopPropagation(); onClose(); });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(currentPage - 1);
    if (e.key === 'ArrowRight') goTo(currentPage + 1);
    if (e.key === 'Escape') onClose();
  });
  return card;
}
