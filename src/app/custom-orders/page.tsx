"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import BakeryIcon from "@/components/BakeryIcon";

export default function CustomOrdersPage() {
  const reduced = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", eventDate: "", eventType: "",
    servings: "", flavor: "", description: "", budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const inputCls = "w-full px-4 py-3 rounded-xl bg-white border border-pink-dark/20 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50";

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <motion.div
          initial={reduced ? {} : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg max-w-lg w-full text-center"
        >
          <BakeryIcon size={80} variant="cupcake" className="mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-brown-dark mb-4">Request Received!</h2>
          <p className="text-text-light leading-relaxed">
            Thank you for your custom order request! Our team will review your details and get back to you within 24 hours.
            We can&apos;t wait to bring your dream treat to life!
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-b from-pink/40 to-cream py-16 text-center">
        <h1 className="font-display text-5xl font-bold text-brown-dark mb-4">Custom Orders</h1>
        <p className="text-text-light text-lg max-w-xl mx-auto">Dream it, and we&apos;ll bake it. Tell us about your perfect treat!</p>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Your Name *</label>
                <input required value={form.name} onChange={set("name")} placeholder="Jane Doe" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Email *</label>
                <input required type="email" value={form.email} onChange={set("email")} placeholder="jane@example.com" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Phone *</label>
                <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="+1 234 567 8900" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Event Date *</label>
                <input required type="date" value={form.eventDate} onChange={set("eventDate")} className={inputCls} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brown-dark mb-2">Event Type</label>
              <select value={form.eventType} onChange={set("eventType")} className={inputCls}>
                <option value="">Select an event...</option>
                <option>Birthday</option>
                <option>Wedding</option>
                <option>Anniversary</option>
                <option>Corporate Event</option>
                <option>Baby Shower</option>
                <option>Other</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Number of Servings</label>
                <input type="number" value={form.servings} onChange={set("servings")} placeholder="e.g. 50" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brown-dark mb-2">Preferred Flavor</label>
                <input value={form.flavor} onChange={set("flavor")} placeholder="e.g. Strawberry vanilla" className={inputCls} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brown-dark mb-2">Describe Your Dream Treat *</label>
              <textarea
                required
                value={form.description}
                onChange={set("description")}
                rows={5}
                placeholder="Tell us about the design, theme, colors, dietary requirements, or any inspiration images..."
                className={`${inputCls} resize-none`}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brown-dark mb-2">Budget Range</label>
              <select value={form.budget} onChange={set("budget")} className={inputCls}>
                <option value="">Select a range...</option>
                <option>Under ₹1,000</option>
                <option>₹1,000 - ₹2,500</option>
                <option>₹2,500 - ₹5,000</option>
                <option>₹5,000 - ₹10,000</option>
                <option>₹10,000+</option>
              </select>
            </div>

            <button type="submit" className="w-full py-4 rounded-full bg-pink-dark text-white font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg">
              Submit Request
            </button>

            <p className="text-xs text-text-light text-center">
              Custom orders require at least 48 hours notice. We&apos;ll get back to you within 24 hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
