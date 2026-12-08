import React from 'react';
import { Link } from 'react-router-dom';
import { ArtPanel, BrowserWindow } from './HeroSection';
import { DashboardMock, SearchMock, WhatsAppMock } from './ProductMocks';

// Servicios del inicio con la estructura de cursor.com: una fila por servicio, con lo visual sobre la pintura y el
// texto al lado. Webs y tiendas muestran trabajo real de clientes; sistemas, WhatsApp y Google, maquetas de cómo
// se vería para el visitante ("Tu empresa", datos de ejemplo). Apps no se destaca (investigación de dic-2026).
const FEATURES = [
  {
    title: 'Páginas web que convierten visitas en consultas',
    text: 'Rápidas, claras y preparadas para Google, con WhatsApp y formularios conectados desde el primer día. Como la de LM & Asociados, abogados penalistas en Bogotá.',
    to: '/servicios/desarrollo-web',
    link: 'Ver páginas web',
    visual: <BrowserWindow host="abogadopenalistacol.com" src="/portfolio/lm-asociados-abogados-penalistas.webp" alt="Web de LM & Asociados, abogados penalistas en Bogotá" className="rounded-b-none border-b-0" />,
    bleed: true,
    position: '15% 60%',
  },
  {
    title: 'Tiendas online que venden mientras duermes',
    text: 'Catálogo, pagos con tarjeta y en cuotas, envíos y un panel propio para controlar stock y pedidos sin depender de nadie.',
    to: '/servicios/ecommerce',
    link: 'Ver tiendas online',
    visual: <BrowserWindow host="visfum.com" src="/portfolio/visfum-perfumeria.webp" alt="Tienda online de VISFUM perfumería" className="rounded-b-none border-b-0" />,
    bleed: true,
    position: '85% 40%',
  },
  {
    title: 'Toda tu empresa en un solo panel',
    text: 'Ventas, stock, caja, clientes y sucursales en tiempo real, desde la compu o el celular. Dejas las planillas y ves cómo va el negocio en un vistazo.',
    to: '/servicios/sistemas-gestion',
    link: 'Ver sistemas a medida',
    visual: <DashboardMock />,
    position: '55% 85%',
  },
  {
    title: 'Un asistente que atiende tu WhatsApp las 24 horas',
    text: 'Responde consultas, agenda turnos y toma pedidos a cualquier hora, y te pasa la conversación cuando hace falta una persona. Nadie queda sin respuesta un domingo a la noche.',
    to: '/servicios/automatizaciones-ia',
    link: 'Ver automatización con IA',
    visual: <WhatsAppMock />,
    position: '30% 20%',
  },
  {
    title: 'Que te encuentren primero en Google',
    text: 'Trabajamos tu web y tu ficha de Google para que aparezcas cuando buscan lo que vendes en tu ciudad, con contenido que responde lo que tus clientes preguntan.',
    to: '/servicios/seo-marketing',
    link: 'Ver SEO y Google',
    visual: <SearchMock />,
    position: '75% 70%',
  },
];

export const BenefitsSection = () => (
  <section id="beneficios" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
      <h2 className="max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
        Lo que hacemos.
        <span className="text-[#26251E]/50"> Webs, tiendas, sistemas y automatización con un responsable, un precio cerrado y un plazo por escrito.</span>
      </h2>

      <div className="mt-12 space-y-4">
        {FEATURES.map((f, i) => (
          <div key={f.to} className={`grid items-stretch overflow-hidden rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] ${i % 2 ? 'lg:grid-cols-[1fr_1.45fr]' : 'lg:grid-cols-[1.45fr_1fr]'}`}>
            <ArtPanel position={f.position} className={`rounded-none ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className={f.bleed ? 'px-6 pt-10 sm:px-12 sm:pt-14 lg:px-14 lg:pt-16' : 'px-4 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16'}>
                {f.visual}
              </div>
            </ArtPanel>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <h3 className="text-[22px] font-normal leading-[1.3] tracking-[-0.01em]">{f.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#26251E]/60">{f.text}</p>
              <Link to={f.to} className="mt-6 inline-block text-[15px] text-[#1F4B46] hover:underline hover:underline-offset-4">{f.link} →</Link>
            </div>
          </div>
        ))}
      </div>

      <Link to="/auditoria-gratis" className="group mt-4 flex flex-col gap-2 rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-6 transition-colors hover:bg-[#E8E7E1] sm:flex-row sm:items-center sm:justify-between md:p-7">
        <span>
          <span className="block text-[17px] font-medium">¿Ya tienes web? Te la revisamos gratis.</span>
          <span className="block text-[15px] text-[#26251E]/60">Te enviamos por WhatsApp tres mejoras concretas para que te traiga más consultas.</span>
        </span>
        <span className="shrink-0 text-[15px] text-[#1F4B46] group-hover:underline group-hover:underline-offset-4">Pedir auditoría gratuita →</span>
      </Link>
    </div>
  </section>
);
