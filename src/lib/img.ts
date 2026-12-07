// Project screenshots ship in two widths: the original (about 1400px) and a 720px copy for phones.
export const shotSrcSet = (src: string) =>
  `${src.replace(/\.webp$/, "-720.webp")} 720w, ${src} 1400w`;
