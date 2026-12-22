import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        resolve(__dirname, 'index.html'),
        resolve(__dirname, 'features.html'),
        resolve(__dirname, 'athletes.html'),
        resolve(__dirname, 'coaches.html'),
        resolve(__dirname, 'pricing.html'),
        resolve(__dirname, 'faq.html'),
        resolve(__dirname, 'contact.html'),
        resolve(__dirname, 'privacy-policy.html'),
        resolve(__dirname, 'terms.html')
      ]
    }
  }
});

export default {
  base: './'
}
