import React from 'react';
import { Link } from 'react-router-dom';
import { getPostBySlug } from '../blogData';

// Guías más consultadas, enlazadas desde la home: son los posts que ya están entre las posiciones 6 y 12 de
// Google (Search Console, octubre de 2026). El enlace desde la página con más autoridad del sitio es lo que
// más ayuda a empujarlos al top 3. Actualizar la lista con los datos de Search Console.
const GUIDES = [
  'cuanto-cuesta-desarrollar-una-app-movil-argentina-latam',
  'cuanto-cuesta-pagina-web-argentina-2026',
  'stripe-vs-mercadopago-cual-pasarela-pagos-elegir-ecommerce',
  'publicar-app-app-store-google-play-guia-paso-a-paso',
  'como-monetizar-una-app-movil-suscripciones-anuncios-in-app-purchases',
  'automatizacion-whatsapp-negocios-guia-completa',
];

export const HomeGuides = () => {
  const posts = GUIDES.map(getPostBySlug).filter(Boolean);
  return (
    <section className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28" aria-labelledby="guias-titulo">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
                <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="guias-titulo" className="max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
            Antes de contratar.
            <span className="text-[#26251E]/50"> Las guías que más consultan nuestros clientes.</span>
          </h2>
          <Link to="/blog" className="shrink-0 text-[15px] text-[#1F4B46] hover:underline hover:underline-offset-4">
            Ver todo el blog →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex flex-col rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-6 transition-colors duration-200 hover:bg-[#E8E7E1] md:p-7">
              <h3 className="text-[17px] font-medium leading-snug">{p.title}</h3>
              {p.seoDescription && <p className="mt-2 text-[15px] text-[#26251E]/60 leading-relaxed line-clamp-3">{p.seoDescription}</p>}
              <span className="mt-auto pt-6 text-[14px] text-[#1F4B46] group-hover:underline group-hover:underline-offset-4">
                Leer la guía →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
