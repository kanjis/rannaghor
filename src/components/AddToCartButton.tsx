"use client";

import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/sanity/types";

export function AddToCartButton({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() =>
        addItem({
          _id: item._id,
          name: item.name,
          price: item.price,
          quantity: 1,
        })
      }
      className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-500"
    >
      Add to Cart
    </button>
  );
}
