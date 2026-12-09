"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FolderTree,
  Package,
  Sparkles,
} from "lucide-react";

import { useGetCategoryById } from "@/src/hooks/useCategory";

export type CategoryNode = {
  id: string;
  parentId?: string | null;
  name: string;
  slug: string;
  logo?: string | null;
  status?: string;
  description?: string | null;
  sortOrder?: number;
  children?: CategoryNode[];
};

type CategoryDetailClientProps = {
  categoryId: string;
};

const CategoryDetailClient = ({ categoryId }: CategoryDetailClientProps) => {
  const { data, isLoading, isError, error } = useGetCategoryById(categoryId);

  const category: CategoryNode | null = useMemo(() => {
    if (!data) return null;
    if (data?.data && typeof data.data === "object" && "name" in data.data) {
      return data.data as CategoryNode;
    }
    if (typeof data === "object" && "name" in data) {
      return data as CategoryNode;
    }
    return null;
  }, [data]);

  const activeChildren = useMemo(() => {
    if (!Array.isArray(category?.children)) return [];
    return category.children
      .filter((child) => !child.status || child.status === "ACTIVE")
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }, [category]);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-emerald-950">
      <section className="bg-[#084723] pt-28 pb-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-amber-300" />
              <span>Back to Products</span>
            </Link>

            {category?.parentId && (
              <Link
                href={`/category/${encodeURIComponent(category.parentId)}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:underline"
              >
                <FolderTree className="h-3.5 w-3.5" />
                <span>Parent Category</span>
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-6 w-36 rounded-full bg-white/15" />
              <div className="h-10 w-72 rounded-xl bg-white/15" />
              <div className="h-4 w-96 max-w-full rounded-lg bg-white/10" />
            </div>
          ) : isError || !category ? (
            <div className="rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-md">
              <h1 className="text-2xl font-bold text-white">
                Category not found
              </h1>
              <p className="mt-2 text-sm text-white/80">
                {(error as Error)?.message ||
                  "We couldn't load details for this category."}
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-emerald-950 transition hover:bg-amber-300"
              >
                <span>Browse All Products</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Karnali Mart Category
                  </span>

                  {category.status && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {category.status}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  {category.name}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {category.description ||
                    `Explore authentic ${category.name} sourced directly from Karnali.`}
                </p>
              </div>

              <div className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md sm:w-56">
                {category.logo ? (
                  <img
                    src={category.logo}
                    alt={category.name}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Package className="h-14 w-14 text-amber-300" />
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {!isLoading && !isError && category && (
        <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          {activeChildren.length > 0 ? (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-emerald-950">
                  Sub-Categories in {category.name}
                </h2>
                <p className="mt-1 text-xs text-emerald-900/70">
                  Select a sub-category to view its items.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {activeChildren.map((child) => (
                  <Link
                    key={child.id}
                    href={`/category/${encodeURIComponent(child.id)}`}
                    className="group flex items-center justify-between rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#084723]/30 hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#084723]/5 p-2">
                        {child.logo ? (
                          <img
                            src={child.logo}
                            alt={child.name}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <Package className="h-6 w-6 text-[#084723]" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-emerald-950 group-hover:text-[#084723]">
                          {child.name}
                        </h3>
                        {child.description && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-emerald-900/70">
                            {child.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-emerald-900/50 transition group-hover:translate-x-0.5 group-hover:text-[#084723]" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-8 shadow-sm sm:p-10">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-amber-600 uppercase">
                    {category.slug}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-emerald-950">
                    {category.name} Collection
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm text-emerald-900/75">
                    {category.description ||
                      `Browse available products under ${category.name}.`}
                  </p>
                </div>

                <Link
                  href={`/products?item=${encodeURIComponent(category.slug)}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#084723] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#084723]/90"
                >
                  <span>View Products</span>
                  <ArrowRight className="h-4 w-4 text-amber-300" />
                </Link>
              </div>
            </div>
          )}
        </main>
      )}
    </div>
  );
};

export default CategoryDetailClient;
