import { getCollection, type CollectionEntry } from 'astro:content';

export type DocEntry = CollectionEntry<'docs'>;

export interface DocGroup {
  category: string;
  entries: DocEntry[];
}

export async function getDocGroups(): Promise<DocGroup[]> {
  const docs = await getCollection('docs');
  docs.sort((a, b) => {
    const category = a.data.category.localeCompare(b.data.category);
    if (category !== 0) return category;
    return a.data.order - b.data.order;
  });

  const groups: DocGroup[] = [];
  for (const entry of docs) {
    const last = groups.at(-1);
    if (last && last.category === entry.data.category) {
      last.entries.push(entry);
    } else {
      groups.push({ category: entry.data.category, entries: [entry] });
    }
  }
  return groups;
}
