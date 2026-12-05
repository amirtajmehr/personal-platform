import { getCollection } from 'astro:content';

export const getCapabilities = async () =>
  (await getCollection('capabilities')).sort((a, b) => a.data.order - b.data.order);

export const getExperience = async () =>
  (await getCollection('experience')).sort((a, b) => a.data.order - b.data.order);

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const getKnowledge = async () =>
  (await getCollection('knowledge')).sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());

export const getSongs = async () =>
  (await getCollection('songs')).sort((a, b) => a.data.title.localeCompare(b.data.title, 'fa'));

/** Rough reading time for Markdown bodies. */
export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
