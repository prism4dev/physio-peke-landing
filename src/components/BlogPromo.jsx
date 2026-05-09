import { BookOpen } from 'lucide-react';
import fotoKaren from '../assets/FisioKaren.webp'; 
import FadeIn from './FadeIn'; // <--- 1. Importamos la animación

const BlogPromo = () => (
  // Agregué overflow-hidden a la sección para que la animación no cree barras de scroll laterales
  <section className="py-20 px-8 bg-gradient-to-r from-purple-50 to-blue-50 overflow-hidden">
    <div className="max-w-7xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-purple-100 flex flex-col md:flex-row items-center gap-10">
      
      {/* 2. La foto entra desde la izquierda */}
      <FadeIn direction="left" delay={0.2}>
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-purple-200 flex-shrink-0 mx-auto md:mx-0">
          <img 
            src={fotoKaren} 
            alt="Lic. Karen Florian" 
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </FadeIn>

      {/* 3. El texto entra desde la derecha, un instante después */}
      <FadeIn direction="right" delay={0.4} fullWidth={true}>
        <div className="flex-1 text-center md:text-left">
          <div className="inline-block bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-xs font-bold mb-4">
            ESPACIO EDUCATIVO
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
            FisioPediátrica Karen Florian
          </h2>
          <p className="text-slate-600 mb-6 text-lg">
            Descubre consejos, artículos y guías prácticas sobre el desarrollo motor de tus pequeños en el blog oficial de nuestra especialista.
          </p>
          <div className="inline-flex items-center gap-2 bg-purple-50 border-2 border-purple-100 text-purple-300 px-8 py-3 rounded-2xl font-bold cursor-not-allowed select-none mx-auto md:mx-0">
            <BookOpen size={20} />
            Próximamente el Blog
          </div>
        </div>
      </FadeIn>
      
    </div>
  </section>
);

export default BlogPromo;