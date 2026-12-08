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

const ChevronDownIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" />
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
      {/* Una sola franja, sobria (referencia cursor.com, 7-dic-2026): logo, enlaces, idioma y "Pedir presupuesto".
          El WhatsApp queda en el botón flotante, el pie y el contacto. */}
      <div className="w-full border-b border-[#26251E]/[0.08] bg-[#F7F7F4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1300px] items-center justify-between px-5 sm:px-8">
          <a
            href={homePath}
            onClick={(e) => { e.preventDefault(); navigate(homePath); }}
            className="flex items-center gap-2.5"
            aria-label="Websy, ir al inicio"
          >
            <img src="/websy-logo.png" alt="" className="h-8 w-8 object-contain" width="32" height="32" />
            <span className="text-[17px] font-bold uppercase tracking-[0.04em] text-[#26251E]">Websy</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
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
                  className={`rounded-full px-3.5 py-2 text-[15px] transition-colors duration-200 ${isActive ? 'text-[#26251E]' : 'text-[#26251E]/65 hover:text-[#26251E]'}`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {/* Selector de idioma */}
            <div className="relative">
              <button
                onClick={toggleLanguageDropdown}
                disabled={isLoading}
                className="flex items-center gap-1 rounded-full px-3 py-2 text-[14px] text-[#26251E]/65 transition-colors hover:text-[#26251E]"
                aria-label="Seleccionar idioma"
                aria-haspopup="listbox"
                aria-expanded={isLanguageOpen}
              >
                <span>{languages.find((language) => language.code === currentLanguage)?.short || 'ES'}</span>
                <ChevronDownIcon size={13} />
              </button>
              {isLanguageOpen && (
                <div role="listbox" aria-label="Idioma" className="absolute right-0 top-full z-[100] mt-2 w-44 overflow-hidden rounded-[8px] border border-[#26251E]/10 bg-white py-1 shadow-[0_12px_32px_-12px_rgba(38,37,30,0.25)]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang)}
                      disabled={isLoading}
                      role="option"
                      aria-selected={currentLanguage === lang.code}
                      className={`flex w-full items-center px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#26251E]/[0.05] ${currentLanguage === lang.code ? 'text-[#26251E]' : 'text-[#26251E]/65'}`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a
              href={contactItem.href}
              title={t('nav.contactTitle')}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(contactItem.href, contactItem.isRoute);
              }}
              className="rounded-full bg-[#26251E] px-4 py-2 text-[14px] text-[#F7F7F4] transition-colors hover:bg-black"
            >
              {contactItem.name}
            </a>
          </div>

          <button
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-[#26251E] transition-colors hover:bg-[#26251E]/[0.07]"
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

      {/* Mobile/Tablet Navigation - Full screen overlay - Outside container */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]" style={{ height: '100vh', width: '100vw' }}>
          {/* Background overlay */}
          <div
            className="absolute inset-0 backdrop-blur-xl"
            style={{ backgroundColor: 'rgba(247, 247, 244, 0.99)', height: '100%', width: '100%' }}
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
            <div className="w-full max-w-2xl mx-auto px-6 pt-32 pb-12 min-h-full flex flex-col">
              {/* Navigation items */}
              <div className="mb-12">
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
                      className={`block w-full text-left px-2 py-3 text-2xl md:text-3xl font-normal tracking-[-0.01em] border-b border-[#26251E]/[0.08] transition-colors duration-200 ${
                        isActive ? 'text-[#26251E]' : 'text-[#26251E]/75 hover:text-[#26251E]'
                      }`}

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
                      className={`block w-full text-left px-2 py-3 text-2xl md:text-3xl font-normal tracking-[-0.01em] border-b border-[#26251E]/[0.08] transition-colors duration-200 ${
                        isActive ? 'text-[#26251E]' : 'text-[#26251E]/75 hover:text-[#26251E]'
                      }`}

                    >
                      {contactItem.name}
                    </a>
                  );
                })()}
              </div>

              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="menu_movil" className="mb-10 flex items-center justify-between rounded-[6px] border border-[#26251E]/10 bg-white px-4 py-3.5 text-[15px] text-[#26251E]">
                <span>WhatsApp</span>
                <span className="text-[#26251E]/60">{regionalContact.phoneDisplay}</span>
              </a>

              {/* Mobile Language Selector */}
              <div className="pt-2">
                <p className="mb-3 text-sm text-[#26251E]/55">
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
                      className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${
                        currentLanguage === lang.code
                          ? 'border-[#26251E] bg-[#26251E] text-[#F7F7F4]'
                          : 'border-[#26251E]/20 text-[#26251E] hover:border-[#26251E]'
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
