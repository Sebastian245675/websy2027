import React from 'react';
import { Link } from 'react-router-dom';
import { caseResults } from '../mockData';
import { caseForPortfolio } from '../caseStudies';
import { initialsOf, testimonialFor } from '../testimonials';

// Portafolio con el estilo de la marca grande (guía de diciembre 2026): capturas reales de cada web en un marco
// de navegador con su dominio, sobre paneles verde oscuro; el resultado del cliente en lima y "+ INFO" al caso.
// Colores de la guía: #0B1210 negro verdoso, #12211E verde oscuro, #1F4B46 petróleo, #D9FB06 lima (nunca
// texto lima sobre fondo claro).

export const resultFor = (p) => caseResults.find((r) => r.portfolioId === p.id);
export const isDemo = (p) => /demo|plantilla/i.test(`${p.id} ${p.title}`);
const domainOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

// Primero los casos con resultados medidos, después los proyectos de clientes y al final las demos; dentro de
// cada grupo, primero los que tienen captura de su web (lo que más convence es ver la web real)
const rank = (p) => (resultFor(p) ? 0 : isDemo(p) ? 4 : 2) + (p.image ? 0 : 1);
// websysrl.com es la marca para afuera, sistemas e IA (investigación de dic-2026): primero los proyectos de
// otros países y los sistemas; las webs chicas de Argentina van después (son para la futura web .com.ar)
const PRIORIDAD = [9, 'bicicletas-mx', 3, 'r-repuestos-24-7', 2, 'lm-asociados-abogados-penalistas', 8, 10, 1, 'ascenta-contable'];
const prio = (p) => (PRIORIDAD.includes(p.id) ? PRIORIDAD.indexOf(p.id) : PRIORIDAD.length);
export const orderPortfolio = (list) => list.map((p, i) => [p, i])
  .sort(([a, i], [b, j]) => rank(a) - rank(b) || prio(a) - prio(b) || i - j)
  .map(([p]) => p);

export const GeistFont = () => (
  <style>{"@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap');.font-geist{font-family:'Geist',system-ui,sans-serif}"}</style>
);

const BrowserFrame = ({ src, alt, domain }) => (
  <div className="overflow-hidden rounded-t-[14px] bg-[#0B1210] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
    <div className="flex h-8 items-center gap-1.5 border-b border-white/5 bg-[#12211E] px-3.5 md:h-9">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      <span className="ml-3 flex h-5 min-w-0 max-w-[65%] flex-1 items-center gap-1.5 truncate rounded-md bg-white/[0.06] px-2.5 text-[10px] font-medium text-white/60 md:h-6 md:text-[11px]">
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        {domain}
      </span>
    </div>
    <img src={src} alt={alt} loading="lazy" decoding="async" width="1200" height="750" className="block aspect-[16/10] w-full object-cover object-top" />
  </div>
);

// Proyecto sin web pública (por ejemplo un sistema interno): panel lima con el resultado en grande
const NoShot = ({ project, result }) => (
  <div className="flex h-full flex-col justify-end bg-[radial-gradient(120%_90%_at_20%_10%,#eaff5c_0%,#d9fb06_45%,#b5d400_100%)] p-8 pb-20 md:p-10 md:pb-24">
    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B1210]/70">{project.category}</span>
    <span className="mt-2 text-4xl font-black uppercase leading-none tracking-tight text-[#0B1210] md:text-5xl">{result ? result.metric : project.client}</span>
    {result && <span className="mt-3 max-w-sm text-sm font-medium text-[#0B1210]/80">{result.metricLabel}</span>}
  </div>
);

export const PortfolioCard = ({ project, caseHref, showDescription = false }) => {
  const result = resultFor(project);
  const study = caseForPortfolio(project.id);
  const href = study ? (caseHref ? caseHref(study.slug) : `/casos-de-exito/${study.slug}`) : project.url;
  const internal = !!href && href.startsWith('/');
  const domain = domainOf(project.url) || 'websysrl.com';

  const panel = (
    <div className="relative aspect-[16/12] overflow-hidden rounded-[26px] bg-[#12211E] transition-shadow duration-500 group-hover:shadow-[0_40px_90px_-30px_rgba(11,18,16,0.55)] md:aspect-[16/11]">
      {project.image ? (
        <>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_0%,rgba(217,251,6,0.16),transparent_70%),radial-gradient(60%_60%_at_0%_100%,rgba(31,75,70,0.9),transparent_70%)]" />
          <div className="absolute inset-x-5 top-14 transition-transform duration-700 ease-out group-hover:-translate-y-3 md:inset-x-9 md:top-16">
            <BrowserFrame src={project.image} alt={`${project.title}: ${project.category}`} domain={domain} />
          </div>
          {result && (
            <span className="absolute left-5 top-4 z-10 inline-flex items-baseline gap-2 rounded-full bg-[#D9FB06] px-3.5 py-1.5 text-[#0B1210] md:left-6 md:top-5">
              <b className="text-sm font-black">{result.metric}</b>
              <span className="hidden text-[11px] font-semibold sm:inline">{result.metricLabel.split(' (')[0]}</span>
            </span>
          )}
          {!result && isDemo(project) && (
            <span className="absolute left-5 top-4 z-10 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80 md:left-6 md:top-5">Demo de Websy</span>
          )}
        </>
      ) : (
        <NoShot project={project} result={result} />
      )}
      {href && (
        <span className="absolute bottom-4 left-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0B1210] shadow-lg transition-colors group-hover:bg-[#D9FB06] md:bottom-5 md:left-6">
          + Info
        </span>
      )}
    </div>
  );

  return (
    <article className="group">
      {href ? (
        internal
          ? <Link to={href} aria-label={`Ver el caso de ${project.title}`}>{panel}</Link>
          : <a href={href} target="_blank" rel="noopener" aria-label={`Ver la web de ${project.title}`}>{panel}</a>
      ) : panel}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F4B46]">{project.category}</p>
          <h3 className="mt-1.5 text-xl font-extrabold uppercase tracking-tight text-[#0B1210] md:text-2xl">
            {internal ? <Link to={href}>{project.title}</Link> : project.title}
          </h3>
          {showDescription && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{project.description}</p>}
          {showDescription && testimonialFor(project.id) && (() => {
            const t = testimonialFor(project.id);
            return (
              <figure className="mt-4 flex gap-3 rounded-2xl bg-[#F3F5F4] p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B1210] text-[11px] font-black text-[#D9FB06]" aria-hidden="true">{initialsOf(t.name)}</span>
                <div className="min-w-0">
                  {t.quote
                    ? <blockquote className="line-clamp-3 text-sm italic leading-relaxed text-[#0B1210]">“{t.quote}”</blockquote>
                    : <a href={t.video} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#0B1210] underline decoration-[#1F4B46] underline-offset-4">Mira su testimonio en video</a>}
                  <figcaption className="mt-1 text-xs font-semibold text-slate-500">{t.name}{t.role ? `, ${t.role}` : ''}</figcaption>
                </div>
              </figure>
            );
          })()}
        </div>
        {project.url && (
          <a href={project.url} target="_blank" rel="noopener" className="mt-1 shrink-0 rounded-full border border-[#0B1210]/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B1210] transition-colors hover:border-[#0B1210] hover:bg-[#0B1210] hover:text-white">
            Ver sitio ↗
          </a>
        )}
      </div>
    </article>
  );
};
