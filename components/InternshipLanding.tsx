"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

// Single place for the application link. Set NEXT_PUBLIC_INTERNSHIP_FORM or paste the Google Form URL here.
const INTERNSHIP_FORM_URL = site.internshipForm || "/contact";
const isExternal = INTERNSHIP_FORM_URL.startsWith("http");
const ease = [0.22, 1, 0.36, 1] as const;
const acc = "text-(--acc)";
const font = "[font-family:var(--font-wordmark),var(--font-display),system-ui,sans-serif]";

function Apply({ children = "Apply Now", light, className = "" }: { children?: string; light?: boolean; className?: string }) {
  return (
    <a href={INTERNSHIP_FORM_URL} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group btn ${light ? "btn-light" : "btn-primary"} inline-flex! items-center justify-center gap-2 rounded-full text-center ${className}`}>
      {children} <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
    </a>
  );
}

function Rise({ children, delay = 0, className = "", as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return <M className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay, ease }}>{children}</M>;
}

const Label = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.16em] ${dark ? "text-white/80" : "text-ink"}`}><span aria-hidden className="h-0.5 w-5 bg-(--acc)" />{children}</p>
);

const I = ({ d, s = 22 }: { d: string; s?: number }) => <svg aria-hidden width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ic = {
  work: "M3 7h18v13H3zM8 7V4h8v3",
  learn: "M12 3 2 8l10 5 10-5-10-5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  grow: "M3 17l6-6 4 4 8-8M15 7h6v6",
  team: "M16 11a3 3 0 1 0-6 0M3 20c0-3 3-5 7-5s7 2 7 5M17 8a3 3 0 0 1 0 6M21 20c0-2-1-3.5-3-4.3",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  mode: "M3 21V8l9-5 9 5v13M9 21v-7h6v7",
  who: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  star: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
  form: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  chart: "M5 20V11M12 20V5M19 20v-7",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  play: "M7 4l13 8-13 8z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",
  screen: "M3 5h18v11H3zM8 20h8M12 16v4",
};

const roles = [
  { id: "digital", tag: "01 · Creative + Strategy", title: "Digital Marketing", desc: "Learn to build brands, create content and understand how digital campaigns work.", skills: ["Social Media Marketing", "Content Creation", "Instagram & Facebook Management", "Meta Ads Fundamentals", "SEO Basics", "Digital Marketing Strategy", "Campaign Planning"],
    projects: ["Plan and create content for a business Instagram and Facebook page", "Set up and track a Meta Ads campaign", "Improve a local business website with SEO basics", "Plan a campaign from goal to results report"] },
  { id: "web", tag: "02 · Design + Technology", title: "Web Development", desc: "Learn how to turn ideas into responsive websites and real digital products.", skills: ["HTML & CSS", "JavaScript", "React / Next.js", "Responsive Web Design", "UI/UX Fundamentals", "Website Development", "Deployment Basics"],
    projects: ["Build a responsive page from a real design", "Create components with React / Next.js", "Make a website fast, mobile-friendly and SEO-ready", "Take a website live on the internet"] },
];
const doing: [string, string, keyof typeof ic][] = [
  ["Work on real projects", "Be part of actual client work and practical assignments.", "play"],
  ["Learn from experts", "Get guidance and feedback from our team.", "bulb"],
  ["Grow your portfolio", "Build practical work you can confidently showcase.", "work"],
  ["Be part of a creative team", "Collaborate, share ideas and improve together.", "team"],
];
const journey = [
  ["Apply", "Submit your application through our Google Form."],
  ["Get shortlisted", "We review your interests, skills and creativity."],
  ["Learn & create", "Work with the team and gain hands-on experience."],
  ["Build your portfolio", "Complete practical tasks and showcase your work."],
];
const why = ["Learn practical industry skills", "Work on real-world projects", "Develop creative thinking", "Improve technical knowledge", "Build your professional portfolio", "Collaborate with a creative team"];
const details: [string, string, keyof typeof ic][] = [
  ["Internship roles", "Digital Marketing & Web Development", "work"],
  ["Suitable for", "Students, Freshers & Beginners", "who"],
  ["Location", "Thoothukudi, Tamil Nadu", "pin"],
  ["Experience", "Beginners Welcome", "star"],
  ["Work mode", "On-site", "mode"],
  ["Application", "Online Google Form", "form"],
];
const skillsBand: [string, keyof typeof ic][] = [["Social Media Strategy", "chart"], ["Content Creation", "play"], ["SEO Basics", "search"], ["Web Development", "code"], ["UI/UX Fundamentals", "screen"], ["Digital Campaigns", "grow"], ["Creative Thinking", "bulb"]];

