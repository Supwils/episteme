import { gsap } from 'gsap';

export function $(sel, ctx = document) {
  return ctx.querySelector(sel);
}

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v);
    // SECURITY: innerHTML accepts raw HTML. Callers must ensure `v` is trusted
    // or properly escaped. All current usage passes static/hardcoded strings.
    else if (k === 'html') node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const child of children) {
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  }
  return node;
}

export function clearApp() {
  const app = $('#app');
  if (!app) return app;
  gsap.killTweensOf(app.querySelectorAll('*'));
  app.innerHTML = '';
  return app;
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function animateIn(elements, opts = {}) {
  if (prefersReducedMotion()) return;
  const targets = Array.isArray(elements) ? elements : [elements];
  gsap.fromTo(
    targets,
    { opacity: 0, y: opts.y ?? 30 },
    { opacity: 1, y: 0, duration: opts.duration ?? 0.6, stagger: opts.stagger ?? 0.08, ease: 'power2.out', delay: opts.delay ?? 0 }
  );
}

export function animateOnScroll(container, selector, opts = {}) {
  if (prefersReducedMotion()) return;
  const items = container.querySelectorAll(selector);
  if (!items.length) return;

  gsap.set(items, { opacity: 0, y: opts.y ?? 24 });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        gsap.to(entry.target, {
          opacity: 1, y: 0,
          duration: opts.duration ?? 0.5,
          ease: 'power2.out',
          delay: opts.delay ?? 0,
        });
      }
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
  return () => observer.disconnect();
}
