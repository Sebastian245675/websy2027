import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ClipboardCheck, Database, Monitor, Bot, ShoppingCart, TrendingUp } from 'lucide-react';

// Servicios del inicio con la guía de diciembre 2026: panel negro redondeado sobre fondo blanco, título
// en mayúsculas y tarjetas finas. Apps no se destaca (la investigación de competencia la dejó afuera).
const SERVICES = [
  { icon: Monitor, title: 'Páginas web', text: 'Webs y landing pages rápidas, pensadas para que cada visita termine en consulta.', to: '/servicios/desarrollo-web' },
  { icon: ShoppingCart, title: 'Tiendas online', text: 'Catálogo, pagos, envíos y un panel para manejar stock y pedidos sin ayuda.', to: '/servicios/ecommerce' },
  { icon: Database, title: 'Sistemas a medida', text: 'CRM, ERP y gestión de sucursales: toda la operación en un solo lugar.', to: '/servicios/sistemas-gestion' },
  { icon: Bot, title: 'Automatización con IA', text: 'WhatsApp, ventas y administración que trabajan solas, con control humano.', to: '/servicios/automatizaciones-ia' },
  { icon: TrendingUp, title: 'SEO y Google', text: 'Que te encuentren primero cuando buscan lo que vendes en tu ciudad o país.', to: '/servicios/seo-marketing' },
  { icon: ClipboardCheck, title: 'Auditoría gratuita', text: 'Revisamos tu web actual y te mandamos 3 mejoras concretas por WhatsApp.', to: '/auditoria-gratis' },
];

export const BenefitsSection = () => (
  <section id="beneficios" className="bg-white px-3 py-10 sm:px-5 md:py-16">
    <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#0B1210] px-5 py-16 text-white sm:px-10 md:rounded-[36px] md:py-24 lg:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(217,251,6,0.12),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,70,0.7),transparent)]" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#D9FB06]">Servicios</p>
          <h2 className="mt-4 text-4xl font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-6xl">
            Todo lo digital de tu empresa, <span className="text-white/45">con un solo equipo</span>
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-white/60">
          Diseño, desarrollo, sistemas y automatización bajo el mismo techo: un solo responsable, un solo precio cerrado y un plazo por escrito.
        </p>
      </div>

      <div className="relative mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
        {SERVICES.map(({ icon: Icon, title, text, to }, i) => (
          <Link key={to} to={to} className="group relative flex flex-col bg-[#0B1210] p-7 transition-colors duration-300 hover:bg-[#12211E] md:p-8">
            <div className="flex items-start justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#D9FB06] transition-colors duration-300 group-hover:border-[#D9FB06] group-hover:bg-[#D9FB06] group-hover:text-[#0B1210]">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-white/30">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-8 text-xl font-bold uppercase tracking-tight">{title}</h3>
            <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-white/55">{text}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/70 transition-colors group-hover:text-[#D9FB06]">
              Ver más <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="relative mt-10 flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <div>
          <p className="text-lg font-bold md:text-xl">¿Quieres resultados como los de nuestros clientes?</p>
          <p className="mt-1 text-sm text-white/55">
            Cuéntanos qué necesitas y te enviamos una propuesta con precio cerrado. <Link to="/quienes-somos" className="font-semibold text-white underline decoration-[#D9FB06] decoration-2 underline-offset-4 hover:text-[#D9FB06]">Conoce al equipo</Link>
          </p>
        </div>
        <Link to="/contacto" className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D9FB06] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B1210] transition-colors hover:bg-white">
          Pedir presupuesto <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  </section>
);
