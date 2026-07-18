"use client";
import Link from "next/link";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <p className="font-poppins font-bold text-xl mb-3">STRIDE</p>
            <p className="text-neutral-400 text-sm leading-relaxed mb-5">
              Premium footwear for every step of your journey. Quality, style, and comfort — always.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wider">Shop</p>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {["Men", "Women", "Kids", "Sale", "New Arrivals"].map((item) => (
                <li key={item}>
                  <Link href="/products" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wider">Help</p>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {["FAQ", "Shipping", "Returns", "Size Guide", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wider">Newsletter</p>
            <p className="text-neutral-400 text-sm mb-4">
              Get exclusive deals and new arrivals straight to your inbox.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-500"
              />
              <button
                type="submit"
                className="bg-white text-brand-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-200 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-xs">
            © 2026 Stride. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-neutral-500">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link key={item} href="#" className="hover:text-white transition-colors">
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 text-neutral-500 text-xs">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
