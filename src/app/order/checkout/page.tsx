"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total,
          customer: { name, email, phone, notes },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");

      clearCart();
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold text-amber-900">
          Your cart is empty
        </h1>
        <Link
          href="/order"
          className="inline-block rounded-full bg-amber-600 px-6 py-3 font-medium text-white hover:bg-amber-500"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-amber-900">
            Rannaghor
          </Link>
          <Link href="/order/cart" className="text-amber-700 hover:underline">
            Back to Cart
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-6 py-12">
        <h1 className="mb-8 text-2xl font-bold text-amber-900">
          Checkout
        </h1>

        <div className="mb-8 rounded-lg bg-white p-4 shadow-sm">
          <h2 className="mb-4 font-semibold text-amber-900">Order Summary</h2>
          <ul className="space-y-2">
            {items.map((item) => (
              <li
                key={item._id}
                className="flex justify-between text-amber-800"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-amber-200 pt-4 font-semibold text-amber-900">
            Total: ${total.toFixed(2)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-amber-800">
              Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-amber-200 px-4 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-800">
              Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-amber-200 px-4 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-800">
              Phone *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-lg border border-amber-200 px-4 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-800">
              Order Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-lg border border-amber-200 px-4 py-2"
              placeholder="Delivery instructions, allergies, etc."
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-amber-600 py-3 font-medium text-white hover:bg-amber-500 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Pay with Card"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-amber-600">
          Secure payment powered by Stripe
        </p>
      </main>
    </div>
  );
}
