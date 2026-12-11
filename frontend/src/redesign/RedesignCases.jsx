import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { faqSchema } from '../components/FAQSection';
import { portfolioItem, resultForPortfolio } from '../components/CaseStudyParts';
import { caseStudies, caseBySlug, casesForHub, hubByPath, hubBySlug, rubroHubs, VERIFIED_AT } from '../caseStudies';
import { servicesData } from '../servicesSeoData';
import { getPostBySlug } from '../blogData';
import { whatsappUrl } from '../siteConfig';
import './redesign.css';
import './redesign-extra.css';

const SITE_URL = 'https://www.websysrl.com';
const ORG = { '@type': 'Organization', name: 'Websy', url: SITE_URL, logo: `${SITE_URL}/websy-logo.png` };
// Casos destacados con resultados medidos (orden fijo, decisión de Agustín dic-2026)
const FEATURED = ['web-y-automatizacion-paisajismo-estados-unidos-stl-gold', 'tienda-online-regalos-panel-admin-regala-algo', 'sistema-gestion-sucursales-tienda-online-bicicleteria-mexico'];

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>
);

const Crumbs = ({ items }) => (
  <div className="crumbs">
    {items.map(({ to, label }, i) => (
      <React.Fragment key={label}>
        {i > 0 && ' / '}
        {to ? <Link to={to}>{label}</Link> : label}
      </React.Fragment>
    ))}
  </div>
);

const Close = ({ title, text, message }) => (
  <section className="close">
    <div className="w">
      <div className="nb"><div className="nb-screen"><img src="/rediseno/websy-symbol.png" alt="" /></div><div className="nb-base" /></div>
      <h2>{title}</h2>
      <p className="lede">{text}</p>
      <a className="btn btn-li" href={whatsappUrl(message)} data-wa-location="caso_cierre"><WaIcon />Escribinos por WhatsApp</a>
    </div>
  </section>
);

const CaseTile = ({ study }) => {
  const item = portfolioItem(study.portfolioId) || {};
  const result = resultForPortfolio(study.portfolioId);
  return (
    <Link to={`/casos-de-exito/${study.slug}`} className="card ctile">
      {item.image
        ? <img src={item.image} alt={`${item.title}: ${study.type}`} width="640" height="400" loading="lazy" decoding="async" />
        : <div className="ctile-ph">{result ? result.metric : study.type}</div>}
      <span className="k">{study.type} · {study.location}</span>
      <h3>{item.client || item.title}</h3>
      {result && <p className="ctile-r">{result.metric} {result.metricLabel}</p>}
      <span className="lnk">Ver el caso</span>
    </Link>
  );
};

export const RedesignCasesList = () => {
  const featured = FEATURED.map(caseBySlug).filter(Boolean);
  const rest = caseStudies.filter((c) => !FEATURED.includes(c.slug));
  return (
    <div className="wz">
      <SEOHead
        title="Casos de éxito: webs, tiendas y sistemas que venden | Websy"
        description="STL Gold suma más de USD 5.000 por mes, Regala Algo vende unos USD 2.000 por mes y Voltium pasó de pérdida a ganancia. Mirá todos los proyectos."
        url={`${SITE_URL}/casos-de-exito`}
      />
      <section className="ph"><div className="w">
        <Crumbs items={[{ to: '/', label: 'Inicio' }, { label: 'Casos' }]} />
        <div className="ph-row"><h1>Negocios que ya venden con su web</h1><img className="pose" src="/rediseno/robot-festejando.webp" alt="" width="200" style={{ width: 200 }} /></div>
        <p className="lede">Más de 20 proyectos publicados en Argentina, Perú, Colombia, México y Estados Unidos. Resultados reales, con nombre y apellido.</p>
      </div></section>

      <section className="sec"><div className="w">
        <div className="cases">
          {featured.map((s, i) => {
            const item = portfolioItem(s.portfolioId) || {};
            const result = resultForPortfolio(s.portfolioId);
            return (
              <Link key={s.slug} to={`/casos-de-exito/${s.slug}`} className={`card case${i === 0 ? ' big' : ''}`}>
                <span className="k">{s.type} · {s.location}</span>
                <h3 style={{ marginTop: 10 }}>{item.client}</h3>
                {result && <><div className="metric">{result.metric}</div><p>{result.metricLabel}{result.details?.length ? `. ${result.details.join('. ')}.` : ''}</p></>}
                {i === 0 && <p style={{ marginTop: 18 }}>{s.summary}</p>}
                <span className="lnk" style={{ marginTop: 22, alignSelf: 'flex-start' }}>Ver el caso completo</span>
              </Link>
            );
          })}
        </div>
      </div></section>

      <section className="sec on-cream"><div className="w">
        <div className="head"><div><h2>Todos los proyectos</h2><p className="lede">Webs, tiendas online, sistemas y apps que hicimos para negocios reales.</p></div></div>
        <div className="ctiles">{rest.map((s) => <CaseTile key={s.slug} study={s} />)}</div>
      </div></section>

      <section className="sec"><div className="w">
        <div className="head"><div><h2>Ejemplos por rubro</h2><p className="lede">Qué tiene que tener la web de cada tipo de negocio, con proyectos reales.</p></div></div>
        <div className="chips">{rubroHubs.map((h) => <Link key={h.slug} to={`/casos-de-exito/${h.path}`}>{h.name}</Link>)}</div>
      </div></section>

      <Close title="¿Querés ser el próximo caso?" text="Contanos qué vendés y te decimos cómo lo haríamos para tu negocio." message="Hola, vi los casos de Websy y quiero algo parecido para mi negocio" />
    </div>
  );
};

