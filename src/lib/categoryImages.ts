// Unsplash placeholder images per category slug (libre uso, auto=format → AVIF/WebP)
export const CATEGORY_IMAGES: Record<string, string> = {
  sashimi:   'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=800&auto=format&fit=crop',
  nigiri:    'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop',
  maki:      'https://images.unsplash.com/photo-1617196034096-960c903a3f28?w=800&auto=format&fit=crop',
  temaki:    'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&auto=format&fit=crop',
  entrantes: 'https://images.unsplash.com/photo-1564844536308-50b6f3fdabfe?w=800&auto=format&fit=crop',
  caliente:  'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&auto=format&fit=crop',
  yakitori:  'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop',
  udon:      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop',
  tempura:   'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=800&auto=format&fit=crop',
  ensaladas: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop',
  postres:   'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop',
  omakase:   'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&auto=format&fit=crop',
};

export function getCategoryImage(categorySlug?: string): string {
  if (!categorySlug) return CATEGORY_IMAGES.sashimi;
  return CATEGORY_IMAGES[categorySlug] ?? CATEGORY_IMAGES.sashimi;
}

// Unique per-dish offset so same category doesn't look identical
export function getDishImage(categorySlug?: string, dishIndex = 0): string {
  const base = getCategoryImage(categorySlug);
  // Vary the crop slightly per dish
  const crops = ['&crop=center', '&crop=top', '&crop=bottom', '&crop=left', '&crop=right'];
  return base + crops[dishIndex % crops.length];
}
