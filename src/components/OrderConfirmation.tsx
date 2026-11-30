"use client";

import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import BakeryIcon from "@/components/BakeryIcon";

export default function OrderConfirmation() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "ICF-UNKNOWN";
  const reduced = useReducedMotion();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink/30 to-cream flex items-center justify-center px-4">
      <motion.div
        initial={reduced ? {} : { opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg max-w-lg w-full text-center"
      >
        <motion.div
          className="relative mx-auto mb-6 w-32 h-32"
          animate={reduced ? {} : { rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0 rounded-full bg-pink/30"
            animate={reduced ? {} : { scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <BakeryIcon size={80} variant="cupcake" />
          </div>

          {!reduced && [0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: ["#FFB6C9", "#FFDAB9", "#FFB88C", "#FFE4EC", "#FDF5E6", "#FF9FB5"][i],
                top: "50%",
                left: "50%",
              }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: [0, Math.cos((i * Math.PI) / 3) * 80],
                y: [0, Math.sin((i * Math.PI) / 3) * 80],
                opacity: [1, 0],
                scale: [0, 1.5],
              }}
              transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: "easeOut" }}
            />
          ))}
        </motion.div>

        <motion.h1
          className="font-display text-4xl font-bold text-brown-dark mb-2"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Thank You!
        </motion.h1>

        <motion.p
          className="text-text-light text-lg mb-6"
          initial={reduced ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Your order has been placed successfully
        </motion.p>

        <motion.div
          className="bg-pink/20 rounded-2xl p-4 mb-6"
          initial={reduced ? {} : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-text-light mb-1">Order Number</p>
          <p className="font-display text-xl font-bold text-brown-dark tracking-wide">{orderNumber}</p>
        </motion.div>

        <motion.p
          className="text-text-light text-sm mb-8 leading-relaxed"
          initial={reduced ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          We&apos;ve sent a confirmation email with your order details. Your sweet treats will be on their way soon!
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          initial={reduced ? {} : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/shop" className="inline-flex items-center justify-center gap-2 bg-pink-dark text-white px-8 py-3 rounded-full font-display font-semibold hover:bg-peach-dark transition-colors shadow-lg">
            Continue Shopping
          </Link>
          <Link href="/" className="inline-flex items-center justify-center gap-2 bg-white text-brown-dark px-8 py-3 rounded-full font-display font-semibold border border-pink-dark/30 hover:bg-pink/30 transition-colors">
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
