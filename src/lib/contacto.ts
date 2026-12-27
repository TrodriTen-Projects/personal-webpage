/** Canales de contacto y redes. El correo de la web es web@ (decisión de Tomás). */
export const CONTACTO = {
  telefono: '+57 317 619 3232',
  whatsapp: 'https://wa.me/573176193232',
  correo: 'web@trodriten.com',
  linkedin: 'https://www.linkedin.com/in/tomasalbertorodriguez',
  github: 'https://github.com/TrodriTen',
  // Canal de Tecnología. El identificador va sin punto: YouTube no aceptó «trodri.ten».
  youtube: 'https://www.youtube.com/@trodriten',
  instagramTech: 'https://www.instagram.com/trodri.ten/',
  instagramVida: 'https://www.instagram.com/tomas.rodriguez.p/',
} as const;

export const whatsappLink = (mensaje: string): string => `${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
