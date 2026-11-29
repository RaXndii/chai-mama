/**
 * Which layout a screen gets (DECISIONS CM-026). The site is drawn for phones first; a tablet held upright is
 * laid out like a large phone (the picture's words above and below the pack, the shop on a sheet under it), a
 * tablet on its side and a laptop like a desktop. The stylesheet says the same in its media queries:
 * `(max-width: 900px), (max-width: 1100px) and (orientation: portrait)`.
 */
export const cardShop = (vw: number, vh: number): boolean => vw <= 900 || (vw <= 1100 && vh >= vw);
