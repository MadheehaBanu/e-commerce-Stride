"use client";
import Accordion from "@/components/ui/Accordion";
import { ProductSpecifications } from "@/types";

interface ProductAccordionProps {
  description: string;
  specifications: ProductSpecifications;
}

export default function ProductAccordion({ description, specifications }: ProductAccordionProps) {
  const items = [
    {
      id: "description",
      title: "Description",
      content: (
        <div className="space-y-3">
          {description.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ),
    },
    {
      id: "specifications",
      title: "Specifications",
      content: (
        <table className="w-full text-sm">
          <tbody>
            {Object.entries(specifications).map(([key, value]) => (
              <tr key={key} className="border-b border-brand-gray/50">
                <td className="py-2 pr-4 font-medium text-brand-black capitalize w-1/3">
                  {key.replace(/([A-Z])/g, " $1")}
                </td>
                <td className="py-2 text-neutral-600">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content: (
        <div className="space-y-2">
          <p>
            <strong>Standard Shipping:</strong> 3-5 business days (Free on orders over $100)
          </p>
          <p>
            <strong>Express Shipping:</strong> 1-2 business days ($14.99)
          </p>
          <p>
            <strong>Returns:</strong> Free returns within 30 days of purchase. Items must be unworn
            and in original packaging.
          </p>
        </div>
      ),
    },
    {
      id: "care",
      title: "Care Instructions",
      content: (
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Spot clean with a damp cloth and mild soap</li>
          <li>Air dry at room temperature — do not machine wash</li>
          <li>Avoid prolonged exposure to direct sunlight</li>
          <li>Store in a cool, dry place when not in use</li>
          <li>Use a shoe tree to maintain shape</li>
        </ul>
      ),
    },
  ];

  return <Accordion items={items} defaultOpen="description" />;
}
