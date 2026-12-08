import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { CONTACT, contactForPath, SOCIAL, whatsappUrl } from '../siteConfig';
import { countryPages } from '../countryPages';
import { cityPages } from '../cityPages';
import { saveCountry } from '../lib/geo';
import { isArgentinaView, withArgentina } from '../lib/argentinaView';

const COUNTRY_LINKS = countryPages.map(({ code, name, path }) => ({ code, name, path }));

// Banderas simples en SVG: los emojis de banderas no se ven en Windows
const Flag = ({ code }) => {
  const box = { width: 18, height: 12, viewBox: '0 0 24 16', className: 'shrink-0 overflow-hidden rounded-[2px] ring-1 ring-[#26251E]/10', 'aria-hidden': true };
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

  // Pie sobrio (referencia: cursor.com): columnas de enlaces chicos sobre el mismo fondo claro
  const colTitle = 'mb-3 text-[14px] text-[#26251E]/50';
  const colLink = 'text-[14px] text-[#26251E]/80 transition-colors hover:text-[#26251E]';

  return (
    <footer className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] text-[#26251E]">
      <div className="mx-auto max-w-[1300px] px-5 pt-14 sm:px-8 md:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <img src="/websy-logo.png" alt="" width="32" height="32" className="h-8 w-8 rounded-full object-contain" loading="lazy" />
              <span className="text-[17px] font-bold uppercase tracking-[0.04em]">Websy</span>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-[#26251E]/60">{regionalContent?.description || t('footer.description')}</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="pie" className="mt-5 inline-flex items-center rounded-full bg-[#26251E] px-5 py-2.5 text-[14px] text-[#F7F7F4] transition-colors hover:bg-black">
              {t('footer.whatsappCta')}
            </a>
          </div>
          <div>
            <h4 className={colTitle}>{t('footer.sitemap')}</h4>
            <ul className="space-y-2">
              {siteLinks.map((item) => (
                <li key={item.to}><Link to={item.to} className={colLink}>{item.name}</Link></li>
              ))}
            </ul>
          </div>
          {/* Enlace a cada página de ciudad desde todo el sitio: sin esto Google tardaba semanas en encontrarlas */}
          <div>
            <h4 className={colTitle}>Diseño web por ciudad</h4>
            <ul className="space-y-2">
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
                  <Link to={c.path} onClick={() => saveCountry(c.code)} className={`${colLink} inline-flex items-center gap-2.5`}>
                    <Flag code={c.code} />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={colTitle}>{t('footer.contactTitle')}</h4>
            <ul className="space-y-2">
              <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="pie_telefono" className={colLink}>{regionalContact.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className={`${colLink} break-words`}>{CONTACT.email}</a></li>
              <li><Link to="/diseno-web-salta" className={colLink}>{regionalContent?.address || CONTACT.address}</Link></li>
              {SOCIAL.map((s) => (
                <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className={colLink}>{s.name}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#26251E]/[0.08] py-6 text-[13px] text-[#26251E]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {t('footer.copyright')}</p>
          <Link to="/politica-de-privacidad" className="transition-colors hover:text-[#26251E]">{t('footer.links.privacy')}</Link>
        </div>
      </div>
    </footer>
  );
};
