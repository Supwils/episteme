import { gsap } from 'gsap';
import { ERA_SUMMARY as ERAS } from '@/content/human-history/data/generated/era-summary.js';
import { TIMELINE_EVENT_CATALOG } from '@/content/human-history/data/generated/timeline-catalog.js';
import { SCHOLARLY_TITLES } from '@/content/human-history/data/scholarly-titles.js';
import { el, clearApp, animateIn, prefersReducedMotion } from '../lib/dom.js';
import { openScholarlyModal, hasScholarlyDetail, cleanupScholarlyModal } from '../components/history/scholarly-modal.js';
import { addSwipeGesture } from '../lib/gesture.js';
import { getQuery } from '../lib/router.js';
import { getReadingProgress, clearReadingProgress, estimateReadMinutes, subscribeReadingProgress } from '../lib/reading-progress.js';
import { getSimulationId } from '../lib/simulation-links.js';
import { loadTimelineDetail } from '../lib/timeline-detail-loader';
import { DETAIL_ICONS, CAT_ICONS } from '../lib/icon-names';
import { timelineIcon as icon } from '../lib/timeline-icons';
import { escapeHtml } from '../lib/escape-html';
import { formatYear } from '../lib/format-year';

const CAT_LABELS = {
  politics: '政治',
  military: '军事',
  economy: '经济',
  culture: '文化',
  science: '科技',
  technology: '技术',
};

const CAT_COLORS = {
  politics: '#C8A951',
  military: '#8B1A1A',
  economy: '#2D6A4F',
  culture: '#1E3A5F',
  science: '#4A148C',
  technology: '#8B4513',
};

const REGION_LABELS = {
  asia: '亚洲',
  europe: '欧洲',
  africa: '非洲',
  americas: '美洲',
  oceania: '大洋洲',
  global: '全球',
};

const ALL_EVENTS = TIMELINE_EVENT_CATALOG;

const REGION_TABS = [
  { id: 'all', name: '全部', color: '#c8a951', icon: 'mdi:earth' },
  { id: 'asia', name: '亚洲', color: '#C8A951', icon: 'mdi:terrain' },
  { id: 'europe', name: '欧洲', color: '#1E3A5F', icon: 'mdi:pillar' },
  { id: 'africa', name: '非洲', color: '#8B4513', icon: 'mdi:globe-model' },
  { id: 'americas', name: '美洲', color: '#2D6A4F', icon: 'mdi:map' },
  { id: 'oceania', name: '大洋洲', color: '#4A148C', icon: 'mdi:island' },
  { id: 'global', name: '全球', color: '#4A148C', icon: 'mdi:earth' },
];

let expandedTitle = null;
let activeEraFilter = null;
let searchQuery = '';
let detailOnly = false;
const activeRegionPerEra = {};
let _swipeCleanup = null;
let stopProgressUpdates;
let detailRequestId = 0;
// The card of the current request. A card that is still animating out stays in
// the DOM, so "the first .paginated-card" is not necessarily this one.
let detailCard = null;
let deepLinkTimer;
let hashScrollTimer;
let cardScrollTimer;
let timelinePage;

function renderDetailLoadingCard(ev) {
  const card = el('div', { class: 'paginated-card timeline-detail-loading' });
  card.setAttribute('role', 'status');
  card.setAttribute('aria-live', 'polite');
  card.innerHTML = `
    <div class="pc-body" style="min-height:180px;display:grid;place-items:center">
      <div style="display:flex;align-items:center;gap:10px;color:var(--parchment-dim)">
        <span class="loading-spinner" aria-hidden="true"></span>
        <span>正在载入「${escapeHtml(ev.title)}」的时代资料…</span>
      </div>
    </div>`;
  return card;
}

