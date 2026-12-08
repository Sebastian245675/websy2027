import React, { Suspense } from "react";
import { HeroSection } from "../components/HeroSection";
import { LazyRenderSection } from "../components/LazyRenderSection";
import { ArchitectureDemoSection } from "../components/ArchitectureDemoSection";
import { SEOHead } from "../components/SEOHead";
import { FAQSection, HOME_FAQ, faqSchema } from "../components/FAQSection";
import { COUNTRY_ALTERNATES } from "../countryPages";
import { useLanguage } from "../LanguageContext";

const ClientQuotes = React.lazy(() =>
  import('../components/ClientQuotes').then(module => ({ default: module.ClientQuotes }))
);

const HomeGuides = React.lazy(() =>
  import('../components/HomeGuides').then(module => ({ default: module.HomeGuides }))
);

// Lazy load todos los componentes excepto Hero para mejor performance - con logs
const PortfolioSection = React.lazy(() => {
  const start = performance.now();
  console.log('📥 [LAZY] Loading PortfolioSection...');
  return import('../components/PortfolioSection').then(module => {
    console.log('✅ [LAZY] PortfolioSection loaded in', Math.round(performance.now() - start), 'ms');
    return { default: module.PortfolioSection };
  });
});

const BenefitsSection = React.lazy(() => {
  const start = performance.now();
  console.log('📥 [LAZY] Loading BenefitsSection...');
  return import('../components/BenefitsSection').then(module => {
    console.log('✅ [LAZY] BenefitsSection loaded in', Math.round(performance.now() - start), 'ms');
    return { default: module.BenefitsSection };
  });
});



const ContactSection = React.lazy(() => {
  const start = performance.now();
  console.log('📥 [LAZY] Loading ContactSection...');
  return import('../components/ContactSection').then(module => {
    console.log('✅ [LAZY] ContactSection loaded in', Math.round(performance.now() - start), 'ms');
    return { default: module.ContactSection };
  });
});

const WebsyVsEmployeeSection = React.lazy(() =>
  import('../components/WebsyVsEmployeeSection').then(module => ({ default: module.WebsyVsEmployeeSection }))
);

// FAQ schema only on the home page, generated from the same questions shown in the FAQ section
const homeFaqSchema = faqSchema(HOME_FAQ);

// Mientras carga una sección: espacio vacío del mismo fondo (sin ruedita girando)
const SectionLoader = () => <div className="w-full py-20" aria-busy="true" />;

export const HomePage = () => {
  const { currentLanguage } = useLanguage();
  const isEnglish = currentLanguage === 'en';
  // Un solo inicio para todos: no se redirige ni se cambia el contenido según el país del visitante.
  // Las versiones por país (/colombia, /mexico...) siguen existiendo para quien entra a ellas.
  const homeStart = performance.now();
  console.log('🏠 [HOME] HomePage rendering...');

  React.useEffect(() => {
    const homeEnd = performance.now();
    console.log('✅ [HOME] HomePage mounted in', Math.round(homeEnd - homeStart), 'ms');
  }, []);

  return (
    <>
      <SEOHead
        title={isEnglish ? 'Web Development, E-commerce and Apps | Websy' : 'Desarrollo Web, E-commerce y Apps en Salta, Argentina | Websy'}
        description={isEnglish
          ? 'Web development agency creating websites, online stores, apps, business systems and AI automations. Reply within one business day.'
          : 'Agencia de desarrollo web en Salta: páginas web desde USD 800, tiendas online, apps, sistemas y automatización con IA. Respuesta en el día hábil.'}
        url="https://www.websysrl.com/"
        jsonLd={homeFaqSchema}
        alternates={COUNTRY_ALTERNATES}
      />
      <HeroSection />

      {/* Orden como cursor.com: qué hacemos (con trabajo real), proyectos, testimonios y cierre */}
      <LazyRenderSection rootMargin="200px" height="1400px">
        <Suspense fallback={<SectionLoader />}>
          <BenefitsSection />
        </Suspense>
      </LazyRenderSection>

      <LazyRenderSection rootMargin="200px" height="900px">
        <Suspense fallback={<SectionLoader />}>
          <PortfolioSection />
        </Suspense>
      </LazyRenderSection>

      <LazyRenderSection rootMargin="100px" height="500px">
        <Suspense fallback={<SectionLoader />}>
          <ClientQuotes />
        </Suspense>
      </LazyRenderSection>

      <LazyRenderSection rootMargin="50px" height="600px">
        <Suspense fallback={<SectionLoader />}>
          <WebsyVsEmployeeSection />
        </Suspense>
      </LazyRenderSection>

      <ArchitectureDemoSection />

      <LazyRenderSection rootMargin="200px" height="600px">
        <Suspense fallback={<SectionLoader />}>
          <HomeGuides />
        </Suspense>
      </LazyRenderSection>

      <FAQSection items={HOME_FAQ} />

      <LazyRenderSection rootMargin="50px" height="600px">
        <Suspense fallback={<SectionLoader />}>
          <ContactSection />
        </Suspense>
      </LazyRenderSection>
    </>
  );
};
