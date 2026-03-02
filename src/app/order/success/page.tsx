import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6">
      <div className="rounded-2xl bg-white p-8 shadow-lg text-center">
        <div className="mb-4 text-5xl">✓</div>
        <h1 className="mb-2 text-2xl font-bold text-amber-900">
          Order Confirmed!
        </h1>
        <p className="mb-8 text-amber-700">
          Thank you for your order. We&apos;ll prepare it and notify you when
          it&apos;s ready.
        </p>
        <Link
          href="/"
          className="inline-block rounded-full bg-amber-600 px-8 py-3 font-medium text-white hover:bg-amber-500"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
