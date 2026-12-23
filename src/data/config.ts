/**
 * Constantes globales del sitio de la empresa (Fase Uno).
 */

export const SITE_CONFIG = {
  // Identificador del sitio en la base compartida (columna `site` de disertaciones).
  siteId: 'velocity',

  // Contacto
  email: 'mauriciogcode@gmail.com',
  // Formspree endpoint para el formulario de contacto
  formspreeEndpoint: 'https://formspree.io/f/xlgbvgek',
  // reCAPTCHA v2 (casilla) para el botón Enviar. Vacío = sin captcha.
  // La clave del portal de Mauricio está restringida a su dominio (Google la rechaza
  // en faseuno.com.ar). Si se crea una clave v2 para este dominio, pegar acá la site key.
  recaptchaSiteKey: '',

  // Idiomas
  defaultLang: 'es' as const,
  supportedLangs: ['es', 'en'] as const,
} as const;

export type SupportedLang = typeof SITE_CONFIG.supportedLangs[number];
