export const DEFAULT_PRODUCT_SLUG = "jumli-marsh-rice";

export const getProductDetailHref = (
  href?: string,
  fallbackSlug?: string,
): string => {
  const pathname = href?.split(/[?#]/, 1)[0] ?? "";
  const pathSegments = pathname.split("/").filter(Boolean);
  const pathSlug = pathSegments[pathSegments.length - 1];
  const candidateSlug =
    pathSlug && pathSlug !== "products" ? pathSlug : fallbackSlug;
  const safeSlug = candidateSlug
    ?.trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return `/home/products/${safeSlug || DEFAULT_PRODUCT_SLUG}`;
};
