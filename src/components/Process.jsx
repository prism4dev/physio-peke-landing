import FadeIn from './FadeIn';

const steps = [
  { n: 1, icon: "📋", title: "Evaluación Inicial",     text: "Realizamos una evaluación completa del desarrollo motor.", color: "blue" },
  { n: 2, icon: "📝", title: "Plan Personalizado",     text: "Diseñamos un plan adaptado a las metas de cada niño.",    color: "orange" },
  { n: 3, icon: "💚", title: "Sesiones Terapéuticas",  text: "Implementamos el tratamiento con actividades divertidas.", color: "green" },
  { n: 4, icon: "📈", title: "Seguimiento",            text: "Monitoreamos el progreso y ajustamos el plan según avances.", color: "purple" },
];

const stepStyles = {
  blue:   { circle: 'bg-blue-500 shadow-blue-200',    card: 'bg-blue-50/50 border-blue-100 hover:bg-blue-50',    title: 'text-blue-900' },
  orange: { circle: 'bg-orange-500 shadow-orange-200', card: 'bg-orange-50/50 border-orange-100 hover:bg-orange-50', title: 'text-orange-900' },
  green:  { circle: 'bg-green-500 shadow-green-200',   card: 'bg-green-50/50 border-green-100 hover:bg-green-50',   title: 'text-green-900' },
  purple: { circle: 'bg-purple-500 shadow-purple-200', card: 'bg-purple-50/50 border-purple-100 hover:bg-purple-50', title: 'text-purple-900' },
};

const Process = () => (
  <section className="py-24 px-8 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto text-center">

      <FadeIn>
        <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-1.5 rounded-full text-purple-600 text-sm font-bold mb-6">🚀 Proceso</div>
        <h2 className="text-4xl font-extrabold mb-4 text-slate-900">Cómo trabajamos con <span className="text-green-500">tu pequeño</span></h2>
        <p className="text-slate-500 mb-20 max-w-2xl mx-auto text-lg">Un proceso estructurado y transparente en cada paso del camino</p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {steps.map((s, i) => {
          const st = stepStyles[s.color];
          return (
            <FadeIn key={i} delay={i * 0.2} fullWidth={true}>
              <div className="relative group h-full pt-8">
                <div className={`w-16 h-16 ${st.circle} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-[-32px] relative z-20 shadow-lg group-hover:scale-110 transition-transform`}>
                  {s.n}
                </div>
                <div className={`${st.card} border-2 pt-16 p-8 rounded-[2.5rem] h-full transition-colors`}>
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <h3 className={`text-xl font-bold ${st.title} mb-4`}>{s.title}</h3>
                  <p className="text-slate-600 text-sm">{s.text}</p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  </section>
);

export default Process;
