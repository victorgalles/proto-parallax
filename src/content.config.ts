import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada arquivo .md em src/content/projects vira:
//  1) um bloco na página inicial
//  2) uma página própria em /projects/<nome-do-arquivo>
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.union([z.number(), z.string()]),          // 2026 ou "2025–2026"
    order: z.number().default(99),                    // menor = aparece primeiro
    summary: z.string().optional(),                   // texto curto da home (se vazio, usa description)
    description: z.string(),                          // texto completo (página do projeto)
    tags: z.array(z.string()).default([]),
    youtubeID: z.string().optional(),
    vimeoID: z.string().optional(),
    videoLocal: z.string().optional(),                // ex: "/videos/meu-video.mp4"
    image: z.string().optional(),                     // capa, se não tiver vídeo
    images: z
      .array(z.object({ src: z.string(), caption: z.string().optional() }))
      .default([]),                                   // fotos extras na página do projeto
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
    draft: z.boolean().default(false),                // true = escondido do site
  }),
});

export const collections = { projects };