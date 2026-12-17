import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { StaticHtml } from './StaticHtml';
import { RedesignNotFound } from './RedesignCases';
import { HOME, PLANS, HOME_LD, PLANS_LD, SERVICES, ABOUT, CONTACT } from './fragments';
import { saveLead } from '../lib/api';
import { trackFormSubmit, trackFormError } from '../lib/tracking';
import './redesign-extra.css';

const SITE_URL = 'https://www.websysrl.com';

// Inicio: página principal para toda Argentina (decisión de Agustín, dic-2026). Recibe por 301 las
// páginas de países, ciudades y Salta (deploy/websysrl-redirects.conf).
export const RedesignHome = () => (
  <>
    <SEOHead
      title="Websy | Páginas web y automatizaciones en Argentina"
      description="Páginas web, tiendas online y sistemas para negocios de toda Argentina, desde Salta. Listas en 3 a 7 días, con precio fijo. También en Colombia, México, Perú y EE. UU."
      url={`${SITE_URL}/`}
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
      url={`${SITE_URL}/planes`}
      jsonLd={PLANS_LD}
    />
    <StaticHtml html={PLANS} behaviors />
  </>
);

// Título para Google de algunas páginas de servicio (Search Console, 12-dic-2026). Va aparte de la maqueta para que
// no se pierda al volver a exportarla; el contenido visible no cambia.
// - seo-marketing recibe por 301 /argentina/seo, /colombia/seo y /mexico/seo, que aparecían por "agencia seo" y sus
//   variantes (unas 600 impresiones en 3 meses).
// - desarrollo-web: "desarrollo web para empresas" y "empresa de desarrollo web".
const SEO_TITLES = {
  'seo-marketing': 'Agencia SEO: posicionamiento en Google para pymes | Websy',
  'desarrollo-web': 'Desarrollo web para empresas desde USD 400 | Websy',
};

// Servicios: las 6 páginas del rediseño, con los planes y precios del manual
export const RedesignService = () => {
  const { slug } = useParams();
  const page = SERVICES[slug];
  if (!page) return <RedesignNotFound />;
  return (
    <>
      <SEOHead title={SEO_TITLES[slug] || page.title} description={page.description} url={`${SITE_URL}/servicios/${slug}`} jsonLd={page.ld} />
      <StaticHtml html={page.html} behaviors />
    </>
  );
};

export const RedesignAbout = () => (
  <>
    <SEOHead title={ABOUT.title} description={ABOUT.description} url={`${SITE_URL}/quienes-somos`} jsonLd={ABOUT.ld} />
    <StaticHtml html={ABOUT.html} behaviors />
  </>
);

// Formulario corto de contacto: entra al panel (/panel) como consulta de "contacto"
const NEEDS = ['Página web', 'Tienda online', 'Sistema de gestión', 'Asistente de WhatsApp con IA', 'Otra cosa'];

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', phone: '', need: '', message: '' });
  const [state, setState] = useState('idle');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      await saveLead({
        name: form.name,
        phone: form.phone,
        email: '',
        projectType: form.need,
        source: 'contacto',
        message: [`Necesita: ${form.need}`, form.message && `Detalle: ${form.message}`, `Página: ${window.location.pathname}`].filter(Boolean).join('\n'),
      });
      trackFormSubmit('contacto');
      setState('ok');
      setForm({ name: '', phone: '', need: '', message: '' });
    } catch (err) {
      trackFormError('contacto');
      setState('error');
    }
  };
  return (
    <section className="sec on-cream" id="formulario"><div className="w narrow">
      <div className="card">
        <h3 style={{ fontSize: 24, textTransform: 'uppercase' }}>¿Preferís que te escribamos nosotros?</h3>
        <p style={{ marginTop: 10 }}>Dejanos tu WhatsApp y qué necesitás. Te escribimos en el día.</p>
        <form className="lform" onSubmit={submit}>
          <label>Nombre<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label>WhatsApp (con código de área)<input required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="Ej.: 387 555 1234" /></label>
          <label>Qué necesitás
            <select required value={form.need} onChange={set('need')}>
              <option value="" disabled>Elegí una opción</option>
              {NEEDS.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label>Contanos un poco más (opcional)<textarea rows={3} value={form.message} onChange={set('message')} /></label>
          <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Enviando…' : 'Enviar'}</button>
          {state === 'ok' && <p className="ok" role="status">¡Listo! Te escribimos en el día por WhatsApp.</p>}
          {state === 'error' && <p className="err" role="alert">No se pudo enviar. Escribinos directo por WhatsApp al +54 9 388 484-6695.</p>}
        </form>
      </div>
    </div></section>
  );
};

export const RedesignContact = () => {
  // El formulario va antes de las preguntas frecuentes, después de los datos de Websy
  const cut = CONTACT.html.indexOf('<section class="sec"><div class="w narrow">');
  const top = cut > 0 ? CONTACT.html.slice(0, cut) : CONTACT.html;
  const bottom = cut > 0 ? CONTACT.html.slice(cut) : '';
  return (
    <>
      <SEOHead title={CONTACT.title} description={CONTACT.description} url={`${SITE_URL}/contacto`} jsonLd={CONTACT.ld} />
      <StaticHtml html={top} behaviors />
      <div className="wz"><ContactForm /></div>
      {bottom && <StaticHtml html={bottom} behaviors />}
    </>
  );
};
