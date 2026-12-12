import { LESSONS } from '@/content/human-history/data/lessons.js';
import { LESSON_CONCLUSION } from '../lib/lesson-conclusion';
import { lessonCaseLinks } from '../lib/lesson-case-links';
import { el, clearApp, animateIn, animateOnScroll, prefersReducedMotion } from '../lib/dom.js';
import { openScholarlyModal, cleanupScholarlyModal } from '../components/history/scholarly-modal.js';
import { escapeHtml } from '../lib/escape-html';
import { icon } from '../lib/icons.js';

let expandedLesson = null;
let expandedCase = null;
let searchQuery = '';

export function renderLessons() {
  const app = clearApp();
  expandedLesson = null;
  expandedCase = null;
  searchQuery = '';

  const page = el('div', { class: 'lessons-page' });

  const header = el('div', { class: 'lessons-header' });
  header.innerHTML = `
    <h1 class="section-title">以史为<em>鉴</em></h1>
    <p class="section-sub">历史不会简单重复，但会押韵。从帝国兴衰到技术革命，从文明冲突到民主脆弱性——人类在三十万年中积累了无数教训。问题是：我们真的学会了什么吗？</p>
  `;
  page.appendChild(header);

  const stats = el('div', { class: 'lessons-stats' });
  const totalCases = LESSONS.reduce((sum, l) => sum + (l.cases?.length || 0), 0);
  const totalFigures = new Set(LESSONS.flatMap(l => (l.cases || []).flatMap(c => c.relatedFigures || []))).size;
  const totalEvents = new Set(LESSONS.flatMap(l => (l.cases || []).flatMap(c => c.relatedEvents || []))).size;
  stats.innerHTML = `
    <div class="ls-stat"><strong>${LESSONS.length}</strong><span>历史主题</span></div>
    <div class="ls-stat"><strong>${totalCases}</strong><span>历史案例</span></div>
    <div class="ls-stat"><strong>${totalFigures}</strong><span>关联人物</span></div>
    <div class="ls-stat"><strong>${totalEvents}</strong><span>关联事件</span></div>
  `;
  page.appendChild(stats);

  const tools = el('div', { class: 'lessons-tools' });
  const searchInput = el('input', {
    class: 'lessons-search',
    type: 'search',
    placeholder: '搜索主题、案例、人物、事件...',
    'aria-label': '搜索借鉴内容',
  });
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    rebuildList();
  });
  tools.appendChild(searchInput);
  page.appendChild(tools);

  const intro = el('div', { class: 'lessons-intro' });
  intro.innerHTML = `
    <blockquote class="ls-intro-quote">
      "那些不能铭记过去的人注定要重蹈覆辙。"
      <cite>——乔治·桑塔亚纳</cite>
    </blockquote>
    <div class="ls-scholarly-link">
      <a href="/human-history/scholarly" class="ls-scholarly-btn">📖 浏览81篇深度讲稿 →</a>
    </div>
  `;
  page.appendChild(intro);

  const list = el('div', { class: 'lessons-list' });

  function lessonMatches(lesson) {
    if (!searchQuery) return true;
    const hay = [
      lesson.title, lesson.subtitle, lesson.intro, lesson.lesson, lesson.modernRelevance,
      ...(lesson.cases || []).flatMap(c => [c.title, c.summary, c.detail, ...(c.relatedFigures || []), ...(c.relatedEvents || [])]),
    ].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(searchQuery);
  }

  function rebuildList() {
    list.innerHTML = '';
    const filtered = LESSONS.filter(lessonMatches);
    if (filtered.length === 0) {
      list.innerHTML = '<div class="empty-state"><p>没有匹配的借鉴主题，请调整搜索词。</p></div>';
      return;
    }
    for (const lesson of filtered) {
      list.appendChild(createLessonCard(lesson));
    }
    if (!prefersReducedMotion()) {
      animateIn([...list.children], { stagger: 0.06, y: 20 });
    }
  }

  rebuildList();
  page.appendChild(list);

  const epilogue = el('div', { class: 'lessons-epilogue' });
  epilogue.innerHTML = `
    <div class="ls-epilogue-content">
      <h2 class="section-title">历史给我们的<em>终极启示</em></h2>
      <p class="section-sub">${escapeHtml(LESSON_CONCLUSION.lead)}</p>
      <div class="ls-epilogue-points">
        ${LESSON_CONCLUSION.points.map((point, index) => `
          <div class="ls-ep-point">
            <div class="ls-ep-num">${String(index + 1).padStart(2, '0')}</div>
            <div class="ls-ep-body">
              <h3>${escapeHtml(point.title)}</h3>
              <p>${escapeHtml(point.body)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  page.appendChild(epilogue);

  app.appendChild(page);

  if (!prefersReducedMotion()) {
    animateIn([...page.querySelectorAll('.ls-lesson-card, .lessons-intro, .lessons-epilogue, .lessons-stats')], { stagger: 0.08, y: 20 });
    animateOnScroll(page, '.ls-lesson-card');
  }
}

