"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCartStore } from "@/store/cart";
import BakeryIcon from "@/components/BakeryIcon";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCartStore();
  const reduced = useReducedMotion();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <BakeryIcon size={100} variant="cake" className="mx-auto mb-6 opacity-50" />
          <h1 className="font-display text-4xl font-bold text-brown-dark mb-4">Your cart is empty</h1>
          <p className="text-text-light mb-8">Looks like you haven&apos;t added any sweet treats yet!</p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-pink-dark text-white px-8 py-4 rounded-full font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="font-display text-4xl font-bold text-brown-dark mb-8">Your Cart</h1>

        <div className="space-y-4 mb-8">
          {items.map((item, i) => (
            <motion.div
              key={`${item.productId}-${item.flavor}-${item.size}`}
              initial={reduced ? {} : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-pink/20 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-brown-dark text-lg truncate">{item.name}</h3>
                <p className="text-sm text-text-light">{item.flavor} · {item.size}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.productId, item.flavor, item.size, item.quantity - 1)}
                  className="w-11 h-11 rounded-full bg-pink/30 flex items-center justify-center text-brown-dark hover:bg-pink-dark hover:text-white active:bg-pink-dark active:text-white transition-colors text-base font-semibold"
                >
                  -
                </button>
                <span className="font-display font-bold text-brown-dark w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.flavor, item.size, item.quantity + 1)}
                  className="w-11 h-11 rounded-full bg-pink/30 flex items-center justify-center text-brown-dark hover:bg-pink-dark hover:text-white active:bg-pink-dark active:text-white transition-colors text-base font-semibold"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-4">
                <p className="font-display font-bold text-brown-dark text-lg w-20 text-right">
                  ₹{item.price * item.quantity}
                </p>
                <button
                  onClick={() => removeItem(item.productId, item.flavor, item.size)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-red-50 active:bg-red-50 text-text-light hover:text-red-500 active:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-text-light">Subtotal</span>
            <span className="font-display text-2xl font-bold text-brown-dark">₹{subtotal()}</span>
          </div>
          <p className="text-sm text-text-light mb-6">Shipping calculated at checkout</p>
          <Link
            href="/checkout"
            className="block w-full text-center py-4 rounded-full bg-pink-dark text-white font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg"
          >
            Proceed to Checkout
          </Link>
          <Link href="/shop" className="block text-center mt-4 text-pink-dark font-semibold hover:text-peach-dark transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
