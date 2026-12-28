import { getCollection } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const getCases = async () =>
  (await getCollection('troubleshooting')).sort((a, b) => a.data.order - b.data.order);
