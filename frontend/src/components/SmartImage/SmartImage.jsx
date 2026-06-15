import { useEffect, useMemo, useState } from "react";

function buildFallback(label) {
  const safeLabel = (label || "ShopSphere")
    .toString()
    .slice(0, 28)
    .replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    }[char]));
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${safeLabel}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0ea5e9" />
          <stop offset="52%" stop-color="#2563eb" />
          <stop offset="100%" stop-color="#f97316" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" rx="36" fill="url(#g)" />
      <rect x="72" y="92" width="656" height="416" rx="28" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.16)" />
      <text x="92" y="320" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="46" font-weight="700">${safeLabel}</text>
      <text x="92" y="372" fill="rgba(255,255,255,0.88)" font-family="Inter, Arial, sans-serif" font-size="24">ShopSphere Collection</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function SmartImage({ src, alt, fallbackLabel, className, loading = "lazy", referrerPolicy = "no-referrer", ...rest }) {
  const fallbackSrc = useMemo(() => buildFallback(fallbackLabel || alt), [alt, fallbackLabel]);
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy={referrerPolicy}
      onError={() => setCurrentSrc(fallbackSrc)}
      {...rest}
    />
  );
}

export default SmartImage;
