"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function CartSummary() {
  const { items, total } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  if (count === 0) return null;

  return (
    <Link
      href="/order/cart"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-amber-600 px-5 py-3 text-white shadow-lg hover:bg-amber-500"
    >
      <span className="font-medium">Cart ({count})</span>
      <span>${total.toFixed(2)}</span>
    </Link>
  );
}
