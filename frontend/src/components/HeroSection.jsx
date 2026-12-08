import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { countryPages } from '../countryPages';
import { caseResults, portfolio } from '../mockData';
import { useLanguage } from '../LanguageContext';

// Héroe de websysrl.com con la guía de diciembre 2026 (estilo NexoSmart): fondo negro, título en
// mayúsculas, sellos reales y, a la derecha, capturas reales de webs de clientes en marco de navegador,
// con profundidad y un movimiento suave que sigue al cursor (nada se mueve con "reducir movimiento").

const STRIP = countryPages.map(({ code, name, path }) => ({ code, name, path }));
const isDemo = (p) => /demo|plantilla/i.test(`${p.id} ${p.title}`);
const CLIENTS = portfolio.filter((p) => !isDemo(p)).length;
const result = (id) => caseResults.find((r) => r.portfolioId === id);

// Las tres capturas del héroe: Estados Unidos, Argentina y Colombia (lo internacional primero)
const SHOTS = [
  { id: 'r-repuestos-24-7', host: '24-7rrepuestos.com.co', src: '/portfolio/r-repuestos-24-7-marketplace-de-repuesto.webp', alt: 'Marketplace de repuestos R. Repuestos 24/7, Colombia' },
  { id: 3, host: 'regalaalgosrl.com', src: '/portfolio/regala-algo-srl.webp', alt: 'Tienda online de Regala Algo, Argentina' },
  { id: 9, host: 'stlgoldlandscaping.com', src: '/portfolio/stl-gold-landscaping.webp', alt: 'Web de STL Gold Landscaping, Estados Unidos' },
];

const Frame = ({ shot, className = '', eager = false }) => (
  <div className={`overflow-hidden rounded-[14px] border border-white/10 bg-[#12211E] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ${className}`}>
    <div className="flex items-center gap-2 border-b border-white/[0.07] bg-[#0f1a18] px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" /><span className="h-2 w-2 rounded-full bg-[#febc2e]" /><span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 flex min-w-0 items-center gap-1.5 truncate rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] text-white/55">
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        {shot.host}
      </span>
    </div>
    <img src={shot.src} alt={shot.alt} width="1200" height="750" loading={eager ? 'eager' : 'lazy'} decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
  </div>
);

const Seal = ({ value, label }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3.5 backdrop-blur-sm sm:px-4">
    <div className="text-xl font-black tracking-tight text-white md:text-2xl">{value}</div>
    <div className="mt-0.5 text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-white/50 sm:tracking-[0.16em]">{label}</div>
  </div>
);

