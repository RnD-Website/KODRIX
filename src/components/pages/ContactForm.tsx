"use client";
import { useState } from "react";

const field = "mt-1.5 h-11 w-full rounded-lg border border-line bg-white/[.04] px-3.5 text-[14px] text-fg placeholder:text-fg-3 transition focus:border-[#ef5a00]/70 focus:bg-white/[.06] focus:outline-none focus:ring-2 focus:ring-[#ef5a00]/20";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="kx-card kx-card--flat p-8">
        <p className="eyebrow">Received</p>
        <p className="mt-4 text-[20px] leading-7 text-fg">Thanks — this is a demo form, so nothing was sent.</p>
        <button onClick={() => setSent(false)} className="btn-ghost mt-6">Back to form</button>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="kx-card kx-card--flat p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-[12px] text-fg-2">First name <span className="text-[#ef5a00]">*</span><input required placeholder="John" className={field} /></label>
        <label className="text-[12px] text-fg-2">Last name <span className="text-[#ef5a00]">*</span><input required placeholder="Doe" className={field} /></label>
      </div>
      <label className="mt-5 block text-[12px] text-fg-2">Work email <span className="text-[#ef5a00]">*</span><input required type="email" placeholder="you@company.com" className={field} /></label>
      <label className="mt-5 block text-[12px] text-fg-2">What do you want to build? <span className="text-fg-3">(optional)</span><textarea rows={3} placeholder="A short note about your project" className={`${field} h-auto resize-none py-3`} /></label>
      <label className="mt-5 flex items-start gap-3 text-[11px] leading-4 text-fg-3"><input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#ef5a00]" /><span>I agree to receive communications from KODRIX and can unsubscribe at any time. See our <a href="/privacy-policy" className="underline hover:text-fg">Privacy Policy</a>.</span></label>
      <button type="submit" className="btn-primary mt-7 h-12 w-full">Continue</button>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-fg-3">Demo form — nothing is sent</p>
    </form>
  );
}
