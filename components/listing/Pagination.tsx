"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="p-2 rounded-lg border border-brand-gray hover:bg-brand-gray transition-colors disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
            page === i + 1
              ? "bg-brand-black text-white"
              : "border border-brand-gray hover:bg-brand-gray"
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="p-2 rounded-lg border border-brand-gray hover:bg-brand-gray transition-colors disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
