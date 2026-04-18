// All photo IDs verified 200 OK on Unsplash CDN (tested 2026-04-18)
// Format: ixlib=rb-4.0.3 for CDN delivery; q=90 maximum quality

const BASE = 'https://images.unsplash.com/photo-';
const PARAMS = '?ixlib=rb-4.0.3&auto=format&fit=crop&q=90';

export const CATEGORY_IMAGE_SETS: Record<string, string[]> = {
  sashimi: [
    `${BASE}1579584425555-c3ce17fd4351${PARAMS}&w=800`,
    `${BASE}1534482421-64566f976cfa${PARAMS}&w=800`,
    `${BASE}1526318896980-cf78c088247c${PARAMS}&w=800`,
  ],
  nigiri: [
    `${BASE}1499028344343-cd173ffc68a9${PARAMS}&w=800`,
    `${BASE}1555939594-58d7cb561ad1${PARAMS}&w=800`,
    `${BASE}1579871494447-9811cf80d66c${PARAMS}&w=800`,
  ],
  maki: [
    `${BASE}1562802378-063ec186a863${PARAMS}&w=800`,
    `${BASE}1526318896980-cf78c088247c${PARAMS}&w=800`,
    `${BASE}1579584425555-c3ce17fd4351${PARAMS}&w=800`,
  ],
  temaki: [
    `${BASE}1611143669185-af224c5e3252${PARAMS}&w=800`,
    `${BASE}1499028344343-cd173ffc68a9${PARAMS}&w=800`,
    `${BASE}1562802378-063ec186a863${PARAMS}&w=800`,
  ],
  entrantes: [
    `${BASE}1504674900247-0877df9cc836${PARAMS}&w=800`,
    `${BASE}1490645935967-10de6ba17061${PARAMS}&w=800`,
    `${BASE}1546069901-ba9599a7e63c${PARAMS}&w=800`,
  ],
  caliente: [
    `${BASE}1569050467447-ce54b3bbc37d${PARAMS}&w=800`,
    `${BASE}1547592166-23ac45744acd${PARAMS}&w=800`,
    `${BASE}1504674900247-0877df9cc836${PARAMS}&w=800`,
  ],
  yakitori: [
    `${BASE}1547592166-23ac45744acd${PARAMS}&w=800`,
    `${BASE}1569050467447-ce54b3bbc37d${PARAMS}&w=800`,
    `${BASE}1512621776951-a57141f2eefd${PARAMS}&w=800`,
  ],
  udon: [
    `${BASE}1569718212165-3a8278d5f624${PARAMS}&w=800`,
    `${BASE}1569050467447-ce54b3bbc37d${PARAMS}&w=800`,
    `${BASE}1547592166-23ac45744acd${PARAMS}&w=800`,
  ],
  tempura: [
    `${BASE}1598135753163-6167c1a1ad65${PARAMS}&w=800`,
    `${BASE}1504674900247-0877df9cc836${PARAMS}&w=800`,
    `${BASE}1414235077428-338989a2e8c0${PARAMS}&w=800`,
  ],
  ensaladas: [
    `${BASE}1540420773420-3366772f4999${PARAMS}&w=800`,
    `${BASE}1490645935967-10de6ba17061${PARAMS}&w=800`,
    `${BASE}1546069901-ba9599a7e63c${PARAMS}&w=800`,
  ],
  postres: [
    `${BASE}1563805042-7684c019e1cb${PARAMS}&w=800`,
    `${BASE}1611143669185-af224c5e3252${PARAMS}&w=800`,
    `${BASE}1540420773420-3366772f4999${PARAMS}&w=800`,
  ],
  omakase: [
    `${BASE}1579871494447-9811cf80d66c${PARAMS}&w=800`,
    `${BASE}1555939594-58d7cb561ad1${PARAMS}&w=800`,
    `${BASE}1579584425555-c3ce17fd4351${PARAMS}&w=800`,
  ],
};

export const HERO_IMAGES = {
  hero:    `${BASE}1579871494447-9811cf80d66c${PARAMS}&w=1920&h=1080`,
  chef:    `${BASE}1577219491135-ce391730fb2c${PARAMS}&w=1200`,
  kitchen: `${BASE}1504674900247-0877df9cc836${PARAMS}&w=1200`,
  team:    `${BASE}1562802378-063ec186a863${PARAMS}&w=800`,
  blog1:   `${BASE}1499028344343-cd173ffc68a9${PARAMS}&w=800`,
  blog2:   `${BASE}1579584425555-c3ce17fd4351${PARAMS}&w=800`,
  blog3:   `${BASE}1569718212165-3a8278d5f624${PARAMS}&w=800`,
};

export function getDishImage(categorySlug = 'sashimi', index = 0): string {
  const set = CATEGORY_IMAGE_SETS[categorySlug] ?? CATEGORY_IMAGE_SETS.sashimi;
  return set[index % set.length];
}

export const FALLBACK_IMAGE =
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E` +
  `%3Crect width='4' height='3' fill='%23F7D7D2'/%3E` +
  `%3Ctext x='2' y='1.9' text-anchor='middle' font-size='1.2' fill='%235F5852' opacity='.4'%3E食%3C/text%3E` +
  `%3C/svg%3E`;
