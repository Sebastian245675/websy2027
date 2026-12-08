import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { withArgentina } from '../lib/argentinaView';
import { portfolio } from '../mockData';
import { SEOHead } from '../components/SEOHead';
import { rubroHubs } from '../caseStudies';
import { ProjectCta } from '../components/CaseStudyParts';
import { PortfolioCard, isDemo, orderPortfolio } from '../components/PortfolioGrid';

// Casos de éxito con el estilo de la marca grande (guía de diciembre 2026): héroe negro con título en
// mayúsculas y sellos reales, y todos los proyectos en tarjetas con la captura real de cada web.
const stories = orderPortfolio(portfolio);
const clients = portfolio.filter((p) => !isDemo(p)).length;
const online = portfolio.filter((p) => !isDemo(p) && p.url).length;

const Stat = ({ value, label }) => (
  <div>
    <div className="text-[26px] font-normal tracking-[-0.02em] text-[#26251E]">{value}</div>
    <div className="text-[14px] text-[#26251E]/55">{label}</div>
  </div>
);

export const SuccessStoriesPage = () => {
  const [params] = useSearchParams();
  // Un solo portafolio para todos los países. Desde /argentina (?pais=argentina) solo cambia a dónde
  // vuelven los enlaces (para no perder el menú de esa versión); los proyectos y el texto son los mismos.
  const fromArgentina = params.get('pais') === 'argentina';
  const caseHref = (slug) => (fromArgentina ? withArgentina(`/casos-de-exito/${slug}`) : `/casos-de-exito/${slug}`);

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#26251E]">
      <SEOHead
        title="Casos de Éxito en Desarrollo Web y E-commerce | Websy"
        description="Proyectos reales de páginas web, tiendas online y sistemas en Argentina, Colombia, México y Estados Unidos, con la captura de cada web publicada y sus resultados."
        url="https://www.websysrl.com/casos-de-exito"
      />

      <section className="pb-14 pt-[112px] md:pb-20 md:pt-[136px]">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <nav className="mb-6 flex items-center gap-2 text-[14px] text-[#26251E]/50">
            <Link to={fromArgentina ? '/argentina' : '/'} className="transition-colors hover:text-[#26251E]">Inicio</Link>
            <span>/</span>
            <span className="text-[#26251E]/80">Casos de éxito</span>
          </nav>
          <h1 className="max-w-[820px] text-[32px] font-normal leading-[1.2] tracking-[-0.02em] sm:text-[44px]">
            Casos de éxito.
            <span className="block text-[#26251E]/50">Proyectos publicados, con el nombre del cliente y el enlace a su web.</span>
          </h1>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-[#26251E]/10 pt-6">
            <Stat value={clients} label="Proyectos de clientes" />
            <Stat value="4" label="Países: AR, CO, MX y EE. UU." />
            <Stat value={online} label="Webs online para visitar" />
          </div>
          <nav aria-label="Ejemplos por rubro" className="mt-10 flex flex-wrap gap-2">
            {rubroHubs.map((h) => (
              <Link key={h.path} to={`/casos-de-exito/${h.path}`} className="rounded-full bg-[#26251E]/[0.06] px-4 py-2 text-[14px] text-[#26251E] transition-colors hover:bg-[#26251E]/[0.12]">
                {h.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="border-t border-[#26251E]/[0.08] py-16 md:py-24">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <h2 className="mb-12 max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
            Todos los proyectos.
            <span className="text-[#26251E]/50"> Primero los que tienen resultados medidos. Abre cualquiera para ver qué problema tenía el cliente y cómo lo resolvimos.</span>
          </h2>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8">
            {stories.map((p) => <PortfolioCard key={p.id} project={p} caseHref={caseHref} showDescription />)}
          </div>
        </div>
      </section>

      <ProjectCta location="casos_cierre" context="sus casos de éxito" />
    </div>
  );
};
