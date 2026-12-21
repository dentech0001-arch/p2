import { useState } from "react";

// Keterangan dan judul tetap bisa dibaca ketika foto eksternal tidak tersedia.
export function Foto({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState<string>();
  if (!src || failed === src) return null;
  return <img loading="lazy" src={src} alt={alt} className={className} onError={() => setFailed(src)} />;
}
