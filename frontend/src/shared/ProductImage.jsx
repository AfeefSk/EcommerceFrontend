import { useState } from "react";

const base = import.meta.env.BASE_URL;
const resolve = (url) => (url.startsWith("/") ? base + url.slice(1) : url);

// Falls back to a parcel drawing when an image link is broken.
export default function ProductImage({ src, alt = "" }) {
  const [broken, setBroken] = useState(null);
  const url = broken === src || !src ? "/products/placeholder.svg" : src;
  return <img src={resolve(url)} alt={alt} onError={() => setBroken(src)} />;
}