function animateExpandedCard(card) {
  card.setAttribute('tabindex', '-1');
  card.focus();
  if (prefersReducedMotion()) return;
  card.style.willChange = 'height, opacity';
  gsap.fromTo(card, { height: 0, opacity: 0 }, {
    height: '55vh', opacity: 1, duration: 0.45, ease: 'power2.out',
    onComplete: () => { card.style.willChange = 'auto'; },
  });
  cardScrollTimer = window.setTimeout(() => {
    if (detailCard?.contains(document.activeElement)) {
      detailCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, 100);
}

function collapseCard(restoreFocus = false) {
  window.clearTimeout(cardScrollTimer);
  detailRequestId += 1;
  const existing = detailCard;
  detailCard = null;
  const focusWasInCard = restoreFocus && existing?.contains(document.activeElement);
  if (existing) {
    const reduce = prefersReducedMotion();
    if (reduce) existing.remove();
    else {
      existing.style.willChange = 'height, opacity';
      gsap.to(existing, {
        height: 0, opacity: 0, duration: 0.3, ease: 'power2.in',
        onComplete: () => { existing.style.willChange = 'auto'; existing.remove(); },
      });
    }
  }
  expandedTitle = null;
  document.querySelectorAll('.tl-event.expanded').forEach(eventEl => {
    eventEl.classList.remove('expanded');
    const button = eventEl.querySelector('.tl-expand-hint');
    button?.setAttribute('aria-expanded', 'false');
    if (focusWasInCard) button?.focus({ preventScroll: true });
  });
}

function eventMatchesGlobalFilters(ev) {
  if (detailOnly && !ev.hasDetail && !hasScholarlyDetail(ev.title)) return false;
  if (!searchQuery) return true;

  const haystack = [
    ev.title,
    ev.desc,
    CAT_LABELS[ev.cat],
    REGION_LABELS[ev.region],
    ERAS.find(era => era.id === ev.era)?.name,
  ].filter(Boolean).join(' ').toLowerCase();

  return haystack.includes(searchQuery.toLowerCase());
}

function scrollToEra(target) {
  target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function scrollToHashTarget() {
  const raw = window.location.hash.replace('#', '');
  if (!raw) return;
  const target = document.getElementById(`era-${raw}`) || document.getElementById(raw);
  if (timelinePage?.contains(target)) scrollToEra(target);
}

function timelineEventElement(title) {
  return document.querySelector(`.tl-event[data-title="${CSS.escape(title)}"]`);
}

function scheduleDeepLink(callback, delay) {
  window.clearTimeout(deepLinkTimer);
  deepLinkTimer = window.setTimeout(() => {
    deepLinkTimer = undefined;
    callback();
  }, delay);
}

function cancelPendingNavigation() {
  window.clearTimeout(deepLinkTimer);
  window.clearTimeout(hashScrollTimer);
}

function openDeepLinkEvent(title, options = {}) {
  if (!title) return;
  const ev = ALL_EVENTS.find(e => e.title === title);
  if (!ev) return;
  const section = document.getElementById(`era-${ev.era}`);
  scrollToEra(section);
  scheduleDeepLink(() => {
    const eventEl = timelineEventElement(title);
    if (!eventEl) return;
    if (options.scholarly && hasScholarlyDetail(title)) {
      openScholarlyModal(title);
      return;
    }
    void expandCard(ev, eventEl, options.page);
  }, 320);
}

function buildContinueBanner(resumeEvent) {
  const banner = el('div', { class: 'timeline-continue' });
  banner.innerHTML = `
    <span>${icon('mdi:bookmark-outline', 16)} <span class="timeline-continue-label"></span></span>
    <button type="button" class="timeline-continue-btn">继续</button>
    <button type="button" class="timeline-continue-dismiss" aria-label="清除">✕</button>
  `;
  banner.querySelector('.timeline-continue-btn').addEventListener('click', () => {
    const progress = getReadingProgress();
    if (!progress?.title) return;
    if (progress.type === 'scholarly' && hasScholarlyDetail(progress.title)) {
      openScholarlyModal(progress.title, { page: progress.page });
      return;
    }
    resumeEvent(progress.title, progress.page ?? 0);
  });
  banner.querySelector('.timeline-continue-dismiss').addEventListener('click', () => {
    clearReadingProgress();
    banner.remove();
  });
  return banner;
}

async function expandCard(ev, eventEl, savedPage) {
  if (expandedTitle === ev.title && savedPage === undefined) { collapseCard(true); return; }
  collapseCard();
  expandedTitle = ev.title;
  const requestId = detailRequestId;
  eventEl.classList.add('expanded');
  eventEl.querySelector('.tl-expand-hint')?.setAttribute('aria-expanded', 'true');
  const loadingCard = renderDetailLoadingCard(ev);
  detailCard = loadingCard;
  eventEl.after(loadingCard);
  animateExpandedCard(loadingCard);

  try {
    const [record, { renderPaginatedCard }] = await Promise.all([
      loadTimelineDetail(ev.era, ev.title),
      import('./timeline-paginated-card.js'),
    ]);
    if (
      requestId !== detailRequestId ||
      expandedTitle !== ev.title ||
      !loadingCard.isConnected
    ) return;
    const card = renderPaginatedCard(ev, record, {
      savedPage,
      era: ERAS.find(era => era.id === ev.era),
      catColor: CAT_COLORS[ev.cat] || '#c8a951',
      catLabel: CAT_LABELS[ev.cat] || ev.cat,
      regionLabel: REGION_LABELS[ev.region] || ev.region,
      onClose: () => collapseCard(true),
    });
    const focusWasInLoadingCard = loadingCard.contains(document.activeElement);
    gsap.killTweensOf(loadingCard);
    loadingCard.replaceWith(card);
    detailCard = card;
    card.setAttribute('tabindex', '-1');
    if (focusWasInLoadingCard) card.focus();
  } catch {
    if (
      requestId !== detailRequestId ||
      expandedTitle !== ev.title ||
      !loadingCard.isConnected
    ) return;
    loadingCard.setAttribute('role', 'alert');
    loadingCard.innerHTML = `
      <div class="pc-body" style="min-height:180px;display:grid;place-items:center;text-align:center">
        <div>
          <p style="color:var(--parchment-dim);margin-bottom:12px">时代资料载入失败，请重试。</p>
          <button type="button" class="timeline-detail-retry">重新载入</button>
        </div>
      </div>`;
    loadingCard.querySelector('.timeline-detail-retry').addEventListener('click', () => {
      expandedTitle = null;
      void expandCard(ev, eventEl, savedPage);
    });
  }
}

// ============================================================
//  YEAR SCRUBBER
// ============================================================
function buildScrubber(goToEra) {
  const bar = el('div', { class: 'year-scrubber' });
  const track = el('div', { class: 'ys-track' });

  const totalSpan = ERAS[ERAS.length - 1].endYear - ERAS[0].startYear;

  for (const era of ERAS) {
    const span = era.endYear - era.startYear;
    const ratio = span / totalSpan;
    const seg = el('button', {
      class: 'ys-seg',
      'data-era': era.id,
      style: `flex:${ratio};background:${era.color}30;border-color:${era.color}60`,
      title: `${era.name} (${formatYear(era.startYear)} - ${formatYear(era.endYear)})`,
    });
    seg.innerHTML = `<span class="ys-seg-label">${escapeHtml(era.name)}</span>`;
    seg.addEventListener('click', () => goToEra(era.id));
    seg.addEventListener('mouseenter', () => seg.style.background = `${era.color}50`);
    seg.addEventListener('mouseleave', () => seg.style.background = `${era.color}30`);
    track.appendChild(seg);
  }

  const labels = el('div', { class: 'ys-labels' });
  for (const era of ERAS) {
    const lbl = el('span', { class: 'ys-label' });
    lbl.textContent = formatYear(era.startYear);
    lbl.style.flex = era.endYear - era.startYear;
    lbl.style.textAlign = 'center';
    labels.appendChild(lbl);
  }
  const finalLbl = el('span', { class: 'ys-label' });
  finalLbl.textContent = formatYear(ERAS[ERAS.length - 1].endYear);
  finalLbl.style.width = '0';
  finalLbl.style.overflow = 'visible';
  labels.appendChild(finalLbl);

  bar.appendChild(track);
  bar.appendChild(labels);
  return bar;
}

// ============================================================
//  EVENT CARD (single item in the vertical list)
// ============================================================
function renderEventCard(ev) {
  const hasDetail = ev.hasDetail;
  const pageCount = ev.detailPageCount;
  const readMins = hasDetail ? estimateReadMinutes(pageCount) : 0;
  const catColor = CAT_COLORS[ev.cat] || '#c8a951';
  const item = el('div', { class: `tl-event${hasDetail ? ' has-detail' : ''}` });
  item.dataset.title = ev.title;
  item.innerHTML = `
    <div class="tl-event-card">
      <div class="tl-meta">
        <span class="tl-year">${formatYear(ev.year)}</span>
        <span class="tl-cat" style="color:${catColor};background:${catColor}15">${icon(CAT_ICONS[ev.cat] || 'mdi:tag', 12)} ${CAT_LABELS[ev.cat] || ev.cat}</span>
        ${hasDetail ? `<span class="tl-has-detail-badge">${icon('mdi:book-open-page-variant', 10)} ${pageCount}页 · 约${readMins}分钟</span>` : ''}
      </div>
      <div class="tl-title">${escapeHtml(ev.title)}</div>
      <div class="tl-desc">${escapeHtml(ev.desc)}</div>
      ${hasDetail ? `<button type="button" class="tl-expand-hint" aria-label="${escapeHtml(ev.title)}的详细历史" aria-expanded="false">${icon(DETAIL_ICONS.expand, 14)} 详细历史</button>` : ''}
      ${hasScholarlyDetail(ev.title) ? `<button class="scholarly-btn" data-sch-title="${escapeHtml(ev.title)}">${icon('mdi:book-open-page-variant', 12)} 深度阅读讲稿</button>` : ''}
      ${getSimulationId(ev.title) ? `<a class="sim-link-btn" href="/human-history/simulations?sim=${getSimulationId(ev.title)}">${icon('mdi:flask-outline', 12)} 历史模拟：如果……</a>` : ''}
      <a class="event-detail-link" href="/human-history/events/${encodeURIComponent(ev.title)}" onclick="event.stopPropagation()">${icon('mdi:arrow-expand', 12)} 查看详情页</a>
    </div>`;
  item.style.setProperty('--dot-color', catColor);
  item.addEventListener('click', (e) => {
    if (e.target.closest('.scholarly-btn')) {
      e.stopPropagation();
      openScholarlyModal(e.target.closest('.scholarly-btn').dataset.schTitle);
      return;
    }
    if (e.target.closest('.sim-link-btn')) {
      e.stopPropagation();
      return;
    }
    if (e.target.closest('.event-detail-link')) {
      e.stopPropagation();
      return;
    }
    void expandCard(ev, item);
  });
  return item;
}

// ============================================================
//  REGION TABS for one era section
// ============================================================
// A region picked before a search or filter narrowed the era may have no events
// left; its tab is gone, so the era shows 'all' rather than hiding the remaining
// hits. The stored choice is kept and applies again once the filter is lifted.
function effectiveRegion(eraId, events) {
  const stored = activeRegionPerEra[eraId];
  return stored && events.some(e => e.region === stored) ? stored : 'all';
}

function buildRegionTabs(eraId, events, trackContainer, updateSummary) {
  const tabs = el('div', { class: 'region-tabs' });

  const currentRegion = effectiveRegion(eraId, events);

  for (const rt of REGION_TABS) {
    const count = rt.id === 'all' ? events.length : events.filter(e => e.region === rt.id).length;
    if (count === 0 && rt.id !== 'all') continue;

    const btn = el('button', {
      class: `region-tab${currentRegion === rt.id ? ' active' : ''}`,
    });
    btn.innerHTML = `${icon(rt.icon, 14)} ${rt.name} <span class="rt-count">${count}</span>`;
    if (currentRegion === rt.id) {
      btn.style.color = rt.color;
      btn.style.borderColor = rt.color;
      btn.style.background = `${rt.color}15`;
    }
    btn.addEventListener('click', () => {
      activeRegionPerEra[eraId] = rt.id;
      rebuildEraSection(eraId, events, trackContainer);
      updateSummary();
      tabs.querySelectorAll('.region-tab').forEach(b => {
        b.classList.remove('active');
        b.style.color = '';
        b.style.borderColor = '';
        b.style.background = '';
      });
      btn.classList.add('active');
      btn.style.color = rt.color;
      btn.style.borderColor = rt.color;
      btn.style.background = `${rt.color}15`;
    });
    tabs.appendChild(btn);
  }
  return tabs;
}

function releaseTimelineChildren(container) {
  if (detailCard && container.contains(detailCard)) {
    window.clearTimeout(cardScrollTimer);
    detailRequestId += 1;
    detailCard = null;
    expandedTitle = null;
  }
  const targets = Array.from(container.querySelectorAll('.tl-event, .paginated-card, .pc-content'));
  gsap.getTweensOf(targets).forEach(tween => tween.kill());
}

function rebuildEraSection(eraId, events, trackContainer) {
  releaseTimelineChildren(trackContainer);
  trackContainer.innerHTML = '';
  const region = effectiveRegion(eraId, events);
  const filtered = region === 'all' ? events : events.filter(e => e.region === region);

  for (const ev of filtered) {
    trackContainer.appendChild(renderEventCard(ev));
  }

  if (!prefersReducedMotion()) {
    animateIn(trackContainer.querySelectorAll('.tl-event'), { stagger: 0.03, y: 15 });
  }
}

// ============================================================
//  MAIN RENDER
// ============================================================
export function renderTimeline() {
  cancelPendingNavigation();
  const app = clearApp();
  expandedTitle = null;
  activeEraFilter = null;
  searchQuery = '';
  detailOnly = false;
  for (const key of Object.keys(activeRegionPerEra)) delete activeRegionPerEra[key];

  const page = el('div', { class: 'timeline-page' });
  timelinePage = page;
  page.addEventListener('click', (event) => {
    if (event.target.closest('button, a, .tl-event')) cancelPendingNavigation();
  }, true);
  page.addEventListener('focusin', cancelPendingNavigation);

  // Header
  const header = el('div', { style: { textAlign: 'center', marginBottom: '16px' } });
  header.innerHTML = `<h1 class="section-title">历史时间线</h1><p class="section-sub">选择时期和地区，或按关键词查找历史事件。</p>`;
  page.appendChild(header);

  const continueBanner = buildContinueBanner(resumeEvent);
  const bannerLabel = continueBanner.querySelector('.timeline-continue-label');
  const updateContinueBanner = () => {
    const progress = getReadingProgress();
    if (!progress?.title) {
      continueBanner.remove();
      return;
    }
    const label = progress.type === 'scholarly' ? '深度讲稿' : '时间线';
    bannerLabel.textContent = `继续阅读 · ${label}「${progress.title}」`;
    if (!continueBanner.parentNode) header.after(continueBanner);
  };
  stopProgressUpdates?.();
  stopProgressUpdates = subscribeReadingProgress(updateContinueBanner);
  updateContinueBanner();

  const summary = el('div', { class: 'timeline-summary' });
  page.appendChild(summary);

  // Year scrubber
  const scrubber = buildScrubber((eraId) => {
    if (activeEraFilter && activeEraFilter !== eraId) {
      activeEraFilter = eraId;
      renderAll();
    }
    scrollToEra(document.getElementById(`era-${eraId}`));
  });
  page.appendChild(scrubber);

  // Era filter bar
  const filters = el('div', { class: 'timeline-filters' });
  filters.innerHTML = `<span class="filter-label">时期：</span>`;
  const allBtn = el('button', { class: 'filter-btn active', onClick: () => { activeEraFilter = null; renderAll(); } }, '全部');
  filters.appendChild(allBtn);
  for (const era of ERAS) {
    const btn = el('button', { class: 'filter-btn', onClick: () => {
      activeEraFilter = activeEraFilter === era.id ? null : era.id;
      renderAll();
    } }, era.name);
    filters.appendChild(btn);
  }
  page.appendChild(filters);

  const tools = el('div', { class: 'timeline-tools' });
  const search = el('label', { class: 'timeline-search' });
  search.innerHTML = `${icon('mdi:magnify', 16)} <input type="search" placeholder="搜索事件、地区、主题..." aria-label="搜索时间线事件">`;
  const searchInput = search.querySelector('input');
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value.trim();
    renderAll();
  });

  const depthToggle = el('button', { class: 'filter-btn timeline-depth-toggle', type: 'button', 'aria-pressed': 'false' });
  depthToggle.innerHTML = `${icon('mdi:book-open-page-variant', 14)} 只看有详解的事件`;
  depthToggle.addEventListener('click', () => {
    detailOnly = !detailOnly;
    depthToggle.classList.toggle('active', detailOnly);
    depthToggle.setAttribute('aria-pressed', detailOnly ? 'true' : 'false');
    renderAll();
  });

  tools.appendChild(search);
  tools.appendChild(depthToggle);
  page.appendChild(tools);

  const container = el('div');
  page.appendChild(container);
  app.appendChild(page);

  const eraIds = [null, ...ERAS.map(e => e.id)];
  if (_swipeCleanup) { _swipeCleanup(); _swipeCleanup = null; }
  _swipeCleanup = addSwipeGesture(page, {
    onSwipeLeft: () => {
      const idx = eraIds.indexOf(activeEraFilter);
      const next = eraIds[(idx + 1) % eraIds.length];
      activeEraFilter = next;
      renderAll();
    },
    onSwipeRight: () => {
      const idx = eraIds.indexOf(activeEraFilter);
      const prev = eraIds[(idx - 1 + eraIds.length) % eraIds.length];
      activeEraFilter = prev;
      renderAll();
    },
  });

  function resumeEvent(title, page) {
    const event = ALL_EVENTS.find((item) => item.title === title);
    if (!event) return;
    if (!timelineEventElement(title)) {
      if (activeEraFilter) activeEraFilter = event.era;
      if (activeRegionPerEra[event.era] !== event.region) activeRegionPerEra[event.era] = 'all';
      if (detailOnly && !event.hasDetail && !hasScholarlyDetail(title)) {
        detailOnly = false;
        depthToggle.classList.remove('active');
        depthToggle.setAttribute('aria-pressed', 'false');
      }
      if (!eventMatchesGlobalFilters(event)) {
        searchQuery = '';
        searchInput.value = '';
      }
      renderAll();
    }
    openDeepLinkEvent(title, { page });
  }

  function renderAll() {
    cancelPendingNavigation();
    releaseTimelineChildren(container);
    container.innerHTML = '';
    expandedTitle = null;

    const matching = ALL_EVENTS.filter(eventMatchesGlobalFilters);
    const matchingEras = new Set(matching.map(event => event.era));
    for (const segment of scrubber.querySelectorAll('.ys-seg')) {
      segment.disabled = !matchingEras.has(segment.dataset.era);
    }

    // Update filter active states
    filters.querySelectorAll('.filter-btn').forEach(btn => {
      const text = btn.textContent;
      const isEra = ERAS.some(e => e.name === text);
      const isActive = (isEra && ERAS.find(e => e.name === text)?.id === activeEraFilter) || (text === '全部' && !activeEraFilter);
      btn.classList.toggle('active', isActive);
    });

    const grouped = ERAS.map(era => ({
      era,
      totalEvents: ALL_EVENTS.filter(e => e.era === era.id),
      events: matching.filter(e => e.era === era.id),
    })).filter(g => {
      if (activeEraFilter && g.era.id !== activeEraFilter) return false;
      return g.events.length > 0;
    });

    const updateSummary = () => {
      const visibleEvents = grouped.flatMap(({ era, events }) => {
        const region = effectiveRegion(era.id, events);
        return region === 'all' ? events : events.filter(event => event.region === region);
      });
      const visibleDetailed = visibleEvents.filter(
        ev => ev.hasDetail || hasScholarlyDetail(ev.title),
      ).length;
      const visibleRegions = new Set(visibleEvents.map(ev => ev.region)).size;
      const years = visibleEvents.map(event => event.year);
      const firstYear = years.length ? formatYear(Math.min(...years)) : '—';
      const lastYear = years.length ? formatYear(Math.max(...years)) : '—';
      summary.innerHTML = `
        <div><span>事件总量</span><strong>${visibleEvents.length}</strong></div>
        <div><span>有详解的事件</span><strong>${visibleDetailed}</strong></div>
        <div><span>覆盖地区</span><strong>${visibleRegions}</strong></div>
        <div><span>时间跨度</span><strong>${firstYear === lastYear ? firstYear : `${firstYear} - ${lastYear}`}</strong></div>
      `;
    };
    updateSummary();

    if (grouped.length === 0) {
      container.innerHTML = `<div class="empty-state timeline-empty"><h3>没有匹配的时间线事件</h3><p>尝试清空搜索词，或关闭“只看有详解的事件”。</p></div>`;
      return;
    }

    for (const { era, events, totalEvents } of grouped) {
      const section = el('div', { class: 'timeline-era-section', id: `era-${era.id}` });

      // Era header
      const head = el('div', { class: 'timeline-era-head' });
      head.innerHTML = `
        <div class="era-icon" style="background:${era.color}20;border:1px solid ${era.color}40">${icon(era.icon, 22)}</div>
        <div><h2>${escapeHtml(era.name)}</h2><span style="font-size:0.75rem;color:var(--parchment-dim)">${formatYear(era.startYear)} - ${formatYear(era.endYear)} · ${events.length}/${totalEvents.length}个事件</span></div>
        <div class="era-line" style="background:linear-gradient(90deg,${era.color}40,transparent)"></div>`;
      section.appendChild(head);

      // Era intro
      const intro = el('div', { class: 'tl-era-intro' });
      intro.innerHTML = `<p>${escapeHtml(era.desc)}</p>
        ${era.quote ? `<blockquote class="tl-era-quote">"${escapeHtml(era.quote.text)}"<cite>—— ${escapeHtml(era.quote.author)}</cite></blockquote>` : ''}`;
      section.appendChild(intro);

      // Region tabs
      const trackContainer = el('div', { class: 'timeline-track' });
      const tabs = buildRegionTabs(era.id, events, trackContainer, updateSummary);
      section.appendChild(tabs);
      section.appendChild(trackContainer);

      // Initial render with saved region or 'all'
      rebuildEraSection(era.id, events, trackContainer);

      container.appendChild(section);
    }
  }

  renderAll();
  if (window.location.hash) hashScrollTimer = window.setTimeout(scrollToHashTarget, 60);

  const q = getQuery();
  if (q.event) scheduleDeepLink(() => openDeepLinkEvent(q.event, { scholarly: q.mode === 'scholarly' }), 120);
  else {
    try {
      const pending = sessionStorage.getItem('open-timeline-event');
      const scholarlyFlag = sessionStorage.getItem('open-scholarly');
      if (pending) {
        sessionStorage.removeItem('open-timeline-event');
        sessionStorage.removeItem('open-scholarly');
        scheduleDeepLink(() => openDeepLinkEvent(pending, { scholarly: scholarlyFlag === pending }), 120);
      }
    } catch (e) {}
  }
}

export function cleanupTimeline() {
  stopProgressUpdates?.();
  stopProgressUpdates = undefined;
  detailRequestId += 1;
  detailCard = null;
  window.clearTimeout(cardScrollTimer);
  cancelPendingNavigation();
  if (_swipeCleanup) { _swipeCleanup(); _swipeCleanup = null; }
  cleanupScholarlyModal();
  if (timelinePage) releaseTimelineChildren(timelinePage);
  timelinePage = undefined;
  expandedTitle = null;
  activeEraFilter = null;
  searchQuery = '';
  detailOnly = false;
  for (const key in activeRegionPerEra) delete activeRegionPerEra[key];
}
