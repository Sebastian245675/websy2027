import React, { Suspense, lazy, memo, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";
import { LanguageProvider } from "./LanguageContext";
import { ScrollToTopOnRouteChange } from "./components/ScrollToTopOnRouteChange";
import { SEOHead } from "./components/SEOHead";
import { SkipLinks } from "./components/Accessibility";
import { LoadingProvider, ErrorBoundary, ToastProvider } from "./components/UXEnhancements";
import { installWhatsAppLinkTracking } from "./lib/tracking";

// Rediseño dic-2026: inicio, planes, cabecera y pie con el manual de marca
import { RedesignHome, RedesignPlans } from "./redesign/RedesignPages";
import { RedesignHeader, RedesignFooter } from "./redesign/RedesignChrome";




const ScrollToTop = lazy(() => {
  const start = performance.now();
  return import("./components/ScrollToTop").then(module => {
    const end = performance.now();
    console.log('✅ [LAZY] ScrollToTop loaded in', Math.round(end - start), 'ms');
    return { default: module.ScrollToTop };
  });
});

// Lazy load pages - these are not needed for initial render
const ContactPage = lazy(() => {
  const start = performance.now();
  console.log('📥 [LAZY] Loading ContactPage...');
  return import("./pages/ContactPage").then(module => {
    const end = performance.now();
    console.log('✅ [LAZY] ContactPage loaded in', Math.round(end - start), 'ms');
    return { default: module.ContactPage };
  });
});


const PlanDetailPage = lazy(() =>
  import("./pages/PlanDetailPage").then(module => ({ default: module.PlanDetailPage }))
);

const LeadsPanel = lazy(() =>
  import("./pages/LeadsPanel").then(module => ({ default: module.LeadsPanel }))
);

const SuccessStoriesPage = lazy(() => {
  const start = performance.now();
  console.log('📥 [LAZY] Loading SuccessStoriesPage...');
  return import("./pages/SuccessStoriesPage").then(module => {
    console.log('✅ [LAZY] SuccessStoriesPage loaded in', Math.round(performance.now() - start), 'ms');
    return { default: module.SuccessStoriesPage };
  });
});

const CaseStudyPage = lazy(() =>
  import("./pages/CaseStudyPage").then(module => ({ default: module.CaseStudyPage }))
);

const ServiceDetailPage = lazy(() => {
  return import("./pages/ServiceDetailPage").then(module => {
    return { default: module.ServiceDetailPage };
  });
});

const BlogPage = lazy(() => {
  return import("./pages/BlogPage").then(module => {
    return { default: module.BlogPage };
  });
});

const BlogPostPage = lazy(() => {
  return import("./pages/BlogPostPage").then(module => {
    return { default: module.BlogPostPage };
  });
});

const PrivacyPolicyPage = lazy(() =>
  import("./pages/PrivacyPolicyPage").then(module => ({ default: module.PrivacyPolicyPage }))
);

const AuthorPage = lazy(() =>
  import("./pages/AuthorPage").then(module => ({ default: module.AuthorPage }))
);

const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then(module => ({ default: module.NotFoundPage }))
);




const AboutPage = lazy(() =>
  import("./pages/AboutPage").then(module => ({ default: module.AboutPage }))
);






const NicheLandingPage = lazy(() =>
  import("./pages/NicheLandingPage").then(module => ({ default: module.NicheLandingPage }))
);

// Paid-ads landing pages (/lp/...) render without the site menu and footer
const SiteChrome = ({ children }) => {
  const { pathname } = useLocation();
  // Landings de anuncios (/lp/...) y el panel de consultas (/panel) van sin menú ni pie
  return pathname.startsWith('/lp/') || pathname === '/panel' ? null : children;
};


// Lazy load non-critical components

