import FadeIn from './FadeIn';

const itemStyles = {
  blue:   { iconBg: 'bg-blue-50',   title: 'text-blue-900' },
  orange: { iconBg: 'bg-orange-50', title: 'text-orange-900' },
  purple: { iconBg: 'bg-purple-50', title: 'text-purple-900' },
  pink:   { iconBg: 'bg-pink-50',   title: 'text-pink-900' },
};

const ServiceItem = ({ emoji, title, desc, color }) => {
  const s = itemStyles[color];
  return (
    <div className="flex gap-4">
      <div className={`w-12 h-12 ${s.iconBg} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>{emoji}</div>
      <div>
        <h4 className={`font-bold ${s.title} text-lg`}>{title}</h4>
        <p className="text-slate-500 text-sm">{desc}</p>
      </div>
    </div>
  );
};

const Services = () => (
  <section id="servicios" className="py-24 px-8 bg-blue-50/30">
    <div className="max-w-7xl mx-auto">

      <FadeIn>
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full text-green-600 text-sm font-bold mb-6">🎯 Nuestros Servicios</div>
          <h2 className="text-4xl font-extrabold text-slate-900">Programas diseñados para cada <span className="text-blue-500">etapa del desarrollo</span></h2>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <FadeIn delay={0.2}>
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-blue-50 h-full">
            <div className="bg-blue-600 p-10 text-white">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-3xl font-bold mb-2">Fisioterapia Pediátrica</h3>
              <p className="text-blue-100">Tratamiento profesional especializado</p>
            </div>
            <div className="p-10 space-y-8">
              <ServiceItem emoji="👋" title="Motricidad Fina y Gruesa" desc="Desarrollamos habilidades de coordinación y control motor." color="blue" />
              <ServiceItem emoji="💪" title="Rehabilitación" desc="Recuperación post-lesión o condiciones neurológicas." color="blue" />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-orange-50 h-full">
            <div className="bg-orange-500 p-10 text-white">
              <div className="text-4xl mb-4">🎪</div>
              <h3 className="text-3xl font-bold mb-2">Peke Gym</h3>
              <p className="text-orange-100">Gimnasio terapéutico para el desarrollo</p>
            </div>
            <div className="p-10 space-y-8">
              <ServiceItem emoji="🤸" title="Coordinación Motora" desc="Actividades para mejorar la agilidad y destreza." color="orange" />
              <ServiceItem emoji="⚖️" title="Equilibrio" desc="Desarrollo del equilibrio estático y dinámico." color="orange" />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-purple-50 h-full">
            <div className="bg-purple-600 p-10 text-white">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-3xl font-bold mb-2">Psicología Infantil</h3>
              <p className="text-purple-100">Cuidado de la salud emocional y mental</p>
            </div>
            <div className="p-10 space-y-8">
              <ServiceItem emoji="❤️" title="Apoyo Emocional" desc="Gestión de emociones y fortalecimiento de la autoestima." color="purple" />
              <ServiceItem emoji="🧩" title="Terapia Conductual" desc="Intervención en pautas de comportamiento y socialización." color="purple" />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.8}>
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-pink-50 h-full">
            <div className="bg-pink-500 p-10 text-white">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-3xl font-bold mb-2">Guardería</h3>
              <p className="text-pink-100">Cuidado seguro y estimulante</p>
            </div>
            <div className="p-10 space-y-8">
              <ServiceItem emoji="🎨" title="Cuidado Recreativo" desc="Espacio seguro con actividades lúdicas supervisadas." color="pink" />
              <ServiceItem emoji="☀️" title="Socialización" desc="Interacción guiada para el desarrollo de habilidades sociales." color="pink" />
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

export default Services;
