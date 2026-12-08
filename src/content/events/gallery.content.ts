/** Editable content of the events gallery (kept out of the client component so the server can read it). */
const tile = (id: string, n: number) => ({ src: `/images/gallery/${id}.webp`, alt: `TCLG event highlight ${n}` });

export const eventGalleryContent = {
  images: Array.from({ length: 16 }, (_, i) => tile(`g${String(i + 1).padStart(2, "0")}`, i + 1)),
  loadMoreLabel: "Load More",
};

export type EventGalleryContent = typeof eventGalleryContent;
