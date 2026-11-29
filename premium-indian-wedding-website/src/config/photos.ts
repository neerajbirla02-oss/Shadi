/// <reference types="vite/client" />

/**
 * PHOTOS
 * ──────
 * Drop your images into  src/assets/photos/  using these file names
 * (jpg, jpeg, png or webp):
 *
 *    couple.jpg   – a photo of the two of you together (shown in one large arch)
 *    bride.jpg    – Rinku's individual portrait   (optional)
 *    groom.jpg    – Prakash's individual portrait (optional)
 *
 * • If only couple.jpg exists, it is shown as a single framed portrait.
 * • If bride.jpg / groom.jpg exist, they are shown in their own arches.
 * • If nothing exists, tasteful monogram placeholders are shown.
 *
 * Images are bundled straight into the built page, so the final
 * dist/index.html stays a single self-contained file.
 */
const files = import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function find(key: string): string | undefined {
  const hit = Object.entries(files).find(([path]) =>
    path.split("/").pop()!.toLowerCase().startsWith(key),
  );
  return hit?.[1];
}

export const photos = {
  couple: find("couple"),
  bride: find("bride"),
  groom: find("groom"),
};
