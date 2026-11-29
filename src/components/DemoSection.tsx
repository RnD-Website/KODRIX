"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { agents as solutions } from "@/data/solutions";
import { track } from "@/lib/analytics";

/** Stacked-slat rail: 1110x440 rail, 602px active panel, slats peek out at 246/124/61/31px steps. */
const PEEK = [246, 124, 61, 31, 16, 8];
const STRIP = 30;
const arts = [
  "linear-gradient(150deg,#d9772b 0%,#8a2f1d 55%,#1a0f0c)", "linear-gradient(150deg,#2a5fb0,#0a0d1c 70%)",
  "linear-gradient(150deg,#e8edef 0%,#7aa8ff 45%,#1c3b73)", "linear-gradient(150deg,#3b3a86,#110f24 70%)", "linear-gradient(150deg,#f7732b,#3b3a86)",
];
const grain = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='.55'/></svg>\")";

export default function DemoSection() {
  const slides = [{ slug: "intro", label: "Your project" }, ...solutions.map((s) => ({ slug: s.slug, label: s.label }))];
  const [a, setA] = useState(0);
  const [w, setW] = useState(1102);
  const [req, setReq] = useState("");
  const [built, setBuilt] = useState(false);
  useEffect(() => { const on = () => setW(Math.min(1102, window.innerWidth - 40)); on(); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  const panelW = Math.min(602, w * 0.55);
  const left = (i: number) => {
    if (i <= a) return i * STRIP;
    const k = i - a - 1; let x = a * STRIP + panelW; for (let j = 0; j < k; j++) x += PEEK[j] ?? 8; return x;
  };
  const go = (d: number) => setA((v) => Math.max(0, Math.min(slides.length - 1, v + d)));

  return (
    <section id="agents" className="relative pb-[150px] pt-[87px] md:pt-[87px]">
      <div className="mx-auto max-w-[1102px] px-5 md:px-0">
        <header className="relative flex items-end justify-between gap-6">
          <div className="max-w-[820px]">
            <p className="eyebrow mb-[10px]">Agents</p>
            <h2 data-reveal className="font-pixel text-[36px] leading-[1.2] sm:text-[44px] md:text-[52.63px] md:whitespace-nowrap">KODRIX agents are flexible.</h2>
            <p className="mt-4 text-[16px] leading-[27px] text-white/70 md:text-[18px]">Swap rigid workflows for agents that adapt to your project and its unique needs.</p>
          </div>
          <div className="hidden gap-1 md:flex">
            {[-1, 1].map((d) => (
              <button key={d} onClick={() => go(d)} aria-label={d < 0 ? "Previous" : "Next"} disabled={(d < 0 && a === 0) || (d > 0 && a === slides.length - 1)}
                className="grid h-11 w-11 place-items-center rounded-lg text-white transition enabled:hover:brightness-125 disabled:opacity-40" style={{ background: "linear-gradient(123.37deg,#3b3b3e 13.97%,#2a2a2d 87%)" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden style={{ transform: d < 0 ? "scaleX(-1)" : undefined }}><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            ))}
          </div>
        </header>

        <div className="mt-[59px] rounded-[7px] bg-[#0d1114] p-1" style={{ boxShadow: "0 0 0 1px rgba(255,255,255,.07)" }}>
          <div className="relative h-[460px] overflow-hidden rounded-[3px] md:h-[432px]" style={{ width: "100%" }}>
            {slides.map((s, i) => {
              const active = i === a;
              return (
                <div key={s.slug} className="absolute inset-y-0 overflow-hidden rounded-[4px] transition-[left] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                  style={{ left: left(i), width: panelW, zIndex: active ? 50 : i, background: i === 0 ? "linear-gradient(146.27deg,#2e2e30 4.55%,#1f1f21 95.4%)" : "#0d1114" }}>
                  {i === 0 ? (
                    <div className="relative h-full p-6">
                      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: grain }} />
                      <h3 className="relative text-[26px] leading-[34px] tracking-tight text-white md:text-[34px]">See how KODRIX will improve your workflow. <span className="text-white/55">Describe what you want to build, or pick an agent on the right.</span></h3>
                      <form className="absolute inset-x-6 bottom-6" onSubmit={(e) => { e.preventDefault(); setBuilt(true); track("rail_build", { hasText: !!req }); }}>
                        <div className="relative h-[104px] rounded-xl p-4" style={{ background: "linear-gradient(162.07deg,#141517 4.55%,#030405 95.45%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.07)" }}>
                          <label className="sr-only" htmlFor="rail-req">Describe your project</label>
                          <textarea id="rail-req" value={req} onChange={(e) => { setReq(e.target.value); setBuilt(false); }} placeholder="Describe what you want to build" className="h-[44px] w-full resize-none bg-transparent font-mono text-[13px] leading-5 text-white/90 placeholder:text-white/40 focus:outline-none" />
                          <button type="submit" className="absolute bottom-2 right-2 h-11 w-[148px] rounded-lg font-mono text-[11px] uppercase tracking-[0.04em] text-white transition hover:brightness-110 active:scale-[.98]" style={{ background: "linear-gradient(155.7deg,#f7732b 13.97%,#dd520c 85%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 8px 20px -8px rgba(239,90,0,.8)" }}>Build my demo</button>
                        </div>
                        <p aria-live="polite" className="mt-3 h-4 font-mono text-[10px] uppercase tracking-[0.06em] text-[#ffb48a]">{built ? "Simulated demo — no AI backend connected." : ""}</p>
                      </form>
                    </div>
                  ) : (
                    <button onClick={() => { setA(i); track("rail_select", { s: s.slug }); }} className="absolute inset-0 block text-left" aria-label={`Show ${s.label}`} aria-pressed={active}>
                      <span aria-hidden className="absolute inset-0" style={{ background: arts[(i - 1) % arts.length] }} />
                      <span aria-hidden className="absolute inset-0 opacity-[.18] mix-blend-overlay" style={{ backgroundImage: grain }} />
                      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(232,237,239,.06),rgba(232,237,239,.06))]" />
                      <span className="absolute bottom-6 left-6 text-[24px] font-medium leading-[35px] text-white md:text-[31.68px]" style={{ writingMode: active ? "horizontal-tb" : "vertical-rl", transform: active ? undefined : "rotate(180deg)" }}>{s.label}</span>
                    </button>
                  )}
                  {active && i > 0 && (
                    <div className="absolute inset-x-6 bottom-[72px] z-10 max-w-[440px]">
                      <p className="text-[15px] leading-6 text-white/90">{solutions[i - 1].lede}</p>
                      <Link href={`/agents/${s.slug}`} className="btn-primary mt-4 inline-flex h-11 items-center rounded-lg px-5">Explore {s.label} ↗</Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
