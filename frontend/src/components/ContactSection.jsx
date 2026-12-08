import React, { useEffect, useState } from 'react';
import { saveLead } from '../lib/api';
import { trackFormSubmit } from '../lib/tracking';
import { BUDGET_RANGES, CONTACT, CONTACT_PHOTO, COUNTRIES, PROJECT_NEEDS, whatsappUrl } from '../siteConfig';
import useVisitorCountry from '../hooks/useVisitorCountry';

const EMPTY = { name: '', phone: '', country: 'AR', need: '', budget: '' };

export const ContactSection = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(null); // nombre y pedido de la última consulta enviada

  // El código de país del teléfono arranca en el país del visitante, si todavía no lo cambió
  const visitorCountry = useVisitorCountry();
  useEffect(() => {
    if (COUNTRIES.some((c) => c.code === visitorCountry && c.dial)) {
      setFormData((prev) => (prev.country === 'AR' && !prev.phone ? { ...prev, country: visitorCountry } : prev));
    }
  }, [visitorCountry]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const dial = (COUNTRIES.find((c) => c.code === formData.country) || COUNTRIES[0]).dial;
    const phone = formData.phone ? `${dial} ${formData.phone}`.trim() : '';
    const message = `Necesita: ${formData.need} · Presupuesto aproximado: ${formData.budget} · Página: ${window.location.pathname}`;
    try {
      await saveLead({
        name: formData.name,
        phone,
        email: '',
        message,
        projectType: formData.need,
        budget: formData.budget,
        source: 'contacto_rapido',
        country: (COUNTRIES.find((c) => c.code === formData.country) || COUNTRIES[0]).name,
      });

      trackFormSubmit('contacto_rapido');
      setSent({ name: formData.name.split(' ')[0], need: formData.need, budget: formData.budget });
      setFormData(EMPTY);
    } catch (err) {
      console.error(err);
      alert('No pudimos enviar el mensaje. Prueba de nuevo o escríbenos por WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldCls = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base text-white placeholder-white/40 transition-colors focus:border-[#D9FB06] focus:outline-none';
  const selectCls = `${fieldCls} cursor-pointer appearance-none`;
  const STEPS = [
    ['Nos cuentas qué necesitas', 'Cuatro datos, menos de un minuto.'],
    ['Te escribimos por WhatsApp', 'En el día hábil, para entender tu proyecto.'],
    ['Recibes la propuesta', 'Con precio cerrado y plazo por escrito.'],
  ];

  return (
    <section id="contacto" className="bg-white px-3 py-10 sm:px-5 md:py-16">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#0B1210] text-white md:rounded-[36px]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,70,0.8),transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(217,251,6,0.10),transparent)]" />

        <div className="relative grid gap-12 px-5 py-16 sm:px-10 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-16">
          {/* Pasos y contacto directo */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#D9FB06]">Contacto</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-6xl">
              Pide tu presupuesto <span className="text-white/45">en 3 pasos</span>
            </h2>
            <ol className="mt-10 space-y-6">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-bold text-[#D9FB06]">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="text-lg font-bold">{title}</p>
                    <p className="text-sm text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="inicio_contacto" className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D9FB06]">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">WhatsApp</span>
                <span className="mt-1 block font-bold group-hover:text-[#D9FB06]">{CONTACT.phoneDisplay}</span>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D9FB06]">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Email</span>
                <span className="mt-1 block break-words font-bold group-hover:text-[#D9FB06]">{CONTACT.email}</span>
              </a>
            </div>
            {CONTACT_PHOTO && (
              <img src={CONTACT_PHOTO} alt="Equipo de Websy" width="640" height="840" className="mt-8 h-56 w-full rounded-2xl object-cover" loading="lazy" decoding="async" />
            )}
          </div>

          {/* Formulario */}
          <div className="rounded-3xl border border-white/10 bg-[#12211E]/80 p-6 backdrop-blur-sm md:p-9">
            {sent ? (
              <div role="status">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9FB06]">Consulta recibida</p>
                <h3 className="mt-4 text-2xl font-black md:text-3xl">Gracias{sent.name ? `, ${sent.name}` : ''}. Esto es lo que sigue:</h3>
                <ol className="mt-6 list-inside list-decimal space-y-3 text-base text-white/70">
                  <li>Te escribimos por WhatsApp en el día hábil para entender tu proyecto.</li>
                  <li>Si hace falta, coordinamos una videollamada de 20 minutos.</li>
                  <li>Te enviamos la propuesta con precio cerrado y plazo por escrito.</li>
                </ol>
                <a
                  href={whatsappUrl(`Hola! Acabo de dejar mis datos en la web. Necesito: ${sent.need}. Presupuesto aproximado: ${sent.budget}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-location="inicio_gracias"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-[#D9FB06] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B1210] transition-colors hover:bg-white"
                >
                  ¿Con prisa? Escríbenos por WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <p className="text-lg font-bold">Cuéntanos de tu proyecto</p>
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Nombre *</span>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Tu nombre" autoComplete="name" className={fieldCls} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">WhatsApp *</span>
                  <div className="flex gap-2">
                    <select name="country" value={formData.country} onChange={handleChange} aria-label="País" className="w-[112px] shrink-0 cursor-pointer appearance-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3.5 text-sm font-semibold text-white transition-colors focus:border-[#D9FB06] focus:outline-none">
                      {COUNTRIES.filter((c) => c.dial).map((c) => (
                        <option key={c.code} value={c.code} className="text-[#0B1210]">{c.code} ({c.dial})</option>
                      ))}
                    </select>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Número" autoComplete="tel-national" className={`${fieldCls} min-w-0 flex-1`} />
                  </div>
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">¿Qué necesitas? *</span>
                    <select name="need" value={formData.need} onChange={handleChange} required aria-label="Qué necesitas" className={`${selectCls} ${formData.need ? 'text-white' : 'text-white/40'}`}>
                      <option value="" disabled>Elige una opción</option>
                      {PROJECT_NEEDS.map((n) => <option key={n} value={n} className="text-[#0B1210]">{n}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Presupuesto aproximado *</span>
                    <select name="budget" value={formData.budget} onChange={handleChange} required aria-label="Presupuesto aproximado" className={`${selectCls} ${formData.budget ? 'text-white' : 'text-white/40'}`}>
                      <option value="" disabled>Elige un rango</option>
                      {BUDGET_RANGES.map((b) => <option key={b} value={b} className="text-[#0B1210]">{b}</option>)}
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D9FB06] px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[#0B1210] transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmitting ? 'Enviando…' : 'Pedir propuesta'}
                  {!isSubmitting && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>}
                </button>
                <p className="text-center text-xs text-white/45">Te respondemos por WhatsApp en el día hábil. Sin compromiso.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
