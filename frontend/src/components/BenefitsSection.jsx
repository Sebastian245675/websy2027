import React from 'react';
import { Link } from 'react-router-dom';
import { ArtPanel, BrowserWindow } from './HeroSection';

// Servicios del inicio con la estructura de cursor.com (pedido del 7-dic-2026): una fila por servicio, con la
// captura real de un cliente sobre la pintura a la izquierda y el texto a la derecha. Debajo, el resto de los
// servicios en paneles chicos. Apps no se destaca (la investigación de competencia de dic-2026 la dejó afuera).
const FEATURES = [
  {
    title: 'Páginas web que convierten visitas en consultas',
    text: 'Rápidas, claras y preparadas para Google, con WhatsApp y formularios conectados desde el primer día.',
    to: '/servicios/desarrollo-web',
    link: 'Ver páginas web',
    shot: { host: 'abogadopenalistacol.com', src: '/portfolio/lm-asociados-abogados-penalistas.webp', alt: 'Web de LM & Asociados, abogados penalistas en Bogotá' },
    position: '15% 60%',
  },
  {
    title: 'Tiendas online que se manejan solas',
    text: 'Catálogo, pagos, envíos y un panel propio para controlar stock y pedidos sin depender de nadie.',
    to: '/servicios/ecommerce',
    link: 'Ver tiendas online',
    shot: { host: 'visfum.com', src: '/portfolio/visfum-perfumeria.webp', alt: 'Tienda online de VISFUM perfumería' },
    position: '85% 40%',
  },
  {
    title: 'Sistemas y plataformas a medida',
    text: 'CRM, ERP, gestión de sucursales y plataformas como la de CasaMax: toda la operación de la empresa en un solo lugar.',
    to: '/servicios/sistemas-gestion',
    link: 'Ver sistemas a medida',
    shot: { host: 'inmobiliariacasamax.com', src: '/portfolio/casamax-inmobiliaria.webp', alt: 'Plataforma inmobiliaria de CasaMax' },
    position: '55% 85%',
  },
];

const MORE = [
  { title: 'Automatización con IA', text: 'WhatsApp, ventas y administración que se resuelven solas, con control humano.', to: '/servicios/automatizaciones-ia' },
  { title: 'SEO y Google', text: 'Que te encuentren primero cuando buscan lo que vendes en tu ciudad o en tu país.', to: '/servicios/seo-marketing' },
  { title: 'Auditoría gratuita', text: 'Revisamos tu web actual y te enviamos tres mejoras concretas por WhatsApp.', to: '/auditoria-gratis' },
];

export const BenefitsSection = () => (
  <section id="beneficios" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
      <h2 className="max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
        Lo que hacemos.
        <span className="text-[#26251E]/50"> Diseño, desarrollo, sistemas y automatización con un responsable, un precio cerrado y un plazo por escrito.</span>
      </h2>

      <div className="mt-12 space-y-4">
        {FEATURES.map((f) => (
          <div key={f.to} className="grid items-center overflow-hidden rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] lg:grid-cols-[1.45fr_1fr]">
            <ArtPanel position={f.position} className="rounded-none">
              <div className="px-6 pt-10 sm:px-12 sm:pt-14 lg:px-14 lg:pt-16">
                <BrowserWindow {...f.shot} className="rounded-b-none border-b-0" />
              </div>
            </ArtPanel>
            <div className="p-7 sm:p-10 lg:p-12">
              <h3 className="text-[22px] font-normal leading-[1.3] tracking-[-0.01em]">{f.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#26251E]/60">{f.text}</p>
              <Link to={f.to} className="mt-6 inline-block text-[15px] text-[#1F4B46] hover:underline hover:underline-offset-4">{f.link} →</Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {MORE.map(({ title, text, to }) => (
          <Link key={to} to={to} className="group flex flex-col rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-6 transition-colors duration-200 hover:bg-[#E8E7E1] md:p-7">
            <h3 className="text-[17px] font-medium">{title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#26251E]/60">{text}</p>
            <span className="mt-5 text-[14px] text-[#1F4B46] group-hover:underline group-hover:underline-offset-4">Ver más →</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
