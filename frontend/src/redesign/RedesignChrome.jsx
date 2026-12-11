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
    const top = root.querySelector('#top');
    const burger = root.querySelector('.burger');
    const toggle = () => top && top.classList.toggle('open');
    if (burger) burger.addEventListener('click', toggle);
    return () => { if (burger) burger.removeEventListener('click', toggle); };
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const top = root.querySelector('#top');
    if (top) top.classList.remove('open');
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
