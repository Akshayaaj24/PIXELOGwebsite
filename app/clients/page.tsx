import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { meta } from "@/lib/page";
import { ClientsSection } from "@/components/HomeSections";
export const metadata = meta("Our Clients in Thoothukudi and Tamil Nadu", "Jewellers, restaurants, academies and retail brands in Thoothukudi and across Tamil Nadu that trust PIXELOG for digital marketing and websites.", "/clients");
export default function Clients() { return <><JsonLd data={breadcrumbs(site.url, [{ name: "Home", path: "/" }, { name: "Clients", path: "/clients" }])} /><ClientsSection page /></>; }
