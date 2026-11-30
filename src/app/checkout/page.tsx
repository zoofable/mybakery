"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import Link from "next/link";
import BakeryIcon from "@/components/BakeryIcon";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

const initial: FormData = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", city: "", zip: "",
  cardName: "", cardNumber: "", expiry: "", cvv: "",
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore();
  const router = useRouter();
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <BakeryIcon size={80} variant="cake" className="mx-auto mb-4 opacity-50" />
          <h1 className="font-display text-3xl font-bold text-brown-dark mb-2">Nothing to checkout</h1>
          <Link href="/shop" className="text-pink-dark font-semibold hover:text-peach-dark">Go Shopping</Link>
        </div>
      </div>
    );
  }

  const shipping = subtotal() > 500 ? 0 : 49;
  const total = subtotal() + shipping;

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.zip.trim()) e.zip = "Required";
    if (!form.cardName.trim()) e.cardName = "Required";
    if (!form.cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) e.cardNumber = "16 digits required";
    if (!form.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) e.expiry = "MM/YY format";
    if (!form.cvv.match(/^\d{3,4}$/)) e.cvv = "3-4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const orderNum = `ICF-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setTimeout(() => {
      clearCart();
      router.push(`/order-confirmation?order=${orderNum}`);
    }, 1500);
  };

  const inputCls = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl bg-white border ${errors[field] ? "border-red-400" : "border-pink-dark/20"} text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50`;

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="font-display text-4xl font-bold text-brown-dark mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-brown-dark mb-6">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">First Name</label>
                  <input placeholder="First Name" value={form.firstName} onChange={set("firstName")} className={inputCls("firstName")} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Last Name</label>
                  <input placeholder="Last Name" value={form.lastName} onChange={set("lastName")} className={inputCls("lastName")} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Email</label>
                  <input type="email" inputMode="email" placeholder="you@example.com" value={form.email} onChange={set("email")} className={inputCls("email")} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Phone</label>
                  <input type="tel" inputMode="tel" placeholder="(555) 123-4567" value={form.phone} onChange={set("phone")} className={inputCls("phone")} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Address</label>
                  <input placeholder="123 Sweet Street" value={form.address} onChange={set("address")} className={inputCls("address")} />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">City</label>
                  <input placeholder="City" value={form.city} onChange={set("city")} className={inputCls("city")} />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">ZIP Code</label>
                  <input inputMode="numeric" placeholder="12345" value={form.zip} onChange={set("zip")} className={inputCls("zip")} />
                  {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-brown-dark mb-6">Payment Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Name on Card</label>
                  <input placeholder="Name on Card" value={form.cardName} onChange={set("cardName")} className={inputCls("cardName")} />
                  {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Card Number</label>
                  <input inputMode="numeric" placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={set("cardNumber")} maxLength={19} className={inputCls("cardNumber")} />
                  {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Expiry</label>
                  <input inputMode="numeric" placeholder="MM/YY" value={form.expiry} onChange={set("expiry")} maxLength={5} className={inputCls("expiry")} />
                  {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">CVV</label>
                  <input inputMode="numeric" placeholder="123" value={form.cvv} onChange={set("cvv")} maxLength={4} className={inputCls("cvv")} />
                  {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                </div>
              </div>
              <p className="text-xs text-text-light mt-4">This is a demo — no real payment is processed.</p>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-display text-xl font-bold text-brown-dark mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.flavor}-${item.size}`} className="flex justify-between text-sm">
                    <span className="text-text-light truncate pr-2">{item.name} x{item.quantity}</span>
                    <span className="text-brown-dark font-semibold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-pink/30 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-light">Subtotal</span>
                  <span className="text-brown-dark">₹{subtotal()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-light">Shipping</span>
                  <span className="text-brown-dark">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between font-display font-bold text-lg pt-2 border-t border-pink/30">
                  <span className="text-brown-dark">Total</span>
                  <span className="text-brown-dark">₹{total}</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-6 py-4 rounded-full bg-pink-dark text-white font-display font-semibold text-lg hover:bg-peach-dark transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Processing..." : `Pay ₹${total}`}
              </button>
              {subtotal() < 500 && (
                <p className="text-xs text-text-light mt-3 text-center">Free shipping on orders over ₹500!</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
