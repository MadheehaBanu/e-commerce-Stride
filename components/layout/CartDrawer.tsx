"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();

  const subtotal = totalPrice();
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-gray">
              <h2 className="text-lg font-semibold font-poppins">
                Shopping Cart ({items.length})
              </h2>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-brand-gray transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={64} className="text-neutral-200" />
                  <div>
                    <p className="font-semibold text-lg font-poppins">Your cart is empty</p>
                    <p className="text-neutral-500 text-sm mt-1">Add some products to get started</p>
                  </div>
                  <Button onClick={closeCart} size="md">
                    <Link href="/products">Shop Now</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-brand-offwhite flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="font-medium text-sm line-clamp-1 hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {item.color} · {item.size}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-brand-gray rounded-lg">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.color, item.size, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="px-2 py-1 disabled:opacity-40 hover:bg-brand-gray transition-colors rounded-l-lg"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.color, item.size, item.quantity + 1)
                              }
                              disabled={item.quantity >= 10}
                              className="px-2 py-1 disabled:opacity-40 hover:bg-brand-gray transition-colors rounded-r-lg"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => removeItem(item.id, item.color, item.size)}
                              className="p-1 text-neutral-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            {items.length > 0 && (
              <div className="border-t border-brand-gray px-5 py-4 space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Shipping</span>
                    <span className={shipping === 0 ? "text-brand-success font-medium" : ""}>
                      {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Est. Tax</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-base pt-2 border-t border-brand-gray">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
                <Button className="w-full" size="lg">
                  Checkout
                </Button>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-sm text-neutral-500 hover:text-brand-black transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
