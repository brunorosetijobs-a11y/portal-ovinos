import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categoriaIds, escopos, regioes, produtos } from './data/taxonomia';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    categoria: z.enum(categoriaIds),
    escopo: z.enum(escopos),
    regiao: z.enum(regioes).optional(),
    produto: z.array(z.enum(produtos)).default([]),
    fonte: z.string().optional(),
  }),
});

export const collections = { noticias };
