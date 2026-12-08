import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { withArgentina } from '../lib/argentinaView';
import { portfolio } from '../mockData';
import { SEOHead } from '../components/SEOHead';
import { caseForPortfolio, rubroHubs } from '../caseStudies';
import { ProjectCta } from '../components/CaseStudyParts';
import { GeistFont, PortfolioCard, isDemo, orderPortfolio } from '../components/PortfolioGrid';

// Casos de éxito con el estilo de la marca grande (guía de diciembre 2026): héroe negro con título en
// mayúsculas y sellos reales, y todos los proyectos en tarjetas con la captura real de cada web.
const stories = orderPortfolio(portfolio);
const clients = portfolio.filter((p) => !isDemo(p)).length;
const online = portfolio.filter((p) => !isDemo(p) && p.url).length;

// Desde /argentina (?pais=argentina): solo los proyectos hechos en Argentina, sin demos
const argentinaStories = stories.filter((s) => caseForPortfolio(s.id)?.location?.includes('Argentina'));

const Seal = ({ value, label }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left">
    <div className="text-2xl font-black text-white md:text-3xl">{value}</div>
    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">{label}</div>
  </div>
);

export const SuccessStoriesPage = () => {
  const [params] = useSearchParams();
  const onlyArgentina = params.get('pais') === 'argentina';
  const list = onlyArgentina ? argentinaStories : stories;
  const caseHref = (slug) => (onlyArgentina ? withArgentina(`/casos-de-exito/${slug}`) : `/casos-de-exito/${slug}`);

  return (
    <div className="font-geist min-h-screen bg-white">
      <GeistFont />
      <SEOHead
        title="Casos de Éxito en Desarrollo Web y E-commerce | Websy"
        description="Proyectos reales de páginas web, tiendas online y sistemas en Argentina, Colombia, México y Estados Unidos, con la captura de cada web publicada y sus resultados."
        url="https://www.websysrl.com/casos-de-exito"
      />

      {/* Héroe negro */}
      <section className="relative overflow-hidden bg-[#0B1210] pb-20 pt-[110px] text-white md:pb-28 md:pt-[170px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,rgba(217,251,6,0.14),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(31,75,70,0.7),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
            <Link to={onlyArgentina ? '/argentina' : '/'} className="transition-colors hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-white/80">Casos de éxito</span>
          </nav>
          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-8xl">
            Casos de <span className="text-[#D9FB06]">éxito</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70 md:text-xl">
            {onlyArgentina
              ? `${list.length} proyectos reales en Argentina, publicados y funcionando: entrá a cualquiera y comprobalo.`
              : 'Webs, tiendas online y sistemas reales, publicados y funcionando: entra a cualquiera y compruébalo. Sin cifras infladas: cada caso tiene el nombre del cliente y el enlace a su web.'}
          </p>
          {!onlyArgentina && (
            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-3">
              <Seal value={clients} label="Proyectos de clientes" />
              <Seal value="4" label="Países: AR · CO · MX · EE. UU." />
              <Seal value={online} label="Webs online para visitar" />
            </div>
          )}
          {!onlyArgentina && (
            <nav aria-label="Ejemplos por rubro" className="mt-10 flex flex-wrap justify-center gap-2">
              {rubroHubs.map((h) => (
                <Link key={h.path} to={`/casos-de-exito/${h.path}`} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:border-[#D9FB06] hover:bg-[#D9FB06] hover:text-[#0B1210]">
                  {h.name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* Todos los proyectos */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1F4B46]">Portfolio</p>
              <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-[#0B1210] md:text-5xl">Trabajo real, online ahora</h2>
            </div>
            <p className="max-w-md text-slate-600">Primero los proyectos con resultados medidos. Toca cualquier tarjeta para ver qué problema tenía el cliente y cómo lo resolvimos.</p>
          </div>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {list.map((p) => <PortfolioCard key={p.id} project={p} caseHref={caseHref} showDescription />)}
          </div>
        </div>
      </section>

      <ProjectCta location="casos_cierre" context="sus casos de éxito" />
    </div>
  );
};
