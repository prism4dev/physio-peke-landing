import { MessageCircle } from 'lucide-react';
import FadeIn from './FadeIn';
import { WHATSAPP_LINKS } from '../constants';

const Hero = () => (
  <section id="inicio" className="relative px-8 py-16 md:py-24 overflow-hidden bg-gradient-to-br from-white to-blue-50">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      
      {/* Texto: Entra desde la izquierda */}
      <FadeIn direction="left" delay={0.2}>
        <div className="z-10 text-left">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-600 text-sm font-semibold mb-6">
            ✨ Centro Especializado en Pediatría
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Neuro desarrollo y <span className="text-blue-500">Ortopedia infantil</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            Moverse bien es vivir mejor. Ayudamos a los más pequeños a desarrollar sus habilidades motoras en un ambiente divertido y profesional.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href={WHATSAPP_LINKS.hero} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-green-600 transition shadow-xl shadow-green-100">
              <MessageCircle fill="currentColor" size={20} />
              Agendar por WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 border-t border-slate-200 pt-8 text-center md:text-left">
            <div>
              <div className="text-blue-600 font-bold text-2xl">+500</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Niños Atendidos</div>
            </div>
            <div>
              <div className="text-orange-500 font-bold text-2xl">5+</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Años Experiencia</div>
            </div>
            <div>
              <div className="text-yellow-500 font-bold text-2xl">4.9</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Calificación</div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Imagen: Entra desde la derecha */}
      <FadeIn direction="right" delay={0.4}>
        <div className="relative">
          <div className="relative z-10 rounded-[3rem] border-[12px] border-white shadow-2xl overflow-hidden transform md:rotate-3 transition-transform hover:rotate-0 duration-500">
            <img
              src="https://confiasalud.pe/wp-content/uploads/2023/01/Rehabilitacion-pediatrica-01.jpg"
              alt="Fisioterapeuta realizando terapia pediátrica con niño en Physio Peke, Huancayo"
              fetchpriority="high"
              width="800"
              height="400"
              className="w-full h-[400px] object-cover"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-300/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-green-300/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </FadeIn>
      
    </div>
  </section>
);

export default Hero;