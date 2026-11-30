"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/data/products";

export default function ProductCard({ product, showQuickAdd = false }: { product: Product; showQuickAdd?: boolean }) {
  const reduced = useReducedMotion();
  const addItem = useCartStore((s) => s.addItem);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      flavor: product.flavors?.[0]?.label ?? "Classic",
      size: product.sizes?.[0]?.label ?? "Regular",
      price: product.basePrice + (product.flavors?.[0]?.priceDelta ?? 0) + (product.sizes?.[0]?.priceDelta ?? 0),
    });
  };

  return (
    <Link href={`/shop/${product.id}`}>
      <motion.div
        className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg active:shadow-lg transition-shadow duration-300 h-full flex flex-col"
        whileHover={reduced ? {} : { y: -6, rotateY: 3, rotateX: -2 }}
        whileTap={reduced ? {} : { scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="relative aspect-square overflow-hidden bg-pink/20">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.bestseller && (
            <span className="absolute top-3 left-3 bg-peach-dark text-white text-xs font-bold px-3 py-1 rounded-full">
              Bestseller
            </span>
          )}
          {showQuickAdd && (
            <button
              onClick={handleQuickAdd}
              className="absolute bottom-3 right-3 bg-pink-dark text-white min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full
                md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0
                opacity-90 translate-y-0
                transition-all duration-300 hover:bg-peach-dark active:bg-peach-dark shadow-lg"
              aria-label={`Quick add ${product.name} to cart`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <p className="text-xs font-semibold text-peach-dark uppercase tracking-wide mb-1">{product.category}</p>
          <h3 className="font-display text-lg font-semibold text-brown-dark mb-1 group-hover:text-pink-dark transition-colors">{product.name}</h3>
          <p className="text-sm text-text-light mb-3 line-clamp-2 flex-1">{product.description}</p>
          <p className="font-display text-xl font-bold text-brown-dark">₹{product.basePrice}</p>
        </div>
      </motion.div>
    </Link>
  );
}
