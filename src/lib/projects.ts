import { getCollection } from 'astro:content';

/** Every project page in home-page order, for the "next project" link. */
export async function projectOrder() {
  const work = await getCollection('work');
  const cases = await getCollection('cases');
  return [
    ...work.map((w) => ({ id: w.id, order: w.data.order, title: w.data.title })),
    ...cases.map((c) => ({ id: c.id, order: c.data.order, title: c.data.title })),
  ].sort((a, b) => a.order - b.order);
}

export async function nextProject(id: string) {
  const all = await projectOrder();
  return all[(all.findIndex((p) => p.id === id) + 1) % all.length];
}
