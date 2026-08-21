 
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Configuración básica para activar Tailwind y las transiciones de página
export default defineConfig({
  integrations: [tailwind()],
});
