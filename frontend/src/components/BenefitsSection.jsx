import React from 'react';
import { Link } from 'react-router-dom';

// Servicios del inicio, sobrios (referencia: cursor.com): título con la segunda frase en gris y una grilla de
// paneles planos con el nombre, una línea de qué incluye y el enlace. Apps no se destaca (la investigación de
// competencia de dic-2026 la dejó afuera).
const SERVICES = [
  { title: 'Páginas web', text: 'Webs y landing pages rápidas, pensadas para que cada visita termine en una consulta.', to: '/servicios/desarrollo-web' },
  { title: 'Tiendas online', text: 'Catálogo, pagos, envíos y un panel para manejar stock y pedidos sin ayuda.', to: '/servicios/ecommerce' },
  { title: 'Sistemas a medida', text: 'CRM, ERP y gestión de sucursales: toda la operación de la empresa en un solo lugar.', to: '/servicios/sistemas-gestion' },
  { title: 'Automatización con IA', text: 'WhatsApp, ventas y administración que se resuelven solas, con control humano.', to: '/servicios/automatizaciones-ia' },
  { title: 'SEO y Google', text: 'Que te encuentren primero cuando buscan lo que vendes en tu ciudad o en tu país.', to: '/servicios/seo-marketing' },
  { title: 'Auditoría gratuita', text: 'Revisamos tu web actual y te enviamos tres mejoras concretas por WhatsApp.', to: '/auditoria-gratis' },
];

export const BenefitsSection = () => (
  <section id="beneficios" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
      <h2 className="max-w-[760px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
        Un solo equipo para todo lo digital.
        <span className="text-[#26251E]/50"> Diseño, desarrollo, sistemas y automatización con un responsable, un precio cerrado y un plazo por escrito.</span>
      </h2>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ title, text, to }) => (
          <Link key={to} to={to} className="group flex flex-col rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-6 transition-colors duration-200 hover:bg-[#E8E7E1] md:p-7">
            <h3 className="text-[17px] font-medium">{title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#26251E]/60">{text}</p>
            <span className="mt-6 text-[14px] text-[#1F4B46] group-hover:underline group-hover:underline-offset-4">Ver más →</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
