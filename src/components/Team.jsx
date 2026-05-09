import { UserCheck } from 'lucide-react';
import FadeIn from './FadeIn'; // Importamos la animación

import fotoPatricia from '../assets/FisioKaren.webp';
import fotoRoberto from '../assets/FisioKaren.webp';
import fotoLaura from '../assets/FisioKaren.webp';

const memberStyles = {
  blue:   { border: 'border-blue-100',   badge: 'bg-blue-500',   name: 'text-blue-900' },
  orange: { border: 'border-orange-100', badge: 'bg-orange-500', name: 'text-orange-900' },
  green:  { border: 'border-green-100',  badge: 'bg-green-500',  name: 'text-green-900' },
};

const staff = [
  { name: "Dra. Patricia Morales", role: "Fisioterapeuta Pediátrica", special: "Especialista en Neurología",          color: "blue",   img: fotoPatricia },
  { name: "Lic. Roberto Sánchez",  role: "Terapeuta Ocupacional",     special: "Especialista en Desarrollo Motor",    color: "orange", img: fotoRoberto },
  { name: "Dra. Laura Jiménez",    role: "Fisioterapeuta Pediátrica", special: "Especialista en Estimulación Temprana", color: "green",  img: fotoLaura },
];

const Team = () => (
  <section id="equipo" className="py-24 px-8 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto text-center">
      
      <FadeIn>
        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full text-green-600 text-sm font-bold mb-6">👨‍⚕️ Nuestro Equipo</div>
        <h2 className="text-4xl font-extrabold mb-4 text-slate-900">Profesionales <span className="text-blue-500">apasionados</span> por tu hijo</h2>
        <p className="text-slate-500 mb-20 max-w-2xl mx-auto text-lg">Expertos certificados con años de experiencia en fisioterapia pediátrica</p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {staff.map((s, i) => (
          <FadeIn key={i} delay={i * 0.2} fullWidth={true}>
            <div className="group h-full flex flex-col">
              <div className={`relative rounded-[2.5rem] overflow-hidden border-4 ${memberStyles[s.color].border} shadow-lg group-hover:shadow-2xl transition-all h-[350px]`}>
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute bottom-4 left-4 ${memberStyles[s.color].badge} text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md`}>
                  <UserCheck size={14} /> Certificado
                </div>
              </div>
              <div className="mt-6 text-left px-4 flex-grow">
                <h3 className={`text-2xl font-bold ${memberStyles[s.color].name}`}>{s.name}</h3>
                <p className="text-slate-600 font-medium">{s.role}</p>
                <p className="text-slate-400 text-sm mt-1">{s.special}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default Team;