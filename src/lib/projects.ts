import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => !p.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || String(b.data.date).localeCompare(String(a.data.date)));
}

export const projectUrl = (p: Project) => `/projects/${p.id}`;

export function coverImage(p: Project): string | undefined {
  if (p.data.image) return p.data.image;
  if (p.data.youtubeID) return `https://i.ytimg.com/vi/${p.data.youtubeID}/maxresdefault.jpg`;
  return undefined;
}

// Se o texto do .md estiver vazio (ou só com comentários), não mostra a seção
export function hasBody(p: Project): boolean {
  return (p.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim().length > 0;
}
