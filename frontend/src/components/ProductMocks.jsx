import React, { useEffect, useRef, useState } from 'react';

// Maquetas de producto del inicio (estilo cursor.com): cómo se vería lo que hacemos para el visitante. Usan
// "Tu empresa" como marca y datos de ejemplo, nunca nombres ni cifras de clientes reales. Se animan una sola
// vez al entrar en pantalla y sin animación con "reducir movimiento".

const ink = 'text-[#26251E]';
const muted = 'text-[#26251E]/50';

const useInView = () => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
};

export const MockWindow = ({ title, children, className = '' }) => (
  <div className={`overflow-hidden rounded-[10px] border border-[#26251E]/10 bg-white shadow-[0_1px_2px_rgba(38,37,30,0.06),0_16px_40px_-16px_rgba(38,37,30,0.3)] ${className}`}>
    <div className="relative flex h-9 items-center border-b border-[#26251E]/[0.08] bg-[#F7F7F4] px-3.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" /><span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" /><span className="h-2.5 w-2.5 rounded-full bg-[#26251E]/15" />
      </span>
      <span className={`absolute left-1/2 -translate-x-1/2 truncate text-[12px] ${muted}`}>{title}</span>
    </div>
    {children}
  </div>
);

/* ---------- Panel de gestión ---------- */

const DAYS = [['L', 42], ['M', 55], ['M', 48], ['J', 70], ['V', 64], ['S', 86], ['D', 95]];
const BRANCHES = [['Centro', '$ 1.920.000', 40], ['Norte', '$ 1.310.000', 27], ['Sur', '$ 890.000', 18], ['Tienda online', '$ 700.000', 15]];
const KPIS = [['Ventas de hoy', '$ 4.820.000', '+12 %'], ['Pedidos', '138', '+9 %'], ['Stock bajo', '6 productos', 'Reponer']];

export const DashboardMock = () => {
  const [ref, seen] = useInView();
  return (
    <MockWindow title="panel.tuempresa.com">
      <div ref={ref} className={`flex text-[12px] ${ink}`} aria-label="Ejemplo de panel de gestión" role="img">
        <aside className="hidden w-36 shrink-0 space-y-0.5 border-r border-[#26251E]/[0.08] bg-[#FBFBF9] p-3 sm:block">
          <p className="mb-2 px-2 text-[11px] font-medium">Tu empresa</p>
          {['Resumen', 'Ventas', 'Stock', 'Clientes', 'Sucursales', 'Facturación'].map((x, i) => (
            <div key={x} className={`rounded-[4px] px-2 py-1.5 ${i === 0 ? 'bg-[#26251E]/[0.06]' : muted}`}>{x}</div>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-3.5 sm:p-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[14px] font-medium">Resumen de hoy</p>
            <p className={`hidden sm:block ${muted}`}>Todas las sucursales · en vivo</p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {KPIS.map(([label, value, delta], i) => (
              <div key={label} className="min-w-0 rounded-[6px] border border-[#26251E]/[0.08] p-2 sm:p-2.5">
                <p className={`truncate ${muted}`}>{label}</p>
                <p className="mt-1 whitespace-nowrap text-[11.5px] font-medium sm:text-[15px]">{value}</p>
                <p className={`mt-0.5 text-[11px] ${i === 2 ? 'text-[#B4561F]' : 'text-[#1F7A4D]'}`}>{delta}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 grid gap-2 md:grid-cols-[1.3fr_1fr]">
            <div className="rounded-[6px] border border-[#26251E]/[0.08] p-3">
              <div className="flex justify-between"><span>Ventas de la semana</span><span className={muted}>7 días</span></div>
              <div className="mt-3 flex h-24 items-stretch gap-1.5 sm:h-28">
                {DAYS.map(([d, v], i) => (
                  <div key={i} className="flex flex-1 flex-col">
                    <div className="flex flex-1 items-end">
                      <div
                        className={`w-full rounded-[2px] transition-[height] duration-700 ease-out ${i === DAYS.length - 1 ? 'bg-[#1F4B46]' : 'bg-[#1F4B46]/35'}`}
                        style={{ height: seen ? `${v}%` : '6%', transitionDelay: `${i * 80}ms` }}
                      />
                    </div>
                    <span className={`mt-1 text-center text-[10px] ${muted}`}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[6px] border border-[#26251E]/[0.08] p-3">
              <div className="flex justify-between"><span>Sucursales</span><span className={muted}>hoy</span></div>
              <div className="mt-2.5 space-y-2">
                {BRANCHES.map(([name, amount, pct], i) => (
                  <div key={name}>
                    <div className="flex justify-between gap-2"><span className="truncate">{name}</span><span className={muted}>{amount}</span></div>
                    <div className="mt-1 h-1 rounded-full bg-[#26251E]/[0.07]">
                      <div className="h-1 rounded-full bg-[#1F4B46]/70 transition-[width] duration-700 ease-out" style={{ width: seen ? `${pct * 2.2}%` : '0%', transitionDelay: `${300 + i * 90}ms` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MockWindow>
  );
};

/* ---------- Asistente de WhatsApp ---------- */

const CHAT = [
  { from: 'client', text: 'Hola! ¿Tienen turno para mañana a la tarde?', time: '23:41' },
  { from: 'bot', text: '¡Hola, Laura! Sí, mañana tengo libre a las 15:30 y a las 17:00. ¿Cuál te queda mejor?', time: '23:41' },
  { from: 'client', text: 'A las 17 perfecto', time: '23:42' },
  { from: 'bot', text: 'Listo, te reservé mañana a las 17:00. Te escribo una hora antes para recordártelo.', time: '23:42' },
];

export const WhatsAppMock = () => {
  const [ref, seen] = useInView();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(CHAT.length + 1); return undefined; }
    const timers = [];
    for (let i = 1; i <= CHAT.length + 1; i += 1) timers.push(setTimeout(() => setShown(i), i * 1100));
    return () => timers.forEach(clearTimeout);
  }, [seen]);
  const typing = seen && shown < CHAT.length && CHAT[shown] && CHAT[shown].from === 'bot';

  return (
    <div ref={ref} className="relative mx-auto flex max-w-[620px] flex-col items-end gap-3 sm:flex-row sm:gap-4" aria-label="Ejemplo de asistente de WhatsApp atendiendo un turno a la noche" role="img">
      <MockWindow title="WhatsApp · Tu empresa" className="w-full sm:w-[78%]">
        <div className="flex items-center gap-2.5 border-b border-[#26251E]/[0.08] px-4 py-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F4B46] text-[11px] font-medium text-white">TE</span>
          <div className="leading-tight">
            <p className="text-[13px] font-medium text-[#26251E]">Tu empresa</p>
            <p className="text-[11px] text-[#1F7A4D]">en línea · asistente con IA</p>
          </div>
        </div>
        <div className="min-h-[300px] space-y-2 bg-[#F3F1EC] px-3.5 py-4 text-[13px] leading-snug sm:min-h-[320px]">
          {CHAT.map((m, i) => (
            <div
              key={i}
              className={`flex transition-all duration-500 ${m.from === 'bot' ? 'justify-end' : 'justify-start'} ${i < shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
            >
              <div className={`max-w-[82%] rounded-[8px] px-3 py-2 shadow-[0_1px_1px_rgba(38,37,30,0.08)] ${m.from === 'bot' ? 'bg-[#DDF3D3]' : 'bg-white'} text-[#26251E]`}>
                {m.text}
                <span className="ml-2 align-bottom text-[10px] text-[#26251E]/40">{m.time}</span>
              </div>
            </div>
          ))}
          <div className={`flex justify-end transition-opacity duration-300 ${typing ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
            <div className="flex gap-1 rounded-[8px] bg-[#DDF3D3] px-3 py-2.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#26251E]/40" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#26251E]/40 [animation-delay:120ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#26251E]/40 [animation-delay:240ms]" />
            </div>
          </div>
        </div>
      </MockWindow>

      {/* Lo que pasa detrás: el turno ya quedó en la agenda */}
      <div className={`w-[200px] rounded-[8px] border border-[#26251E]/10 bg-white p-3.5 text-[12px] text-[#26251E] shadow-[0_16px_40px_-16px_rgba(38,37,30,0.35)] transition-all duration-500 sm:w-[22%] sm:min-w-[170px] ${shown > CHAT.length ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
        <p className="text-[#26251E]/50">Agenda · mañana</p>
        <p className="mt-1.5 text-[15px] font-medium">17:00</p>
        <p>Laura · turno</p>
        <p className="mt-2 inline-block rounded-full bg-[#26251E]/[0.06] px-2 py-0.5 text-[11px] text-[#26251E]/70">desde WhatsApp</p>
      </div>
    </div>
  );
};

/* ---------- Primero en Google ---------- */

export const SearchMock = () => {
  const [ref, seen] = useInView();
  return (
    <MockWindow title="Búsqueda">
      <div ref={ref} className="p-4 text-[#26251E] sm:p-6" aria-label="Ejemplo de tu empresa en el primer resultado de búsqueda" role="img">
        <div className="flex items-center gap-2.5 rounded-full border border-[#26251E]/15 px-4 py-2.5 text-[14px]">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[#26251E]/45" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span className="truncate">diseño de cocinas en monterrey</span>
        </div>

        <div className={`mt-5 rounded-[8px] border border-[#1F4B46]/25 bg-[#F4F8F6] p-4 transition-all duration-700 ${seen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F4B46] text-[11px] font-medium text-white">TE</span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[13px]">Tu empresa</p>
                <p className="truncate text-[12px] text-[#26251E]/50">tuempresa.com › cocinas-a-medida</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[#1F4B46] px-2.5 py-1 text-[11px] text-white">1.º resultado</span>
          </div>
          <p className="mt-2.5 text-[17px] leading-snug text-[#1F4B46]">Diseño de cocinas a medida en Monterrey · Presupuesto en 24 h</p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#26251E]/60">Proyectos llave en mano, render 3D sin costo y financiamiento. Escríbenos por WhatsApp y agenda tu visita.</p>
          <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
            {['Proyectos', 'Precios', 'Contacto'].map((x) => <span key={x} className="rounded-full border border-[#26251E]/10 bg-white px-2.5 py-1">{x}</span>)}
          </div>
        </div>

        {/* El resto de los resultados, en segundo plano */}
        <div className="mt-5 space-y-4 opacity-60" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              <div className="h-2.5 w-32 rounded-full bg-[#26251E]/10" />
              <div className="mt-2 h-3.5 w-3/4 rounded-full bg-[#26251E]/[0.14]" />
              <div className="mt-2 h-2.5 w-full rounded-full bg-[#26251E]/[0.07]" />
            </div>
          ))}
        </div>
      </div>
    </MockWindow>
  );
};
