export const site = {
  name: "PIXELOG",
  legalName: "Pixelog Digital and IT Solutions",
  city: "Thoothukudi",
  cityAlt: "Tuticorin",
  region: "Tamil Nadu",
  country: "IN",
  street: "11/2A, Toovipuram 2nd Street",
  // Approximate centre of Thoothukudi. For best local results replace with the exact pin from Google Maps (right-click your shop > copy coordinates).
  geo: { lat: 8.7642, lng: 78.1348 },
  areaServed: ["Thoothukudi", "Tuticorin", "Tirunelveli", "Tiruchendur", "Kovilpatti", "Nagercoil", "Madurai", "Tamil Nadu"],
  tagline: "IT company and digital marketing agency in Thoothukudi",
  description: "PIXELOG is an IT company and digital marketing agency in Thoothukudi (Tuticorin): website development, SEO, Meta Ads, branding and video production.",
  keywords: ["IT company in Thoothukudi", "best IT company in Thoothukudi", "IT company in Tuticorin", "IT solutions Thoothukudi", "software company in Thoothukudi", "website development company in Thoothukudi", "web design company in Tuticorin", "e-commerce website development Thoothukudi", "full stack development Thoothukudi", "digital marketing agency in Thoothukudi", "digital marketing company in Tuticorin", "SEO company in Thoothukudi", "SEO services Tuticorin", "social media marketing Thoothukudi", "Meta Ads agency Thoothukudi", "video production company Thoothukudi", "branding agency Thoothukudi", "influencer marketing Thoothukudi", "digital marketing agency near me", "PIXELOG"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pixelog.in",
  // Google Form for internship applications. Set NEXT_PUBLIC_INTERNSHIP_FORM to override. All Apply buttons on /internship open this form.
  internshipForm: process.env.NEXT_PUBLIC_INTERNSHIP_FORM || "https://docs.google.com/forms/d/e/1FAIpQLSdWXvouVEZrDWIGomdnA-5zfB_vaDGZ2VHmej-xSyxuuwBQBA/viewform",
  maps: "https://www.google.com/maps/search/?api=1&query=PIXELOG+11%2F2A+Toovipuram+2nd+Street+Thoothukudi",
  instagram: "https://www.instagram.com/pixelog.in/",
  email: "hello@pixelog.in",
  phone: "+91 90253 98147",
  phones: [["+91 90253 98147", "+919025398147"], ["+91 70107 56411", "+917010756411"]] as [string, string][],
  location: "11/2A, Toovipuram 2nd Street, Thoothukudi - 2",
};

export type Service = { slug: string; title: string; blurb: string; problems: string[]; included: string[]; faqs: { q: string; a: string }[] };

export const processSteps = ["Discover", "Plan", "Build", "Launch", "Measure and refine"];

const raw: [string, string, string, string[], string[]][] = [
  ["branding", "Branding", "Identity systems that make a business easy to recognise and remember.", ["Inconsistent visuals across channels", "A message that sounds like every competitor"], ["Brand strategy", "Logo and visual identity", "Brand guidelines"]],
  ["social-media-marketing", "Social Media Marketing", "Content and community management built around business goals, not vanity metrics.", ["Posting without a plan", "Followers who never become customers"], ["Content strategy", "Content calendar and creation", "Community management", "Reporting"]],
  ["personal-branding", "Personal Branding", "Positioning for founders and professionals who want to be known for something specific.", ["Unclear expertise", "An online presence that undersells real experience"], ["Positioning workshop", "Profile and content strategy", "Thought-leadership content"]],
  ["influencer-marketing", "Influencer Marketing", "Creator partnerships chosen for audience fit and measured against clear goals.", ["Choosing creators by follower count alone", "No way to track what a partnership delivered"], ["Creator research", "Outreach and contracts", "Campaign management", "Performance review"]],
  ["web-development", "Web Development", "Fast, accessible websites designed to convert visitors and rank well.", ["Slow or outdated websites", "Pages that look fine but do not generate enquiries"], ["UX and UI design", "Full stack development", "E-commerce development", "Technical SEO foundations", "Analytics setup"]],
  ["video-production", "Video Production", "Short- and long-form video from concept through edit.", ["Video that is expensive but unused", "Content that does not fit each platform"], ["Concept and scripting", "Shooting and direction", "Editing and motion graphics", "Platform-specific cuts"]],
  ["performance-marketing", "Performance Marketing", "Paid campaigns on Meta and Google, tracked to leads and revenue.", ["Ad spend with unclear return", "Campaigns that are never tested or refined"], ["Meta Ads", "Google Ads", "Landing pages", "Conversion tracking and reporting"]],
  ["seo", "SEO", "Search visibility built on technical health, useful content and local relevance.", ["Pages that are not indexed or found", "Content written for keywords, not people"], ["Technical audit", "Keyword and content planning", "On-page optimisation", "Local SEO"]],
];
export const services: Service[] = raw.map(([slug, title, blurb, problems, included]) => ({
  slug, title, blurb, problems, included,
  faqs: [
    { q: `How long does ${title.toLowerCase()} take to show results?`, a: "It depends on your goals and starting point. We agree the plan and timeline with you before we begin, and most businesses start seeing early movement within the first few weeks. Bigger results build over a few months." },
    { q: "What do you need from us to start?", a: "Your goals, your logo and brand assets (photos and videos if you have them) and access to your pages or website. We guide you on everything else." },
    { q: `Do you offer ${title.toLowerCase()} for businesses in Thoothukudi?`, a: "Yes. PIXELOG is based in Thoothukudi (Tuticorin), and we work with local businesses and brands across Tamil Nadu, in person or online." },
  ],
}));

// Page titles written for search: each leads with the service and the city. The visible page headings stay as they are.
export const seoTitles: Record<string, string> = {
  "branding": "Branding Agency in Thoothukudi (Tuticorin)",
  "social-media-marketing": "Social Media Marketing Agency in Thoothukudi",
  "personal-branding": "Personal Branding Services in Thoothukudi",
  "influencer-marketing": "Influencer Marketing Agency in Thoothukudi",
  "web-development": "Website Development Company in Thoothukudi",
  "video-production": "Video Production Company in Thoothukudi",
  "performance-marketing": "Meta Ads and Performance Marketing, Thoothukudi",
  "seo": "SEO Company in Thoothukudi (Tuticorin)",
};
