/* Configuración de Tailwind utilizada por las páginas Vitalia */
/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'light-primary': '#005235',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#1B6B4A',
        'light-on-primary-container': '#9CE9BF',
        'light-secondary': '#496455',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#C8E7D3',
        'light-on-secondary-container': '#4D6959',
        'light-tertiary': '#753134',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#92484A',
        'light-on-tertiary-container': '#FFCCCC',
        'light-error': '#BA1A1A',
        'light-on-error': '#FFFFFF',
        'light-error-container': '#FFDAD6',
        'light-on-error-container': '#93000A',
        'light-background': '#F7FAF5',
        'light-on-background': '#181D1A',
        'light-surface': '#F7FAF5',
        'light-surface-dim': '#D7DBD6',
        'light-surface-bright': '#F7FAF5',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F1F5EF',
        'light-surface-container': '#EBEFEA',
        'light-surface-container-high': '#E6E9E4',
        'light-surface-container-highest': '#E0E3DE',
        'light-on-surface': '#181D1A',
        'light-surface-variant': '#DBE5DC',
        'light-on-surface-variant': '#3F4943',
        'light-outline': '#6F7A72',
        'light-outline-variant': '#BFC9C0',
        'light-inverse-surface': '#2D312E',
        'light-inverse-on-surface': '#EEF2ED',
        'light-inverse-primary': '#8AD6AE',
        'light-shadow': '#000000',
        'light-scrim': '#000000',
        'dark-primary': '#8AD6AE',
        'dark-on-primary': '#003823',
        'dark-primary-container': '#1B6B4A',
        'dark-on-primary-container': '#9CE9BF',
        'dark-secondary': '#AFCEBA',
        'dark-on-secondary': '#1B3628',
        'dark-secondary-container': '#344F40',
        'dark-on-secondary-container': '#A1BFAC',
        'dark-tertiary': '#FFB3B3',
        'dark-on-tertiary': '#581B1F',
        'dark-tertiary-container': '#92484A',
        'dark-on-tertiary-container': '#FFCCCC',
        'dark-error': '#FFB4AB',
        'dark-on-error': '#690005',
        'dark-error-container': '#93000A',
        'dark-on-error-container': '#FFDAD6',
        'dark-background': '#101412',
        'dark-on-background': '#E0E3DE',
        'dark-surface': '#101412',
        'dark-surface-dim': '#101412',
        'dark-surface-bright': '#363A37',
        'dark-surface-container-lowest': '#0B0F0D',
        'dark-surface-container-low': '#181D1A',
        'dark-surface-container': '#1C211E',
        'dark-surface-container-high': '#272B28',
        'dark-surface-container-highest': '#323633',
        'dark-on-surface': '#E0E3DE',
        'dark-surface-variant': '#3F4943',
        'dark-on-surface-variant': '#BFC9C0',
        'dark-outline': '#89938B',
        'dark-outline-variant': '#3F4943',
        'dark-inverse-surface': '#E0E3DE',
        'dark-inverse-on-surface': '#2D312E',
        'dark-inverse-primary': '#1B6B4A',
        'dark-shadow': '#000000',
        'dark-scrim': '#000000',
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '10px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '64px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Alata"', 'sans-serif'],
        'headline': ['"Alata"', 'sans-serif'],
        'title': ['"Instrument Sans"', 'sans-serif'],
        'body': ['"Instrument Sans"', 'sans-serif'],
        'label': ['"Instrument Sans"', 'sans-serif'],
        'mono': ['"Red Hat Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['52px', { lineHeight: '60px', letterSpacing: '-0.5px', fontWeight: '400' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.15px', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '400' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.15px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '500' }],
        'mono-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '280ms',
        'surface-exit': '180ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;

/* Funciones de navegación de la presentación */
let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const tabs = document.querySelectorAll('.slide-tab');
    const counter = document.getElementById('slide-counter');

    function renderSlide() {
      slides.forEach((s, idx) => {
        if (idx === currentSlide) {
          s.classList.remove('hidden');
          s.classList.add(idx === 0 || idx === 3 || idx === 4 ? 'grid' : 'flex');
        } else {
          s.classList.add('hidden');
          s.classList.remove('grid', 'flex');
        }
      });
      tabs.forEach((t, idx) => {
        if (idx === currentSlide) {
          t.className = 'slide-tab px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors duration-state-change';
        } else {
          t.className = 'slide-tab px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change';
        }
      });
      counter.textContent = `Diapositiva ${currentSlide + 1} de ${slides.length}`;
    }

    function goToSlide(idx) {
      currentSlide = Math.max(0, Math.min(slides.length - 1, idx));
      renderSlide();
    }
    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });

    renderSlide();
