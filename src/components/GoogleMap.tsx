interface GoogleMapProps {
  address?: string | null;
  embedUrl?: string | null;
  className?: string;
}

export function GoogleMap({ address, embedUrl, className = "" }: GoogleMapProps) {
  const src = embedUrl
    ? embedUrl
    : address
      ? `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
      : null;

  if (!src) return null;

  return (
    <div className={`overflow-hidden rounded-xl border border-amber-200 ${className}`}>
      <iframe
        title="Location map"
        width="100%"
        height="300"
        style={{ border: 0 }}
        src={src}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
