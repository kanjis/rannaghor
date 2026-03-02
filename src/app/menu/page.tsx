import Image from "next/image";
import Link from "next/link";
import { safeFetch } from "@/sanity/fetch";
import { menuItemsByCategoryQuery } from "@/sanity/queries";
import type { MenuItem } from "@/sanity/types";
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

export default async function MenuPage() {
  const items = await getMenuItems();

  const byCategory = items.reduce<Record<string, MenuItem[]>>(
    (acc, item) => {
      const cat = item.category || "main";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    },
    {}
  );

  const categoryOrder = ["appetizers", "sides", "main", "desserts", "beverages"];

  return (
    <div className="min-h-screen bg-amber-50/50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-amber-900">
            Rannaghor
          </Link>
          <Link
            href="/order"
            className="rounded-full bg-amber-600 px-6 py-2 font-medium text-white hover:bg-amber-500"
          >
            Order Online
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-12 text-center text-3xl font-bold text-amber-900">
          Our Menu
        </h1>

        {items.length === 0 ? (
          <div className="rounded-xl bg-amber-100/50 p-12 text-center text-amber-800">
            <p className="mb-4">Menu is being updated. Check back soon!</p>
            <p className="text-sm">
              Staff can add items in the{" "}
              <Link href="/studio" className="font-medium underline">
                Studio
              </Link>
              .
            </p>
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
                  <div className="space-y-6">
                    {catItems.map((item: MenuItem) => (
                      <div
                        key={item._id}
                        className="flex gap-6 rounded-lg bg-white p-4 shadow-sm"
                      >
                        {item.image && (
                          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={urlFor(item.image).width(96).height(96).url()}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-semibold text-amber-900">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-medium text-amber-700">
                              ${item.price?.toFixed(2)}
                            </span>
                          </div>
                          {item.description && (
                            <p className="mt-1 text-sm text-amber-800/80">
                              {item.description}
                            </p>
                          )}
                          {item.allergens && item.allergens.length > 0 && (
                            <p className="mt-2 text-xs text-amber-600">
                              Allergens: {item.allergens.join(", ")}
                            </p>
                          )}
                        </div>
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
