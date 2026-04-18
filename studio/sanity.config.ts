import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { documentInternationalization } from '@sanity/document-internationalization';
import { schemaTypes } from './schemas';

const LANGUAGES = [
  { id: 'es', title: 'Español' },
  { id: 'en', title: 'English' },
  { id: 'eu', title: 'Euskara' },
  { id: 'ja', title: '日本語' },
];

export default defineConfig({
  name: 'hanami-studio',
  title: '花見 Hanami CMS',
  projectId: '04zchr18',
  dataset: 'production',
  plugins: [
    structureTool(),
    visionTool(),
    documentInternationalization({
      supportedLanguages: LANGUAGES,
      schemaTypes: ['post'],
    }),
  ],
  schema: { types: schemaTypes },
});
