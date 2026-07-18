"use client";
import { useState } from "react";
import { toast } from "sonner";
import StarRating from "@/components/ui/StarRating";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

interface ReviewFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReviewForm({ isOpen, onClose }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) { toast.error("Please select a rating"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success("Review submitted! Thank you.");
    onClose();
    setRating(0); setTitle(""); setText("");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Write a Review" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Your Rating *</label>
          <StarRating rating={rating} size={28} interactive onChange={setRating} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Review Title *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Summarize your experience"
            className="w-full border border-brand-gray rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Your Review *</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            rows={4}
            placeholder="Tell others about your experience..."
            className="w-full border border-brand-gray rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black resize-none"
          />
        </div>
        <div className="border-2 border-dashed border-brand-gray rounded-lg p-6 text-center text-sm text-neutral-400 cursor-pointer hover:border-neutral-400 transition-colors">
          Click to upload photos (optional)
        </div>
        <Button type="submit" loading={loading} className="w-full" size="lg">
          Submit Review
        </Button>
      </form>
    </Modal>
  );
}
