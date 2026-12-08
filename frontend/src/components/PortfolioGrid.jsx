import React from 'react';
import { Link } from 'react-router-dom';
import { caseResults } from '../mockData';
import { caseForPortfolio } from '../caseStudies';
import { testimonialFor } from '../testimonials';

// Portafolio sobrio (referencia: cursor.com, pedido del 7-dic-2026): la captura real de cada web en una ventana
// simple sobre un panel plano, y debajo el nombre, el rubro y el resultado en texto. Sin brillos ni pastillas.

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

const Window = ({ src, alt, domain }) => (
  <div className="overflow-hidden rounded-t-[8px] border border-b-0 border-[#26251E]/10 bg-white shadow-[0_1px_2px_rgba(38,37,30,0.05),0_10px_28px_-14px_rgba(38,37,30,0.25)]">
    <div className="relative flex h-7 items-center border-b border-[#26251E]/[0.08] bg-[#F7F7F4] px-3 md:h-8">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#26251E]/15" /><span className="h-2 w-2 rounded-full bg-[#26251E]/15" /><span className="h-2 w-2 rounded-full bg-[#26251E]/15" />
      </span>
      <span className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-[11px] text-[#26251E]/50">{domain}</span>
    </div>
    <img src={src} alt={alt} loading="lazy" decoding="async" width="1200" height="750" className="block aspect-[16/10] w-full object-cover object-top" />
  </div>
);

// Proyecto sin web pública (por ejemplo un sistema interno): el resultado en texto sobre el mismo panel
const NoShot = ({ project, result }) => (
  <div className="flex h-full flex-col justify-end p-7 md:p-9">
    <span className="text-[13px] text-[#26251E]/55">{project.category}</span>
    <span className="mt-2 text-[28px] font-normal leading-tight tracking-[-0.02em] text-[#26251E] md:text-[34px]">{result ? result.metric : project.client}</span>
    {result && <span className="mt-1 max-w-sm text-[15px] text-[#26251E]/60">{result.metricLabel}</span>}
  </div>
);

export const PortfolioCard = ({ project, caseHref, showDescription = false }) => {
  const result = resultFor(project);
  const study = caseForPortfolio(project.id);
  const href = study ? (caseHref ? caseHref(study.slug) : `/casos-de-exito/${study.slug}`) : project.url;
  const internal = !!href && href.startsWith('/');
  const domain = domainOf(project.url) || 'websysrl.com';
  const testimonial = showDescription ? testimonialFor(project.id) : null;

  const panel = (
    <div className="relative aspect-[16/11] overflow-hidden rounded-[4px] border border-[#26251E]/[0.08] bg-[#EDECE6] transition-colors duration-300 group-hover:bg-[#E6E5DE]">
      {project.image ? (
        <div className="absolute inset-x-6 bottom-0 top-8 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:inset-x-10 md:top-10">
          <Window src={project.image} alt={`${project.title}: ${project.category}`} domain={domain} />
        </div>
      ) : (
        <NoShot project={project} result={result} />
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
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[17px] font-medium text-[#26251E]">
            {internal ? <Link to={href} className="hover:underline hover:underline-offset-4">{project.title}</Link> : project.title}
          </h3>
          <p className="mt-0.5 text-[15px] text-[#26251E]/55">
            {project.category}
            {isDemo(project) && ' · Demo de Websy'}
          </p>
          {result && project.image && (
            <p className="mt-2 text-[15px] text-[#26251E]">
              {result.metric} <span className="text-[#26251E]/55">{result.metricLabel.split(' (')[0]}</span>
            </p>
          )}
          {showDescription && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-[#26251E]/60">{project.description}</p>}
          {testimonial && (
            <figure className="mt-4 border-l-2 border-[#26251E]/15 pl-4">
              {testimonial.quote
                ? <blockquote className="line-clamp-3 text-[15px] leading-relaxed text-[#26251E]/80">“{testimonial.quote}”</blockquote>
                : <a href={testimonial.video} target="_blank" rel="noopener noreferrer" className="text-[15px] text-[#1F4B46] hover:underline">Mira su testimonio en video →</a>}
              <figcaption className="mt-1 text-[13px] text-[#26251E]/55">{testimonial.name}{testimonial.role ? `, ${testimonial.role}` : ''}</figcaption>
            </figure>
          )}
        </div>
        {project.url && (
          <a href={project.url} target="_blank" rel="noopener" className="mt-0.5 shrink-0 text-[14px] text-[#1F4B46] hover:underline hover:underline-offset-4">
            Ver sitio ↗
          </a>
        )}
      </div>
    </article>
  );
};
