import ProductDetailSection from "@/src/components/websitepages/ProductDetailSection";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function ProductDetailContent({ params }: PageProps) {
  const { slug } = await params;
  return <ProductDetailSection slug={slug} />;
}

export default function ProductSlugPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F9F6] px-4 pt-24 text-center text-sm font-medium text-[#143625]">
          Loading product details...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
