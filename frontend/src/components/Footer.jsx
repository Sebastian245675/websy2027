import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { CONTACT, contactForPath, SOCIAL, whatsappUrl } from '../siteConfig';
import { countryPages } from '../countryPages';
import { cityPages } from '../cityPages';
import { saveCountry } from '../lib/geo';
import { isArgentinaView, withArgentina } from '../lib/argentinaView';

const COUNTRY_LINKS = countryPages.map(({ code, name, path }) => ({ code, name, path }));

// SVG icons inline
const icons = {
  Instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Facebook: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  TikTok: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.31-.75.42-1.24 1.25-1.33 2.1-.04.7.06 1.42.45 2.01.39.73 1.15 1.19 1.98 1.25 1.32.1 2.59-.88 2.89-2.1.02-.31.01-.62.01-.93V.02z" />
    </svg>
  ),
  LinkedIn: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

// Banderas simples en SVG: los emojis de banderas no se ven en Windows
const Flag = ({ code }) => {
  const box = { width: 24, height: 16, viewBox: '0 0 24 16', className: 'shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15', 'aria-hidden': true };
  if (code === 'AR') return <svg {...box}><rect width="24" height="16" fill="#74ACDF" /><rect y="5.33" width="24" height="5.34" fill="#fff" /><circle cx="12" cy="8" r="1.7" fill="#F6B40E" /></svg>;
  if (code === 'CO') return <svg {...box}><rect width="24" height="8" fill="#FCD116" /><rect y="8" width="24" height="4" fill="#003893" /><rect y="12" width="24" height="4" fill="#CE1126" /></svg>;
  if (code === 'MX') return <svg {...box}><rect width="8" height="16" fill="#006847" /><rect x="8" width="8" height="16" fill="#fff" /><rect x="16" width="8" height="16" fill="#CE1126" /><circle cx="12" cy="8" r="1.6" fill="#8C5A2B" /></svg>;
  if (code === 'US') return <svg {...box}><rect width="24" height="16" fill="#fff" />{[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={i * 1.23} width="24" height="1.23" fill="#B22234" />)}<rect width="10" height="8.6" fill="#3C3B6E" /></svg>;
  return null;
};

