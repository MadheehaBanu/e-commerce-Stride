"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProductSize } from "@/types";
import Modal from "@/components/ui/Modal";

interface SizeSelectorProps {
  sizes: ProductSize[];
  selected: string | null;
  onChange: (size: string) => void;
  error?: boolean;
}

const sizeChart = [
  { us: "US 6", eu: "EU 39", uk: "UK 5.5", cm: "24 cm" },
  { us: "US 7", eu: "EU 40", uk: "UK 6.5", cm: "25 cm" },
  { us: "US 8", eu: "EU 41", uk: "UK 7.5", cm: "26 cm" },
  { us: "US 9", eu: "EU 42", uk: "UK 8.5", cm: "27 cm" },
  { us: "US 10", eu: "EU 43", uk: "UK 9.5", cm: "28 cm" },
  { us: "US 11", eu: "EU 44", uk: "UK 10.5", cm: "29 cm" },
  { us: "US 12", eu: "EU 45", uk: "UK 11.5", cm: "30 cm" },
  { us: "US 13", eu: "EU 46", uk: "UK 12.5", cm: "31 cm" },
];

export default function SizeSelector({ sizes, selected, onChange, error }: SizeSelectorProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium">Select Size</p>
        <button
          onClick={() => setGuideOpen(true)}
          className="text-xs text-brand-accent underline hover:no-underline"
        >
          Size Guide
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {sizes.map((size) => (
          <motion.button
            key={size.value}
            whileTap={{ scale: 0.95 }}
            disabled={!size.available}
            onClick={() => size.available && onChange(size.value)}
            className={`relative py-2.5 text-sm font-medium rounded-lg border transition-all ${
              !size.available
                ? "border-neutral-200 text-neutral-300 cursor-not-allowed overflow-hidden"
                : selected === size.value
                ? "border-brand-black bg-brand-black text-white"
                : "border-neutral-200 hover:border-brand-black text-brand-black"
            }`}
          >
            {!size.available && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="absolute w-full h-px bg-neutral-300 rotate-[-20deg]" />
              </span>
            )}
            {size.value}
          </motion.button>
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-2">Please select a size to continue</p>
      )}

      <Modal isOpen={guideOpen} onClose={() => setGuideOpen(false)} title="Size Guide" size="md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-gray">
                {["US", "EU", "UK", "CM"].map((h) => (
                  <th key={h} className="text-left py-2 pr-4 font-semibold text-neutral-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeChart.map((row) => (
                <tr key={row.us} className="border-b border-brand-gray/50 hover:bg-brand-offwhite">
                  <td className="py-2 pr-4">{row.us}</td>
                  <td className="py-2 pr-4">{row.eu}</td>
                  <td className="py-2 pr-4">{row.uk}</td>
                  <td className="py-2 pr-4">{row.cm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-neutral-500 mt-4">
          * Measurements are approximate. If between sizes, we recommend sizing up.
        </p>
      </Modal>
    </div>
  );
}
