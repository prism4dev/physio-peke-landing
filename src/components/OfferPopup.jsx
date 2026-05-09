import { useState, useEffect } from 'react';
import { X, Brain, Send } from 'lucide-react';
import { WHATSAPP_LINKS, CLINIC_ADDRESS } from '../constants';

const OfferPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('offer_dismissed')) return;
    const timer = setTimeout(() => setIsOpen(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('offer_dismissed', '1');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="bg-white rounded-[3rem] overflow-hidden max-w-md w-full relative shadow-2xl border-4 border-green-100 animate-in fade-in zoom-in duration-300">
        
        {/* Botón Cerrar */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 z-10 bg-slate-100 text-slate-500 p-2 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Cabecera con Estilo de la Imagen */}
        <div className="bg-gradient-to-b from-green-50 to-white p-8 pb-4 text-center">
          <div className="w-20 h-20 bg-green-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3 shadow-lg shadow-green-100">
            <Brain size={40} />
          </div>
          <p className="text-green-600 font-bold text-sm uppercase tracking-widest mb-2">¡Nuevo Taller!</p>
          <h3 className="text-3xl font-extrabold text-slate-900 leading-tight">
            Habilidades <span className="text-green-500">Cognitivas</span>
          </h3>
        </div>

        {/* Cuerpo con Datos del Flyer */}
        <div className="px-10 pb-10 space-y-6 text-center">
          <p className="text-slate-600 italic">"Aprender jugando también es crecer"</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100">
              <p className="text-[10px] text-yellow-600 font-bold uppercase">Frecuencia</p>
              <p className="text-sm font-bold text-slate-800">Lunes y Jueves</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
              <p className="text-[10px] text-blue-600 font-bold uppercase">Duración</p>
              <p className="text-sm font-bold text-slate-800">60 minutos</p>
            </div>
          </div>

          <div className="py-4 border-y border-slate-100">
            <p className="text-slate-500 text-xs font-medium uppercase mb-1">Inversión Mensual</p>
            <p className="text-4xl font-black text-slate-900">250 <span className="text-lg font-bold text-green-500">Soles</span></p>
          </div>

          <a
            href={WHATSAPP_LINKS.offer}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#20ba5a] transition-all transform hover:scale-[1.02] shadow-xl shadow-green-100"
          >
            <Send size={20} />
            Consultar por WhatsApp
          </a>
          
          <p className="text-[10px] text-slate-400">
            📍 {CLINIC_ADDRESS}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfferPopup;