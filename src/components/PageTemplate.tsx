"use client";
import Link from "next/link";
import { useState } from "react";
import type { PageDef } from "@/data/pages";
import Navigation from "./Navigation";
import Footer from "./Footer";
import Card from "./ui/Card";
import RevealRoot from "./RevealRoot";
import Mock from "./pages/Mock";
import { CtaBand } from "./pages/Sections";
import { wrap } from "@/lib/ui";

function Form({ kind }: { kind: "contact" | "signin" }) {
  const [sent, setSent] = useState(false);
  const field = "h-12 w-full rounded-lg bg-[rgba(242,241,236,.05)] px-4 text-[15px] text-fg ring-1 ring-white/10 placeholder:text-fg/40 focus:outline-none focus:ring-blue/60";
  if (sent) return <p className="rounded-xl border border-line bg-card p-6 text-fg-2">Thanks — this is a demo form, so nothing was sent.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid max-w-[540px] gap-3">
      {kind === "contact" && <><label className="sr-only" htmlFor="n">Name</label><input id="n" required placeholder="Your name" className={field} /></>}
      <label className="sr-only" htmlFor="e">Email</label><input id="e" type="email" required placeholder="you@company.com" className={field} />
      {kind === "signin" ? (<><label className="sr-only" htmlFor="p">Password</label><input id="p" type="password" required placeholder="Password" className={field} /></>)
        : (<><label className="sr-only" htmlFor="m">Message</label><textarea id="m" required rows={5} placeholder="What do you want to build?" className={`${field} h-auto py-3`} /></>)}
      <button className="btn-primary h-12 rounded-lg px-6" type="submit">{kind === "signin" ? "Sign in" : "Send message"}</button>
    </form>
  );
}

const streaks = { background: "repeating-linear-gradient(90deg, rgba(0,0,0,0) 0 56px, rgba(0,0,0,.5) 56px 64px), linear-gradient(180deg,#8a3410 0%,#ef5a00 38%,#5a1d0a 72%,#000 100%)" } as const;

export default function PageTemplate({ page }: { page: PageDef }) {
  const legal = page.eyebrow === "Legal";
  const centered = !legal && !page.form;
  return (
    <>
      <Navigation />
      <RevealRoot>
        <main id="main">
          <section className="relative isolate overflow-hidden pb-16 pt-[150px] md:pb-20 md:pt-[180px]">
            <div aria-hidden className="kx-streaks absolute inset-x-0 top-0 -z-10 h-[440px] opacity-60" style={streaks} />
            <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[440px] bg-gradient-to-b from-black/40 to-black" />
            <div className={`${wrap} ${centered ? "text-center" : ""}`}>
              <p className={`eyebrow ${centered ? "justify-center" : ""}`}>{page.eyebrow}</p>
              <h1 className={`font-pixel mt-5 text-[38px] leading-[1.05] sm:text-[50px] md:text-[58px] ${centered ? "mx-auto max-w-[760px]" : "max-w-[760px]"}`}>{page.title}</h1>
              <p className={`mt-6 text-[16px] leading-[1.55] text-white/85 md:text-[17px] ${centered ? "mx-auto max-w-[540px]" : "max-w-[540px]"}`}>{page.lede}</p>
              {page.cta && <Link href={page.cta.href} className="btn-primary mt-8 inline-flex h-[44px] items-center whitespace-nowrap rounded-lg px-6">{page.cta.label}</Link>}
              {page.visual && <div className="mx-auto mt-14 max-w-[760px] text-left"><Mock variant={page.visual} /></div>}
            </div>
          </section>

          {page.features && (
            <section className={`${wrap} kx-section !pt-8`}>
              {page.featuresTitle && <><p className="eyebrow mb-4">{page.eyebrow}</p><h2 className="kx-h2 mb-12">{page.featuresTitle}</h2></>}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {page.features.map((f, i) => (
                  <Card key={f.title} as="article" data-reveal className="flex min-h-[210px] flex-col p-7">
                    <span className="font-mono text-[11px] text-[#f7732b]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-auto text-[21px] leading-6 text-fg">{f.title}</h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-fg-2">{f.desc}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {page.steps && (
            <section className={`${wrap} kx-section`}>
              <h2 className="kx-h2 mb-12">{page.stepsTitle}</h2>
              <ol className="grid gap-4 md:grid-cols-5">
                {page.steps.map((st, i) => (
                  <Card key={st.title} as="li" flat className="p-6"><span className="font-mono text-[11px] text-[#f7732b]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-6 text-[17px] leading-6">{st.title}</h3><p className="mt-2 text-[13px] leading-5 text-fg-2">{st.desc}</p></Card>
                ))}
              </ol>
            </section>
          )}

          {page.prose && !legal && (
            <section className={`${wrap} pb-16`}>
              {page.prose.map((s) => (
                <Card key={s.h} flat className="p-7 md:p-9"><p className="eyebrow mb-3">{s.h}</p><p className="max-w-[640px] text-[15px] leading-[1.65] text-fg-2">{s.p}</p></Card>
              ))}
            </section>
          )}

          {page.prose && legal && (
            <section className={`${wrap} pb-24`}>
              <div className="max-w-[720px] divide-y divide-white/10 border-y border-white/10">
                {page.prose.map((s) => (<div key={s.h} className="py-8"><h2 className="text-[22px] text-fg">{s.h}</h2><p className="mt-3 text-[15px] leading-[1.7] text-fg-2">{s.p}</p></div>))}
              </div>
            </section>
          )}

          {page.form && (
            <section className={`${wrap} pb-24`}>
              <Card flat className="max-w-[620px] p-7 md:p-10"><Form kind={page.form} /></Card>
            </section>
          )}

          {centered && !page.cta && <CtaBand />}
          {centered && page.cta && <CtaBand title="See what KODRIX can build for you." />}
        </main>
      </RevealRoot>
      <Footer />
    </>
  );
}
