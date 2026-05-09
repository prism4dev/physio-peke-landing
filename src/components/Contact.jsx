import { MapPin, Clock, Phone } from 'lucide-react';
import FadeIn from './FadeIn';

const cardStyles = {
  blue:   { border: 'border-blue-100',   iconBg: 'bg-blue-500',   title: 'text-blue-900' },
  orange: { border: 'border-orange-100', iconBg: 'bg-orange-500', title: 'text-orange-900' },
};

const ContactCard = ({ icon: Icon, title, text, color }) => {
  const s = cardStyles[color];
  return (
    <div className={`bg-white p-8 rounded-[2rem] shadow-md border-2 ${s.border} flex items-start gap-6 hover:shadow-xl transition-shadow`}>
      <div className={`w-12 h-12 ${s.iconBg} text-white rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={24} />
      </div>
      <div>
        <h4 className={`text-xl font-bold ${s.title} mb-1`}>{title}</h4>
        <p className="text-slate-600">{text}</p>
      </div>
    </div>
  );
};

const Contact = () => (
  <section id="contacto" className="py-24 px-8 bg-blue-50/30 overflow-hidden">
    <div className="max-w-7xl mx-auto">

      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">
            Visítanos o <span className="text-orange-500">contáctanos</span>
          </h2>
          <p className="text-slate-500 mt-4 text-lg">Estamos aquí para ayudarte. Agenda tu cita hoy mismo.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        <FadeIn direction="left" delay={0.2} fullWidth={true}>
          <div className="w-full h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.673407551326!2d-75.21952089999999!3d-12.0659774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910e970015d9262f%3A0x8e489a8274919d98!2sPhysio%20Peke!5e0!3m2!1ses-419!2spe!4v1773098327070!5m2!1ses-419!2spe"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Physio Peke en Google Maps"
            ></iframe>
          </div>
        </FadeIn>

        <div className="space-y-6">

          <FadeIn direction="right" delay={0.3} fullWidth={true}>
            <ContactCard icon={MapPin} title="Dirección" text="Jr. Blenda N°165, Urb. Millotingo - El Tambo" color="blue" />
          </FadeIn>

          <FadeIn direction="right" delay={0.5} fullWidth={true}>
            <div className="bg-white p-8 rounded-[2rem] shadow-md border-2 border-green-100 flex items-start gap-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-500 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={24} />
              </div>
              <div className="w-full">
                <h4 className="text-xl font-bold text-green-900 mb-1">Horarios</h4>
                <div className="text-slate-600 text-sm">
                  <p className="flex justify-between border-b border-slate-100 py-1"><span>Lunes - Viernes:</span> <span>9:00 - 18:00</span></p>
                  <p className="flex justify-between border-b border-slate-100 py-1"><span>Sábados:</span> <span>9:00 - 14:00</span></p>
                  <p className="flex justify-between py-1 text-red-400 font-medium"><span>Domingos:</span> <span>Cerrado</span></p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.7} fullWidth={true}>
            <ContactCard icon={Phone} title="Contacto" text="+51 956 923 729" color="orange" />
          </FadeIn>

        </div>
      </div>
    </div>
  </section>
);

export default Contact;