function App() {
  const appStart = performance.now();
  console.log('⚙️ [APP] App component rendering');


  useEffect(() => installWhatsAppLinkTracking(), []);

  useEffect(() => {
    const appEnd = performance.now();
    console.log('✅ [APP] App mounted in', Math.round(appEnd - appStart), 'ms');
  }, []);

  // Analytics deshabilitado temporalmente para optimizar performance
  // Se recomienda mover analytics al servidor (backend) para evitar impacto en LCP/TBT

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <LoadingProvider>
          <ToastProvider>
            <Router>
              <ScrollToTopOnRouteChange />
              <div className="App" id="main-content">
                {/* Each page sets its own <SEOHead>; a global one here would overwrite the home title with just "Websy" */}

                <SkipLinks />

                <SiteChrome>
                  <RedesignHeader />
                </SiteChrome>

                <main>
                  <Routes>
                    <Route path="/" element={<RedesignHome />} />
                    <Route path="/contacto" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <ContactPage />
                      </Suspense>
                    } />
                    {/* Rediseño dic-2026: una sola web. /servicios, países, ciudades y Salta van al inicio con 301
                        en producción (deploy/websysrl-redirects.conf); estas rutas cubren el servidor de desarrollo. */}
                    <Route path="/servicios" element={<Navigate to="/#soluciones" replace />} />
                    <Route path="/planes" element={<RedesignPlans />} />
                    <Route path="/planes/:planId" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <PlanDetailPage />
                      </Suspense>
                    } />
                    <Route path="/panel" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                        <SEOHead title="Panel de consultas | Websy" noindex />
                        <LeadsPanel />
                      </Suspense>
                    } />
                    <Route path="/panel-cotizaciones" element={<Navigate to="/panel" replace />} />
                    <Route path="/casos-de-exito" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <SuccessStoriesPage />
                      </Suspense>
                    } />
                    <Route path="/casos-de-exito/:slug" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <CaseStudyPage />
                      </Suspense>
                    } />
                    <Route path="/servicios/ui-ux" element={<Navigate to="/servicios/desarrollo-web" replace />} />
                    <Route path="/servicios/diseno-ux-ui" element={<Navigate to="/servicios/desarrollo-web" replace />} />
                    <Route path="/servicios/:slug" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <ServiceDetailPage />
                      </Suspense>
                    } />
                    <Route path="/blog" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <BlogPage />
                      </Suspense>
                    } />
                    <Route path="/diseno-web-salta" element={<Navigate to="/" replace />} />
                    <Route path="/cotizador" element={<Navigate to="/planes" replace />} />
                    <Route path="/auditoria-gratis" element={<Navigate to="/contacto" replace />} />
                    <Route path="/quienes-somos" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <AboutPage />
                      </Suspense>
                    } />
                    {/* Versiones por país (src/countryPages.js), enlazadas con la home por hreflang */}
                    <Route path="/argentina" element={<Navigate to="/" replace />} />
                    <Route path="/colombia" element={<Navigate to="/" replace />} />
                    <Route path="/mexico" element={<Navigate to="/" replace />} />
                    <Route path="/argentina/seo" element={<Navigate to="/servicios/seo-marketing" replace />} />
                    <Route path="/colombia/seo" element={<Navigate to="/servicios/seo-marketing" replace />} />
                    <Route path="/mexico/seo" element={<Navigate to="/servicios/seo-marketing" replace />} />
                    <Route path="/colombia/automatizacion-procesos" element={<Navigate to="/servicios/automatizaciones-ia" replace />} />
                    <Route path="/colombia/desarrollo-web-bogota" element={<Navigate to="/" replace />} />
                    <Route path="/colombia/desarrollo-web-cali" element={<Navigate to="/" replace />} />
                    <Route path="/mexico/diseno-web-cdmx" element={<Navigate to="/" replace />} />
                    <Route path="/colombia/desarrollo-web-medellin" element={<Navigate to="/" replace />} />
                    <Route path="/colombia/desarrollo-web-barranquilla" element={<Navigate to="/" replace />} />
                    <Route path="/mexico/diseno-web-monterrey" element={<Navigate to="/" replace />} />
                    <Route path="/mexico/diseno-web-guadalajara" element={<Navigate to="/" replace />} />
                    <Route path="/mexico/automatizacion-procesos" element={<Navigate to="/servicios/automatizaciones-ia" replace />} />
                    <Route path="/estados-unidos" element={<Navigate to="/" replace />} />
                    {/* Old Salta URLs. In production nginx answers them with a 301 (deploy/websysrl-redirects.conf);
                        these routes cover the dev server and any host without those rules. */}
                    <Route path="/desarrollo-web-salta" element={<Navigate to="/" replace />} />
                    <Route path="/diseno-web-en-salta" element={<Navigate to="/" replace />} />
                    <Route path="/politica-de-privacidad" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <PrivacyPolicyPage />
                      </Suspense>
                    } />
                    <Route path="/lp/:slug" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                        <NicheLandingPage />
                      </Suspense>
                    } />
                    <Route path="/blog/:slug" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <BlogPostPage />
                      </Suspense>
                    } />
                    <Route path="/autores/:slug" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <AuthorPage />
                      </Suspense>
                    } />
                    <Route path="*" element={
                      <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '68px' }} />}>
                        <NotFoundPage />
                      </Suspense>
                    } />
                  </Routes>
                </main>

                <SiteChrome>
                  <RedesignFooter />
                </SiteChrome>

                <Suspense fallback={null}>
                  <ScrollToTop />
                </Suspense>

              </div>
            </Router>
          </ToastProvider>
        </LoadingProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
