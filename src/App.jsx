import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OfferPopup from './components/OfferPopup';
import Benefits from './components/Benefits';
import Services from './components/Services';
import BlogPromo from './components/BlogPromo';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Helmet } from 'react-helmet-async';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_LINKS, SITE_URL } from './constants';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Physio Peke",
  "description": "Centro especializado en fisioterapia pediátrica, estimulación temprana y desarrollo motor.",
  "telephone": "+51956923729",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jr. Blenda N°165, Urb. Millotingo",
    "addressLocality": "El Tambo",
    "addressRegion": "Junín",
    "addressCountry": "PE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -12.0659774,
    "longitude": -75.21952089999999
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "09:00",
      "closes": "14:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/physiopekehyo/",
    "https://www.facebook.com/profile.php?id=100093244096840",
    "https://www.tiktok.com/@physiopeke_hyo"
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">

      <Helmet>
        <title>Physio Peke | Terapia Física y Rehabilitación Infantil en Huancayo</title>
        <meta name="description" content="Centro especializado en fisioterapia pediátrica, estimulación temprana y desarrollo motor. ¡Agenda tu evaluación en El Tambo, Huancayo!" />
        <meta name="theme-color" content="#3B82F6" />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Physio Peke | Terapia Física y Rehabilitación Infantil en Huancayo" />
        <meta property="og:description" content="Centro especializado en fisioterapia pediátrica, estimulación temprana y desarrollo motor. ¡Agenda tu evaluación en El Tambo, Huancayo!" />
        <meta property="og:locale" content="es_PE" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Physio Peke | Terapia Física y Rehabilitación Infantil en Huancayo" />
        <meta name="twitter:description" content="Centro especializado en fisioterapia pediátrica, estimulación temprana y desarrollo motor." />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <OfferPopup />
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Services />
        <BlogPromo />
        <Process />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />

      <motion.a
        href={WHATSAPP_LINKS.appointment}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', bounce: 0.5 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
        aria-label="Contactar por WhatsApp"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold text-sm">
          Agendar Evaluación &nbsp;
        </span>
        <MessageCircle size={30} fill="currentColor" />
      </motion.a>
    </div>
  );
}

export default App;
