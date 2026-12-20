"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const RATIOS = [
  { id: "239", label: "2.39:1 Anamorphic", cls: "aspect-[21/9]" },
  { id: "169", label: "16:9 Cinema Stills", cls: "aspect-[16/9]" },
  { id: "43", label: "4:3 Medium Format", cls: "aspect-[4/3] max-w-3xl mx-auto" },
];

export default function MauroRenzettiCinemaSwitcher() {
  const [ratio, setRatio] = useState(RATIOS[0]);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  return (
    <div className="min-h-screen bg-[#0D1112] text-[#ECECE8] selection:bg-[#C48F47] selection:text-[#0D1112]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0D1112]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.26em] lg:px-12">
          <a href="#">Mauro Renzetti</a>
          <span className="hidden text-white/45 md:block">EDINBURGH · 30K IG · STILLS.COM · EDINBURGH LIFE</span>
          <a href="#contact" className="text-[#C48F47] underline underline-offset-4">Licensing</a>
        </div>
      </header>

      {/* Interactive Cinema Aspect-Ratio Frame Viewer (Unique to Mauro!) */}
      <section className="pt-14 pb-24 lg:pt-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48F47]">ATMOSPHERIC VISUAL STORYTELLING · SCOTLAND</p>
              <h1 className="font-serif mt-3 text-5xl font-normal sm:text-7xl">
                Stillness framed like <span className="italic text-[#C48F47]">cinema</span>.
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {RATIOS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRatio(r)}
                  className={`border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition ${
                    ratio.id === r.id
                      ? "border-[#C48F47] bg-[#C48F47] font-semibold text-[#0D1112]"
                      : "border-white/20 text-white/65 hover:border-white"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className={`mt-10 overflow-hidden bg-black ${ratio.cls}`}>
            <img src="/images/hero.jpg" alt="Atmospheric Edinburgh photograph by Mauro Renzetti" className="h-full w-full object-cover" />
          </motion.div>
          <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.24em] text-white/45">
            <span>STILL 01 — NORTHERN LIGHT, EDINBURGH</span>
            <span>ASPECT: {ratio.label}</span>
          </div>
        </div>
      </section>

      {/* Press & Licensing Feature */}
      <section className="border-y border-white/10 bg-[#13181A] py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <img src="/images/editorial.jpg" alt="Monochrome street study" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="lg:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48F47]">PUBLISHED &amp; REPRESENTED</p>
            <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Featured in Edinburgh Life &amp; licensed on Stills.com.</h2>
            <p className="mt-5 text-sm leading-[1.85] text-white/70">
              With over 30,000 followers and a cinema-rooted eye for mist, grain, and quiet human scale, Mauro partners with global agencies, hospitality brands, and editorial publications across Scotland and Europe.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48F47]">MAURENZETTIPH@GMAIL.COM · @MAURENZETTI</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Commissions &amp; Commercial Licensing</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#C48F47] pt-6 text-2xl italic">Thank you, {form.name}. Mauro will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name / agency" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47]" />
              <input type="text" placeholder="Campaign, licensing, or print enquiry" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#C48F47] bg-[#C48F47] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D1112] transition hover:bg-transparent hover:text-[#C48F47]">Send Enquiry</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
