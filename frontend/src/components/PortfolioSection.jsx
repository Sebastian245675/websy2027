import React from 'react';
import { Link } from 'react-router-dom';
import { portfolio } from '../mockData';
import { PortfolioCard, isDemo, orderPortfolio } from './PortfolioGrid';

// Portafolio del inicio: los 6 proyectos más fuertes (con resultado medido primero, sin demos), cada uno con la
// captura real de su web, y el enlace a todos los casos.
// En el inicio solo los que tienen captura de su web (un panel sin imagen se ve vacío); en /casos-de-exito están todos
const featured = orderPortfolio(portfolio.filter((p) => !isDemo(p) && p.image)).slice(0, 6);

export const PortfolioSection = () => (
  <section id="portfolio" className="bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
          Proyectos publicados.
          <span className="text-[#26251E]/50"> Webs, tiendas y sistemas para empresas de Argentina, Colombia, México y Estados Unidos. Cada uno con nombre real: entra y compruébalo.</span>
        </h2>
        <Link to="/casos-de-exito" className="shrink-0 text-[15px] text-[#1F4B46] hover:underline hover:underline-offset-4">
          Ver los {portfolio.length} proyectos →
        </Link>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8">
        {featured.map((p) => <PortfolioCard key={p.id} project={p} />)}
      </div>
    </div>
  </section>
);
