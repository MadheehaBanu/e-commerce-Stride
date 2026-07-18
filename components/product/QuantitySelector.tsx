"use client";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center border border-brand-gray rounded-xl overflow-hidden w-fit">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="px-4 py-3 hover:bg-brand-gray transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Minus size={16} />
      </motion.button>
      <span className="px-5 py-3 text-sm font-semibold min-w-[3rem] text-center border-x border-brand-gray">
        {quantity}
      </span>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="px-4 py-3 hover:bg-brand-gray transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus size={16} />
      </motion.button>
    </div>
  );
}
