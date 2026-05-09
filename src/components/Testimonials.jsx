import { Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import FadeIn from './FadeIn';

const testimonialStyles = {
  blue:   { card: 'bg-blue-50/50 border-blue-100',    avatar: 'bg-blue-200',   name: 'text-blue-900' },
  orange: { card: 'bg-orange-50/50 border-orange-100', avatar: 'bg-orange-200', name: 'text-orange-900' },
  green:  { card: 'bg-green-50/50 border-green-100',   avatar: 'bg-green-200',  name: 'text-green-900' },
};

const testimonials = [
  { name: "Saskia Arauco Aguilar",       text: "Es un lugar excelente donde mi bebé encontró un lugar donde desarrollarse y sentirse feliz. La atención es muy buena y la conexión que mi bebé hizo con su profesora le ha ayudado a alcanzar sus etapas de desarrollo. Se los recomiendo mucho.", color: "blue",   emoji: "👩" },
  { name: "Jhannelyne Cunti Martínez",   text: "Como mamá, recomiendo a Physio Peke, ya que durante el tiempo que asistimos; vimos avances muy significativos en la condición que es tratada mi hija. El equipo de profesionales está altamente capacitado, trabaja con dedicación, paciencia y en coordinación con los médicos; además brinda un acompañamiento emocional muy valioso para los niños y las familias. Estamos profundamente agradecidos por el compromiso y la calidad humana con la que realizan su trabajo.", color: "orange", emoji: "👩" },
  { name: "Bryan Ricardo Abregu Velita", text: "Muy buena experiencia, todo el personal son muy amables y profesionales.",                                                                                                                                                                                                                                                                                                                                                                                                                                                                        color: "green",  emoji: "👨" },
];

const tiktokVideos = [
  "7603484837843881237",
  "7541817895215533313",
  "7522890551897771269",
];

const Testimonials = () => {
  const [tiktokVisible, setTiktokVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTiktokVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!tiktokVisible) return;
    if (document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) return;
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }, [tiktokVisible]);

  return (
    <section id="testimonios" ref={sectionRef} className="py-24 px-8 bg-blue-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">

        <FadeIn>
          <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-100 px-4 py-1.5 rounded-full text-yellow-600 text-sm font-bold mb-6">⭐ Casos Reales y Testimonios</div>
          <h2 className="text-4xl font-extrabold mb-12 text-slate-900">Lo que dicen <span className="text-orange-500">nuestras familias</span></h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 place-items-center">
          {tiktokVideos.map((id, index) => (
            <FadeIn key={id} delay={index * 0.2} fullWidth={true}>
              <div className="w-full flex justify-center items-start bg-white p-2 rounded-[2rem] shadow-xl border border-blue-50/50 hover:shadow-2xl transition-shadow min-h-[740px]">
                {tiktokVisible ? (
                  <blockquote
                    className="tiktok-embed"
                    cite={`https://www.tiktok.com/@physiopeke_hyo/video/${id}`}
                    data-video-id={id}
                    style={{ maxWidth: '100%', minWidth: '325px' }}
                  >
                    <section></section>
                  </blockquote>
                ) : (
                  <div className="flex items-center justify-center w-full h-full min-h-[740px] text-slate-300 text-sm">
                    <div className="text-center space-y-2">
                      <div className="text-4xl">🎬</div>
                      <p>Cargando video...</p>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.2} fullWidth={true}>
              <div className={`${testimonialStyles[t.color].card} border-2 p-8 rounded-[2.5rem] text-left relative hover:shadow-xl transition-all group h-full flex flex-col`}>
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, idx) => <Star key={idx} fill="currentColor" size={18} />)}
                </div>

                <p className="text-slate-700 text-lg mb-6 leading-relaxed italic flex-grow">"{t.text}"</p>

                <div className="flex items-center gap-4 mt-auto">
                  <div className={`w-12 h-12 ${testimonialStyles[t.color].avatar} rounded-full flex items-center justify-center text-xl flex-shrink-0`}>{t.emoji}</div>
                  <div>
                    <h4 className={`font-bold ${testimonialStyles[t.color].name} leading-tight`}>{t.name}</h4>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
