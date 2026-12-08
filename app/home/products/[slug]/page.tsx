import { Suspense } from "react";
import ProductDetailSection from "@/src/components/websitepages/productDetails/ProductDetailSection";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function ProductDetailContent({ params }: PageProps) {
  const { slug } = await params;
  return <ProductDetailSection slug={slug} />;
}

export default function ProductSlugPage({ params }: PageProps) {
  return (
    <main className="min-h-screen bg-[#F5F9F6] pt-16 sm:pt-20">
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm font-medium text-[#143625]">
            Loading product details...
          </div>
        }
      >
        <ProductDetailContent params={params} />
      </Suspense>
    </main>
  );
}
