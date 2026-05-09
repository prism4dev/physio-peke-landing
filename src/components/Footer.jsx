import { Instagram, Facebook } from 'lucide-react';
import TikTokIcon from './icons/TikTokIcon';
import Logo from './Logo';

const Footer = () => (
  <footer className="bg-slate-900 text-white py-12 px-8">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

      <Logo imgClassName="h-10" subtitle={false} nameClassName="text-white" />

      <p className="text-slate-400 text-sm">© 2026 Physio Peke. Todos los derechos reservados.</p>

      <div className="flex gap-6 items-center">
        <a
          href="https://www.instagram.com/physiopekehyo/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors transform hover:scale-110 duration-300"
          aria-label="Instagram"
        >
          <Instagram size={24} />
        </a>

        <a
          href="https://www.facebook.com/profile.php?id=100093244096840"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition-colors transform hover:scale-110 duration-300"
          aria-label="Facebook"
        >
          <Facebook size={24} />
        </a>

        <a
          href="https://www.tiktok.com/@physiopeke_hyo"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple-400 transition-colors transform hover:scale-110 duration-300"
          aria-label="TikTok"
        >
          <TikTokIcon size={24} />
        </a>
      </div>

    </div>
  </footer>
);

export default Footer;
