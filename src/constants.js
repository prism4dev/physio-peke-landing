export const WHATSAPP_NUMBER = '51956923729';

const base = `https://wa.me/${WHATSAPP_NUMBER}`;

export const WHATSAPP_LINKS = {
  general:     `${base}?text=${encodeURIComponent('Hola, quisiera información sobre las terapias')}`,
  appointment: `${base}?text=${encodeURIComponent('Hola, vengo de la página web y deseo agendar una evaluación')}`,
  offer:       `${base}?text=${encodeURIComponent('¡Hola Physio Peke! 👋 Escribo por el evento de Habilidades Cognitivas. Me gustaría recibir más información.')}`,
  hero:        base,
};

export const CLINIC_ADDRESS = 'Jr. Blenda N°165, Urb. Millotingo - El Tambo';
export const CLINIC_PHONE = '+51 956 923 729';

export const SITE_URL = 'https://physiopeke.pe';
