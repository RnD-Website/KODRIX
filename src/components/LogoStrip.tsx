import { stack } from "@/data/content";

export default function LogoStrip() {
  const row = [...stack, ...stack];
  return (
    <section aria-label="Works with the tools you already use" className="relative pb-[90px] pt-[70px]">
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-[marquee_46s_linear_infinite] items-center gap-20 pr-20">
          {row.map((s, i) => (
            <span key={i} aria-hidden={i >= stack.length} className="text-[28px] font-semibold tracking-tight text-white transition hover:text-[#ffb48a]">{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
