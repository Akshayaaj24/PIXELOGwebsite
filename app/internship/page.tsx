import { meta } from "@/lib/page";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { InternshipLanding } from "@/components/InternshipLanding";

const path = "/internship";
const base = meta(
  "Internship in Thoothukudi | Digital Marketing & Web Development | PIXELOG",
  "Explore Digital Marketing and Web Development internship opportunities at PIXELOG Digital and IT Solutions, Thoothukudi. Gain practical experience and build your skills.",
  path,
);
export const metadata = { ...base, title: { absolute: "Internship in Thoothukudi | Digital Marketing & Web Development | PIXELOG" } };

export default function Internship() {
  return (
    <>
      <JsonLd data={breadcrumbs(site.url, [{ name: "Home", path: "/" }, { name: "Internship", path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${site.url}${path}#page`, url: `${site.url}${path}`, name: "Internship in Thoothukudi", about: { "@id": `${site.url}/#business` } }} />
      <InternshipLanding />
    </>
  );
}
