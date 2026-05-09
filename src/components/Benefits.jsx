import { Heart, Star, Target, Users } from 'lucide-react';
import FadeIn from './FadeIn';

const benefits = [
  { 
    icon: Heart, 
    title: "Atención Personalizada", 
    text: "Cada niño es único. Adaptamos nuestros tratamientos a sus necesidades específicas.", 
    theme: "blue" 
  },
  { 
    icon: Star, 
    title: "Terapia basada en el juego", 
    text: "Aprender jugando. Convertimos cada sesión en una experiencia alegre y motivadora.", 
    theme: "orange" 
  },
  { 
    icon: Target, 
    title: "Resultados Comprobados", 
    text: "Métodos basados en evidencia que muestran mejoras medibles en el desarrollo.", 
    theme: "green" 
  },
  { 
    icon: Users, 
    title: "Familia Incluida", 
    text: "Los padres son parte del equipo. Te enseñamos cómo continuar en casa.", 
    theme: "purple" 
  }
];

// Mapeamos los estilos explícitamente para que Tailwind no los borre (PurgeCSS)
const styles = {
  blue: {
    cardBg: "bg-blue-50/50",
    border: "border-blue-100",
    iconBg: "bg-blue-500",
    shadow: "shadow-blue-200",
    title: "text-blue-900",
    hover: "hover:bg-blue-50"
  },
  orange: {
    cardBg: "bg-orange-50/50",
    border: "border-orange-100",
    iconBg: "bg-orange-500",
    shadow: "shadow-orange-200",
    title: "text-orange-900",
    hover: "hover:bg-orange-50"
  },
  green: {
    cardBg: "bg-green-50/50",
    border: "border-green-100",
    iconBg: "bg-green-500",
    shadow: "shadow-green-200",
    title: "text-green-900",
    hover: "hover:bg-green-50"
  },
  purple: {
    cardBg: "bg-purple-50/50",
    border: "border-purple-100",
    iconBg: "bg-purple-500", // ¡Aquí está el color que faltaba!
    shadow: "shadow-purple-200",
    title: "text-purple-900",
    hover: "hover:bg-purple-50"
  }
};

const Benefits = () => (
  <section className="py-24 px-8 bg-white">
    <div className="max-w-7xl mx-auto text-center">
      
      {/* Animamos el título */}
      <FadeIn>
        <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full text-orange-600 text-sm font-bold mb-6">
          ✨ Beneficios
        </div>
        <h2 className="text-4xl font-extrabold mb-4 text-slate-900">
          ¿Por qué elegir <span className="text-orange-500">Physio Peke?</span>
        </h2>
        <p className="text-slate-500 mb-16 max-w-2xl mx-auto text-lg">
          Nos comprometemos con el bienestar y desarrollo integral de cada niño
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          const style = styles[b.theme];

          return (
            // Envolvemos CADA tarjeta con FadeIn y usamos el índice 'i' para el retraso
            <FadeIn key={i} delay={i * 0.1} fullWidth={true}> 
              <div className={`${style.cardBg} border-2 ${style.border} p-8 rounded-[2.5rem] text-left ${style.hover} transition-all duration-300 group h-full`}>
                <div className={`w-14 h-14 ${style.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${style.shadow} group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={28} fill={i < 2 ? "white" : "none"} />
                </div>
                <h3 className={`text-xl font-bold ${style.title} mb-4`}>{b.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{b.text}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  </section>
);

export default Benefits;