function createLessonCard(lesson) {
  const card = el('div', { class: 'ls-lesson-card', 'data-lesson': lesson.id });
  card.style.setProperty('--ls-color', lesson.color);

  const bodyId = `ls-lesson-body-${lesson.id}`;
  // A button can hold only phrasing content, so the title stays a heading by
  // wrapping the button rather than sitting inside it.
  const heading = el('h2', { class: 'ls-lesson-heading' });
  const head = el('button', {
    type: 'button',
    class: 'ls-lesson-head',
    'aria-expanded': 'false',
    'aria-controls': bodyId,
  });
  head.innerHTML = `
    <span class="ls-lesson-icon" style="color:${lesson.color}">${icon(lesson.icon, '1em', 'baseline')}</span>
    <span class="ls-lesson-info">
      <span class="ls-lesson-title">${escapeHtml(lesson.title)}</span>
      <span class="ls-lesson-subtitle">${escapeHtml(lesson.subtitle)}</span>
    </span>
    <span class="ls-lesson-count">${lesson.cases.length}个案例</span>
    <span class="ls-lesson-toggle" aria-hidden="true">▸</span>
  `;
  head.addEventListener('click', () => toggleLesson(card, head));
  heading.appendChild(head);
  card.appendChild(heading);

  const body = el('div', { class: 'ls-lesson-body', id: bodyId });
  body.innerHTML = `<p class="ls-lesson-intro">${escapeHtml(lesson.intro)}</p>`;

  const casesList = el('div', { class: 'ls-cases-list' });
  lesson.cases.forEach((c, index) => {
    casesList.appendChild(createCaseCard(c, `ls-case-body-${lesson.id}-${index}`));
  });
  body.appendChild(casesList);

  const lessonBlock = el('div', { class: 'ls-lesson-conclusion' });
  lessonBlock.innerHTML = `
    <div class="ls-conclusion-section">
      <h3>历史规律</h3>
      <p>${escapeHtml(lesson.lesson)}</p>
    </div>
    <div class="ls-conclusion-section ls-modern">
      <h3>当代启示</h3>
      <p>${escapeHtml(lesson.modernRelevance)}</p>
    </div>
  `;
  body.appendChild(lessonBlock);

  card.appendChild(body);
  return card;
}

function createCaseCard(caseData, bodyId) {
  const card = el('div', { class: 'ls-case-card' });

  const heading = el('h3', { class: 'ls-case-heading' });
  const head = el('button', {
    type: 'button',
    class: 'ls-case-head',
    'aria-expanded': 'false',
    'aria-controls': bodyId,
  });
  head.innerHTML = `
    <span class="ls-case-header-row">
      <span class="ls-case-title">${escapeHtml(caseData.title)}</span>
      <span class="ls-case-period">${escapeHtml(caseData.period)}</span>
    </span>
    <span class="ls-case-summary">${escapeHtml(caseData.summary)}</span>
  `;
  head.addEventListener('click', () => setExpanded(card, head, !card.classList.contains('expanded')));
  heading.appendChild(head);
  card.appendChild(heading);

  const body = el('div', { class: 'ls-case-body', id: bodyId });

  const detailParts = (caseData.detail || '').split('\n\n');
  let detailHtml = '';
  for (const part of detailParts) {
    if (part.startsWith('【史学争论】')) {
      detailHtml += `<div class="ls-case-debate"><span class="ls-debate-label">史学争论</span><p>${escapeHtml(part.replace('【史学争论】', ''))}</p></div>`;
    } else if (part.startsWith('【方法论注释】')) {
      detailHtml += `<div class="ls-case-methodology"><span class="ls-method-label">方法论注释</span><p>${escapeHtml(part.replace('【方法论注释】', ''))}</p></div>`;
    } else {
      detailHtml += `<p class="ls-case-detail">${escapeHtml(part)}</p>`;
    }
  }
  body.innerHTML = detailHtml;

  const links = lessonCaseLinks(caseData);
  if (links.length > 0) {
    const refs = el('div', { class: 'ls-case-refs' });
    for (const { kind, title, href } of links) {
      if (kind === 'lecture') {
        const schBtn = el('button', { class: 'scholarly-btn ls-sch-btn' });
        schBtn.innerHTML = `📖 ${escapeHtml(title)}讲稿`;
        schBtn.addEventListener('click', (e) => { e.stopPropagation(); openScholarlyModal(title); });
        refs.appendChild(schBtn);
      } else {
        const chip = el('a', { class: `ls-ref-chip ls-ref-${kind}`, href });
        const glyph = kind === 'figure' ? 'mdi:account' : 'mdi:lightning-bolt';
        chip.innerHTML = `${icon(glyph, '1em', 'baseline')}${escapeHtml(title)}`;
        chip.addEventListener('click', (e) => e.stopPropagation());
        refs.appendChild(chip);
      }
    }
    body.appendChild(refs);
  }

  card.appendChild(body);
  return card;
}

// The class only drives the CSS; aria-expanded is what a screen reader announces.
function setExpanded(card, head, open) {
  card.classList.toggle('expanded', open);
  head.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function toggleLesson(card, head) {
  const isOpen = card.classList.contains('expanded');
  document.querySelectorAll('.ls-lesson-card.expanded').forEach(c => {
    setExpanded(c, c.querySelector('.ls-lesson-head'), false);
  });
  if (!isOpen) {
    setExpanded(card, head, true);
    if (!prefersReducedMotion()) {
      animateIn(card.querySelector('.ls-lesson-body'), { y: 15, duration: 0.4 });
    }
  }
}

export function cleanupLessons() {
  // Scholarly modal is appended to document.body; close it on page exit.
  cleanupScholarlyModal();
}
