export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bailesrits-web.vercel.app"
).replace(/\/$/, "");

export const BUSINESS = {
  name: "Escuela de Baile Rits",
  phoneDisplay: "+51 940 299 490",
  phoneE164: "+51940299490",
  whatsapp: "51940299490",
  street: "Pje. Adan Mejía 135",
  district: "Jesús María",
  postalCode: "15072",
  city: "Lima",
  country: "PE",
  lat: -12.0752889,
  lng: -77.0370936,
  mapsUrl:
    "https://www.google.com/maps/place/Escuela+de+Baile+Rits/data=!4m7!3m6!1s0x9105c8f367cc19b1:0x25ca92a81a634cdf!8m2!3d-12.0752889!4d-77.0370936!16s%2Fg%2F11b6hndr_9!19sChIJsRnMZ_PIBZER30xjGqiSyiU?authuser=0&hl=es-419&g_ep=EgoyMDI2MTIxNi4wIJJjKgBIAVAD&rclk=1",
  instagram: "https://www.instagram.com/bailesrits/",
  facebook:
    "https://www.facebook.com/p/Escuela-de-Bailes-Rits-100063926888329/",
  hoursNote: "Horario: consúltanos por WhatsApp",
};

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general:
    "Hola, quiero solicitar información sobre las clases de Escuela de Baile Rits",
  horarios:
    "Hola, quisiera consultar los horarios de las clases en Escuela de Baile Rits",
  salsa:
    "Hola, quiero información sobre las clases de salsa desde cero en Escuela de Baile Rits",
  bachata:
    "Hola, quiero información sobre las clases de bachata desde cero en Escuela de Baile Rits",
  merengue:
    "Hola, quiero información sobre las clases de merengue y otros ritmos latinos en Escuela de Baile Rits",
  edades:
    "Hola, quiero información sobre las clases para adolescentes, jóvenes y adultos en Escuela de Baile Rits",
  coreografia:
    "Hola, quiero información sobre el ensayo de coreografías (por ejemplo, baile de novios) en Escuela de Baile Rits",
};
