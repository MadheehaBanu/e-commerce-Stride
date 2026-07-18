import { Truck, RefreshCw, CheckCircle, Package, Shield } from "lucide-react";

const icons = [Truck, RefreshCw, CheckCircle, Package, Shield];

interface ProductFeaturesProps {
  features: string[];
}

export default function ProductFeatures({ features }: ProductFeaturesProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {features.map((feature, i) => {
        const Icon = icons[i % icons.length];
        return (
          <div key={i} className="flex items-center gap-3 p-3 bg-brand-offwhite rounded-xl">
            <div className="p-2 bg-white rounded-lg shadow-sm flex-shrink-0">
              <Icon size={16} className="text-brand-black" />
            </div>
            <span className="text-sm text-neutral-700">{feature}</span>
          </div>
        );
      })}
    </div>
  );
}
