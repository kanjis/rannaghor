import Link from "next/link";
import { menuItemsByCategoryQuery } from "@/sanity/queries";
import { safeFetch } from "@/sanity/fetch";
import type { MenuItem } from "@/sanity/types";
import { AddToCartButton } from "@/components/AddToCartButton";
import { CartSummary } from "@/components/CartSummary";
import Image from "next/image";
import { urlFor } from "@/lib/sanity-image";

const categoryLabels: Record<string, string> = {
  appetizers: "Appetizers",
  main: "Main Course",
  desserts: "Desserts",
  beverages: "Beverages",
  sides: "Sides",
};

async function getMenuItems() {
  return safeFetch<MenuItem[]>(menuItemsByCategoryQuery, []);
}

const categoryOrder = ["appetizers", "sides", "main", "desserts", "beverages"];

export default async function OrderPage() {
  const items = await getMenuItems();

  const byCategory = items.reduce<Record<string, MenuItem[]>>((acc, item) => {
    const cat = item.category || "main";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-amber-50/50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-amber-900">
            Rannaghor
          </Link>
          <Link
            href="/order/cart"
            className="rounded-full bg-amber-600 px-6 py-2 font-medium text-white hover:bg-amber-500"
          >
            View Cart
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-12 text-center text-3xl font-bold text-amber-900">
          Order Online
        </h1>

        {items.length === 0 ? (
          <div className="rounded-xl bg-amber-100/50 p-12 text-center text-amber-800">
            <p className="mb-4">Menu is being updated. Check back soon!</p>
            <Link href="/menu" className="font-medium text-amber-600 underline">
              View our menu
            </Link>
          </div>
        ) : (
          <div className="space-y-16">
            {categoryOrder.map((cat) => {
              const catItems = byCategory[cat];
              if (!catItems?.length) return null;
              return (
                <section key={cat}>
                  <h2 className="mb-6 border-b-2 border-amber-200 pb-2 text-xl font-semibold text-amber-900">
                    {categoryLabels[cat] || cat}
                  </h2>
                  <div className="space-y-4">
                    {catItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-white p-4 shadow-sm"
                      >
                        <div className="flex gap-4">
                          {item.image && (
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={urlFor(item.image).width(80).height(80).url()}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <h3 className="font-semibold text-amber-900">
                              {item.name}
                            </h3>
                            {item.description && (
                              <p className="text-sm text-amber-700">
                                {item.description}
                              </p>
                            )}
                            <p className="mt-1 font-medium text-amber-600">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <AddToCartButton item={item} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
