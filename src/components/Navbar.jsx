import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { WHATSAPP_LINKS } from '../constants';

const navLinks = [
  { href: '#inicio',      label: 'Inicio' },
  { href: '#servicios',   label: 'Servicios' },
  { href: '#equipo',      label: 'Equipo' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#contacto',    label: 'Contacto' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.slice(1));
    const observers = sectionIds.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    }).filter(Boolean);

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center justify-between px-8 py-4">
        <Logo />

        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          {navLinks.map(link => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`transition border-b-2 pb-0.5 ${
                  isActive
                    ? 'text-blue-600 border-blue-500'
                    : 'border-transparent hover:text-blue-600 hover:border-blue-200'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 text-white p-3 md:px-6 md:py-2.5 rounded-full flex items-center justify-center gap-2 hover:bg-blue-600 transition shadow-lg shadow-blue-100 font-semibold"
          >
            <Phone size={18} />
            <span className="hidden md:block">Agendar Cita</span>
          </a>

          <button
            onClick={() => setMenuOpen(prev => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-8 py-4 flex flex-col gap-1 font-medium text-slate-600 shadow-lg">
          {navLinks.map(link => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3 transition border-b border-slate-50 last:border-0 ${
                  isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
