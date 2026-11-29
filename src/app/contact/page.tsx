import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RevealRoot from "@/components/RevealRoot";
import ContactForm from "@/components/pages/ContactForm";

export const metadata: Metadata = { title: "Contact — KODRIX", description: "Start building with KODRIX." };

const streaks = { background: "repeating-linear-gradient(90deg, rgba(0,0,0,0) 0 56px, rgba(0,0,0,.5) 56px 64px), linear-gradient(180deg,#8a3410 0%,#ef5a00 38%,#5a1d0a 72%,#000 100%)" } as const;
const points = ["Agents that learn your codebase before they touch it.", "Every change arrives as a diff you review.", "Scoped permissions and isolated runs."];

export default function Contact() {
  return (
    <>
      <Navigation />
      <RevealRoot>
        <main id="main" className="relative isolate overflow-hidden">
          <div aria-hidden className="kx-streaks absolute inset-x-0 top-0 -z-10 h-[460px] opacity-70" style={{ ...streaks, maskImage: "linear-gradient(180deg,#000 30%,transparent)", WebkitMaskImage: "linear-gradient(180deg,#000 30%,transparent)" }} />
          <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-[130px] md:px-8 lg:px-0">
            <p className="eyebrow">Contact</p>
            <h1 className="font-pixel mt-5 text-[40px] leading-[1.05] sm:text-[56px]">Start building.</h1>
            <p className="kx-lede mt-5 max-w-[520px]">Get started by connecting with our team. Tell us what you want to ship and we&apos;ll show you how KODRIX fits your workflow.</p>

            <div className="mt-12 grid items-start gap-6 md:grid-cols-[1.1fr_1fr]">
              <ContactForm />
              <aside className="kx-card kx-card--flat p-6 sm:p-8">
                <p className="eyebrow">Why KODRIX</p>
                <ul className="mt-5 space-y-4 text-[15px] leading-6 text-fg-2">
                  {points.map((t) => (<li key={t} className="flex gap-3"><i className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef5a00] shadow-[0_0_10px_#ef5a00]" />{t}</li>))}
                </ul>
                <div className="mt-8 grid grid-cols-3 gap-3 rounded-xl border border-line bg-black/30 p-4">
                  {[["01", "Describe"], ["02", "Review"], ["03", "Ship"]].map(([n, l]) => (<div key={n}><b className="font-pixel block text-[22px] text-fg">{n}</b><span className="text-[13px] text-fg-2">{l}</span></div>))}
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.08em] text-fg-3">Works with the tools you already use</p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-fg-2"><span>GitHub</span><span>Next.js</span><span>Node.js</span><span>Docker</span></p>
              </aside>
            </div>
          </div>
        </main>
      </RevealRoot>
      <Footer />
    </>
  );
}
