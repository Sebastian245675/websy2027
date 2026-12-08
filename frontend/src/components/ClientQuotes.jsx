import React from 'react';
import { testimonials } from '../testimonials';

// Testimonios reales (historia destacada "clientes" del Instagram de Websy), en el estilo sobrio de cursor.com:
// la cita y debajo el nombre, el rol y la empresa. Solo los confirmados (el de Ascenta está a confirmar).
const QUOTES = [
  { id: 2, line: 'Dueño de Covenant, materiales eléctricos' },
  { id: 3, line: 'Regala Algo, tienda online' },
  { id: 1, line: 'M Logística y Distribución' },
];

export const ClientQuotes = () => (
  <section aria-labelledby="testimonios-titulo" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
    <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
      <h2 id="testimonios-titulo" className="max-w-[720px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
        Lo que dicen nuestros clientes.
        <span className="text-[#26251E]/50"> Testimonios reales, con nombre y empresa.</span>
      </h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {QUOTES.map(({ id, line }) => {
          const t = testimonials[id];
          if (!t || !t.quote) return null;
          return (
            <figure key={id} className="flex flex-col justify-between rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-7 md:p-8">
              <blockquote className="text-[17px] leading-[1.55] text-[#26251E]">“{t.quote}”</blockquote>
              <figcaption className="mt-8 text-[14px]">
                <span className="block text-[#26251E]">{t.name}</span>
                <span className="block text-[#26251E]/55">{line}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  </section>
);
