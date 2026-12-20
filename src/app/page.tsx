"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function MauroRenzettiHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["44vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["52vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.22, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });
  const lx = useTransform(ss, [0.05, 0.52], [-260, 0]);
  const lr = useTransform(ss, [0.05, 0.52], [-12, 0]);
  const rx = useTransform(ss, [0.05, 0.52], [260, 0]);
  const rr = useTransform(ss, [0.05, 0.52], [12, 0]);

  return (
    <div className="min-h-screen bg-[#0D1112] text-[#ECECE8]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Mauro Renzetti</a>
          <a href="#contact" className="underline underline-offset-4">Licensing &amp; Prints</a>
        </div>
      </header>

      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48F47]">EDINBURGH · 30K+ INSTAGRAM · STILLS.COM</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Mauro Renzetti</h1>
          </motion.div>

          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-black shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/hero.jpg" alt="Atmospheric Edinburgh visual story" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1112]/75 via-transparent to-black/20" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48F47]">CINEMA-INFLUENCED LANDSCAPE &amp; LIFESTYLE · SCOTLAND</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Stillness framed like 35mm cinema.</p>
            </motion.div>
          </motion.div>

          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-white/50">
            SCROLL TO EXPAND FRAME ↓
          </motion.p>
        </div>
      </section>

      <section ref={scRef} className="overflow-hidden border-y border-white/10 bg-[#13181A] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48F47]">EDINBURGH LIFE · STILLS.COM · CHERRYDECK</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Selected Stills &amp; Monographs</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div style={{ x: lx, rotate: lr }} className="bg-[#0D1112] p-3 shadow-2xl">
              <img src="/images/editorial.jpg" alt="Monochrome Scottish street study" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/55">01 / MONOCHROME STREET CINEMA</p>
            </motion.div>
            <motion.div style={{ x: rx, rotate: rr }} className="bg-[#0D1112] p-3 shadow-2xl">
              <img src="/images/hero.jpg" alt="Northern architectural light" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/55">02 / EDINBURGH ARCHITECTURAL LIGHT</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48F47]">MAURENZETTIPH@GMAIL.COM · @MAURENZETTI</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Commissions &amp; Commercial Licensing</h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#C48F47] pt-6 text-2xl italic">Thank you, {form.name}. Mauro will reply to {form.email} shortly.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name / agency" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47]" />
              <input type="text" placeholder="Project, campaign, or print enquiry" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C48F47] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#C48F47] bg-[#C48F47] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D1112] transition hover:bg-transparent hover:text-[#C48F47]">Send Enquiry</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
