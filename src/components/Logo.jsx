import logoPhysio from '../assets/logo.png';

const Logo = ({ imgClassName = 'h-12', subtitle = true, nameClassName = '' }) => (
  <div className="flex items-center gap-2">
    <img src={logoPhysio} alt="Logo Physio Peke" className={`${imgClassName} w-auto object-contain`} />
    <div>
      <span className={`font-bold text-xl block leading-none ${nameClassName}`}>Physio Peke</span>
      {subtitle && <span className="text-xs text-slate-500 font-medium">Fisioterapia Pediátrica</span>}
    </div>
  </div>
);

export default Logo;
