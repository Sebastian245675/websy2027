import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

// Héroe sobrio (referencia: cursor.com, pedido del 7-dic-2026): título contenido en peso normal, dos botones
// en píldora y una captura real de la web de un cliente en una ventana simple, sobre un panel plano.
// Sin brillos, sin mayúsculas gigantes y sin animaciones.

export const BrowserWindow = ({ host, src, alt, eager = false, className = '' }) => (
  <div className={`overflow-hidden rounded-[10px] border border-[#26251E]/10 bg-white shadow-[0_1px_2px_rgba(38,37,30,0.06),0_12px_32px_-12px_rgba(38,37,30,0.18)] ${className}`}>
    <div className="relative flex h-9 items-center border-b border-[#26251E]/[0.08] bg-[#F7F7F4] px-3.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" /><span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" /><span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" />
      </span>
      <span className="absolute left-1/2 -translate-x-1/2 truncate text-[12px] text-[#26251E]/55">{host}</span>
    </div>
    <img src={src} alt={alt} width="1200" height="750" loading={eager ? 'eager' : 'lazy'} decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
  </div>
);

const CLIENTS = ['STL Gold Landscaping', 'Regala Algo', 'R. Repuestos 24/7', 'Covenant', 'LM & Asociados', 'ABO Colombia', 'M Logística'];

export const HeroSection = () => {
  const { currentLanguage, t } = useLanguage();
  const en = currentLanguage === 'en';

  return (
    <section id="inicio" className="bg-[#F7F7F4] text-[#26251E]">
      <div className="mx-auto max-w-[1300px] px-5 pb-16 pt-[150px] sm:px-8 md:pb-24 md:pt-[178px]">
        <h1 className="max-w-[760px] text-[32px] font-normal leading-[1.2] tracking-[-0.02em] sm:text-[44px]">
          {t('hero.title')}.
          <span className="block text-[#26251E]/50">{en ? 'Websites, online stores and business systems, built by one team.' : 'Páginas web, tiendas online y sistemas, hechos por un solo equipo.'}</span>
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/contacto" className="inline-flex items-center rounded-full bg-[#26251E] px-6 py-3 text-[15px] text-[#F7F7F4] transition-colors hover:bg-black">
            {en ? 'Get a quote' : 'Pedir presupuesto'}
          </Link>
          <Link to="/casos-de-exito" className="inline-flex items-center gap-1.5 rounded-full bg-[#26251E]/[0.07] px-6 py-3 text-[15px] text-[#26251E] transition-colors hover:bg-[#26251E]/[0.12]">
            {en ? 'See our work' : 'Ver proyectos'} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Trabajo real: la web de un cliente y, encima, la tienda de otro */}
        <div className="relative mt-14 overflow-hidden rounded-[4px] border border-[#26251E]/[0.08] bg-[#EDECE6] px-4 pt-8 sm:px-10 sm:pt-12 lg:px-20 lg:pt-16">
          <div className="relative mx-auto max-w-[1000px]">
            <BrowserWindow host="stlgoldlandscaping.com" src="/portfolio/stl-gold-landscaping.webp" alt="Web de STL Gold Landscaping, empresa de paisajismo en Estados Unidos" eager className="rounded-b-none border-b-0" />
            <div className="absolute bottom-[8%] right-[-3%] hidden w-[40%] md:block">
              <BrowserWindow host="regalaalgosrl.com" src="/portfolio/regala-algo-srl.webp" alt="Tienda online de Regala Algo, Argentina" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-baseline md:gap-10">
          <p className="shrink-0 text-[14px] text-[#26251E]/55">{en ? 'Some of the businesses we work with' : 'Algunas empresas con las que trabajamos'}</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-medium text-[#26251E]/70">
            {CLIENTS.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};
