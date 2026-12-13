import React, { useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './redesign.css';

const WA_NUMBER = '5493884846695';

// Comportamientos de la maqueta: pestañas del inicio que rotan solas y calculadora de consultas.
function wireBehaviors(root) {
  const cleanups = [];
  const demo = root.querySelector('#demo');
  if (demo) {
    const slides = demo.querySelectorAll('.slide');
    const tabs = root.querySelectorAll('.demo-tabs button');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0;
    let auto = true;
    let timeouts = [];
    const play = (k) => {
      // Al tocar varias pestañas seguidas se cancelan las animaciones pendientes (evita que se trabe)
      timeouts.forEach(clearTimeout);
      timeouts = [];
      if (k === 1 && slides[1]) {
        slides[1].querySelectorAll('.bars i').forEach((b, i) => {
          b.style.height = '8%';
          timeouts.push(setTimeout(() => { b.style.height = `${b.dataset.h}%`; }, reduce ? 0 : 120 + i * 90));
        });
      }
      if (k === 2 && slides[2]) {
        const m = slides[2].querySelectorAll('.ms');
        m.forEach((x) => x.classList.remove('v'));
        m.forEach((x, i) => timeouts.push(setTimeout(() => x.classList.add('v'), reduce ? 0 : 250 + i * 900)));
      }
    };
    const show = (k) => {
      if (k === cur && slides[k] && slides[k].classList.contains('show')) return;
      cur = k;
      slides.forEach((s, i) => s.classList.toggle('show', i === k));
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === k)));
      play(k);
    };
    let timer = null;
    tabs.forEach((t, i) => {
      const fn = () => { auto = false; clearInterval(timer); show(i); };
      t.addEventListener('click', fn);
      cleanups.push(() => t.removeEventListener('click', fn));
    });
    if (!reduce) timer = setInterval(() => { if (auto) show((cur + 1) % slides.length); }, 5200);
    cleanups.push(() => { clearInterval(timer); timeouts.forEach(clearTimeout); });
  }

  const v = root.querySelector('#v');
  const c = root.querySelector('#c');
  if (v && c) {
    const calc = () => {
      const e = Math.round((+v.value || 0) * 0.03);
      const g = Math.max(0, e - (+c.value || 0));
      const exp = root.querySelector('#exp');
      const gap = root.querySelector('#gap');
      const btn = root.querySelector('#cbtn');
      if (exp) exp.textContent = e;
      if (gap) gap.textContent = g > 0 ? `Te faltan ${g}.` : 'Vas bien, igual se puede más.';
      if (btn) btn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hola, usé la calculadora: tengo ${v.value} visitas y ${c.value} consultas por mes`)}`;
    };
    v.addEventListener('input', calc);
    c.addEventListener('input', calc);
    calc();
    cleanups.push(() => { v.removeEventListener('input', calc); c.removeEventListener('input', calc); });
  }
  return () => cleanups.forEach((fn) => fn());
}

// Enlaces internos sin recargar la página (mismo comportamiento que <Link>).
function useInternalLinks(ref) {
  const navigate = useNavigate();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank') return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      const [path, hash] = href.split('#');
      if (path === '' || path === window.location.pathname) {
        if (hash) {
          const t = document.getElementById(hash);
          if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
        }
        return;
      }
      e.preventDefault();
      navigate(href);
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, [ref, navigate]);
}

export const StaticHtml = ({ html, as: Tag = 'div', className = '', behaviors = false, ...rest }) => {
  const ref = useRef(null);
  useInternalLinks(ref);
  useEffect(() => (behaviors && ref.current ? wireBehaviors(ref.current) : undefined), [html, behaviors]);
  // El objeto { __html } tiene que ser el mismo mientras no cambie el HTML: React 19 compara el objeto, y uno nuevo
  // en cada render le hacía reescribir toda la página en cada redibujado (se perdía, por ejemplo, lo cargado en la
  // calculadora de consultas).
  const inner = useMemo(() => ({ __html: html }), [html]);
  return <Tag ref={ref} className={`wz ${className}`.trim()} dangerouslySetInnerHTML={inner} {...rest} />;
};
