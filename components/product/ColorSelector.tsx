"use client";
import { motion } from "framer-motion";
import { ProductColor } from "@/types";

interface ColorSelectorProps {
  colors: ProductColor[];
  selected: string;
  onChange: (color: ProductColor) => void;
}

export default function ColorSelector({ colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div>
      <p className="text-sm font-medium mb-3">
        Color: <span className="font-semibold">{selected}</span>
      </p>
      <div className="flex gap-2.5 flex-wrap">
        {colors.map((color) => (
          <motion.button
            key={color.name}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(color)}
            title={color.name}
            className={`w-9 h-9 rounded-full border-2 transition-all ${
              selected === color.name
                ? "border-brand-black ring-2 ring-brand-black ring-offset-2"
                : "border-neutral-200 hover:border-neutral-400"
            }`}
            style={{ backgroundColor: color.hex }}
          />
        ))}
      </div>
    </div>
  );
}
