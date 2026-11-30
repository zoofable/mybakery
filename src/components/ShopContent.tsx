"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const reduced = useReducedMotion();

  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-b from-pink/40 to-cream py-16 text-center">
        <h1 className="font-display text-5xl font-bold text-brown-dark mb-4">Our Shop</h1>
        <p className="text-text-light text-lg max-w-xl mx-auto">Browse our handcrafted collection of sweet treats</p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-6 py-2 rounded-full font-display font-semibold text-sm transition-all ${
              activeCategory === "all"
                ? "bg-pink-dark text-white shadow-md"
                : "bg-white text-text-light hover:bg-pink/30 border border-pink-dark/20"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActiveCategory(c.slug)}
              className={`px-6 py-2 rounded-full font-display font-semibold text-sm transition-all ${
                activeCategory === c.slug
                  ? "bg-pink-dark text-white shadow-md"
                  : "bg-white text-text-light hover:bg-pink/30 border border-pink-dark/20"
              }`}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? {} : { opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} showQuickAdd />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-light text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
