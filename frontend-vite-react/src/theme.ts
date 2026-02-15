import { createSystem, defineConfig, defaultConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#e3f9e5' },
          100: { value: '#c1f2c2' },
          200: { value: '#9ee99f' },
          300: { value: '#7ad17d' },
          400: { value: '#56ba5b' },
          500: { value: '#32a339' },
          600: { value: '#26822b' },
          700: { value: '#1a611d' },
          800: { value: '#0d4010' },
          900: { value: '#002002' },
          neon: { value: '#39FF14' },
        },
        gray: {
          800: { value: '#1a1a1a' },
          900: { value: '#121212' },
        },
      },
      fonts: {
        heading: { value: `'Inter', sans-serif` },
        body: { value: `'Inter', sans-serif` },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.black}' },
        fg: { value: '{colors.white}' },
      }
    }
  },
  globalCss: {
    body: {
      bg: 'black',
      color: 'white',
    },
  },
});

const theme = createSystem(defaultConfig, config);

export default theme;
