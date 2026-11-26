/**
 * Ürün görselinin public URL'ini üretir.
 * Görseller public/products/<marka>/<oem>.jpg altında repoda tutulur.
 * @param imagePath - örn. "images/bobcat/01000152.jpg" veya "bobcat/01000152.jpg"
 */
export function getProductImageUrl(imagePath: string): string {
  if (!imagePath) return "/placeholder-product.svg";
  const cleanPath = imagePath.replace(/^images\//, "");
  return `/products/${cleanPath}`;
}
