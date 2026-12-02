import { formatearPorcentaje } from '../services/calculoCostos';
import { formatearMonto } from '../services/solicitudes';

interface PrecioMinimoProps {
  // Precio sin IGV con el que se llega al margen mínimo, o null si todavía no se puede calcular
  precio: number | null;
  margenMinimo: number | null;
  // Lo que se va a cobrar hoy, sin IGV y en la misma moneda
  ventaSinIGV: number;
  enDolares: boolean;
  tema: 'oscuro' | 'claro';
}

const IGV = 0.18;

// Cuánto habría que cobrar para llegar al margen mínimo del jefe, y cuánto falta. Es de uso interno.
export default function PrecioMinimo({ precio, margenMinimo, ventaSinIGV, enDolares, tema }: PrecioMinimoProps) {
  if (precio === null || margenMinimo === null) return null;

  const dinero = (valor: number) =>
    enDolares ? `US$ ${valor.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : formatearMonto(valor);
  const falta = Math.round((precio - ventaSinIGV) * 100) / 100;
  const oscuro = tema === 'oscuro';

  return (
    <div className={`pt-2 border-t text-sm ${oscuro ? 'border-[#343C8F]' : 'border-slate-200'}`}>
      <div className={`flex justify-between gap-3 font-bold ${oscuro ? 'text-white' : 'text-slate-900'}`}>
        <span>Precio mínimo sin IGV para {formatearPorcentaje(margenMinimo)}</span>
        <span className="whitespace-nowrap">{dinero(precio)}</span>
      </div>
      <p className={oscuro ? 'text-slate-400' : 'text-slate-500'}>Con IGV: {dinero(Math.round(precio * (1 + IGV) * 100) / 100)}</p>
      <p className={falta > 0 ? (oscuro ? 'text-amber-300' : 'text-amber-700') : oscuro ? 'text-emerald-300' : 'text-emerald-700'}>
        {falta > 0 ? `Faltan ${dinero(falta)} en la venta sin IGV.` : 'La venta ya alcanza el margen mínimo.'}
      </p>
    </div>
  );
}
