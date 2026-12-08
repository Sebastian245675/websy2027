import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { contactForPath, whatsappUrl } from '../siteConfig';
import { isArgentinaView, withArgentina } from '../lib/argentinaView';

// SVG icons inline
const MenuIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const XIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const GlobeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ChevronDownIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const PhoneIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
  </svg>
);

const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.784h-2.96v-3.429h2.96v-2.532c0-2.932 1.791-4.528 4.405-4.528 1.252 0 2.329.093 2.643.135v3.064h-1.813c-1.423 0-1.698.676-1.698 1.668v2.188h3.391l-.441 3.429h-2.95v8.784h6.145c.733 0 1.326-.593 1.326-1.324v-21.351c0-.732-.593-1.325-1.326-1.325z" />
  </svg>
);

const TikTokIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.31-.75.42-1.24 1.25-1.33 2.1-.04.7.06 1.42.45 2.01.39.73 1.15 1.19 1.98 1.25 1.32.1 2.59-.88 2.89-2.1.02-.31.01-.62.01-.93V.02z" />
  </svg>
);

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { currentLanguage, changeLanguage, t, isLoading } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const regionalContact = contactForPath(location.pathname);

  // Section IDs for scroll spy - memoized to prevent infinite loops
  const sectionIds = useMemo(() => ['inicio', 'servicios', 'portfolio', 'planes', 'nosotros', 'testimonios', 'contacto'], []);
  const activeSection = useScrollSpy(sectionIds);

  // Versión Argentina (/argentina y lo que se abre desde ahí con ?pais=argentina): menú reducido.
  // Productos baja a la sección de /argentina, Contacto al formulario "Armá tu plan".
  // El resto del sitio usa el menú de siempre.
  const isArgentina = isArgentinaView(location.pathname, location.search);
  const homePath = isArgentina ? '/argentina' : '/';

  // Memoize navItems to prevent recreation on every render
  const navItems = useMemo(() => (isArgentina ? [
    { name: t('nav.home'), href: '/argentina', isRoute: true },
    { name: currentLanguage === 'en' ? 'Products' : 'Productos', href: '#productos', base: '/argentina' },
    { name: t('nav.portfolio'), href: withArgentina('/casos-de-exito'), isRoute: true },
    { name: 'Blog', href: withArgentina('/blog'), isRoute: true }
  ] : [
    { name: t('nav.home'), href: '/', isRoute: true },
    { name: t('nav.services'), href: '/servicios', isRoute: true },
    { name: t('nav.portfolio'), href: '/casos-de-exito', isRoute: true },
    { name: t('nav.plans') || 'Inversión', href: '/planes', isRoute: true },
    { name: 'Blog', href: '/blog', isRoute: true }
  ]), [t, isArgentina, currentLanguage]);

  // Contact item separate for right side
  const contactItem = useMemo(() => ({
    name: isArgentina ? t('nav.contact') : currentLanguage === 'en' ? 'Get a quote' : 'Pedir presupuesto',
    href: isArgentina ? '/argentina#plan' : '/contacto',
    isRoute: true
  }), [t, isArgentina, currentLanguage]);

  // Sin banderas: el español del sitio es para toda Latinoamérica (una bandera de un país confunde al resto)
  // y así no se descargan imágenes de un sitio externo en cada página
  const languages = useMemo(() => [
    { code: 'es', name: 'Español', short: 'ES' },
    { code: 'en', name: 'English', short: 'EN' }
  ], []);


  // Performance logging
  useEffect(() => {
    const navStart = performance.now();
    console.log('🧭 [NAV] Navigation mounted');

    return () => {
      const navEnd = performance.now();
      console.log('✅ [NAV] Navigation total time:', Math.round(navEnd - navStart), 'ms');
    };
  }, []);

  const scrollToSection = useCallback((href, isRoute = false, base = '/') => {
    setIsOpen(false);
    if (isRoute) {
      if (href === homePath) {
        navigate(href);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      } else {
        navigate(href);
      }
    } else {
      if (location.pathname !== base) {
        // Con el ancla en la URL, la página de destino baja sola a la sección cuando termina de cargar
        navigate(base === '/' ? base : `${base}${href}`);
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, [navigate, location.pathname, homePath]);

  const handleLanguageChange = useCallback((language) => {
    changeLanguage(language.code);
    setIsLanguageOpen(false);
    console.log(`Cambiando idioma a: ${language.name}`);
  }, [changeLanguage]);

  const toggleLanguageDropdown = useCallback(() => {
    setIsLanguageOpen(prev => !prev);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50">
      {/* Franja superior (guía de diciembre 2026: menú oscuro, nunca texto lima sobre fondo claro) */}
      {/* Sin overflow-hidden: recortaba el desplegable de idiomas y al hacer clic no se veía nada */}
      <div className="w-full text-white relative h-[50px] md:h-[40px] bg-[#0B1210] border-b border-white/[0.07]">

        <div className="container relative z-20 h-full flex justify-between items-center text-[10px] md:text-[11px] font-black tracking-tighter sm:tracking-wider">
          <div className="flex items-center space-x-2 pl-2 sm:pl-4 text-white/75">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="encabezado" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="bg-white/10 p-1.5 rounded-full text-[#D9FB06]">
                <PhoneIcon size={12} />
              </div>
              <div className="flex flex-col leading-[1.1]">
                <span className="opacity-60 text-[8px] tracking-[0.2em]">WHATSAPP</span>
                <span className="font-semibold text-white tracking-wide">{regionalContact.phoneDisplay}</span>
              </div>
            </a>
          </div>

          <div className="flex items-center space-x-3 text-white/60 pr-2 sm:pr-4">
            <div className="flex items-center space-x-2.5 border-r border-white/15 pr-3">
              <a href="https://www.instagram.com/websyar" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Websy" className="hover:text-[#D9FB06] transition-colors"><InstagramIcon size={14} /></a>
              <a href="https://www.facebook.com/share/18nU64kL9y/" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Websy" className="hover:text-[#D9FB06] transition-colors"><FacebookIcon size={14} /></a>
              <a href="https://www.tiktok.com/@websyarg1" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Websy" className="hover:text-[#D9FB06] transition-colors"><TikTokIcon size={14} /></a>
              <a href="https://www.linkedin.com/company/websy-dev" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Websy" className="hover:text-[#D9FB06] transition-colors"><LinkedInIcon size={14} /></a>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={toggleLanguageDropdown}
                disabled={isLoading}
                className="flex items-center gap-1.5 font-bold text-[10px] md:text-[11px] text-white/80 hover:text-white transition-colors cursor-pointer uppercase tracking-[0.12em] py-1"
                aria-label="Seleccionar idioma"
                aria-haspopup="listbox"
                aria-expanded={isLanguageOpen}
              >
                <span>{languages.find((language) => language.code === currentLanguage)?.name || 'Español'}</span>
                <ChevronDownIcon size={12} className={`transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLanguageOpen && (
                <div role="listbox" aria-label="Idioma" className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-[100] py-1 animate-fadeIn">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang)}
                      disabled={isLoading}
                      role="option"
                      aria-selected={currentLanguage === lang.code}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-left hover:bg-gray-100 transition-colors ${
                        currentLanguage === lang.code ? 'text-[#182A2C] bg-gray-100 font-black' : 'text-gray-600'
                      }`}
                    >
                      <span aria-hidden="true" className="text-[10px] font-black tracking-wider shrink-0 w-5">{lang.short}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="w-full bg-[#0B1210]/95 backdrop-blur-md border-b border-white/10">
        <div className="container">
          <div className="flex items-center justify-between py-2 md:py-3 h-[60px] md:h-[75px]">
            {/* Logo */}
            <div
              className="flex items-center gap-3 group cursor-pointer pr-8"
              onClick={() => navigate(homePath)}
            >
              <img
                src="/websy-logo.png"
                alt="Websy"
                className="h-10 md:h-14 w-auto object-contain"
                width="60"
                height="60"
              />
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black tracking-tight uppercase text-white" style={{ lineHeight: '0.85' }}>
                  Websy
                </span>
                <span className="mt-1 text-[8px] md:text-[9px] font-semibold uppercase text-white/45 tracking-[0.22em]">
                  {t('nav.tagline')}
                </span>
              </div>
            </div>

            {/* Desktop Navigation - Pushed to right */}
            <div className="hidden lg:flex items-center space-x-1 ml-auto">
              <div className="flex items-center space-x-1 mr-4">
                {navItems.map((item, index) => {
                  const sectionId = item.href.replace('#', '');
                  const isActive = activeSection === sectionId || (item.isRoute && location.pathname === item.href);

                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      title={`${t('nav.goTo')} ${item.name}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href, item.isRoute, item.base);
                      }}
                      className={`relative transition-colors duration-300 font-semibold text-[13px] uppercase tracking-[0.12em] px-4 py-3 group ${isActive ? 'text-white' : 'text-white/65 hover:text-white'
                        }`}
                    >
                      {item.name}
                      <span className={`absolute bottom-2 left-4 right-4 h-0.5 bg-[#d9fb06] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`} />
                    </a>
                  );
                })}
              </div>

              {/* Contact Button - Square Lime like CIMA */}
              <a
                href={contactItem.href}
                title={t('nav.contactTitle')}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(contactItem.href, contactItem.isRoute);
                }}
                className="group ml-4 flex items-center justify-center gap-2 rounded-full bg-[#D9FB06] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-[#0B1210] transition-colors hover:bg-white"
              >
                {contactItem.name}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </a>
            </div>

            {/* Mobile/Tablet Menu Button - CIMA Style but Websy Colors */}
            <button
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full bg-[#D9FB06] hover:bg-white text-[#0B1210] transition-colors duration-300 ml-auto border-none"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              }}
              aria-label={t('nav.toggleMenu')}
            >
              {isOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Navigation - Full screen overlay - Outside container */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]" style={{ height: '100vh', width: '100vw' }}>
          {/* Background overlay */}
          <div
            className="absolute inset-0 backdrop-blur-xl"
            style={{ backgroundColor: 'rgba(11, 18, 16, 0.98)', height: '100%', width: '100%' }}
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
          />

          {/* Menu content - Full screen scrollable */}
          <div
            className="relative w-full h-full overflow-y-auto z-[61]"
            style={{ height: '100vh', width: '100vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-2xl mx-auto px-6 py-8 pt-32 pb-12 min-h-full flex flex-col justify-center">
              {/* Navigation items */}
              <div className="space-y-4 mb-20">
                {navItems.map((item, index) => {
                  const sectionId = item.href.replace('#', '');
                  const isActive = activeSection === sectionId;

                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        scrollToSection(item.href, item.isRoute, item.base);
                      }}
                      className={`block w-full text-right px-8 py-4 text-2xl md:text-4xl font-black uppercase tracking-tighter transition-all duration-300 ${
                        isActive ? 'text-[#d9fb06] border-r-8' : 'text-white hover:text-[#d9fb06] hover:border-r-8'
                      }`}
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        borderRightColor: isActive ? '#d9fb06' : 'transparent',
                        opacity: 0.9
                      }}
                    >
                      {item.name}
                    </a>
                  );
                })}

                {/* Contact item in mobile menu */}
                {(() => {
                  const sectionId = contactItem.href.replace('#', '');
                  const isActive = activeSection === sectionId;

                  return (
                    <a
                      key={contactItem.name}
                      href={contactItem.href}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        scrollToSection(contactItem.href, contactItem.isRoute);
                      }}
                      className={`block w-full text-right px-8 py-4 text-2xl md:text-4xl font-black uppercase tracking-tighter transition-all duration-300 ${
                        isActive ? 'text-[#d9fb06] border-r-8' : 'text-white hover:text-[#d9fb06] hover:border-r-8'
                      }`}
                      style={{
                        animationDelay: `${navItems.length * 0.1}s`,
                        borderRightColor: isActive ? '#d9fb06' : 'transparent',
                        opacity: 0.9
                      }}
                    >
                      {contactItem.name}
                    </a>
                  );
                })()}
              </div>

              {/* Mobile Language Selector */}
              <div className="border-t pt-8" style={{ borderColor: 'rgba(255,255,255,0.18)' }}>
                <p className="mb-4 text-right text-xs font-black uppercase tracking-[0.2em] text-white/60">
                  {currentLanguage === 'es' ? 'Idioma' : 'Language'}
                </p>
                <div className="grid grid-cols-2 gap-3" role="listbox" aria-label="Idioma">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={currentLanguage === lang.code}
                      disabled={isLoading}
                      onClick={() => handleLanguageChange(lang)}
                      className={`border px-4 py-3 text-sm font-black uppercase tracking-wider transition-colors ${
                        currentLanguage === lang.code
                          ? 'border-[#d9fb06] bg-[#d9fb06] text-[#182A2C]'
                          : 'border-white/30 text-white hover:border-[#d9fb06] hover:text-[#d9fb06]'
                      } disabled:cursor-wait disabled:opacity-60`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
