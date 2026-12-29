import type { Metadata } from "next";
const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "PIXELOG | Digital marketing and IT agency in Thoothukudi" };
export const meta = (title: string, description: string, path: string): Metadata => ({
  title, description, alternates: { canonical: path },
  openGraph: { type: "website", siteName: "PIXELOG", locale: "en_IN", title, description, url: path, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
});
