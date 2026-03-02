import Link from "next/link";
import { safeFetch } from "@/sanity/fetch";
import { GoogleMap } from "@/components/GoogleMap";
import { siteSettingsQuery, hoursQuery } from "@/sanity/queries";
import type { SiteSettings, Hours } from "@/sanity/types";

async function getData() {
  const [settings, hours] = await Promise.all([
    safeFetch<SiteSettings | null>(siteSettingsQuery, null),
    safeFetch<Hours | null>(hoursQuery, null),
  ]);
  return { settings, hours };
}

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
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export default async function ContactPage() {
  const { settings, hours } = await getData();
  const name = settings?.restaurantName || "Rannaghor";
  const address = settings?.address;
  const phone = settings?.phone;
  const email = settings?.email;
  const aboutText = settings?.aboutText;
  const googleMapsEmbedUrl = settings?.googleMapsEmbedUrl;

  const showMap = address || googleMapsEmbedUrl;
  const mapAddress = address ? encodeURIComponent(address) : "";

  return (
    <div className="min-h-screen bg-amber-50/50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-amber-900">
            {name}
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
          Contact Us
        </h1>

        <div className="space-y-12">
          {aboutText && (
            <section>
              <h2 className="mb-4 text-xl font-semibold text-amber-900">
                About Us
              </h2>
              <p className="text-amber-800 leading-relaxed">{aboutText}</p>
            </section>
          )}

          <section className="rounded-xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-amber-900">
              Visit Us
            </h2>
            {address && (
              <div className="mb-4">
                <p className="text-sm font-medium text-amber-700">
                  Address
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-900 hover:underline"
                >
                  {address}
                </a>
              </div>
            )}
            {phone && (
              <div className="mb-4">
                <p className="text-sm font-medium text-amber-700">Phone</p>
                <a
                  href={`tel:${phone}`}
                  className="text-amber-900 hover:underline"
                >
                  {phone}
                </a>
              </div>
            )}
            {email && (
              <div>
                <p className="text-sm font-medium text-amber-700">Email</p>
                <a
                  href={`mailto:${email}`}
                  className="text-amber-900 hover:underline"
                >
                  {email}
                </a>
              </div>
            )}
          </section>

          <section className="rounded-xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-amber-900">
              Hours
            </h2>
            <dl className="space-y-3">
              {dayOrder.map((day) => (
                <div
                  key={day}
                  className="flex justify-between border-b border-amber-100 pb-2"
                >
                  <dt className="font-medium text-amber-800">
                    {dayLabels[day]}
                  </dt>
                  <dd className="text-amber-700">
                    {hours?.[day as keyof Hours] || "Closed"}
                  </dd>
                </div>
              ))}
            </dl>
            {hours?.specialHours && (
              <p className="mt-4 text-sm text-amber-700">
                {hours.specialHours}
              </p>
            )}
          </section>

          {showMap && (
            <section>
              <h2 className="mb-4 text-xl font-semibold text-amber-900">
                Map
              </h2>
              <GoogleMap address={address} embedUrl={googleMapsEmbedUrl} />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
