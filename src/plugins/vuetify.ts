import { aliases, mdi } from "vuetify/iconsets/mdi";
import { createVuetify } from "vuetify";

// For test use. Do not include createVuetify()
// see https://next.vuetifyjs.com/en/features/treeshaking/
//import * as components from 'vuetify/components';
//import * as directives from 'vuetify/directives';

// Translations provided by Vuetify
import { en } from "vuetify/locale";

// Styles
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

// theme Specific Colors
export const THEME_COLORS = {
  "roman-dark-navy": "#00276b",
  "roman-light-cyan": "#dbfeff",
  "roman-secondary-blue": "#70cbff",
  "roman-accent-red": "#e2433b",

  "background-darker-navy": "#000E26",
  
  "color-off-white": "#F5F5F5", 
  "color-tone-gray-1": "#DcE0E3",
  "color-tone-gray-2": "#6a6E6E",
  "color-tone-gray-3": "#313333", 
  "color-tone-gray-4": "#1F2121",
  
  "color-tone-1": "#dbfeff",
  "color-tone-2": "#70cbff",
  "color-tone-3": "#00276b",

} as const;

export default createVuetify({
  // Icon Fonts
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: {
      mdi,
    },
  },
  locale: {
    locale: "en",
    fallback: "en",
    messages: { en },
  },
  theme: {
    defaultTheme: "custom",
    themes: {
      custom: {
        dark: true,
        colors: {
          
          primary: THEME_COLORS["roman-light-cyan"],
          secondary: THEME_COLORS["roman-secondary-blue"],

          // Main "v-application" background color
          background: THEME_COLORS["background-darker-navy"],
          surface: THEME_COLORS["roman-dark-navy"],

          // "on-surface": THEME_COLORS["color-off-white"],
          "on-surface": THEME_COLORS["roman-light-cyan"],
          // "on-primary": THEME_COLORS["background-darker-navy"],
        
        
          "surface-light": THEME_COLORS["color-tone-gray-3"],
          // "surface-variant": THEME_COLORS["color-tone-gray-4"],
          // "on-surface-variant": THEME_COLORS["color-off-white"],
          
          highlight: THEME_COLORS["roman-accent-red"],
          ...THEME_COLORS,
        },
      },
    },
  },
});

// Export for test.
//export { components, directives };
