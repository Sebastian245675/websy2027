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

  const fieldCls = 'w-full rounded-[6px] border border-[#26251E]/15 bg-white px-4 py-3 text-[15px] text-[#26251E] placeholder-[#26251E]/40 transition-colors focus:border-[#26251E]/50 focus:outline-none';
  const selectCls = `${fieldCls} cursor-pointer`;
  const labelCls = 'mb-1.5 block text-[13px] text-[#26251E]/60';
  const STEPS = [
    ['Nos cuentas qué necesitas', 'Cuatro datos, menos de un minuto.'],
    ['Te escribimos por WhatsApp', 'En el día hábil, para entender tu proyecto.'],
    ['Recibes la propuesta', 'Con precio cerrado y plazo por escrito.'],
  ];

  return (
    <section id="contacto" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] md:py-28">
      <div className="mx-auto grid max-w-[1300px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Pasos y contacto directo */}
        <div>
          <h2 className="max-w-[520px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px]">
            Pide tu presupuesto.
            <span className="text-[#26251E]/50"> Te respondemos en el día hábil, sin compromiso.</span>
          </h2>
          <ol className="mt-10 space-y-5">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="w-5 shrink-0 text-[15px] text-[#26251E]/40">{i + 1}.</span>
                <div>
                  <p className="text-[16px] font-medium">{title}</p>
                  <p className="text-[15px] text-[#26251E]/55">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="mt-10 space-y-3 border-t border-[#26251E]/10 pt-8 text-[15px]">
            <div className="flex gap-3"><dt className="w-20 shrink-0 text-[#26251E]/50">WhatsApp</dt><dd><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-location="inicio_contacto" className="hover:underline hover:underline-offset-4">{CONTACT.phoneDisplay}</a></dd></div>
            <div className="flex gap-3"><dt className="w-20 shrink-0 text-[#26251E]/50">Email</dt><dd className="min-w-0 break-words"><a href={`mailto:${CONTACT.email}`} className="hover:underline hover:underline-offset-4">{CONTACT.email}</a></dd></div>
          </dl>
          {CONTACT_PHOTO && (
            <img src={CONTACT_PHOTO} alt="Equipo de Websy" width="640" height="840" className="mt-8 h-56 w-full rounded-[4px] object-cover" loading="lazy" decoding="async" />
          )}
        </div>

        {/* Formulario */}
        <div className="rounded-[4px] border border-[#26251E]/[0.08] bg-[#EFEEE9] p-6 md:p-9">
          {sent ? (
            <div role="status">
              <p className="text-[13px] text-[#26251E]/55">Consulta recibida</p>
              <h3 className="mt-2 text-[22px] font-normal">Gracias{sent.name ? `, ${sent.name}` : ''}. Esto es lo que sigue:</h3>
              <ol className="mt-5 list-inside list-decimal space-y-2 text-[15px] text-[#26251E]/70">
                <li>Te escribimos por WhatsApp en el día hábil para entender tu proyecto.</li>
                <li>Si hace falta, coordinamos una videollamada de 20 minutos.</li>
                <li>Te enviamos la propuesta con precio cerrado y plazo por escrito.</li>
              </ol>
              <a
                href={whatsappUrl(`Hola! Acabo de dejar mis datos en la web. Necesito: ${sent.need}. Presupuesto aproximado: ${sent.budget}.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-location="inicio_gracias"
                className="mt-7 inline-flex items-center rounded-full bg-[#26251E] px-6 py-3 text-[15px] text-[#F7F7F4] transition-colors hover:bg-black"
              >
                Escribirnos ahora por WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block">
                <span className={labelCls}>Nombre</span>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Tu nombre" autoComplete="name" className={fieldCls} />
              </label>

              <label className="block">
                <span className={labelCls}>WhatsApp</span>
                <div className="flex gap-2">
                  <select name="country" value={formData.country} onChange={handleChange} aria-label="País" className="w-[112px] shrink-0 cursor-pointer rounded-[6px] border border-[#26251E]/15 bg-white px-3 py-3 text-[14px] text-[#26251E] transition-colors focus:border-[#26251E]/50 focus:outline-none">
                    {COUNTRIES.filter((c) => c.dial).map((c) => (
                      <option key={c.code} value={c.code}>{c.code} ({c.dial})</option>
                    ))}
                  </select>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Número" autoComplete="tel-national" className={`${fieldCls} min-w-0 flex-1`} />
                </div>
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelCls}>¿Qué necesitas?</span>
                  <select name="need" value={formData.need} onChange={handleChange} required aria-label="Qué necesitas" className={`${selectCls} ${formData.need ? '' : 'text-[#26251E]/45'}`}>
                    <option value="" disabled>Elige una opción</option>
                    {PROJECT_NEEDS.map((n) => <option key={n} value={n} className="text-[#26251E]">{n}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className={labelCls}>Presupuesto aproximado</span>
                  <select name="budget" value={formData.budget} onChange={handleChange} required aria-label="Presupuesto aproximado" className={`${selectCls} ${formData.budget ? '' : 'text-[#26251E]/45'}`}>
                    <option value="" disabled>Elige un rango</option>
                    {BUDGET_RANGES.map((b) => <option key={b} value={b} className="text-[#26251E]">{b}</option>)}
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center rounded-full bg-[#26251E] px-6 py-3 text-[15px] text-[#F7F7F4] transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmitting ? 'Enviando…' : 'Pedir propuesta'}
                </button>
                <p className="text-[13px] text-[#26251E]/50">Respuesta por WhatsApp en el día hábil.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
