import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { StaticHtml } from './StaticHtml';
import { HEADER, FOOTER, WA_FLOAT } from './fragments';

const ACTIVE = [
  ['/planes', '/planes'],
  ['/casos-de-exito', '/casos-de-exito'],
  ['/quienes-somos', '/quienes-somos'],
  ['/blog', '/blog'],
  ['/contacto', '/contacto'],
];

// Cabecera del rediseño: menú de servicios, links y botón de WhatsApp. El wrapper usa display:contents
// para que la cabecera quede fija arriba al desplazarse (position: sticky).
export const RedesignHeader = () => {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    // Un solo oyente en el contenedor: sigue andando aunque la cabecera se vuelva a dibujar al cambiar de página
    const setOpen = (open) => {
      const top = root.querySelector('#top');
      const burger = root.querySelector('.burger');
      if (top) top.classList.toggle('open', open);
      if (burger) {
        burger.textContent = open ? '✕' : '☰';
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      }
      document.documentElement.classList.toggle('menu-open', open);
    };
    const onClick = (e) => {
      const top = root.querySelector('#top');
      if (!top) return;
      if (e.target.closest('.burger')) {
        e.preventDefault();
        setOpen(!top.classList.contains('open'));
        return;
      }
      // Tocar cualquier enlace del menú lo cierra, aunque sea la misma página
      if (e.target.closest('.menu a') && top.classList.contains('open')) setOpen(false);
    };
    root.addEventListener('click', onClick);
    return () => {
      root.removeEventListener('click', onClick);
      document.documentElement.classList.remove('menu-open');
    };
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const top = root.querySelector('#top');
    if (top) top.classList.remove('open');
    const burger = root.querySelector('.burger');
    if (burger) { burger.textContent = '☰'; burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú'); }
    document.documentElement.classList.remove('menu-open');
    root.querySelectorAll('.menu > a').forEach((a) => {
      const href = a.getAttribute('href');
      const on = ACTIVE.some(([prefix, link]) => href === link && pathname.startsWith(prefix));
      a.classList.toggle('act', on);
    });
  }, [pathname]);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <StaticHtml html={HEADER} style={{ display: 'contents' }} />
    </div>
  );
};

export const RedesignFooter = () => (
  <>
    <StaticHtml html={FOOTER} />
    <StaticHtml html={WA_FLOAT} style={{ display: 'contents' }} />
  </>
);
