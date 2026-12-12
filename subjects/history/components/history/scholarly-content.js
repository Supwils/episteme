import { el } from '../../lib/dom.js';
import { renderReferences } from '../../lib/references.js';
import '@/app/human-history/styles/pages/scholarly-modal.css';

function pageUnderHead(head, pages) {
  const headBottom = head.getBoundingClientRect().bottom;
  const index = pages.findIndex((page) => page.getBoundingClientRect().bottom >= headBottom);
  return index === -1 ? pages.length - 1 : index;
}

// Switches in place so the reader keeps their page and focus stays on the toggle.
function attachReadingMode(overlay, savedPage) {
  const card = overlay.querySelector('.scholarly-modal');
  const head = overlay.querySelector('.sch-head');
  const toggle = overlay.querySelector('.sch-mode-toggle');
  const pager = overlay.querySelector('.sch-pager');
  const prev = pager.querySelector('.sch-pager-prev');
  const next = pager.querySelector('.sch-pager-next');
  const status = pager.querySelector('.sch-pager-status');
  const pages = [...overlay.querySelectorAll('.sch-page')];
  if (pages.length < 2) {
    toggle.remove();
    return () => 0;
  }
  let current = Number.isInteger(savedPage) ? Math.max(0, Math.min(savedPage, pages.length - 1)) : 0;
  let paged = current > 0;

  const render = () => {
    toggle.textContent = paged ? '连续阅读' : '分页阅读';
    pager.hidden = !paged;
    pages.forEach((page, i) => { page.hidden = paged && i !== current; });
    status.textContent = `第 ${current + 1} / ${pages.length} 页`;
    // aria-disabled, not disabled: a focused button that becomes disabled stops
    // receiving key events in some browsers, which would swallow Escape.
    prev.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === pages.length - 1));
  };

  const turnTo = (index) => {
    if (index < 0 || index >= pages.length) return;
    current = index;
    render();
    card.scrollTop = 0;
  };

  toggle.addEventListener('click', () => {
    if (!paged) current = pageUnderHead(head, pages);
    paged = !paged;
    render();
    card.scrollTop = paged || current === 0
      ? 0
      : card.scrollTop + pages[current].getBoundingClientRect().top - head.getBoundingClientRect().bottom;
  });
  // Route cleanup may run after the history root has already left the DOM.
  card.addEventListener('scroll', () => {
    if (!paged && card.isConnected) current = pageUnderHead(head, pages);
  }, { passive: true });
  prev.addEventListener('click', () => turnTo(current - 1));
  next.addEventListener('click', () => turnTo(current + 1));
  render();
  return () => paged || !card.isConnected ? current : pageUnderHead(head, pages);
}

export function renderScholarlyContent(eventTitle, data, savedPage) {
  const overlay = el('div', { class: 'modal-overlay scholarly-overlay' });
  const pagesHtml = data.pages.map((page, i) => `
    <div class="sch-page" id="sch-page-${i}">
      <div class="sch-page-num">${String(i + 1).padStart(2, '0')}</div>
      <h3 class="sch-page-title">${page.title}</h3>
      <p class="sch-page-body">${page.body}</p>
    </div>
  `).join('');

  const factsHtml = data.facts.map(f => `<li class="sch-fact">${f}</li>`).join('');
  const refsHtml = renderReferences(data.references);

  overlay.innerHTML = `
    <div class="modal-card scholarly-modal" role="dialog" aria-modal="true" aria-label="深度阅读：${eventTitle}">
      <div class="sch-head">
        <div class="sch-head-label">深度阅读 · 课堂讲稿</div>
        <h2 class="sch-head-title">${eventTitle}</h2>
        <div class="sch-head-actions">
          <button class="sch-mode-toggle" type="button"></button>
          <button class="modal-close" aria-label="关闭">✕</button>
        </div>
      </div>
      <div class="sch-pages">${pagesHtml}</div>
      <div class="sch-pager" role="group" aria-label="讲稿分页" hidden>
        <button class="sch-pager-btn sch-pager-prev" type="button">上一页</button>
        <span class="sch-pager-status" role="status"></span>
        <button class="sch-pager-btn sch-pager-next" type="button">下一页</button>
      </div>
      <div class="sch-facts-section">
        <h3 class="sch-section-title">事实卡</h3>
        <ul class="sch-facts-list">${factsHtml}</ul>
      </div>
      ${data.quote ? `<blockquote class="sch-quote">"${data.quote.text}"<cite>——${data.quote.author}</cite></blockquote>` : ''}
      ${refsHtml}
    </div>
  `;
  return { overlay, currentPage: attachReadingMode(overlay, savedPage) };
}
