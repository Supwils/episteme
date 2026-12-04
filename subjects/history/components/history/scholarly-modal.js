import { el } from '../../lib/dom.js';
import { SCHOLARLY_TITLES } from '@/content/human-history/data/scholarly-titles.js';
import { isInOpenDialog } from '@/components/interaction/dialog-events';
import { loadScholarlyDetail } from '../../lib/scholarly-data';
import { saveReadingProgress } from '../../lib/reading-progress.js';
import { renderReferences } from '../../lib/references.js';

let activeCleanup = null;

export function hasScholarlyDetail(title) {
  return SCHOLARLY_TITLES.has(title);
}

// The lecture rules and the theme variables are scoped to .human-history-root, so an
// overlay parked on <body> renders as a transparent card that cannot scroll. It
// goes directly under the root because the page-transition wrapper further down
// carries a transform while entering, which would capture a fixed overlay.
function overlayHost() {
  return document.querySelector('.human-history-root') ?? document.body;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The dialog is aria-modal, so Tab must not walk out to the page behind it.
function keepTabInside(e, overlay) {
  const items = [...overlay.querySelectorAll(FOCUSABLE)].filter((node) => !node.closest('[hidden]'));
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  const leaving = !overlay.contains(active) || active === (e.shiftKey ? first : last);
  if (!leaving) return;
  e.preventDefault();
  (e.shiftKey ? last : first).focus();
}

function attachOverlay(overlay, onClose) {
  overlay.addEventListener('click', (e) => { if (e.target === overlay) onClose(); });
  const onKey = (e) => {
    if (e.defaultPrevented || isInOpenDialog(e.target)) return;
    if (e.key === 'Escape') onClose();
    else if (e.key === 'Tab') keepTabInside(e, overlay);
  };
  document.addEventListener('keydown', onKey);
  overlayHost().appendChild(overlay);
  activeCleanup = () => {
    document.removeEventListener('keydown', onKey);
    overlay.remove();
    activeCleanup = null;
  };
  requestAnimationFrame(() => {
    if (!overlay.isConnected) return;
    overlay.classList.add('open');
    overlay.querySelector('.modal-close')?.focus();
  });
}

function closeAndRestoreFocus(overlay, returnFocus) {
  if (!overlay.isConnected) return;
  const focusWasInOverlay = overlay.contains(document.activeElement);
  cleanupScholarlyModal();
  if (focusWasInOverlay && returnFocus?.isConnected) {
    returnFocus.focus({ preventScroll: true });
  }
}

function showScholarlyLoading(eventTitle, returnFocus) {
  const overlay = el('div', { class: 'modal-overlay scholarly-overlay' });
  overlay.innerHTML = `
    <div class="modal-card scholarly-modal" role="dialog" aria-modal="true" aria-busy="true" aria-label="深度阅读：${eventTitle}">
      <div class="sch-head">
        <div class="sch-head-label">深度阅读 · 课堂讲稿</div>
        <h2 class="sch-head-title">${eventTitle}</h2>
        <div class="sch-head-actions">
          <button class="modal-close" aria-label="关闭">✕</button>
        </div>
      </div>
      <div class="sch-loading" role="status" aria-live="polite" style="padding:48px 32px;text-align:center;color:var(--parchment-dim)">
        正在载入「${eventTitle}」的讲稿…
      </div>
    </div>
  `;
  const close = () => closeAndRestoreFocus(overlay, returnFocus);
  overlay.querySelector('.modal-close').addEventListener('click', close);
  attachOverlay(overlay, close);
  return overlay;
}

function showScholarlyLoadError(overlay, retry) {
  overlay.querySelector('.modal-card').removeAttribute('aria-busy');
  const body = overlay.querySelector('.sch-loading');
  body.setAttribute('role', 'alert');
  body.innerHTML = `
    <p style="margin:0 0 12px">讲稿载入失败，请检查网络后重试。</p>
    <button type="button" class="scholarly-btn sch-load-retry">重新载入</button>
  `;
  body.querySelector('.sch-load-retry').addEventListener('click', retry);
}

function pageUnderHead(head, pages) {
  const headBottom = head.getBoundingClientRect().bottom;
  const index = pages.findIndex((page) => page.getBoundingClientRect().bottom >= headBottom);
  return index === -1 ? pages.length - 1 : index;
}

// Switches in place so the reader keeps their page and focus stays on the toggle.
function attachReadingMode(overlay) {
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
    return;
  }
  let paged = false;
  let current = 0;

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
  prev.addEventListener('click', () => turnTo(current - 1));
  next.addEventListener('click', () => turnTo(current + 1));
  render();
}

export async function openScholarlyModal(eventTitle, options = {}) {
  const returnFocus = options.returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  cleanupScholarlyModal();
  const loadingOverlay = showScholarlyLoading(eventTitle, returnFocus);

  let data;
  try {
    data = await loadScholarlyDetail(eventTitle);
  } catch {
    if (loadingOverlay.isConnected) {
      showScholarlyLoadError(loadingOverlay, () => openScholarlyModal(eventTitle, { ...options, returnFocus }));
    }
    return;
  }
  // The reader may have closed the overlay while the batch was downloading.
  if (!loadingOverlay.isConnected) return;
  if (!data) {
    closeAndRestoreFocus(loadingOverlay, returnFocus);
    return;
  }
  cleanupScholarlyModal();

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

  const close = () => {
    saveReadingProgress({ title: eventTitle, page: 0, type: 'scholarly' });
    closeAndRestoreFocus(overlay, returnFocus);
  };

  overlay.querySelector('.modal-close').addEventListener('click', close);
  attachReadingMode(overlay);
  attachOverlay(overlay, close);
}

export function cleanupScholarlyModal() {
  if (activeCleanup) activeCleanup();
  const stale = document.querySelector('.scholarly-overlay');
  if (stale) stale.remove();
}
