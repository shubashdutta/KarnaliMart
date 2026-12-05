import ProductDetailSection from "@/src/components/websitepages/ProductDetailSection";
import { DEFAULT_PRODUCT_SLUG } from "@/src/components/common/productLinks";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return (
    <ProductDetailSection
      slug={slug.trim() || DEFAULT_PRODUCT_SLUG}
    />
  );
}
