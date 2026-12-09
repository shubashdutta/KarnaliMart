import CategoryDetailClient from "@/src/components/websitepages/CategoryDetailClient";
import React, { Suspense } from "react";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function CategoryDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CategoryDetailClient categoryId={id} />;
}

function CategoryDetailFallback() {
  return (
    <div className="min-h-screen bg-[#f6f8f6] pt-28 pb-14">
      <div className="mx-auto max-w-7xl animate-pulse space-y-4 px-4 sm:px-8">
        <div className="h-6 w-36 rounded-full bg-emerald-950/10" />
        <div className="h-10 w-72 rounded-xl bg-emerald-950/10" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-emerald-950/10" />
      </div>
    </div>
  );
}

export default function CategoryDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CategoryDetailFallback />}>
      <CategoryDetailLoader params={params} />
    </Suspense>
  );
}
