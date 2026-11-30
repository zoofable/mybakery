"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cart";
import BakeryIcon from "@/components/BakeryIcon";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail({ slug }: { slug: string }) {
  const reduced = useReducedMotion();
  const addItem = useCartStore((s) => s.addItem);
  const [selectedFlavor, setSelectedFlavor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === slug);
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <BakeryIcon size={80} variant="cake" className="mx-auto mb-4 opacity-50" />
          <h1 className="font-display text-3xl font-bold text-brown-dark mb-2">Product not found</h1>
          <Link href="/shop" className="text-pink-dark font-semibold hover:text-peach-dark">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const hasFlavors = product.flavors && product.flavors.length > 0;
  const hasSizes = product.sizes && product.sizes.length > 0;

  const flavorDelta = hasFlavors ? product.flavors![selectedFlavor].priceDelta : 0;
  const sizeDelta = hasSizes ? product.sizes![selectedSize].priceDelta : 0;
  const unitPrice = product.basePrice + flavorDelta + sizeDelta;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        name: product.name,
        image: product.image,
        flavor: hasFlavors ? product.flavors![selectedFlavor].label : "Classic",
        size: hasSizes ? product.sizes![selectedSize].label : "Regular",
        price: unitPrice,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
        <nav className="flex items-center gap-2 text-sm text-text-light mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-brown-dark min-h-[44px] flex items-center">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-brown-dark min-h-[44px] flex items-center">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-brown-dark capitalize min-h-[44px] flex items-center">{product.category}</Link>
          <span>/</span>
          <span className="text-brown-dark">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16 sm:mb-20">
          <motion.div
            className="relative aspect-square rounded-3xl overflow-hidden bg-pink/20"
            whileHover={reduced ? {} : { scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {product.bestseller && (
              <span className="absolute top-4 left-4 bg-peach-dark text-white text-sm font-bold px-4 py-1.5 rounded-full">Bestseller</span>
            )}
          </motion.div>

          <div className="flex flex-col">
            <p className="text-sm font-semibold text-peach-dark uppercase tracking-wide mb-2">{product.category}</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-brown-dark mb-3 sm:mb-4">{product.name}</h1>
            <p className="text-text-light leading-relaxed mb-4 sm:mb-6">{product.description}</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-brown-dark mb-6 sm:mb-8">₹{unitPrice}</p>

            {hasFlavors && (
              <div className="mb-5 sm:mb-6">
                <label className="block font-display font-semibold text-brown-dark mb-3">Flavor</label>
                <div className="flex flex-wrap gap-2">
                  {product.flavors!.map((f, i) => (
                    <button
                      key={f.label}
                      onClick={() => setSelectedFlavor(i)}
                      className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-all ${
                        selectedFlavor === i
                          ? "bg-pink-dark text-white shadow-md"
                          : "bg-white text-text-light hover:bg-pink/30 active:bg-pink/50 border border-pink-dark/20"
                      }`}
                    >
                      {f.label}
                      {f.priceDelta > 0 && ` (+₹${f.priceDelta})`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {hasSizes && (
              <div className="mb-5 sm:mb-6">
                <label className="block font-display font-semibold text-brown-dark mb-3">Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes!.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => setSelectedSize(i)}
                      className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-all ${
                        selectedSize === i
                          ? "bg-pink-dark text-white shadow-md"
                          : "bg-white text-text-light hover:bg-pink/30 active:bg-pink/50 border border-pink-dark/20"
                      }`}
                    >
                      {s.label}
                      {s.priceDelta > 0 && ` (+₹${s.priceDelta})`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-6 sm:mb-8">
              <label className="block font-display font-semibold text-brown-dark mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 rounded-full bg-white border border-pink-dark/20 flex items-center justify-center text-brown-dark hover:bg-pink/30 active:bg-pink/50 transition-colors text-lg font-semibold"
                >
                  -
                </button>
                <span className="font-display text-xl font-bold text-brown-dark w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 rounded-full bg-white border border-pink-dark/20 flex items-center justify-center text-brown-dark hover:bg-pink/30 active:bg-pink/50 transition-colors text-lg font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Desktop add to cart */}
            <motion.button
              onClick={handleAdd}
              whileTap={reduced ? {} : { scale: 0.95 }}
              className={`hidden lg:block w-full py-4 rounded-full font-display font-semibold text-lg transition-all shadow-lg ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-pink-dark text-white hover:bg-peach-dark hover:shadow-xl"
              }`}
            >
              {added ? "Added to Cart!" : `Add to Cart — ₹${unitPrice * quantity}`}
            </motion.button>
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brown-dark mb-6 sm:mb-8">You might also love</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} showQuickAdd />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky mobile add-to-cart bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-pink/30 px-4 py-3 safe-area-pb">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-brown-dark text-lg truncate">₹{unitPrice * quantity}</p>
            <p className="text-xs text-text-light truncate">{product.name} &middot; Qty {quantity}</p>
          </div>
          <motion.button
            onClick={handleAdd}
            whileTap={reduced ? {} : { scale: 0.95 }}
            className={`min-h-[48px] px-6 rounded-full font-display font-semibold text-base transition-all shadow-lg whitespace-nowrap ${
              added
                ? "bg-green-500 text-white"
                : "bg-pink-dark text-white hover:bg-peach-dark active:bg-peach-dark"
            }`}
          >
            {added ? "Added!" : "Add to Cart"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
