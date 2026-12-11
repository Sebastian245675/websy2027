import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { StaticHtml } from './StaticHtml';
import { HOME, PLANS, HOME_LD, PLANS_LD } from './fragments';

// Inicio: página principal para toda Argentina (decisión de Agustín, dic-2026). Recibe por 301 las
// páginas de países, ciudades y Salta (deploy/websysrl-redirects.conf).
export const RedesignHome = () => (
  <>
    <SEOHead
      title="Diseño y desarrollo de páginas web en Argentina | Websy"
      description="Páginas web, tiendas online y sistemas para negocios de toda Argentina, desde Salta. Listas en 3 a 7 días, con precio fijo. También en Colombia, México, Perú y EE. UU."
      url="https://www.websysrl.com/"
      jsonLd={HOME_LD}
    />
    <StaticHtml html={HOME} behaviors />
  </>
);

// Planes: mismo título que antes para no mover el posicionamiento; la descripción se ajusta a precios solo en USD.
export const RedesignPlans = () => (
  <>
    <SEOHead
      title="Inversión: planes y precios de desarrollo web | Websy"
      description="Precios de páginas web, tiendas online y sistemas de gestión con Websy: precio fijo en dólares, pago en 3 partes y ejemplos reales."
      url="https://www.websysrl.com/planes"
      jsonLd={PLANS_LD}
    />
    <StaticHtml html={PLANS} behaviors />
  </>
);
