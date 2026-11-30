"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion, useMotionValue } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import BakeryIcon from "@/components/BakeryIcon";
import ProductCard from "@/components/ProductCard";
import { products, testimonials } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

/* ─── Hero ──────────────────────────────────────── */
function Hero() {
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const handleMouse = (e: React.MouseEvent) => {
    if (reduced) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / 20);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 20);
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden" onMouseMove={handleMouse}>
      <motion.div className="absolute inset-0 bg-gradient-to-br from-pink via-cream to-peach" style={{ y: reduced ? 0 : parallaxY }} />

      {!reduced && (
        <div className="hidden sm:block">
          <motion.div className="absolute top-20 left-[10%]" style={{ x: springX, y: springY }} animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <BakeryIcon size={80} variant="cupcake" className="opacity-60" />
          </motion.div>
          <motion.div className="absolute top-40 right-[15%]" animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <BakeryIcon size={60} variant="cookie" className="opacity-50" />
          </motion.div>
          <motion.div className="absolute bottom-32 left-[20%]" animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <BakeryIcon size={50} variant="croissant" className="opacity-40" />
          </motion.div>
          <motion.div className="absolute bottom-40 right-[25%]" animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
            <BakeryIcon size={50} variant="heart" className="opacity-40" />
          </motion.div>
        </div>
      )}

      {/* Hero "3D" treat */}
      <motion.div
        className="absolute right-[5%] lg:right-[12%] top-1/2 -translate-y-1/2 hidden md:block"
        style={reduced ? {} : { x: springX, y: springY }}
      >
        <div className="relative w-64 h-64 lg:w-80 lg:h-80">
          <div className="absolute inset-4 rounded-full bg-pink-dark/20 blur-xl" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-dark to-peach shadow-2xl" />
          <motion.div className="absolute inset-6 rounded-full bg-gradient-to-tr from-peach to-pink" animate={reduced ? {} : { rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <BakeryIcon size={120} variant="cake" />
          </div>
          <div className="absolute top-8 left-12 w-16 h-8 rounded-full bg-white/30 blur-sm rotate-[-30deg]" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <BakeryIcon size={24} variant="heart" />
            <span className="text-sm font-semibold text-brown-dark">Handcrafted with love</span>
          </motion.div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-brown-dark leading-tight mb-6">
            Sweet dreams,{" "}
            <span className="text-pink-dark">baked fresh</span>{" "}
            daily
          </h1>
          <p className="text-lg text-text-light mb-8 leading-relaxed">
            Dreamy cakes, fluffy cupcakes, buttery cookies, and creamy ice cream — all handcrafted in our little bakery with the finest ingredients.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/shop" className="inline-flex items-center gap-2 bg-pink-dark text-white px-8 py-4 rounded-full font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg hover:shadow-xl">
              Shop Now
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <Link href="/custom-orders" className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-brown-dark px-8 py-4 rounded-full font-display font-semibold text-lg hover:bg-white transition-colors border border-pink-dark/30">
              Custom Orders
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Scroll-scrubbed intro ─────────────────────── */
function ScrollIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top top", end: "+=150%", scrub: 1, pin: true },
      });
      tl.from(".intro-title", { opacity: 0, y: 80, duration: 1 })
        .from(".intro-sub", { opacity: 0, y: 60, duration: 1 }, "-=0.5")
        .from(".intro-cards > *", { opacity: 0, y: 40, stagger: 0.2, duration: 0.8 }, "-=0.3")
        .from(".intro-deco", { opacity: 0, scale: 0.5, rotation: -20, duration: 1 }, "-=1");
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <section className="py-20 bg-gradient-to-b from-cream to-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-brown-dark mb-4">Why honeybun?</h2>
          <p className="text-lg text-text-light mb-10 max-w-2xl mx-auto">Every treat is a tiny piece of art — baked fresh, decorated by hand, and made to put a smile on your face.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { emoji: "🎨", title: "Handcrafted", desc: "Every item decorated by hand" },
              { emoji: "🌿", title: "Fresh Daily", desc: "Baked fresh each morning" },
              { emoji: "💝", title: "Made with Love", desc: "Quality you can taste" },
            ].map((c) => (
              <div key={c.title} className="bg-white rounded-3xl p-8 shadow-sm"><p className="text-4xl mb-3">{c.emoji}</p><h3 className="font-display text-xl font-bold text-brown-dark mb-2">{c.title}</h3><p className="text-text-light">{c.desc}</p></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative min-h-screen bg-gradient-to-b from-cream to-white flex items-center overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 text-center w-full relative">
        <h2 className="intro-title font-display text-4xl sm:text-5xl font-bold text-brown-dark mb-4">Why honeybun?</h2>
        <p className="intro-sub text-lg text-text-light mb-12 max-w-2xl mx-auto">Every treat is a tiny piece of art — baked fresh, decorated by hand, and made to put a smile on your face.</p>
        <div className="intro-cards grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { emoji: "🎨", title: "Handcrafted", desc: "Every item decorated by hand" },
            { emoji: "🌿", title: "Fresh Daily", desc: "Baked fresh each morning" },
            { emoji: "💝", title: "Made with Love", desc: "Quality you can taste" },
          ].map((c) => (
            <div key={c.title} className="bg-white rounded-3xl p-8 shadow-sm">
              <p className="text-4xl mb-3">{c.emoji}</p>
              <h3 className="font-display text-xl font-bold text-brown-dark mb-2">{c.title}</h3>
              <p className="text-text-light">{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="intro-deco absolute -bottom-10 right-10">
          <BakeryIcon size={100} variant="whisk" className="opacity-50" />
        </div>
      </div>
    </section>
  );
}

/* ─── Featured horizontal parallax gallery ──────── */
function FeaturedGallery() {
  const featured = products.filter((p) => p.bestseller);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section ref={containerRef} className="py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-brown-dark text-center">Featured Treats</h2>
        <p className="text-text-light text-center mt-2">Our team&apos;s handpicked favorites</p>
      </div>
      {isMobile ? (
        <div className="flex gap-4 px-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-0">
          {featured.map((p) => (
            <div key={p.id} className="min-w-[260px] max-w-[260px] flex-shrink-0 snap-start">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      ) : (
        <motion.div style={reduced ? {} : { x }} className="flex gap-6 px-4">
          {[...featured, ...featured].map((p, i) => (
            <div key={`${p.id}-${i}`} className="min-w-[300px] max-w-[300px] flex-shrink-0">
              <ProductCard product={p} />
            </div>
          ))}
        </motion.div>
      )}
    </section>
  );
}

/* ─── Infinite flavor marquee ───────────────────── */
function FlavorMarquee() {
  const reduced = useReducedMotion();
  const flavors = ["Strawberry", "Vanilla", "Chocolate", "Matcha", "Lavender", "Honey", "Lemon", "Rose", "Mango", "Pistachio", "Caramel", "Raspberry", "Peach", "Mint"];

  return (
    <section className="py-12 bg-pink/40 overflow-hidden">
      <div className="relative">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={reduced ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...flavors, ...flavors].map((f, i) => (
            <span key={i} className="font-display text-3xl sm:text-4xl font-bold text-pink-dark/40 select-none">
              {f} <span className="text-peach-dark/40 mx-2">&bull;</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Bestsellers grid ──────────────────────────── */
function Bestsellers() {
  const best = products.filter((p) => p.bestseller);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-brown-dark">Bestsellers</h2>
          <p className="text-text-light mt-2">Our most loved treats — tried, tested & adored</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} showQuickAdd />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/shop" className="inline-flex items-center gap-2 bg-white text-brown-dark px-8 py-3 rounded-full font-display font-semibold border-2 border-pink-dark/30 hover:bg-pink/30 transition-colors">
            View All Products
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Parallax mascot story strip ───────────────── */
function StoryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const reduced = useReducedMotion();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-pink/30 via-cream to-peach/30 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <motion.div style={reduced ? {} : { y: y1 }} className="relative z-10">
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <BakeryIcon size={80} variant="cupcake" className="mb-4" />
                <h3 className="font-display text-2xl font-bold text-brown-dark mb-2">Baked with Heart</h3>
                <p className="text-text-light leading-relaxed">Every morning our bakers arrive before dawn, rolling dough and piping frosting with care. Each treat meets our ridiculously high standards of cuteness and deliciousness.</p>
              </div>
            </motion.div>
            <motion.div style={reduced ? {} : { y: y2 }} className="absolute -top-6 -right-6 w-32 h-32 bg-peach/40 rounded-full blur-xl" />
          </div>
          <div>
            <h2 className="font-display text-4xl font-bold text-brown-dark mb-6">Our Story</h2>
            <p className="text-text-light leading-relaxed mb-4">What started as a tiny kitchen experiment in 2019 has blossomed into a full-blown bakery of dreams. We believe desserts should be joyful — both in taste and in looks.</p>
            <p className="text-text-light leading-relaxed mb-6">Every morning, our bakers arrive before dawn to craft each treat by hand. No shortcuts, no mass production — just pure passion and the finest ingredients.</p>
            <Link href="/about" className="inline-flex items-center gap-2 text-pink-dark font-semibold hover:text-peach-dark transition-colors">
              Read our full story
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Floating testimonials ─────────────────────── */
function Testimonials() {
  const reduced = useReducedMotion();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="font-display text-4xl font-bold text-brown-dark text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={reduced ? { duration: 0 } : { delay: i * 0.1, duration: 0.5 }}
              whileHover={reduced ? {} : { y: -8, rotate: i % 2 === 0 ? 1 : -1 }}
              className="bg-white rounded-3xl p-6 shadow-sm"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} width="18" height="18" viewBox="0 0 24 24" fill="#FFB88C" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                ))}
              </div>
              <p className="text-text-light mb-4 italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <p className="font-display font-semibold text-brown-dark">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter CTA ────────────────────────────── */
function NewsletterCTA() {
  return (
    <section className="py-20 bg-gradient-to-b from-cream to-pink/30">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <BakeryIcon size={60} variant="heart" className="mx-auto mb-4" />
        <h2 className="font-display text-4xl font-bold text-brown-dark mb-4">Stay Sweet!</h2>
        <p className="text-text-light mb-8">Subscribe for exclusive offers, new flavor drops, and a free treat on your birthday!</p>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" placeholder="your@email.com" className="flex-1 px-6 py-3 rounded-full bg-white border border-pink-dark/30 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50" />
          <button type="submit" className="px-8 py-3 rounded-full bg-pink-dark text-white font-display font-semibold hover:bg-peach-dark transition-colors shadow-lg">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

/* ─── Home Page ──────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollIntro />
      <FeaturedGallery />
      <FlavorMarquee />
      <Bestsellers />
      <StoryStrip />
      <Testimonials />
      <NewsletterCTA />
    </>
  );
}
