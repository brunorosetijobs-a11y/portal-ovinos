import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    categoria: z.enum(['Brasil', 'Mundo', 'Preços', 'Sanidade', 'Genética']),
    fonte: z.string().optional(),
  }),
});

export const collections = { noticias };
