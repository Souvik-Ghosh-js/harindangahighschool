/* One place that decides how every photo is resized.
   - On Netlify: the platform's Image CDN (/.netlify/images) resizes and caches each photo.
     (Next's built-in /_next/image is not used there: Netlify's cache ignored its ?url=
     query and served one photo for every image.)
   - On Cloudflare: Image Transformations (/cdn-cgi/image) does the same. It must be switched
     on for the domain, and the build needs NEXT_PUBLIC_IMAGE_CDN=cloudflare.
   - Anywhere else (local preview): the original file is served as is. */
export function imgUrl(src, width, quality = 70) {
  if (process.env.NEXT_PUBLIC_IMAGE_CDN === "cloudflare") {
    return `/cdn-cgi/image/width=${width},quality=${quality},format=auto/${src.replace(/^\//, "")}`;
  }
  if (process.env.NEXT_PUBLIC_IMAGE_CDN === "netlify") {
    return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
  }
  return src;
}

export default function loader({ src, width, quality }) {
  return imgUrl(src, width, quality || 75);
}
