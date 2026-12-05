/**
 * Photography manifest. All images are royalty-free Pexels photos (Pexels licence: free for
 * commercial use, no attribution required), served from Pexels' CDN with responsive widths.
 *
 * To swap a photo: change the `id` (the number at the end of any pexels.com/photo/... URL),
 * or replace `id` with a `url` pointing at your own file in /public/images.
 * CONFIRM: owner may prefer to replace these with photos of their own vehicles and premises.
 */
export const IMAGES = {
  hero: { id: 5410923, alt: 'Cargo truck travelling along an open highway at sunset' },
  domestic: { id: 6699397, alt: 'Courier handing a parcel to a customer' },
  cargo: { id: 10834810, alt: 'Stacks of cargo boxes inside a warehouse' },
  parcel: { id: 6169046, alt: 'Delivery professional carrying cardboard parcels' },
  transport: { id: 29057946, alt: 'Commercial cargo trucks on an Indian highway' },
  warehouse: { id: 5156696, alt: 'Organised packages on warehouse shelves' },
  about: { id: 6407433, alt: 'Courier loading packages into a white delivery van' },
  business: { id: 6169059, alt: 'Delivery man carrying cartons to a loading dock' },
  kerala: { id: 9754798, alt: 'Cargo truck on a tree-lined road' },
  cta: { id: 6169670, alt: 'Workers loading boxes into a delivery van at a warehouse' },
}

const BASE = 'https://images.pexels.com/photos'

export const imageUrl = (key, width = 1200) => {
  const img = IMAGES[key]
  if (img.url) return img.url
  return `${BASE}/${img.id}/pexels-photo-${img.id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
}

export const imageSrcSet = (key, widths = [480, 800, 1200, 1600]) =>
  IMAGES[key].url ? undefined : widths.map((w) => `${imageUrl(key, w)} ${w}w`).join(', ')
