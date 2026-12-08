import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { caseResults } from '../mockData';

const STL = caseResults.find((r) => r.portfolioId === 9);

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

// Fondo de los paneles: "Valle de México" (1877), José María Velasco, Museo Nacional de Arte (MUNAL), dominio
// público (Wikimedia Commons). Colores suavizados para que no compita con las capturas.
export const ART_SRC = '/arte/velasco-valle-de-mexico.webp';
export const ART_SRC_SMALL = '/arte/velasco-valle-de-mexico-1000.webp';

export const ArtPanel = ({ children, position = 'center', className = '' }) => (
  <div className={`relative overflow-hidden rounded-[4px] bg-[#DCD8CC] ${className}`}>
    <img
      src={ART_SRC}
      srcSet={`${ART_SRC_SMALL} 1000w, ${ART_SRC} 2000w`}
      sizes="(min-width: 1024px) 1300px, 100vw"
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition: position }}
    />
    <div className="relative">{children}</div>
  </div>
);

export const HeroSection = () => {
  const { currentLanguage, t } = useLanguage();
  const en = currentLanguage === 'en';

  return (
    <section id="inicio" className="bg-[#F7F7F4] text-[#26251E]">
      <div className="mx-auto max-w-[1300px] px-5 pb-16 pt-[112px] sm:px-8 md:pb-24 md:pt-[136px]">
        <h1 className="max-w-[640px] text-[30px] font-normal leading-[1.25] tracking-[-0.02em] sm:text-[38px]">
          {t('hero.title')}.
          <span className="text-[#26251E]/50"> {en ? 'Design, development and automation by one team.' : 'Diseño, desarrollo y automatización con un solo equipo.'}</span>
        </h1>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to="/contacto" className="inline-flex items-center rounded-full bg-[#26251E] px-5 py-2.5 text-[15px] text-[#F7F7F4] transition-colors hover:bg-black">
            {en ? 'Get a quote' : 'Pedir presupuesto'}
          </Link>
          <Link to="/casos-de-exito" className="inline-flex items-center gap-1.5 rounded-full bg-[#26251E]/[0.07] px-5 py-2.5 text-[15px] text-[#26251E] transition-colors hover:bg-[#26251E]/[0.12]">
            {en ? 'See our work' : 'Ver proyectos'} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Trabajo real sobre la pintura: la web de un cliente y, encima, la tienda de otro */}
        <ArtPanel className="mt-12" position="50% 35%">
          <div className="px-4 pt-10 sm:px-12 sm:pt-16 lg:px-24 lg:pt-20">
            <div className="relative mx-auto max-w-[980px]">
              <BrowserWindow host="stlgoldlandscaping.com" src="/portfolio/stl-gold-landscaping.webp" alt="Web de STL Gold Landscaping, empresa de paisajismo en Estados Unidos" eager className="rounded-b-none border-b-0" />
              <div className="absolute bottom-[10%] right-[-5%] hidden w-[40%] md:block">
                <BrowserWindow host="regalaalgosrl.com" src="/portfolio/regala-algo-srl.webp" alt="Tienda online de Regala Algo, Argentina" />
              </div>
              {/* Resultado real del cliente (caso STL Gold en mockData) */}
              {STL && (
                <div className="absolute left-[-4%] top-[22%] hidden w-[250px] rounded-[8px] border border-[#26251E]/10 bg-white p-4 text-[#26251E] shadow-[0_16px_40px_-16px_rgba(38,37,30,0.4)] md:block">
                  <p className="text-[12px] text-[#26251E]/50">STL Gold Landscaping · EE. UU.</p>
                  <p className="mt-1.5 text-[22px] leading-none tracking-[-0.01em]">{STL.metric}</p>
                  <p className="mt-1 text-[13px] text-[#26251E]/60">{STL.metricLabel}</p>
                  <div className="mt-3 border-t border-[#26251E]/[0.08] pt-2.5 text-[13px]">{STL.details[0]}</div>
                </div>
              )}
            </div>
          </div>
        </ArtPanel>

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
