"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import BakeryIcon from "@/components/BakeryIcon";

export default function ContactPage() {
  const reduced = useReducedMotion();
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-b from-pink/40 to-cream py-16 text-center">
        <h1 className="font-display text-5xl font-bold text-brown-dark mb-4">Contact Us</h1>
        <p className="text-text-light text-lg max-w-xl mx-auto">We&apos;d love to hear from you!</p>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-brown-dark mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-pink/30 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B6F5E" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-brown-dark">Address</h3>
                    {/* TODO: Replace with actual address */}
                    <p className="text-text-light text-sm">123 Bakery Lane, Sweet District<br />Sugar City, SC 12345</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-pink/30 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B6F5E" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-brown-dark">Phone</h3>
                    <p className="text-text-light text-sm">+1 (234) 567-8900</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-pink/30 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B6F5E" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-brown-dark">Email</h3>
                    <p className="text-text-light text-sm">hello@honeybun.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-brown-dark mb-4">Opening Hours</h2>
              <div className="space-y-2">
                {[
                  { day: "Monday - Friday", hours: "7:00 AM - 8:00 PM" },
                  { day: "Saturday", hours: "8:00 AM - 9:00 PM" },
                  { day: "Sunday", hours: "9:00 AM - 6:00 PM" },
                ].map((item) => (
                  <div key={item.day} className="flex justify-between text-sm">
                    <span className="text-text-light">{item.day}</span>
                    <span className="font-semibold text-brown-dark">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp button */}
            <a
              // TODO: Replace with actual WhatsApp Business number
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl font-display font-semibold text-lg hover:bg-[#20BA5A] transition-colors shadow-lg"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Chat on WhatsApp
            </a>

            {/* Google Map placeholder */}
            <div className="rounded-3xl overflow-hidden shadow-sm h-64 bg-pink/20 relative">
              {/* TODO: Replace with actual Google Maps embed coordinates */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373631531668!3d-37.81720997975168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAxLjYiUyAxNDTCsDU3JzIyLjQiRQ!5e0!3m2!1sen!2sau!4v1600000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="honeybun bakery location"
              />
            </div>
          </div>

          {/* Contact form */}
          <div>
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm sticky top-24">
              {sent ? (
                <motion.div
                  initial={reduced ? {} : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <BakeryIcon size={80} variant="cupcake" className="mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold text-brown-dark mb-2">Message Sent!</h2>
                  <p className="text-text-light">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-brown-dark mb-6">Send us a Message</h2>
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-brown-dark mb-2">Name *</label>
                      <input required placeholder="Your name" className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-pink-dark/20 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brown-dark mb-2">Email *</label>
                      <input required type="email" placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-pink-dark/20 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brown-dark mb-2">Subject</label>
                      <input placeholder="What's this about?" className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-pink-dark/20 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brown-dark mb-2">Message *</label>
                      <textarea required rows={5} placeholder="Tell us what's on your mind..." className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-pink-dark/20 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50 resize-none" />
                    </div>
                    <button type="submit" className="w-full py-4 rounded-full bg-pink-dark text-white font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg">
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
