"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const router = useRouter();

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

  const handleCheckout = () => {
    router.push("/order/checkout");
  };

  return (
    <div className="min-h-screen bg-amber-50/50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-amber-900">
            Rannaghor
          </Link>
          <Link href="/order" className="text-amber-700 hover:underline">
            Back to Menu
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="mb-8 text-2xl font-bold text-amber-900">
          Your Cart
        </h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm"
            >
              <div>
                <h3 className="font-semibold text-amber-900">{item.name}</h3>
                <p className="text-sm text-amber-600">
                  ${item.price.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(item._id, Math.max(0, item.quantity - 1))
                  }
                  className="rounded border border-amber-300 px-2 py-1 text-amber-700 hover:bg-amber-50"
                >
                  −
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="rounded border border-amber-300 px-2 py-1 text-amber-700 hover:bg-amber-50"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item._id)}
                  className="ml-2 text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
          <div className="flex justify-between text-lg font-semibold text-amber-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            className="mt-4 w-full rounded-full bg-amber-600 py-3 font-medium text-white hover:bg-amber-500"
          >
            Proceed to Checkout
          </button>
        </div>
      </main>
    </div>
  );
}
