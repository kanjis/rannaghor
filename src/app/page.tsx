import Link from "next/link";
import Image from "next/image";
import { safeFetch } from "@/sanity/fetch";
import { siteSettingsQuery, hoursQuery, galleryQuery } from "@/sanity/queries";
import type { SiteSettings, Hours, GalleryImage } from "@/sanity/types";
import { urlFor } from "@/lib/sanity-image";
import { GoogleMap } from "@/components/GoogleMap";

async function getData() {
  const [settings, hours, gallery] = await Promise.all([
    safeFetch<SiteSettings | null>(siteSettingsQuery, null),
    safeFetch<Hours | null>(hoursQuery, null),
    safeFetch<GalleryImage[]>(galleryQuery, []),
  ]);
  return { settings, hours, gallery };
}

export default async function HomePage() {
  const { settings, hours, gallery } = await getData();
  const name = settings?.restaurantName || "Rannaghor";
  const tagline = settings?.tagline || "Authentic flavors, made with love";
  const announcement = settings?.announcement;
  const heroImage = settings?.heroImage;
  const address = settings?.address;
  const phone = settings?.phone;
  const googleMapsEmbedUrl = settings?.googleMapsEmbedUrl;

  const dayOrder = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  const dayLabels: Record<string, string> = {
    monday: "Mon",
    tuesday: "Tue",
    wednesday: "Wed",
    thursday: "Thu",
    friday: "Fri",
    saturday: "Sat",
    sunday: "Sun",
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="relative h-[70vh] min-h-[400px] overflow-hidden">
        {heroImage ? (
          <Image
            src={urlFor(heroImage).width(1920).height(1080).url()}
            alt={name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/90 via-amber-800/80 to-amber-950/90" />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight drop-shadow-lg sm:text-2xl md:text-6xl">
            {name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-amber-100 sm:text-xl">
            {tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/menu"
              className="rounded-full bg-amber-600 px-8 py-3 font-semibold text-white transition hover:bg-amber-500"
            >
              View Menu
            </Link>
            <Link
              href="/order"
              className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-amber-900"
            >
              Order Online
            </Link>
          </div>
        </div>
      </header>

      {/* Announcement */}
      {announcement && (
        <div className="bg-amber-50 px-6 py-4 text-center text-amber-900">
          <p className="font-medium">{announcement}</p>
        </div>
      )}

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        {/* Featured */}
        {gallery && gallery.length > 0 && (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-2xl font-semibold text-amber-900">
              Our Dishes
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {gallery.slice(0, 8).map((item: GalleryImage) => (
                <div
                  key={item._id}
                  className="relative aspect-square overflow-hidden rounded-lg"
                >
                  <Image
                    src={urlFor(item.image).width(400).height(400).url()}
                    alt={item.caption || "Dish"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Hours & Location */}
        <section className="grid gap-12 md:grid-cols-2">
          <div className="rounded-xl bg-amber-50 p-8">
            <h2 className="mb-8 text-xl font-semibold text-amber-900">
              Hours
            </h2>
            <dl className="space-y-2">
              {dayOrder.map((day) => (
                <div
                  key={day}
                  className="flex justify-between border-b border-amber-200/60 pb-2"
                >
                  <dt className="font-medium text-amber-800">
                    {dayLabels[day]}
                  </dt>
                  <dd className="text-amber-700">
                    {hours?.[day as keyof Hours] || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            {hours?.specialHours && (
              <p className="mt-4 text-sm text-amber-700">
                {hours.specialHours}
              </p>
            )}
          </div>
          <div className="rounded-xl bg-amber-50 p-8">
            <h2 className="mb-8 text-xl font-semibold text-amber-900">
              Find Us
            </h2>
            {address && (
              <p className="text-amber-800">{address}</p>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="mt-4 block text-amber-700 hover:underline"
              >
                {phone}
              </a>
            )}
            <Link
              href="/contact"
              className="mt-4 inline-block text-amber-600 font-medium hover:underline"
            >
              Get directions →
            </Link>
            {(address || googleMapsEmbedUrl) && (
              <div className="mt-6">
                <GoogleMap address={address} embedUrl={googleMapsEmbedUrl} />
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-amber-200 bg-amber-950/90 px-6 py-8 text-center text-amber-100">
        <p className="font-medium">{name}</p>
        <div className="mt-2 flex justify-center gap-6 text-sm">
          <Link href="/menu" className="hover:text-amber-200">Menu</Link>
          <Link href="/order" className="hover:text-amber-200">Order</Link>
          <Link href="/contact" className="hover:text-amber-200">Contact</Link>
          <Link href="/studio" className="hover:text-amber-200">Staff Login</Link>
        </div>
      </footer>
    </div>
  );
}
