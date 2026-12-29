import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { meta } from "@/lib/page";
import { TestimonialsSection } from "@/components/HomeSections";
export const metadata = meta("Client Testimonials", "What brands in Thoothukudi and Tamil Nadu say about working with PIXELOG across branding, video, websites and ads.", "/testimonials");
export default function Testimonials() { return <><JsonLd data={breadcrumbs(site.url, [{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials" }])} /><TestimonialsSection page /></>; }
