import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const $ = <T extends Element>(s: string) => document.querySelector<T>(s);
const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
all('.spot').forEach((el) => ['pointermove', 'pointerdown'].forEach((t) => el.addEventListener(t, (e) => { const r = el.getBoundingClientRect(), p = e as PointerEvent; el.style.setProperty('--mx', `${p.clientX - r.left}px`); el.style.setProperty('--my', `${p.clientY - r.top}px`); })));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const acc = all('[data-acc]');
const openAcc = (el: HTMLElement) => acc.forEach((a) => { const o = a === el; a.dataset.open = String(o); a.querySelector('[data-acc-btn]')?.setAttribute('aria-expanded', String(o)); });
acc.forEach((a) => { a.addEventListener('click', () => openAcc(a)); a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') openAcc(a); }); });
const hd = $<HTMLElement>('#top'); let ly = 0;
addEventListener('scroll', () => { const y = scrollY; if (hd) hd.style.transform = y > ly && y > 200 && !hd.querySelector('details[open]') ? 'translateY(-100%)' : ''; ly = y; }, { passive: true });
if (!reduce) addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  const r = document.createElement('span'); r.className = 'pointer-events-none fixed z-[65] -ml-8 -mt-8 size-16 rounded-full border-2 border-gold';
  r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.body.append(r);
  gsap.fromTo(r, { scale: 0.2, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.8, ease: 'expo.out', onComplete: () => r.remove() });
});

if (!reduce) {
  const lenis = new Lenis({ lerp: 0.075 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  if (matchMedia('(pointer:fine)').matches) {
    document.documentElement.classList.add('fx');
    const cur = $<HTMLElement>('#cur')!;
    const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); });
    all('a,button').forEach((el) => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
    all('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3); });
      el.addEventListener('mouseleave', () => { x(0); y(0); });
    });
  }

  all('[data-split]').forEach((el) => {
    el.innerHTML = el.textContent!.trim().split(' ').map((w) => `<span class="inline-block overflow-hidden pb-[.12em] align-bottom"><span class="ch inline-block">${w}&nbsp;</span></span>`).join('');
    gsap.from(el.querySelectorAll('.ch'), { yPercent: 115, rotate: 5, duration: 1.4, ease: 'expo.out', stagger: 0.06, delay: 0.2 });
  });
  all('[data-words]').forEach((el) => {
    el.innerHTML = el.textContent!.trim().split(' ').map((w) => `<span class="w" style="opacity:.14">${w}</span>`).join(' ');
    gsap.to(el.querySelectorAll('.w'), { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  all('[data-parallax]').forEach((el) => gsap.to(el, { y: () => -parseFloat(el.dataset.parallax!) * 120, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } }));
  const J = $<HTMLElement>('#journey');
  if (J) {
    const path = J.querySelector<SVGPathElement>('#jpath')!, dot = J.querySelector<SVGCircleElement>('#jdot')!;
    const L = path.getTotalLength(), chs = [...J.querySelectorAll('.chap')], nodes = [...J.querySelectorAll('.jn')];
    path.style.strokeDasharray = `${L}`; path.style.strokeDashoffset = `${L}`;
    nodes.forEach((n, k) => { const q = path.getPointAtLength((L * k) / 3); n.setAttribute('cx', String(q.x)); n.setAttribute('cy', String(q.y)); });
    const cols = ['#081d46', '#0a3358', '#113a8d', '#6b3f10'];
    ScrollTrigger.create({ trigger: J, start: 'top top', end: '+=350%', pin: true, scrub: true, onUpdate: (s) => {
      const p = s.progress, pt = path.getPointAtLength(L * p);
      path.style.strokeDashoffset = `${L * (1 - p)}`; dot.setAttribute('cx', String(pt.x)); dot.setAttribute('cy', String(pt.y));
      chs.forEach((c, n) => c.classList.toggle('on', n === Math.min(3, Math.floor(p * 4))));
      nodes.forEach((n, k) => n.classList.toggle('on', p >= k / 3 - 0.001));
      J.style.backgroundColor = gsap.utils.interpolate(cols, p);
    } });
  }

  const hs = $<HTMLElement>('#hs'), tr = $<HTMLElement>('#hs-track');
  if (hs && tr) gsap.matchMedia().add('(min-width: 768px)', () => {
    const dist = () => tr.scrollWidth - innerWidth;
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hs, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
  });

  const cv = $<HTMLCanvasElement>('#flow');
  if (cv) {
    const c = cv.getContext('2d')!, m = { x: -999, y: -999 }, P: { x: number; y: number }[] = [];
    let W = 0, H = 0, t = 0, boost = 0, ly2 = scrollY;
    addEventListener('scroll', () => { boost = Math.min(4, boost + Math.abs(scrollY - ly2) * 0.06); ly2 = scrollY; }, { passive: true });
    const rs = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; };
    let lw = innerWidth; rs(); addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; rs(); } });
    for (let i = 0; i < (innerWidth < 768 ? 200 : 460); i++) P.push({ x: Math.random() * W, y: Math.random() * H });
    addEventListener('pointermove', (e) => { m.x = e.clientX; m.y = e.clientY + scrollY - cv.getBoundingClientRect().top - scrollY; });
    const loop = () => {
      t += 0.003 + boost * 0.002; boost *= 0.94; c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(226,162,74,.6)'; c.beginPath();
      for (const p of P) {
        const a = Math.sin(p.x * 0.003 + t) * 2 + Math.cos(p.y * 0.004 - t) * 2, dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1, k = d < 200 ? (1 - d / 200) * 3.5 : 0;
        const nx = p.x + Math.cos(a) * (1.7 + boost) + (dx / d) * k, ny = p.y + Math.sin(a) * (1.7 + boost) + (dy / d) * k;
        c.moveTo(p.x, p.y); c.lineTo(nx, ny); p.x = nx; p.y = ny;
        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) { p.x = Math.random() * W; p.y = Math.random() * H; }
      }
      c.stroke(); requestAnimationFrame(loop);
    };
    loop();
  }
  all('[data-timeline]').forEach((ol) => {
    const f = ol.querySelector('.tfill');
    if (f) gsap.fromTo(f, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 65%', end: 'bottom 70%', scrub: true } });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
