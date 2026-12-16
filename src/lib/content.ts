import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

export const SITE = {
  title: 'Cam Wheeler',
  description: 'PhD Student at The University of Edinburgh',
  github: 'https://github.com/Cam-Wheeler',
  email: 'Cam.Wheeler@ed.ac.uk',
};

// URL prefix for each collection's pages.
const SECTION: Record<CollectionKey, string> = {
  projects: 'projects',
  papers: 'reading',
  writing: 'writing',
  series: 'series',
};

export function urlFor(entry: { collection: CollectionKey; id: string }) {
  return `/${SECTION[entry.collection]}/${entry.id}/`;
}

const byId = (a: { id: string }, b: { id: string }) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

// Drafts (`published: false`) are built by `npm run dev` only, like Jekyll's --unpublished.
const isVisible = (entry: { data: { published: boolean } }) => import.meta.env.DEV || entry.data.published;

export const getProjects = async () => (await getCollection('projects', isVisible)).sort(byId);
export const getPapers = async () => (await getCollection('papers', isVisible)).sort(byId);
export const getSeries = async () => (await getCollection('series', isVisible)).sort(byId);

/** All writing, oldest first. */
export async function getWriting() {
  return (await getCollection('writing', isVisible)).sort(
    (a, b) => a.data.date.valueOf() - b.data.date.valueOf() || byId(a, b),
  );
}

/** The posts in one series, in part order. */
export async function getSeriesParts(seriesId: string): Promise<CollectionEntry<'writing'>[]> {
  const parts = await getCollection(
    'writing',
    (post) => isVisible(post) && post.data.series?.id === seriesId,
  );
  return parts.sort((a, b) => (a.data.part ?? 0) - (b.data.part ?? 0));
}

/** "November 2025" */
export function formatMonth(date: Date) {
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** "1 part", "3 parts" */
export function countParts(n: number) {
  return `${n} part${n === 1 ? '' : 's'}`;
}
