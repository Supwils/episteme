import { el } from '../../lib/dom.js';
import { SCHOLARLY_TITLES } from '@/content/human-history/data/scholarly-titles.js';
import { isInOpenDialog } from '@/components/interaction/dialog-events';
import { saveReadingProgress } from '../../lib/reading-progress.js';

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

function attachOverlay(overlay, onClose, savePage) {
  overlay.addEventListener('click', (e) => { if (e.target === overlay) onClose(); });
  const onKey = (e) => {
    if (e.defaultPrevented || isInOpenDialog(e.target)) return;
    if (e.key === 'Escape') onClose();
    else if (e.key === 'Tab') keepTabInside(e, overlay);
  };
  document.addEventListener('keydown', onKey);
  overlayHost().appendChild(overlay);
  if (savePage) window.addEventListener('pagehide', savePage);
  activeCleanup = () => {
    if (savePage) {
      window.removeEventListener('pagehide', savePage);
      savePage();
    }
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

export async function openScholarlyModal(eventTitle, options = {}) {
  const returnFocus = options.returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  cleanupScholarlyModal();
  const loadingOverlay = showScholarlyLoading(eventTitle, returnFocus);

  let data;
  let renderScholarlyContent;
  try {
    [data, { renderScholarlyContent }] = await Promise.all([
      import('../../lib/scholarly-data').then(({ loadScholarlyDetail }) => loadScholarlyDetail(eventTitle)),
      import('./scholarly-content.js'),
    ]);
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

  const { overlay, currentPage } = renderScholarlyContent(eventTitle, data, options.page);

  const savePage = () => saveReadingProgress({ title: eventTitle, page: currentPage(), type: 'scholarly' });
  const close = () => closeAndRestoreFocus(overlay, returnFocus);

  overlay.querySelector('.modal-close').addEventListener('click', close);
  attachOverlay(overlay, close, savePage);
}

export function cleanupScholarlyModal() {
  if (activeCleanup) activeCleanup();
  const stale = document.querySelector('.scholarly-overlay');
  if (stale) stale.remove();
}