export const Footer = () => {
  const { t, currentLanguage } = useLanguage();
  const { pathname, search } = useLocation();
  const regionalContact = contactForPath(pathname);
  const currentYear = new Date().getFullYear();

  const regionalContent = pathname.startsWith('/colombia')
    ? {
        description: 'Diseño y desarrollo web, software y automatización para empresas de Colombia. Trabajo remoto, precios en COP y casos reales.',
        address: 'Sede administrativa: Salta, Argentina',
      }
    : pathname.startsWith('/mexico')
      ? {
          description: 'Diseño y desarrollo web, sistemas y automatización para empresas de México. Trabajo remoto, precios en MXN y un caso multisucursal real.',
          address: 'Sede administrativa: Salta, Argentina',
        }
      : pathname.startsWith('/estados-unidos')
        ? {
            description: currentLanguage === 'en'
              ? 'Bilingual websites and lead automation for businesses in the United States. Remote service in English and Spanish.'
              : 'Páginas web bilingües y automatización de consultas para negocios de Estados Unidos. Atención remota en español e inglés.',
            address: currentLanguage === 'en' ? 'Administrative office: Salta, Argentina' : 'Sede administrativa: Salta, Argentina',
          }
        : null;

  const siteLinks = [
    { name: t('footer.links.services'), to: '/servicios' },
    { name: t('footer.links.cases'), to: '/casos-de-exito' },
    { name: t('footer.links.investment'), to: '/planes' },
    { name: t('footer.links.about'), to: '/quienes-somos' },
    { name: t('footer.links.quote'), to: '/cotizador' },
    { name: t('footer.links.audit'), to: '/auditoria-gratis' },
    { name: t('footer.links.blog'), to: '/blog' },
    { name: t('footer.links.salta'), to: '/diseno-web-salta' },
    { name: t('footer.links.contact'), to: '/contacto' },
  ];


  // Versión Argentina: pie mínimo de un solo color, con los mismos apartados del menú de arriba
  if (isArgentinaView(pathname, search)) {
    const en = currentLanguage === 'en';
    const arLinks = [
      { name: t('nav.home'), to: '/argentina' },
      { name: en ? 'Products' : 'Productos', to: '/argentina#productos' },
      { name: t('nav.portfolio'), to: withArgentina('/casos-de-exito') },
      { name: 'Blog', to: withArgentina('/blog') },
      { name: t('nav.contact'), to: '/argentina#plan' },
    ];
    return (
      <footer className="bg-[#182A2C] text-white">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <div className="text-xl font-black uppercase tracking-tighter">Websy</div>
            <p className="mt-2 text-sm text-white/70 max-w-xs">
              {en ? 'Argentina · 100% online service' : 'Argentina · Atención 100 % en línea'} · {CONTACT.phoneDisplay}
            </p>
          </div>
          <nav aria-label={t('footer.sitemap')}>
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
              {arLinks.map((item) => (
                <li key={item.to}><Link to={item.to} className="text-white/80 hover:text-[#d9fb06] transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className="container mx-auto px-6 md:px-10 lg:px-14 py-5 text-[10px] uppercase font-black tracking-widest text-white/40">
            © {currentYear} {t('footer.copyright')} · <Link to="/politica-de-privacidad" className="hover:text-white">{t('footer.links.privacy')}</Link>
          </p>
        </div>
      </footer>
    );
  }

  // Pie negro con las banderas de los países (guía de diciembre 2026)
  const colTitle = 'mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white/40';
  const colLink = 'text-sm text-white/70 transition-colors hover:text-[#D9FB06]';

  return (
    <footer className="bg-[#0B1210] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <img src="/websy-logo.png" alt="" width="44" height="44" className="h-11 w-11 rounded-full object-contain" loading="lazy" />
              <span className="text-2xl font-black uppercase tracking-tight">Websy</span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-white/60">{regionalContent?.description || t('footer.description')}</p>
          </div>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-location="pie"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D9FB06] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B1210] transition-colors hover:bg-white"
          >
            {t('footer.whatsappCta')}
          </a>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className={colTitle}>{t('footer.sitemap')}</h4>
            <ul className="space-y-2.5">
              {siteLinks.map((item) => (
                <li key={item.to}><Link to={item.to} className={colLink}>{item.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={colTitle}>{t('footer.contactTitle')}</h4>
            <ul className="space-y-2.5">
              <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="pie_telefono" className={colLink}>{regionalContact.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className={`${colLink} break-words`}>{CONTACT.email}</a></li>
              <li><Link to="/diseno-web-salta" className={colLink}>{regionalContent?.address || CONTACT.address}</Link></li>
            </ul>
            <h4 className={`${colTitle} mt-8`}>{t('footer.followUs')}</h4>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} de Websy`} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#D9FB06] hover:text-[#D9FB06]">
                  {icons[s.name]}
                </a>
              ))}
            </div>
          </div>
          {/* Enlace a cada página de ciudad desde todo el sitio: sin esto Google tardaba semanas en encontrarlas */}
          <div>
            <h4 className={colTitle}>Diseño web por ciudad</h4>
            <ul className="space-y-2.5">
              {cityPages.map((c) => (
                <li key={c.slug}><Link to={c.path} className={colLink}>{c.breadcrumb}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={colTitle}>{t('footer.chooseCountry')}</h4>
            <ul className="space-y-2">
              {COUNTRY_LINKS.map((c) => (
                <li key={c.code}>
                  <Link to={c.path} onClick={() => saveCountry(c.code)} className="group flex items-center gap-3 rounded-xl border border-white/10 px-3 py-2.5 text-sm text-white/80 transition-colors hover:border-[#D9FB06] hover:text-white">
                    <Flag code={c.code} />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {t('footer.copyright')}</p>
          <Link to="/politica-de-privacidad" className="transition-colors hover:text-white">{t('footer.links.privacy')}</Link>
        </div>
      </div>
    </footer>
  );
};