function Laptop({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-t-xl border-[5px] border-[#2a2a2a] bg-[#2a2a2a]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-white"><Image src={src} alt={alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top grayscale" /></div>
      </div>
      <div className="mx-auto h-2.5 rounded-b-xl bg-[#3a3a3a]" style={{ width: "108%", marginLeft: "-4%" }} />
    </div>
  );
}
function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`w-24 rounded-[1.4rem] border-[4px] border-black bg-black md:w-28 ${className}`}>
      <div className="relative aspect-[9/17] overflow-hidden rounded-[1rem] bg-white"><Image src={src} alt={alt} fill sizes="120px" className="object-cover grayscale" /></div>
    </div>
  );
}

export function InternshipLanding() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState("digital");
  const role = roles.find((r) => r.id === open)!;
  const line = (t: React.ReactNode, i: number) => (
    <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease }}>{t}</motion.span></span>
  );
  const fade = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } } as const);
  const band = (k: string) => skillsBand.map(([w, i]) => (
    <li key={`${k}-${w}`} className="flex items-center gap-3 border-r border-white/15 px-7 text-sm font-semibold"><span className={acc}><I d={ic[i]} s={18} /></span>{w}</li>
  ));

  return (
    <div style={{ ["--acc" as string]: "#F26B1D" }}>
      {/* HERO */}
      <header className="relative isolate overflow-hidden bg-black text-white">
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-(--acc) opacity-20 blur-[120px]" />
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[.16em]"><span aria-hidden className="h-2 w-2 rounded-full bg-(--acc)" />Internship Program · PIXELOG</motion.p>
            <h1 className={`mt-6 text-[clamp(2.6rem,7vw,5rem)] font-extrabold uppercase leading-[.95] tracking-[-.04em] ${font}`}>
              {line("Don't just", 0)}{line("learn it.", 1)}{line(<span className={acc}>Build it.</span>, 2)}
            </h1>
            <motion.p {...fade(0.5)} className="mt-6 max-w-md text-lg text-white/85">Turn your skills into real-world experience. Work on actual projects, learn from a creative team, and build a portfolio that matters.</motion.p>
            <motion.div {...fade(0.65)} className="mt-8 flex flex-wrap items-center gap-5">
              <Apply light>Apply Now</Apply>
              <a href="#roles" onClick={(e) => { e.preventDefault(); document.getElementById("roles")?.scrollIntoView({ behavior: "smooth" }); }} className="group flex items-center gap-3 text-sm font-semibold">Scroll to explore <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-transform duration-300 group-hover:translate-y-1">↓</span></a>
            </motion.div>
          </div>
          <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.3, ease }} className="relative mx-auto w-full max-w-xl pb-6 pt-12">
            <div className={reduce ? "" : "float"}><Laptop src="/results/web-shri-1.jpg" alt="Grayscale laptop showing a website designed and built by PIXELOG" /></div>
            <div aria-hidden className={`absolute left-0 top-2 w-36 -rotate-12 rounded-xl border border-white/15 bg-[#1b1b1b] p-3 shadow-lg md:w-44 ${reduce ? "" : "float"}`}>
              <p className="text-xs font-bold leading-tight md:text-sm">Digital<br />Marketing</p>
              <span className={`mt-2 flex items-end gap-1 ${acc}`}>{[10, 16, 24].map((h) => <span key={h} className="w-2.5 bg-current" style={{ height: h }} />)}</span>
            </div>
            <div aria-hidden className={`absolute right-0 top-0 flex h-16 w-24 rotate-6 items-center justify-center rounded-xl border border-white/15 bg-[#1b1b1b] shadow-lg md:h-20 md:w-28 ${reduce ? "" : "float"}`} style={{ animationDelay: "1s" }}><I d={ic.code} s={30} /></div>
            <div aria-hidden className={`absolute -bottom-2 right-2 w-28 rotate-12 rounded-xl bg-white p-3 text-black shadow-lg md:w-36 ${reduce ? "" : "float"}`} style={{ animationDelay: "2s" }}>
              <p className="text-sm font-extrabold leading-tight md:text-base">Create<br />Innovate<br />Grow</p><span className="mt-1 block h-0.5 w-10 bg-(--acc)" />
            </div>
          </motion.div>
        </div>
      </header>

      <div className="mx-auto max-w-[1240px] space-y-5 px-5 py-8 md:px-10 md:py-10">
        {/* ROLES */}
        <section id="roles" aria-labelledby="roles-h" className="scroll-mt-20">
          <div className="grid gap-5 lg:grid-cols-[.8fr_1fr_1fr]">
            <Rise className="flex flex-col justify-center py-2">
              <Label>Internship roles</Label>
              <h2 id="roles-h" className={`mt-3 text-4xl font-extrabold leading-none tracking-tight md:text-5xl ${font}`}>Choose Your Path</h2>
              <p className="mt-3 max-w-[16rem] text-body">Explore our internship opportunities in two exciting fields.</p>
            </Rise>
            {roles.map((r, i) => (
              <Rise key={r.id} delay={0.1 + i * 0.1} className="flex">
                <button type="button" onClick={() => setOpen(r.id)} aria-pressed={open === r.id} aria-controls="role-details"
                  className={`group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-black ${open === r.id ? "border-black bg-white shadow-md" : "border-line bg-soft"}`}>
                  <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-(--acc) transition-transform duration-500 ${open === r.id ? "scale-x-100" : "scale-x-0"}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[.12em] text-muted">{r.tag}</span>
                    <span className={`mt-2 block text-2xl font-extrabold tracking-tight ${font}`}>{r.title}</span>
                    <span className="mt-2 block text-sm text-body">{r.desc}</span>
                  </span>
                  <span className="shrink-0 transition-transform duration-500 group-hover:scale-[1.04]">
                    {i === 0 ? <Phone src="/results/reel-1.jpg" alt="Grayscale smartphone showing a social media reel by PIXELOG" /> : <Laptop src="/results/web-sudha-1.jpg" alt="Grayscale laptop showing a website built by PIXELOG" className="w-28 md:w-36" />}
                  </span>
                </button>
              </Rise>
            ))}
          </div>
          <div id="role-details" aria-live="polite" className="mt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={role.id} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}
                className="rounded-2xl border border-black bg-white p-6 md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div><Label>{role.title} internship</Label><h3 className={`mt-2 text-2xl font-extrabold tracking-tight md:text-3xl ${font}`}>What you will learn and do</h3></div>
                  <Apply>{`Apply for ${role.title}`}</Apply>
                </div>
                <div className="mt-8 grid gap-10 lg:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[.16em] text-muted">What you&apos;ll learn</h4>
                    <ul className="mt-4 border-t border-black">
                      {role.skills.map((sk, k) => (
                        <motion.li key={sk} initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.12 + k * 0.06, ease }} className="flex items-center gap-3 border-b border-line py-3 text-sm">
                          <span className={acc}><I d={ic.check} s={16} /></span>{sk}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[.16em] text-muted">Real-time project work</h4>
                    <ul className="mt-4 grid gap-3">
                      {role.projects.map((pr, k) => (
                        <motion.li key={pr} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.2 + k * 0.1, ease }} className="flex gap-4 rounded-xl bg-soft p-4 transition-colors duration-300 hover:bg-black hover:text-white">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-(--acc) text-xs font-bold">{k + 1}</span>
                          <span className="text-sm leading-snug">{pr}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* WHAT YOU WILL DO */}
        <section aria-labelledby="do-h" className="relative isolate overflow-hidden rounded-2xl bg-black p-7 text-white md:p-10">
          <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block"><Image src="/results/reel-2.jpg" alt="" fill sizes="50vw" className="object-cover object-center opacity-30 grayscale" /></div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/90 to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <Rise>
              <Label dark>What you&apos;ll actually do</Label>
              <h2 id="do-h" className={`mt-3 text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl ${font}`}>You won&apos;t just watch.<br /><span className={acc}>You&apos;ll work.</span></h2>
              <p className="mt-4 max-w-xs text-white/75">Get hands-on experience with real clients, creative projects and a supportive team.</p>
            </Rise>
            <ul className="grid gap-6 sm:grid-cols-2">
              {doing.map(([t, d, i], k) => (
                <Rise as="li" key={t} delay={k * 0.08} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10"><I d={ic[i]} /></span>
                  <div><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-white/70">{d}</p></div>
                </Rise>
              ))}
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section aria-labelledby="journey-h" className="rounded-2xl border border-line px-6 py-8 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[.8fr_2.2fr] lg:items-center">
            <Rise><Label>How the internship journey works</Label><h2 id="journey-h" className={`mt-3 text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl ${font}`}>Your Journey<br />with PIXELOG</h2></Rise>
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              <motion.span aria-hidden className="absolute left-[1.35rem] top-5 hidden h-[calc(100%-2.5rem)] w-px origin-top bg-line max-sm:block lg:left-[12.5%] lg:right-[12.5%] lg:top-[1.35rem] lg:block lg:h-px lg:w-auto lg:origin-left" initial={reduce ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease }} />
              {journey.map(([t, d], i) => (
                <Rise as="li" key={t} delay={0.12 + i * 0.15} className="relative flex gap-4 lg:block lg:text-center">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-(--acc) bg-white text-sm font-bold lg:mx-auto">{String(i + 1).padStart(2, "0")}</span>
                  <div className="lg:mt-4"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-body">{d}</p></div>
                </Rise>
              ))}
            </ol>
          </div>
        </section>

        {/* WHY + DETAILS */}
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <section aria-labelledby="why-h" className="relative isolate overflow-hidden rounded-2xl bg-black p-7 text-white md:p-9">
            <div className="absolute inset-y-0 right-0 -z-10 hidden w-[34%] md:block"><Image src="/services/influencer-marketing.jpg" alt="Grayscale photo of a content creator holding a camera" fill sizes="40vw" className="object-cover opacity-25 grayscale" /></div>
            <div className="max-w-sm">
              <Label dark>Why PIXELOG?</Label>
              <h2 id="why-h" className={`mt-3 text-3xl font-extrabold leading-[1.05] tracking-tight ${font}`}>More Than<br />Just an Internship</h2>
              <p className="mt-3 text-sm text-white/75">At PIXELOG, you&apos;re not just an intern — you&apos;re part of a creative journey.</p>
              <ul className="mt-6 space-y-3">
                {why.map((w) => <li key={w} className="flex items-center gap-3 text-sm"><span className={acc}><I d={ic.star} s={16} /></span>{w}</li>)}
              </ul>
            </div>
          </section>
          <section aria-labelledby="details-h" className="rounded-2xl border border-line p-7 md:p-9">
            <Label>Internship details</Label>
            <h2 id="details-h" className="sr-only">Internship details</h2>
            <dl className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {details.map(([k, v, i]) => (
                <div key={k} className="flex items-start gap-3"><span className="mt-0.5"><I d={ic[i]} s={20} /></span><div><dt className="text-sm font-bold">{k}</dt><dd className="mt-0.5 text-sm text-body">{v}</dd></div></div>
              ))}
            </dl>
          </section>
        </div>

        {/* SKILLS */}
        <section aria-labelledby="skills-h" className="overflow-hidden rounded-2xl bg-black py-6 text-white">
          <div className="px-7"><Label dark>Skills you&apos;ll develop</Label><h2 id="skills-h" className="sr-only">Skills you&apos;ll develop</h2></div>
          <div aria-hidden className="marquee mt-5"><ul className="marquee-track" style={{ animationDuration: "40s" }}>{band("a")}{band("b")}</ul></div>
        </section>

        {/* FINAL CTA */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-black px-7 py-12 text-white md:px-12">
          <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-60" preserveAspectRatio="none" viewBox="0 0 1200 300" fill="none" stroke="#F26B1D" strokeWidth="2"><path d="M-20 40C120 -10 260 20 330 -20" /><path d="M900 330C1000 260 1100 300 1220 220" opacity=".5" /></svg>
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr_auto]">
            <Rise>
              <Label dark>Your next chapter starts here.</Label>
              <h2 className={`mt-3 text-3xl font-extrabold uppercase leading-[1] tracking-tight md:text-4xl ${font}`}>Ready to create<br />something <span className={acc}>real?</span></h2>
            </Rise>
            <Rise delay={0.1}><p className="border-white/20 text-white/80 lg:border-l lg:pl-8">Join PIXELOG&apos;s Internship Program and take the first step towards a creative career.</p></Rise>
            <Rise delay={0.2} className="lg:text-center"><Apply light>Apply for Internship</Apply>{isExternal && <p className="mt-3 text-xs text-white/60">Opens the Google Form in a new tab.</p>}</Rise>
          </div>
        </section>
      </div>
    </div>
  );
}
