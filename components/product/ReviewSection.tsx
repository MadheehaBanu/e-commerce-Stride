"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { Review } from "@/types";
import StarRating from "@/components/ui/StarRating";
import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";

interface ReviewSectionProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

const ratingBreakdown = [
  { stars: 5, pct: 65 },
  { stars: 4, pct: 22 },
  { stars: 3, pct: 8 },
  { stars: 2, pct: 3 },
  { stars: 1, pct: 2 },
];

export default function ReviewSection({ reviews, rating, reviewCount }: ReviewSectionProps) {
  const [sort, setSort] = useState("recent");
  const [showAll, setShowAll] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const sorted = [...reviews].sort((a, b) => {
    if (sort === "highest") return b.rating - a.rating;
    if (sort === "lowest") return a.rating - b.rating;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const displayed = showAll ? sorted : sorted.slice(0, 3);

  return (
    <section id="reviews" className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold font-poppins">Customer Reviews</h2>
        <button
          onClick={() => setFormOpen(true)}
          className="text-sm font-medium border border-brand-black px-4 py-2 rounded-lg hover:bg-brand-black hover:text-white transition-colors"
        >
          Write a Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Average */}
        <div className="flex flex-col items-center justify-center p-6 bg-brand-offwhite rounded-2xl">
          <span className="text-6xl font-bold font-poppins">{rating}</span>
          <StarRating rating={rating} size={20} className="mt-2" />
          <p className="text-sm text-neutral-500 mt-1">{reviewCount} reviews</p>
        </div>

        {/* Breakdown */}
        <div className="md:col-span-2 space-y-2.5">
          {ratingBreakdown.map(({ stars, pct }) => (
            <div key={stars} className="flex items-center gap-3">
              <span className="text-sm w-8 text-right">{stars}</span>
              <Star size={14} className="fill-amber-400 text-amber-400 flex-shrink-0" />
              <div className="flex-1 bg-neutral-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-sm text-neutral-500 w-8">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="flex justify-end mb-4">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-brand-gray rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black"
        >
          <option value="recent">Most Recent</option>
          <option value="highest">Highest Rated</option>
          <option value="lowest">Lowest Rated</option>
        </select>
      </div>

      {/* Reviews */}
      <div>
        {displayed.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {!showAll && reviews.length > 3 && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-6 w-full py-3 border border-brand-gray rounded-xl text-sm font-medium hover:bg-brand-offwhite transition-colors"
        >
          Load More Reviews ({reviews.length - 3} remaining)
        </button>
      )}

      <ReviewForm isOpen={formOpen} onClose={() => setFormOpen(false)} />
    </section>
  );
}