export const HeroSection = () => {
  const { currentLanguage, t } = useLanguage();
  const en = currentLanguage === 'en';
  const stage = useRef(null);

  // El conjunto de capturas se inclina hacia el cursor (solo con mouse y sin "reducir movimiento")
  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', onMove); };
  }, []);

  // La palabra clave del título va en lima
  const title = t('hero.title');
  const parts = title.split(/(clientes|customers)/i);
  const stl = result(9);
  const regala = result(3);

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#0B1210] text-white">
      <style>{`
        .hero-grid { background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px); background-size: 72px 72px; -webkit-mask-image: radial-gradient(70% 60% at 70% 35%, #000 20%, transparent 75%); mask-image: radial-gradient(70% 60% at 70% 35%, #000 20%, transparent 75%); }
        .hero-stage { transform: perspective(1400px) rotateX(var(--rx, 4deg)) rotateY(var(--ry, -8deg)); transition: transform .6s cubic-bezier(.2,.7,.2,1); transform-style: preserve-3d; }
        @keyframes hero-float { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(0,-10px,0); } }
        @keyframes hero-glow { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: .8; transform: scale(1.08); } }
        @keyframes hero-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .hero-float-a { animation: hero-float 7s ease-in-out infinite; }
        .hero-float-b { animation: hero-float 8s ease-in-out -2s infinite; }
        .hero-float-c { animation: hero-float 9s ease-in-out -4s infinite; }
        .hero-glow { animation: hero-glow 9s ease-in-out infinite; }
        .hero-in { animation: hero-in .8s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .hero-float-a, .hero-float-b, .hero-float-c, .hero-glow, .hero-in { animation: none; } .hero-stage { transition: none; } }
      `}</style>

      {/* Fondo: cuadrícula fina, brillo lima y verde petróleo */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-40 -top-40 -z-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(217,251,6,0.16),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-56 -left-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,70,0.75),transparent)]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-16 pt-[150px] sm:px-6 md:pt-[170px] lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:px-8 lg:pb-24">
        {/* Texto */}
        <div className="hero-in min-w-0">
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
            <span className="relative flex h-2 w-2 shrink-0"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9FB06] opacity-60 motion-reduce:hidden" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9FB06]" /></span>
            <span className="truncate">{t('hero.eyebrow')}</span>
          </p>

          <h1 className="mt-7 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-[58px] xl:text-[66px]">
            {parts.map((part, i) => (/^(clientes|customers)$/i.test(part)
              ? <span key={i} className="text-[#D9FB06]">{part}</span>
              : <React.Fragment key={i}>{part}</React.Fragment>))}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">{t('hero.description')}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/cotizador" className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#D9FB06] px-7 py-4 text-sm font-bold uppercase tracking-[0.1em] text-[#0B1210] transition-colors hover:bg-white">
              {t('hero.quoteCta')}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/auditoria-gratis" className="group inline-flex flex-col items-center justify-center rounded-full border border-white/20 px-7 py-3 text-center transition-colors hover:border-[#D9FB06]">
              <span className="flex items-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-[0.1em] text-white"><Sparkles size={15} className="text-[#D9FB06]" />{t('hero.auditCta')}</span>
              <span className="text-[11px] text-white/50">{t('hero.auditDetail')}</span>
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3">
            <Seal value={CLIENTS} label={en ? 'Client projects' : 'Proyectos de clientes'} />
            <Seal value="4" label={en ? 'Countries' : 'Países'} />
            <Seal value={en ? '1 day' : '1 día'} label={en ? 'To reply' : 'De respuesta'} />
          </div>
        </div>

        {/* Capturas reales con profundidad */}
        <div className="relative mx-auto w-full min-w-0 max-w-[640px] lg:max-w-none">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9FB06]/10 blur-[90px]" />
          <div ref={stage} className="hero-stage relative aspect-[1/0.86]">
            <div className="hero-float-c absolute right-0 top-0 w-[68%] opacity-70"><Frame shot={SHOTS[0]} /></div>
            <div className="hero-float-b absolute left-0 top-[18%] w-[70%] opacity-90"><Frame shot={SHOTS[1]} /></div>
            <div className="hero-float-a absolute bottom-0 right-[6%] w-[74%]"><Frame shot={SHOTS[2]} eager /></div>

            {stl && (
              <div className="hero-float-b absolute -left-2 bottom-[10%] z-10 rounded-2xl bg-[#D9FB06] px-4 py-3 text-[#0B1210] shadow-[0_20px_40px_-15px_rgba(217,251,6,0.45)] sm:-left-4">
                <div className="text-lg font-black leading-none sm:text-xl">{stl.metric}</div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70">{en ? 'Net revenue · USA' : 'Facturación · EE. UU.'}</div>
              </div>
            )}
            {regala && (
              <div className="hero-float-c absolute right-[2%] top-[6%] z-10 hidden rounded-2xl border border-white/15 bg-[#12211E]/90 px-4 py-3 backdrop-blur-md sm:block">
                <div className="text-lg font-black leading-none text-white">{regala.metric}</div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/55">{en ? 'In sales · Argentina' : 'En ventas · Argentina'}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Países */}
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45 sm:px-6 lg:justify-between lg:px-8">
          <span className="text-white/30">{en ? 'Projects published in' : 'Proyectos publicados en'}</span>
          {STRIP.map((c) => (
            <Link key={c.code} to={c.path} className="transition-colors hover:text-white">
              {en && c.code === 'MX' ? 'Mexico' : en && c.code === 'US' ? 'United States' : c.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
