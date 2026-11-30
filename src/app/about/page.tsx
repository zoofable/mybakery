"use client";

import { motion, useReducedMotion } from "framer-motion";
import FishMascot from "@/components/FishMascot";

export default function AboutPage() {
  const reduced = useReducedMotion();

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-b from-pink/40 to-cream py-16 text-center">
        <motion.div initial={reduced ? {} : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-5xl font-bold text-brown-dark mb-4">Our Story</h1>
          <p className="text-text-light text-lg max-w-xl mx-auto">From a tiny kitchen to your heart</p>
        </motion.div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-16">
        {/* Mascot intro */}
        <motion.div
          className="flex flex-col md:flex-row items-center gap-8 mb-16"
          initial={reduced ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex-shrink-0">
            <div className="w-48 h-48 rounded-full bg-pink/40 flex items-center justify-center">
              <FishMascot size={120} />
            </div>
            <motion.div
              className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-peach/60"
              animate={reduced ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-brown-dark mb-4">Meet Fishy</h2>
            <p className="text-text-light leading-relaxed">
              Fishy is our beloved mascot — a cream-pink fish who swims through sugar and dreams.
              Legend has it, our founder spotted a fish-shaped cloud while baking her first cake, and knew
              it was a sign. Fishy has been our lucky charm ever since, watching over every batch
              and making sure each treat is nothing short of perfect.
            </p>
          </div>
        </motion.div>

        {/* Story sections */}
        <div className="space-y-16">
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-brown-dark mb-6">How It All Began</h2>
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <p className="text-text-light leading-relaxed mb-4">
                In the spring of 2019, what began as late-night baking experiments in a tiny apartment kitchen
                turned into something magical. Armed with nothing but a hand mixer, a dream, and far too much
                pink food coloring, our founder started sharing treats with friends and neighbors.
              </p>
              <p className="text-text-light leading-relaxed">
                Word spread fast. What was once a weekend hobby became a full-time passion. By 2020, icecreamfish
                had its first real kitchen. By 2021, we opened our doors to the world. Today, we bake hundreds of
                treats daily — each one still made by hand, with the same care and love as that very first cake.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-brown-dark mb-6">Our Philosophy</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: "Quality First", desc: "We source the finest ingredients — real butter, fresh cream, seasonal fruits, and premium chocolate. No shortcuts, ever.", icon: "🌟" },
                { title: "Made by Hand", desc: "Every swirl of frosting, every fold of pastry, and every scoop of gelato is crafted by human hands with love and intention.", icon: "🤲" },
                { title: "Joy in Every Bite", desc: "We believe desserts should make you smile. Our treats are designed to bring a moment of pure happiness to your day.", icon: "💖" },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-3xl p-6 shadow-sm text-center">
                  <p className="text-4xl mb-3">{item.icon}</p>
                  <h3 className="font-display text-xl font-bold text-brown-dark mb-2">{item.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-brown-dark mb-6">The Team</h2>
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <p className="text-text-light leading-relaxed mb-4">
                Behind every icecreamfish treat is a team of passionate bakers, decorators, and dreamers. From our
                head pastry chef who trained in Paris to our delivery drivers who handle each box like a treasure —
                everyone here shares the same mission: to make your day a little sweeter.
              </p>
              <p className="text-text-light leading-relaxed">
                We&apos;re a small but mighty team, and we treat each other like family. When you order from icecreamfish,
                you&apos;re not just a customer — you&apos;re part of our story.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
