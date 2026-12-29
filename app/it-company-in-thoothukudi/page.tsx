import Link from "next/link";
import { meta } from "@/lib/page";
import { PageHero } from "@/components/PageHero";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { services, processSteps, seoTitles, site } from "@/lib/site";
import { caseStudies } from "@/lib/caseStudies";

const path = "/it-company-in-thoothukudi";
export const metadata = meta(
  "IT Company in Thoothukudi: Websites, SEO, Marketing",
  "PIXELOG is an IT company in Thoothukudi (Tuticorin) building websites, e-commerce stores and full stack apps, with SEO, Meta Ads and video.",
  path,
);

const offers: [string, string][] = [
  ["web-development", "Websites, e-commerce stores and full stack applications that load fast and are built to rank on Google."],
  ["seo", "Technical SEO, local SEO and Google Business Profile support so customers in Thoothukudi find you first."],
  ["performance-marketing", "Meta Ads and Google Ads tracked to enquiries, calls and sales."],
  ["social-media-marketing", "Content, reels and community management planned around your business goals."],
  ["video-production", "Product videos, reels and brand films shot and edited for each platform."],
  ["branding", "Logo, visual identity and brand guidelines that make a business easy to remember."],
];

const why: [string, string][] = [
  ["Based in Thoothukudi", `Our team works from ${site.location}, so meetings, shoots and support are local.`],
  ["Work you can check", "See what we delivered for Shri Sai Bridal Jewels and Sudha Novelties, with the numbers and the live websites."],
  ["One team for everything", "Website, SEO, ads, content and video are planned together, so nothing is lost between vendors."],
  ["Direct access", "You talk to the people doing the work, on call or WhatsApp, with clear timelines and no hidden charges."],
];

const faqs: { q: string; a: string }[] = [
  { q: "Which IT company in Thoothukudi should I choose?", a: "Choose the team whose past work you can verify. Look at their live websites, case studies with real numbers, and how directly they answer your questions. PIXELOG is a Thoothukudi-based IT company, and our results page shows the work we have done for local businesses." },
  { q: "What IT services does PIXELOG provide in Thoothukudi?", a: "Website development (including e-commerce and full stack applications), SEO, performance marketing on Meta and Google, social media marketing, video production, branding and influencer marketing." },
  { q: "Can you build an e-commerce website for my business in Tuticorin?", a: "Yes. We design and build e-commerce websites with product pages, cart, payments and SEO set up from the start, and we can run the ads and content that bring buyers to the store." },
  { q: "Do you work with businesses outside Thoothukudi?", a: "Yes. We work with businesses in Tirunelveli, Tiruchendur, Kovilpatti, Nagercoil, Madurai and across Tamil Nadu, in person or online." },
  { q: "How do I get a quote?", a: `Send your requirement on the contact page, or call or WhatsApp ${site.phone}. We reply with a clear scope, timeline and price.` },
];

export default function ItCompany() {
  return (
    <>
      <PageHero
        title="IT company in Thoothukudi"
        intro="PIXELOG builds websites, e-commerce stores and digital marketing for businesses in Thoothukudi (Tuticorin) and across Tamil Nadu."
        crumbs={[{ name: "IT Company in Thoothukudi", path }]}
        small
      />
      <JsonLd data={breadcrumbs(site.url, [{ name: "Home", path: "/" }, { name: "IT Company in Thoothukudi", path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${site.url}${path}#page`, url: `${site.url}${path}`, name: "IT Company in Thoothukudi", about: { "@id": `${site.url}/#business` }, isPartOf: { "@id": `${site.url}/#website` }, inLanguage: "en-IN" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <section aria-labelledby="offer">
          <h2 id="offer" className="h2 mb-6">What we build and run</h2>
          <ul className="grid border-t border-black md:grid-cols-2 lg:grid-cols-3">
            {offers.map(([slug, text]) => (
              <li key={slug} className="border-b border-line p-6">
                <h3 className="text-xl font-bold"><Link href={`/services/${slug}`} className="hover:underline">{seoTitles[slug]}</Link></h3>
                <p className="mt-3 text-body">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="why" className="mt-20">
          <h2 id="why" className="h2 mb-6">Why businesses choose PIXELOG</h2>
          <ul className="grid gap-x-16 gap-y-8 border-t border-black pt-6 md:grid-cols-2">
            {why.map(([h, t]) => (<li key={h}><h3 className="font-bold">{h}</h3><p className="mt-2 text-body">{t}</p></li>))}
          </ul>
          <p className="mt-8 flex flex-wrap gap-3">
            {caseStudies.map((c) => (<Link key={c.id} href={`/case-studies/${c.id}`} className="btn btn-secondary rounded-full">{c.client} case study</Link>))}
          </p>
        </section>

        <section aria-labelledby="areas" className="mt-20">
          <h2 id="areas" className="h2 mb-6">Areas we serve</h2>
          <p className="max-w-3xl border-t border-black pt-6 text-lg text-body">{site.areaServed.join(", ")}.</p>
        </section>

        <section aria-labelledby="process" className="mt-20">
          <h2 id="process" className="h2 mb-6">How we work</h2>
          <ol className="grid border-t border-black md:grid-cols-5">{processSteps.map((p, i) => (<li key={p} className="border-b border-line p-5"><span className="text-muted">{i + 1}</span><p className="mt-4 font-bold">{p}</p></li>))}</ol>
        </section>

        <section aria-labelledby="faq" className="mt-20">
          <h2 id="faq" className="h2 mb-6">FAQs</h2>
          {faqs.map((f) => (<details key={f.q} className="border-t border-line py-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-body">{f.a}</p></details>))}
        </section>

        <Link href="/contact" className="btn btn-primary mt-16">START A PROJECT</Link>
      </div>
    </>
  );
}
