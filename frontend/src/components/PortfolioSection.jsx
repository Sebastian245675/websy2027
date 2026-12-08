import React from 'react';
import { Link } from 'react-router-dom';
import { portfolio } from '../mockData';
import { GeistFont, PortfolioCard, isDemo, orderPortfolio } from './PortfolioGrid';

// Portafolio del inicio: los 6 proyectos más fuertes (con resultado medido primero, sin demos) en tarjetas
// grandes con la captura real de cada web, y el enlace a todos los casos.
const featured = orderPortfolio(portfolio.filter((p) => !isDemo(p))).slice(0, 6);

export const PortfolioSection = () => (
  <section id="portfolio" className="font-geist bg-white py-20 md:py-28">
    <GeistFont />
    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1F4B46]">Proyectos reales</p>
        <h2 className="mt-3 text-4xl font-black uppercase tracking-tight text-[#0B1210] md:text-6xl">Portfolio</h2>
        <p className="mt-5 text-base text-slate-600 md:text-lg">
          Webs, tiendas y sistemas para empresas de Argentina, Colombia, México y Estados Unidos. Cada proyecto tiene nombre real y está publicado: entra y compruébalo.
        </p>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-16">
        {featured.map((p) => <PortfolioCard key={p.id} project={p} />)}
      </div>

      <div className="mt-16 flex justify-center">
        <Link
          to="/casos-de-exito"
          className="inline-flex items-center gap-3 rounded-full bg-[#0B1210] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D9FB06] hover:text-[#0B1210]"
        >
          Ver los {portfolio.length} proyectos
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
        </Link>
      </div>
    </div>
  </section>
);
