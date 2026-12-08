import React from 'react';
import { Link } from 'react-router-dom';
import { RUBROS } from '../siteConfig';

// Página de ejemplos de cada rubro (rubroHubs en caseStudies.js). Se escribe acá en vez de importar
// caseStudies para no sumar ese módulo al inicio.
const HUB = '/casos-de-exito/';
const RUBRO_LINKS = {
  Inmobiliarias: `${HUB}paginas-web-para-inmobiliarias`,
  'Estudios jurídicos': `${HUB}paginas-web-para-abogados`,
  Logística: `${HUB}paginas-web-para-empresas`,
  Perfumería: `${HUB}ejemplos-de-tiendas-online`,
  'Seguridad industrial': `${HUB}paginas-web-para-empresas`,
  Veterinaria: `${HUB}ejemplos-de-tiendas-online`,
  Farmacias: `${HUB}ejemplos-de-sistemas-de-gestion-a-medida`,
  Mueblería: `${HUB}ejemplos-de-tiendas-online`,
};

// Franja "Portafolio por rubro": rubros reales trabajados, cada uno enlazado a sus ejemplos.
export const RubrosStrip = () => (
  <section aria-labelledby="rubros-title" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-10 md:py-12">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-baseline gap-4 lg:gap-10">
      <h2 id="rubros-title" className="shrink-0 text-[14px] font-normal text-[#26251E]/55">
        Rubros en los que ya trabajamos
      </h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {RUBROS.map((rubro) => (
          <li key={rubro}>
            {RUBRO_LINKS[rubro] ? (
              <Link to={RUBRO_LINKS[rubro]} className="block text-[15px] text-[#26251E]/80 transition-colors hover:text-[#26251E] hover:underline hover:underline-offset-4">
                {rubro}
              </Link>
            ) : (
              <span className="block text-[15px] text-[#26251E]/80">{rubro}</span>
            )}
          </li>
        ))}
        <li>
          <Link to="/blog/pagina-web-para-hoteles-posadas-alojamientos-reservas-online" className="block text-[15px] text-[#26251E]/80 transition-colors hover:text-[#26251E] hover:underline hover:underline-offset-4">
            Hoteles y turismo
          </Link>
        </li>
      </ul>
    </div>
  </section>
);
