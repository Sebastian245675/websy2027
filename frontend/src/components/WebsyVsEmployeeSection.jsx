import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Montos por mes de cada tarea: los pasa Agustín. Mientras sean null, la fila muestra solo la comparación
// en texto. Ejemplo: employeeCost: 'ARS 900.000/mes', websyCost: 'Desde USD 80/mes'.
const rows = [
  {
    task: 'Responder consultas por WhatsApp',
    employee: 'Contesta en horario laboral y de a una persona por vez.',
    websy: 'Un asistente con IA responde al instante, las 24 horas.',
    employeeCost: null,
    websyCost: null,
  },
  {
    task: 'Mostrar productos y tomar pedidos',
    employee: 'Manda fotos y precios a mano y anota cada pedido.',
    websy: 'Tu tienda online muestra el catálogo y toma los pedidos sola.',
    employeeCost: null,
    websyCost: null,
  },
  {
    task: 'Cargar ventas, stock y caja',
    employee: 'Carga planillas a mano, con demoras y errores.',
    websy: 'El sistema registra cada venta y actualiza stock y caja.',
    employeeCost: null,
    websyCost: null,
  },
  {
    task: 'Crecer el doble',
    employee: 'Hay que contratar y capacitar más gente.',
    websy: 'El mismo sistema atiende el doble de clientes.',
    employeeCost: null,
    websyCost: null,
  },
];

const Cost = ({ value }) => (value ? <span className="mt-2 block text-sm font-black text-[#182A2C]">{value}</span> : null);

export const WebsyVsEmployeeSection = () => {
  const navigate = useNavigate();

  return (
    <section id="websy-vs-empleado" className="border-t border-[#26251E]/[0.08] bg-[#F7F7F4] py-20 text-[#26251E] lg:py-28">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <h2 className="mb-10 max-w-[760px] text-[26px] font-normal leading-[1.25] tracking-[-0.015em] md:text-[30px] lg:mb-12">
          Websy vs. un empleado.
          <span className="text-[#26251E]/50"> Las tareas que hoy te ocupan horas, resueltas por tu web y tu sistema, sin sueldos ni horarios.</span>
        </h2>

        {/* Desktop table */}
        <div className="hidden md:block overflow-hidden rounded-[4px] border border-[#26251E]/10">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[13px]">
                <th scope="col" className="w-[28%] px-6 py-4 bg-[#EFEEE9] font-normal text-[#26251E]/55">Tarea</th>
                <th scope="col" className="w-[36%] px-6 py-4 bg-[#EFEEE9] font-normal text-[#26251E]/55">
                  Con un empleado
                </th>
                <th scope="col" className="w-[36%] px-6 py-4 bg-[#E6E5DE] font-medium text-[#26251E]">Con Websy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#26251E]/[0.08] bg-white">
              {rows.map((row) => (
                <tr key={row.task} className="align-top">
                  <th scope="row" className="px-6 py-5 text-[16px] font-medium text-[#26251E]">{row.task}</th>
                  <td className="px-6 py-5 text-[15px] leading-relaxed text-[#26251E]/60">
                    {row.employee}
                    <Cost value={row.employeeCost} />
                  </td>
                  <td className="px-6 py-5 text-[15px] leading-relaxed text-[#26251E] bg-[#F7F7F4]">
                    {row.websy}
                    <Cost value={row.websyCost} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-4">
          {rows.map((row) => (
            <div key={row.task} className="rounded-[4px] border border-[#26251E]/10 overflow-hidden bg-white">
              <p className="px-5 pt-5 pb-3 text-[16px] font-medium text-[#26251E]">{row.task}</p>
              <div className="px-5 pb-4 text-[15px] text-[#26251E]/60">
                <span className="block text-[13px] text-[#26251E]/45 mb-1">Con un empleado</span>
                {row.employee}
                <Cost value={row.employeeCost} />
              </div>
              <div className="px-5 py-4 text-[15px] text-[#26251E] bg-[#EFEEE9]">
                <span className="block text-[13px] text-[#26251E]/55 mb-1">Con Websy</span>
                {row.websy}
                <Cost value={row.websyCost} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <button
            onClick={() => navigate('/auditoria-gratis')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26251E]/[0.07] px-6 py-3 text-[15px] text-[#26251E] transition-colors hover:bg-[#26251E]/[0.12]"
          >
            Calcular cuánto ahorra mi empresa
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
