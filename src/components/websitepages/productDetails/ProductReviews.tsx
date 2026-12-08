"use client";

import React, { useMemo, useState } from "react";
import { MessageSquarePlus, Star } from "lucide-react";

export interface ProductReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productName?: string;
  initialReviews?: ProductReviewItem[];
  onAddReview?: (review: Omit<ProductReviewItem, "id" | "createdAt">) => void;
}

const RATING_OPTIONS = [
  { value: 5, label: "5 Stars — Excellent quality" },
  { value: 4, label: "4 Stars — Very good" },
  { value: 3, label: "3 Stars — Good" },
  { value: 2, label: "2 Stars — Fair" },
  { value: 1, label: "1 Star — Needs improvement" },
];

export default function ProductReviews({
  productName = "Jumli Marsi Organic Red Rice",
  initialReviews = [],
  onAddReview,
}: ProductReviewsProps) {
  const [reviews, setReviews] = useState<ProductReviewItem[]>(initialReviews);
  const [rating, setRating] = useState<number>(5);
  const [author, setAuthor] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [submittedNote, setSubmittedNote] = useState<string>("");

  const stats = useMemo(() => {
    const total = reviews.length;
    if (total === 0) {
      return {
        total: 0,
        average: "0.0",
        counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } as Record<number, number>,
      };
    }

    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;

    for (const item of reviews) {
      const clamped = Math.min(5, Math.max(1, Math.round(item.rating)));
      counts[clamped] += 1;
      sum += clamped;
    }

    return {
      total,
      average: (sum / total).toFixed(1),
      counts,
    };
  }, [reviews]);

  const roundedAvg = Math.round(Number(stats.average));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newReview: ProductReviewItem = {
      id: `${Date.now()}`,
      author: author.trim() || "Verified Buyer",
      rating,
      comment: comment.trim(),
      createdAt: "Just now",
    };

    setReviews((prev) => [newReview, ...prev]);
    onAddReview?.({
      author: newReview.author,
      rating: newReview.rating,
      comment: newReview.comment,
    });

    setAuthor("");
    setComment("");
    setSubmittedNote("Thank you! Your review has been added.");
    setTimeout(() => setSubmittedNote(""), 3000);
  };

  return (
    <div className="space-y-6 text-[#143625]">
      {/* Top Summary + Share Your Experience Grid */}
      <div className="grid grid-cols-1 gap-5 rounded-2xl border border-[#DCEAD9] bg-[#F5F9F6]/70 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left: Total Reviews + Average Rating + Star Bars */}
        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#DCEAD9] bg-white p-5 sm:grid-cols-12 lg:col-span-7">
          {/* Total Reviews */}
          <div className="flex flex-col items-center justify-center border-b border-[#DCEAD9] pb-5 text-center sm:col-span-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#143625]/60">
              Total Reviews
            </span>
            <span className="mt-2 text-4xl font-bold tabular-nums text-[#143625]">
              {stats.total}
            </span>
          </div>

          {/* Average Rating */}
          <div className="flex flex-col items-center justify-center border-b border-[#DCEAD9] pb-5 text-center sm:col-span-4 sm:border-b-0 sm:border-r sm:pb-0 sm:px-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#143625]/60">
              Average Rating
            </span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-4xl font-bold tabular-nums text-[#00652c]">
                {stats.average}
              </span>
              <span className="text-sm font-semibold text-[#143625]/55">
                /5
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= roundedAvg
                      ? "fill-amber-400 text-amber-400"
                      : "fill-[#E6F0E8] text-[#DCEAD9]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Star Breakdown Bars */}
          <div className="space-y-2 sm:col-span-4 sm:pl-2">
            {[5, 4, 3, 2, 1].map((starLevel) => {
              const count = stats.counts[starLevel] ?? 0;
              const widthPercent =
                stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;

              return (
                <div
                  key={starLevel}
                  className="flex items-center gap-2 text-xs"
                >
                  <div className="flex shrink-0 items-center gap-0.5">
                    {Array.from({ length: starLevel }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-amber-400 text-amber-400"
                      />
                    ))}
                    {Array.from({ length: 5 - starLevel }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-[#F5F9F6] text-[#DCEAD9]"
                      />
                    ))}
                  </div>

                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E6F0E8]">
                    <div
                      className="h-full rounded-full bg-[#00652c] transition-all duration-300"
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>

                  <span className="w-4 text-right text-[11px] font-semibold tabular-nums text-[#143625]/70">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Share Your Experience Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between rounded-2xl border border-[#DCEAD9] bg-white p-5 lg:col-span-5"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F0E8] text-[#00652c]">
                  <MessageSquarePlus className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-bold text-[#143625] sm:text-base">
                  Share Your Experience
                </h3>
              </div>
              <span className="hidden text-[11px] font-medium text-[#143625]/60 sm:inline">
                {productName}
              </span>
            </div>

            <div>
              <label
                htmlFor="review-rating"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#143625]/70"
              >
                Select Rating
              </label>
              <select
                id="review-rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]/60 px-3.5 py-2.5 text-sm font-medium text-[#143625] outline-none transition focus:border-[#00652c] focus:bg-white"
              >
                {RATING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="review-author"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#143625]/70"
              >
                Your Name (Optional)
              </label>
              <input
                id="review-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g., Subash Dutta"
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]/60 px-3.5 py-2 text-sm text-[#143625] placeholder:text-[#143625]/40 outline-none transition focus:border-[#00652c] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="review-details"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#143625]/70"
              >
                Review Details
              </label>
              <textarea
                id="review-details"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share details of the grain quality, aroma, cooking texture, and delivery..."
                className="w-full resize-none rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]/60 px-3.5 py-2.5 text-sm text-[#143625] placeholder:text-[#143625]/40 outline-none transition focus:border-[#00652c] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="w-full rounded-xl bg-[#00652c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#166534] active:scale-[0.99]"
            >
              Submit Review
            </button>

            {submittedNote && (
              <p className="mt-2 text-center text-xs font-medium text-[#00652c]">
                {submittedNote}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* Customer Reviews List */}
      {reviews.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#143625]/70">
            Customer Reviews ({stats.total})
          </h4>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-[#DCEAD9] bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#143625]">
                    {rev.author}
                  </span>
                  <span className="text-xs text-[#143625]/55">
                    {rev.createdAt}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${
                        s <= rev.rating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-[#E6F0E8] text-[#DCEAD9]"
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#143625]/80">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
