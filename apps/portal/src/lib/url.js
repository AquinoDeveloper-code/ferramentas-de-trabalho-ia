// Monta links respeitando o base path configurado em astro.config.mjs.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p = '') => `${base}/${p}`;
