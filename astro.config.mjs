// @ts-check
import { defineConfig } from 'astro/config';

import wysiwyg from 'astro-wysiwyg';

import solidJs from '@astrojs/solid-js';

// https://astro.build/config
export default defineConfig({
  integrations: [wysiwyg(), solidJs()]
});