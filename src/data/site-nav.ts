export type Lang = 'es' | 'en';

export interface NavLink {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  children?: NavLink[];
}

export interface SiteNav {
  brand: { name: string; icon?: string; href: string };
  items: NavLink[];
  contact: { label: string; kind: 'button' | 'link' };
  langSwitch: boolean;
}

const t = (lang: Lang, es: string, en: string) => (lang === 'es' ? es : en);

// Fuente única del header/menú. Los ítems y botones son los mismos en todas las páginas;
// solo cambia cuál está marcado como actual.
export function getSiteNav(lang: Lang = 'es'): SiteNav {
  return {
    brand: { name: 'Trinautta Labs', icon: '/logo-trinautta.png', href: '/' },
    items: [
      { id: 'servicios', label: t(lang, 'Servicios', 'Services'), href: `/${lang}/servicios/` },
      { id: 'nosotros', label: t(lang, 'Quiénes somos', 'About us'), href: `/${lang}/nosotros/` },
      { id: 'laboratorio', label: t(lang, 'Laboratorio', 'Lab'), href: `/${lang}/laboratorio/` },
    ],
    contact: { label: t(lang, 'Conversemos', "Let's talk"), kind: 'button' },
    langSwitch: true,
  };
}