const CaseView = ({ study }) => {
  const item = portfolioItem(study.portfolioId) || {};
  const result = resultForPortfolio(study.portfolioId);
  const hub = hubBySlug(study.hub);
  const service = servicesData[study.service];
  const related = casesForHub(study.hub).filter((c) => c.slug !== study.slug).slice(0, 3);
  const url = `${SITE_URL}/casos-de-exito/${study.slug}`;
  const image = item.image ? `${SITE_URL}${item.image}` : undefined;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: study.h1,
      description: study.seoDescription,
      url,
      ...(image && { image }),
      dateModified: study.verifiedAt || VERIFIED_AT,
      inLanguage: 'es',
      author: ORG,
      publisher: ORG,
      about: { '@type': 'Organization', name: item.client, ...(item.url && !study.isDemo && { url: item.url }), ...(study.location && { location: study.location }) },
    },
    ...(study.faq?.length ? [faqSchema(study.faq)] : []),
  ];
  const facts = [
    ['Cliente', item.client],
    ['Rubro', item.category],
    ['Ubicación', study.location],
    ['Año', item.year],
    ['Tipo de proyecto', study.type],
    ['Servicio', service && <Link to={`/servicios/${study.service}`}>{service.title}</Link>],
  ].filter(([, v]) => v);

  return (
    <div className="wz">
      <SEOHead title={study.seoTitle} description={study.seoDescription} url={url} image={item.image || undefined} type="article" jsonLd={schema} />
      <section className="ph"><div className="w">
        <Crumbs items={[{ to: '/', label: 'Inicio' }, { to: '/casos-de-exito', label: 'Casos' }, { label: item.client || 'Caso' }]} />
        <span className="k-mud">{study.type} · {study.location}</span>
        <h1 style={{ marginTop: 10 }}>{study.h1}</h1>
        <p className="lede">{study.summary}</p>
        {result && (
          <div className="facts" style={{ border: 0, padding: 0, marginTop: 36 }}>
            <div><b style={{ fontSize: 52, color: 'var(--li)' }}>{result.metric}</b><span>{result.metricLabel}</span></div>
            {result.details?.map((d) => <div key={d}><span>{d}</span></div>)}
          </div>
        )}
        <div className="ctas" style={{ marginTop: 34 }}>
          <a className="btn btn-li" href={whatsappUrl(`Hola, vi el caso de ${item.client} en la web de Websy y quiero algo parecido`)} data-wa-location="caso_encabezado"><WaIcon />Quiero algo así</a>
          {item.url && <a className="btn btn-ln" href={item.url} target="_blank" rel="noopener noreferrer">{study.isDemo ? 'Ver la demo' : 'Ver el sitio publicado'}</a>}
        </div>
      </div></section>

      {item.image && (
        <section className="sec" style={{ paddingBottom: 0 }}><div className="w">
          <img className="shot" src={item.image} alt={`Captura de ${item.title}: ${study.type.toLowerCase()} en ${study.location}`} width="1280" height="800" fetchpriority="high" />
        </div></section>
      )}

      <section className="sec on-cream"><div className="w split">
        <div><h2>El problema</h2><p className="lede" style={{ marginTop: 18 }}>{study.challenge}</p></div>
        <div className="card">
          <h3 style={{ fontSize: 24, textTransform: 'uppercase' }}>Qué hicimos</h3>
          <ul className="list" style={{ marginTop: 18 }}>{study.solution.map((s) => <li key={s} style={{ color: 'var(--tx)' }}>{s}</li>)}</ul>
        </div>
      </div></section>

      {study.decisions?.length > 0 && (
        <section className="sec"><div className="w">
          <div className="head"><div><h2>Las decisiones clave</h2></div></div>
          <div className="grid2">
            {study.decisions.map((d, i) => (
              <div className="card" key={d.title}><h3>{d.title}</h3><p style={{ marginTop: 10 }}>{d.text}</p><span className="num">{i + 1}.</span></div>
            ))}
          </div>
        </div></section>
      )}

      <section className="sec on-cream"><div className="w split">
        <div className="card">
          <h3 style={{ fontSize: 24, textTransform: 'uppercase' }}>Ficha del proyecto</h3>
          <dl className="kv" style={{ marginTop: 20 }}>{facts.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
        </div>
        {study.faq?.length > 0 ? (
          <div className="faq">{study.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        ) : <div />}
      </div></section>

      {related.length > 0 && (
        <section className="sec"><div className="w">
          <div className="head"><div><h2>Más proyectos de {hub.name.toLowerCase()}</h2></div>{hub && <Link className="lnk" to={`/casos-de-exito/${hub.path}`}>Ver todos</Link>}</div>
          <div className="ctiles">{related.map((s) => <CaseTile key={s.slug} study={s} />)}</div>
        </div></section>
      )}

      <Close title="¿Querés un resultado así?" text="Contanos qué vendés y te decimos cómo lo haríamos para tu negocio." message={`Hola, vi el caso de ${item.client} y quiero algo parecido`} />
    </div>
  );
};

const HubView = ({ hub }) => {
  const studies = casesForHub(hub.slug);
  const posts = hub.posts.map(getPostBySlug).filter(Boolean);
  const url = `${SITE_URL}/casos-de-exito/${hub.path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.h1,
    description: hub.seoDescription,
    url,
    inLanguage: 'es',
    publisher: ORG,
    mainEntity: { '@type': 'ItemList', itemListElement: studies.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/casos-de-exito/${s.slug}`, name: s.h1 })) },
  };
  return (
    <div className="wz">
      <SEOHead title={hub.seoTitle} description={hub.seoDescription} url={url} jsonLd={schema} />
      <section className="ph"><div className="w">
        <Crumbs items={[{ to: '/', label: 'Inicio' }, { to: '/casos-de-exito', label: 'Casos' }, { label: hub.name }]} />
        <h1>{hub.h1}</h1>
        <p className="lede">{hub.intro}</p>
      </div></section>

      <section className="sec"><div className="w">
        <div className="head"><div><h2>{studies.length === 1 ? 'Proyecto real' : `${studies.length} proyectos reales`}</h2></div></div>
        <div className="ctiles">{studies.map((s) => <CaseTile key={s.slug} study={s} />)}</div>
      </div></section>

      <section className="sec on-cream"><div className="w">
        <div className="head"><div><h2>Qué tiene que tener la web</h2></div></div>
        <div className="grid2">
          {hub.mustHave.map((m, i) => <div className="card" key={m.title}><h3>{m.title}</h3><p style={{ marginTop: 10 }}>{m.text}</p><span className="num">{i + 1}.</span></div>)}
        </div>
      </div></section>

      {posts.length > 0 && (
        <section className="sec"><div className="w narrow">
          <h2 style={{ marginBottom: 24 }}>Para leer antes de empezar</h2>
          <ul className="list">{posts.map((p) => <li key={p.slug}><Link className="lnk" to={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
        </div></section>
      )}

      <Close title="¿Querés una web así para tu negocio?" text="Contanos qué vendés y te decimos el plan y el plazo." message={`Hola, vi los ejemplos de ${hub.name.toLowerCase()} en la web de Websy`} />
    </div>
  );
};

export const RedesignCasePage = () => {
  const { slug } = useParams();
  const hub = hubByPath(slug);
  if (hub) return <HubView hub={hub} />;
  const study = caseBySlug(slug);
  if (study) return <CaseView study={study} />;
  return <RedesignNotFound />;
};

export const RedesignNotFound = () => (
  <div className="wz">
    <SEOHead title="Página no encontrada (404) | Websy" noindex breadcrumbs={false} />
    <section className="ph" style={{ minHeight: '60vh' }}><div className="w">
      <div className="ph-row"><h1>No encontramos esta página</h1><img className="pose" src="/rediseno/robot-lupa.webp" alt="" width="180" style={{ width: 180 }} /></div>
      <p className="lede">Puede que la dirección haya cambiado. Desde acá llegás a lo principal.</p>
      <div className="ctas" style={{ marginTop: 30 }}>
        <Link className="btn btn-li" to="/">Ir al inicio</Link>
        <Link className="btn btn-ln" to="/planes">Ver planes y precios</Link>
        <Link className="btn btn-ln" to="/casos-de-exito">Ver casos</Link>
      </div>
    </div></section>
  </div>
);
