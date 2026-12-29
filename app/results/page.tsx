import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { meta } from "@/lib/page";
import { ResultsSection } from "@/components/HomeSections";
export const metadata = meta("Our Work: Websites, Videos and Ads, Thoothukudi", "Real work by PIXELOG, an IT company and digital marketing agency in Thoothukudi: website builds, video production and Meta Ads results for local brands.", "/results");
export default function Results() { return <><JsonLd data={breadcrumbs(site.url, [{ name: "Home", path: "/" }, { name: "Results", path: "/results" }])} /><ResultsSection page /></>; }
