"use client";
import { useState } from "react";
import { ThumbsUp, CheckCircle } from "lucide-react";
import { Review } from "@/types";
import StarRating from "@/components/ui/StarRating";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const [helpful, setHelpful] = useState(review.helpful);
  const [voted, setVoted] = useState(false);

  const handleHelpful = () => {
    if (!voted) {
      setHelpful((h) => h + 1);
      setVoted(true);
    }
  };

  return (
    <div className="py-5 border-b border-brand-gray last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-black text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
            {review.author[0]}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-sm">{review.author}</span>
              {review.verified && (
                <span className="flex items-center gap-0.5 text-brand-success text-xs">
                  <CheckCircle size={12} />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400">
              {new Date(review.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <StarRating rating={review.rating} size={14} />
      </div>
      <div className="mt-3">
        <p className="font-semibold text-sm mb-1">{review.title}</p>
        <p className="text-sm text-neutral-600 leading-relaxed">{review.text}</p>
      </div>
      <button
        onClick={handleHelpful}
        className={`mt-3 flex items-center gap-1.5 text-xs transition-colors ${
          voted ? "text-brand-black font-medium" : "text-neutral-400 hover:text-neutral-600"
        }`}
      >
        <ThumbsUp size={13} />
        Helpful ({helpful})
      </button>
    </div>
  );
}
