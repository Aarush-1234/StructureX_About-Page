"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { GlowCard } from "@/components/ui/spotlight-card";
import { InteractiveRobotSpline } from "@/components/blocks/interactive-3d-robot";

// ── Reusable reveal wrapper ──────────────────────────────────────────────────
function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : 0,
      x: direction === "left" ? -40 : direction === "right" ? 40 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Section label ────────────────────────────────────────────────────────────
function SectionNum({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[0.6rem] tracking-[0.3em] uppercase text-orange-400 font-bold mb-5">
      {children}
    </span>
  );
}

// ── Divider ──────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="border-t border-border" />;
}

// ── PAGE ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const ROBOT_SCENE =
    "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  return (
    <main
      className="bg-background text-foreground min-h-screen overflow-x-hidden"
      style={{ fontFamily: "'Syne', 'Inter', sans-serif" }}
    >
      <Navbar />

      {/* ══════ HERO ══════ */}
      <section
        id="about"
        className="relative min-h-screen flex overflow-hidden"
      >
        {/* Background animated paths layer */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 696 316" fill="none">
            {Array.from({ length: 18 }, (_, i) => (
              <motion.path
                key={i}
                d={`M-${380 - i * 5} -${189 + i * 6}C-${380 - i * 5} -${189 + i * 6} -${312 - i * 5} ${216 - i * 6} ${152 - i * 5} ${343 - i * 6}C${616 - i * 5} ${470 - i * 6} ${684 - i * 5} ${875 - i * 6} ${684 - i * 5} ${875 - i * 6}`}
                stroke="white"
                strokeOpacity={0.06 + i * 0.012}
                strokeWidth={0.5 + i * 0.04}
                initial={{ pathLength: 0.3 }}
                animate={{ pathLength: 1, pathOffset: [0, 1, 0] }}
                transition={{
                  duration: 22 + i * 0.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </svg>
        </div>

        {/* Left content */}
        <div className="relative z-10 flex-1 flex flex-col justify-end pb-20 px-8 md:px-14 pt-36">
          <Reveal>
            <span className="block text-[0.68rem] tracking-[0.28em] uppercase text-orange-400 font-bold mb-7">
              01 / About
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1
              className="font-serif text-[clamp(2.1rem,4.8vw,4.5rem)] leading-[1.05] font-bold text-foreground mb-10 max-w-xl tracking-tight"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              We didn't choose
              <br />
              the easiest problem.
              <br />
              <em className="text-foreground/50">
                We chose the one
                <br />
                that could actually
                <br />
                break things.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-col gap-1">
              <span className="text-[0.7rem] tracking-[0.2em] uppercase text-orange-400 font-bold">
                Team Decoders
              </span>
              <span className="text-[0.85rem] text-muted-foreground font-light tracking-wide">
                3 people. 1 hackathon. 0 interest in playing it safe.
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex items-center gap-4 mt-16">
              <div className="h-px w-10 bg-border/60" />
              <span className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground font-bold opacity-70">
                Scroll to explore
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right: 3D robot */}
        <div className="hidden lg:flex flex-1 items-center justify-center relative z-10">
          <div className="w-full h-full min-h-screen relative">
            {/* Glow halo behind robot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-orange-500/8 blur-3xl pointer-events-none" />
            <InteractiveRobotSpline
              scene={ROBOT_SCENE}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* ══════ THE MOMENT ══════ */}
      <Divider />
      <section className="px-8 md:px-14 py-36 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24 items-start">
        <Reveal direction="left">
          <SectionNum>02 / The Moment</SectionNum>
          <h2
            className="font-serif text-[clamp(1.8rem,3vw,3.2rem)] font-bold leading-[1.1] text-foreground"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            It Started
            <br />
            <em className="text-muted-foreground italic font-normal">With a Choice</em>
          </h2>
        </Reveal>
        <div className="space-y-5">
          {[
            "It started like every hackathon does.",
            "A long list of problem statements. Some looked cool. Some looked doable. Some felt like guaranteed wins.",
            "We hovered over those.",
            "Then we saw this:",
          ].map((text, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-[1.02rem] leading-[1.85] text-muted-foreground font-light">
                {text}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.36}>
            <blockquote className="border-l-4 border-orange-400 pl-8 my-10 bg-muted/30 py-6 pr-6">
              <p
                className="font-serif text-[1.6rem] leading-[1.4] text-foreground italic font-normal"
                style={{ fontFamily: "'DM Serif Display', serif" }}
              >
                "Infrastructure doesn't fail instantly.
                <br />
                It fails silently."
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.44}>
            <p className="text-[1.02rem] leading-[1.85] text-white/55 font-light">
              And suddenly, everything else felt… less important.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ══════ THE PROBLEM ══════ */}
      <Divider />
      <section className="px-8 md:px-14 py-28">
        <div className="grid grid-cols-1 md:grid-cols-[5fr_3fr] gap-12 items-end">
          <Reveal direction="left">
            <SectionNum>03 / The Problem</SectionNum>
            <h2
              className="font-serif text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal leading-[1.04] text-white max-w-2xl"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Bridges don't
              <br />
              collapse{" "}
              <span className="text-orange-400 italic">in a second.</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <div className="space-y-4 pb-2">
              <p className="text-[0.95rem] leading-[1.8] text-muted-foreground font-light">
                They collapse after a thousand ignored warnings.
              </p>
              <p className="text-[0.95rem] leading-[1.8] text-muted-foreground font-light">
                Critical infrastructure degrades gradually, but failures are
                detected only after visible — sometimes catastrophic — damage.
              </p>
              <p className="text-[0.95rem] leading-[1.8] text-foreground/70 font-light">
                The real danger isn't failure.{" "}
                <strong className="text-foreground font-semibold">
                  It's how long it goes unnoticed.
                </strong>
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bridge visual strip */}
        <Reveal delay={0.2} className="mt-20">
          <div className="relative h-64 md:h-80 w-full overflow-hidden border border-border rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-background" />
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 200"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="160"
                x2="1200"
                y2="160"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="2"
              />
              <line
                x1="350"
                y1="0"
                x2="350"
                y2="200"
                stroke="rgba(232,105,58,0.35)"
                strokeWidth="2"
              />
              <line
                x1="850"
                y1="0"
                x2="850"
                y2="200"
                stroke="rgba(232,105,58,0.35)"
                strokeWidth="2"
              />
              {[
                [350, 0],
                [850, 0],
              ].map(([tx, _ty], ti) =>
                [-200, -100, 0, 100, 200, 300].map((offset, oi) => (
                  <line
                    key={`${ti}-${oi}`}
                    x1={tx}
                    y1={20}
                    x2={tx + offset}
                    y2={160}
                    stroke="rgba(232,105,58,0.12)"
                    strokeWidth="1"
                  />
                )),
              )}
            </svg>
            <div className="absolute bottom-6 right-8 text-right">
              <div
                className="font-serif text-5xl text-orange-400 leading-none"
                style={{ fontFamily: "'DM Serif Display', serif" }}
              >
                47%
              </div>
              <div className="text-[0.6rem] tracking-[0.18em] uppercase text-white/35 mt-1">
                of bridge failures show
                <br />
                no visual warning first
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══════ WHY ══════ */}
      <Divider />
      <section className="px-8 md:px-14 py-36 grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-16 items-center">
        {/* Sensor data visual */}
        <Reveal direction="left">
          <div className="relative h-[420px] bg-gradient-to-br from-background to-muted/20 border border-border rounded-sm overflow-hidden">
            <svg
              className="w-full h-full"
              viewBox="0 0 400 420"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(58,107,232,0)" />
                  <stop offset="50%" stopColor="rgba(58,107,232,0.6)" />
                  <stop offset="100%" stopColor="rgba(232,105,58,0.5)" />
                </linearGradient>
              </defs>
              {[0, 105, 210, 315].map((y, i) => (
                <line
                  key={i}
                  x1="0"
                  y1={y}
                  x2="400"
                  y2={y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="0.5"
                />
              ))}
              <path
                d="M 0 210 Q 25 195 50 210 Q 75 225 100 215 Q 125 205 150 210 Q 175 215 200 205 Q 225 195 250 212 Q 275 229 300 210 Q 325 191 350 210 Q 375 229 400 210"
                fill="none"
                stroke="url(#wg)"
                strokeWidth="1.5"
                opacity="0.8"
              />
              <path
                d="M 0 240 Q 30 222 60 245 Q 90 268 120 233 Q 150 198 180 228 Q 210 258 240 236 Q 270 214 300 233 Q 330 252 360 236 Q 380 226 400 233"
                fill="none"
                stroke="rgba(232,105,58,0.45)"
                strokeWidth="1"
                opacity="0.7"
              />
              <circle cx="240" cy="236" r="7" fill="rgba(232,105,58,0.6)" />
              <circle
                cx="240"
                cy="236"
                r="14"
                fill="none"
                stroke="rgba(232,105,58,0.25)"
                strokeWidth="1"
              />
              <circle
                cx="240"
                cy="236"
                r="22"
                fill="none"
                stroke="rgba(232,105,58,0.1)"
                strokeWidth="1"
              />
              <text
                x="255"
                y="222"
                fontSize="8"
                fill="rgba(232,105,58,0.7)"
                fontFamily="monospace"
              >
                ⚠ ANOMALY
              </text>
              <line
                x1="248"
                y1="228"
                x2="265"
                y2="222"
                stroke="rgba(232,105,58,0.25)"
                strokeWidth="0.5"
                strokeDasharray="3,3"
              />
              {["STRAIN_001", "VIBR_002", "TEMP_003", "LOAD_004"].map(
                (label, i) => (
                  <text
                    key={i}
                    x="12"
                    y={i * 105 - 8}
                    fontSize="7"
                    fill="rgba(255,255,255,0.18)"
                    fontFamily="monospace"
                  >
                    {label}
                  </text>
                ),
              )}
            </svg>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <div>
            <SectionNum>04 / Why This</SectionNum>
            <h2
              className="font-serif text-[clamp(2rem,3.5vw,3.8rem)] font-normal leading-[1.08] text-foreground mb-14"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Why This
              <br />
              <em className="text-foreground/45">Problem</em>
            </h2>
            <div className="divide-y divide-border">
              {[
                {
                  t: "—",
                  d: (
                    <>
                      We had options. We could've built something{" "}
                      <strong className="text-white">safe</strong>.
                    </>
                  ),
                },
                {
                  t: "—",
                  d: (
                    <>
                      Something quick. Something{" "}
                      <strong className="text-white">flashy</strong>.
                    </>
                  ),
                },
                {
                  t: "—",
                  d: (
                    <>
                      But this problem had something different —{" "}
                      <strong className="text-white">consequences</strong>.
                    </>
                  ),
                },
                {
                  t: "—",
                  d: (
                    <>
                      If we were going to spend hours building something, it had
                      to <strong className="text-white">matter</strong>.
                    </>
                  ),
                },
                {
                  t: "—",
                  d: (
                    <>
                      So we chose{" "}
                      <strong className="text-white">the harder path</strong>.
                    </>
                  ),
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-6 py-5 items-baseline border-t border-border first:border-t"
                >
                  <span className="text-orange-400 text-[0.6rem] shrink-0 mt-1">
                    {item.t}
                  </span>
                  <span className="text-[0.95rem] leading-[1.65] text-muted-foreground font-light">
                    {item.d}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══════ BUILD ══════ */}
      <Divider />
      <section className="relative px-8 md:px-14 py-28 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="text-[18vw] font-extrabold text-white/[0.018] tracking-tighter"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            BUILD
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <Reveal>
              <SectionNum>05 / The Build</SectionNum>
              <h2
                className="font-serif text-[clamp(2rem,3.5vw,3.8rem)] font-bold leading-[1.08] text-[#1a1a1a] mb-12"
                style={{ fontFamily: "'DM Serif Display', serif" }}
              >
                Built Under
                <br />
                <em className="text-orange-600 italic font-normal">Pressure</em>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 border border-border/80 dark:border-white/10 dark:bg-[#0a0a0a] bg-[#111] overflow-hidden rounded-sm">
                {[
                  { v: "3", u: "", l: "People on team" },
                  { v: "8", u: "h", l: "To deadline" },
                  { v: "∞", u: "", l: "Ideas debated" },
                  { v: "1", u: "", l: "That mattered" },
                ].map((s, i) => (
                  <div
                    key={i}
                    className={`p-7 border-white/5 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t" : ""}`}
                  >
                    <div
                      className="font-serif text-[3rem] leading-none text-white mb-2"
                      style={{ fontFamily: "'DM Serif Display', serif" }}
                    >
                      {s.v}
                      <span className="text-orange-400">{s.u}</span>
                    </div>
                    <div className="text-[0.65rem] tracking-[0.12em] uppercase text-muted-foreground/50">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="pt-14">
            <div className="relative flex flex-col gap-0">
              <div className="absolute left-[13px] top-0 bottom-0 w-px bg-white/[0.06]" />
              {[
                {
                  time: "T + 0:00",
                  desc: "Three people. Too many ideas. Not enough time.",
                },
                {
                  time: "T + 4:00",
                  desc: "8 hours left. Models still unstable. Trying to predict structural failure.",
                },
                {
                  time: "T + 8:00",
                  desc: "It wasn't smooth. But piece by piece, things started working.",
                },
                {
                  time: "T + 12:00",
                  desc: "And suddenly — it wasn't just a project anymore.",
                },
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="flex gap-7 mb-9">
                    <div className="w-[27px] h-[27px] rounded-full border border-border bg-background flex items-center justify-center shrink-0 relative z-10 mt-0.5">
                      <div className="w-[5px] h-[5px] rounded-full bg-orange-400/70" />
                    </div>
                    <div>
                      <div className="text-[0.62rem] tracking-[0.22em] uppercase text-orange-400 mb-1.5">
                        {item.time}
                      </div>
                      <div className="text-[0.9rem] leading-[1.65] text-muted-foreground font-light">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ SOLUTION ══════ */}
      <Divider />
      <section id="solution" className="px-8 md:px-14 py-32">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-14 mb-24">
          <Reveal direction="left">
            <SectionNum>06 / The Solution</SectionNum>
            <h2
              className="font-serif text-[clamp(2.5rem,4vw,4.5rem)] font-normal leading-[1.04] text-foreground"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Introducing
              <br />
              <em className="text-orange-400">StructureX</em>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <div className="space-y-5 max-w-lg self-end pb-2">
              <p className="text-[1.02rem] leading-[1.8] text-muted-foreground font-light">
                StructureX is a Smart Infrastructure Failure Detection System.
                It combines physics-based Digital Twin simulations with
                multi-model machine learning.
              </p>
              <p className="text-[1.02rem] leading-[1.8] text-muted-foreground font-light">
                Instead of reacting to failures — it predicts them. Because
                waiting for damage is already too late.
              </p>
            </div>
          </Reveal>
        </div>

        {/* How it works flow */}
        <Reveal>
          <div className="border-t border-border pt-14">
            <span className="text-[0.62rem] tracking-[0.3em] uppercase text-orange-400 block mb-12">
              07 / How It Works — System Flow
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-0">
              {[
                {
                  n: "01",
                  title: "Environmental Input",
                  desc: "Sensor streams, weather data, load data ingested in real-time.",
                  tags: ["IoT", "API"],
                },
                {
                  n: "02",
                  title: "Digital Twin",
                  desc: "Physics-based simulation mirrors the real structure's behaviour.",
                  tags: ["FEM", "Sim"],
                },
                {
                  n: "03",
                  title: "ML Models",
                  desc: "Autoencoder anomaly detection. LSTM prediction. XGBoost risk scoring.",
                  tags: ["LSTM", "XGBoost", "AE"],
                },
                {
                  n: "04",
                  title: "Risk Fusion",
                  desc: "Multi-model outputs fused into a unified risk score with confidence.",
                  tags: ["Ensemble"],
                },
                {
                  n: "05",
                  title: "Explainability",
                  desc: "SHAP values make every prediction transparent and actionable.",
                  tags: ["SHAP", "XAI"],
                },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 border border-white/[0.06] border-l-0 first:border-l hover:bg-white/[0.02] transition-colors duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-full border border-border flex items-center justify-center mb-6 text-foreground/70 font-serif text-[1.1rem]"
                    style={{ fontFamily: "'DM Serif Display', serif" }}
                  >
                    {step.n}
                  </div>
                  <div className="text-[0.72rem] font-bold tracking-[0.06em] uppercase text-foreground mb-2">
                    {step.title}
                  </div>
                  <div className="text-[0.8rem] leading-[1.65] text-muted-foreground font-light mb-4">
                    {step.desc}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {step.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[0.55rem] tracking-[0.1em] uppercase px-2.5 py-1 border border-blue-500/25 text-blue-400/70 bg-blue-500/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══════ FEATURES — GlowCards ══════ */}
      <Divider />
      <section className="px-8 md:px-14 py-28">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <Reveal>
            <h2
              className="font-serif text-[clamp(1.8rem,3vw,3rem)] font-normal text-foreground"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              08 / Features
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <p className="text-[0.82rem] text-muted-foreground/50 max-w-xs md:text-right font-light leading-relaxed">
              What sets StructureX apart from conventional monitoring solutions.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              ),
              title: "Predict Failures Early",
              desc: "Detect structural anomalies hours before any visible damage. Real-time monitoring with sub-second latency.",
              color: "orange" as const,
              num: "01",
            },
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  <path d="M4.93 4.93a10 10 0 0 0 0 14.14" />
                </svg>
              ),
              title: "Multi-Model Intelligence",
              desc: "Autoencoder, LSTM, XGBoost — three specialized models operating in ensemble for maximum accuracy.",
              color: "blue" as const,
              num: "02",
            },
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ),
              title: "Explainable AI",
              desc: "SHAP-powered explanations for every alert. Engineers understand why — not just that it was flagged.",
              color: "purple" as const,
              num: "03",
            },
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <polyline points="8 21 12 17 16 21" />
                </svg>
              ),
              title: "Real-Time Simulation",
              desc: "Digital Twin updates with live sensor data, creating a physics-accurate shadow of every monitored structure.",
              color: "green" as const,
              num: "04",
            },
          ].map((feature, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <GlowCard
                glowColor={feature.color}
                customSize
                forceDark
                className="w-full h-full min-h-[300px] flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 border border-border flex items-center justify-center mb-6 text-orange-400">
                    {feature.icon}
                  </div>
                  <h3 className="text-[1.05rem] font-bold text-foreground mb-3 tracking-[-0.01em]">
                    {feature.title}
                  </h3>
                  <p className="text-[0.83rem] leading-[1.7] text-muted-foreground font-light">
                    {feature.desc}
                  </p>
                </div>
                <div
                  className="font-serif text-[3.5rem] text-white/[0.04] leading-none mt-auto"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  {feature.num}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════ EXPERIENCE ══════ */}
      <Divider />
      <section className="px-8 md:px-14 py-36 grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-16 items-center">
        <div>
          <Reveal>
            <SectionNum>09 / Experience</SectionNum>
            <h2
              className="font-serif text-[clamp(2.5rem,4.5vw,5.5rem)] font-bold leading-[1.04] text-foreground mb-14"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Designed for
              <br />
              <em className="text-muted-foreground italic font-normal">Real-World</em>
              <br />
              Use
            </h2>
          </Reveal>
          <div className="divide-y divide-border">
            {[
              "Interactive Dashboards",
              "3D Visualization",
              "Real-Time Insights",
              "Instant Explainability",
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-5 py-6 group cursor-default border-t border-border first:border-t"
                >
                  <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  <span className="flex-1 text-[1.1rem] text-foreground font-bold tracking-tight">
                    {item}
                  </span>
                  <span className="text-muted-foreground/30 text-sm group-hover:text-orange-500 transition-colors duration-300">
                    →
                  </span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal direction="right" delay={0.2}>
          <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
            {[
              { n: "94%", l: "Prediction Accuracy" },
              { n: "<1s", l: "Alert Latency" },
              { n: "3×", l: "Model Ensemble" },
              { n: "∞", l: "Scale Potential" },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-[#0a0a0a] p-8 hover:bg-[#111] transition-colors duration-300"
              >
                <div
                  className="font-serif text-[2.5rem] text-orange-500 leading-none mb-2"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  {s.n}
                </div>
                <div className="text-[0.62rem] tracking-[0.2em] uppercase text-white/40 font-bold">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ══════ IMPACT — light section ══════ */}
      <section className="bg-[#f0f0ee] text-foreground px-8 md:px-14 py-36">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <span className="text-[0.6rem] tracking-[0.3em] uppercase text-orange-600 font-bold block mb-5">
              10 / Impact
            </span>
            <h2
              className="font-serif text-[clamp(2.5rem,4vw,4.8rem)] font-bold leading-[1.04] text-foreground"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              What This
              <br />
              Could
              <br />
              <em className="text-muted-foreground italic font-normal">Become</em>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <div className="space-y-5">
              <p className="text-[1.1rem] leading-[1.8] text-foreground font-medium">
                Today, it's a hackathon project.
              </p>
              <p className="text-[1.1rem] leading-[1.8] text-muted-foreground font-light">
                Tomorrow, it could help cities prevent disasters, reduce
                infrastructure maintenance costs, and build safer environments
                for millions of people.
              </p>
              <p className="text-[1.1rem] leading-[1.8] text-muted-foreground font-light">
                This is just the beginning.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  "Prevent Disasters",
                  "Reduce Costs",
                  "Save Lives",
                  "Safer Cities",
                ].map((pill) => (
                  <motion.span
                    key={pill}
                    whileHover={{
                      backgroundColor: "hsl(var(--foreground))",
                      color: "hsl(var(--background))",
                    }}
                    transition={{ duration: 0.25 }}
                    className="text-[0.68rem] tracking-[0.12em] uppercase px-5 py-2.5 border border-foreground/20 text-foreground font-bold cursor-default"
                  >
                    {pill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════ TEAM — GlowCards ══════ */}
      <section id="team" className="px-8 md:px-14 py-36">
        <Divider />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-14 items-end mt-16 mb-20">
          <Reveal direction="left">
            <SectionNum>11 / Team</SectionNum>
            <h2
              className="font-serif text-[clamp(2rem,3.5vw,3.8rem)] font-bold leading-[1.1] text-foreground"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Meet the
              <br />
              <em className="text-muted-foreground italic font-normal">Decoders</em>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <p className="text-[0.95rem] leading-[1.75] text-muted-foreground font-light max-w-md">
              Three people who decided that the most important thing about a
              hackathon isn't winning — it's building something that could
              actually matter.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              role: "Systems & Architecture",
              name: "Nirmalya Ghosh",
              image: "/nirmalya.png",
              desc: "Designed the Digital Twin simulation framework and infrastructure pipeline. The backbone of StructureX.",
              color: "orange" as const,
              offset: "md:mt-0",
            },
            {
              role: "Machine Learning",
              name: "MD Wasiullah",
              image: "/wasi.png",
              desc: "Architected the multi-model ML ensemble — Autoencoder, LSTM, XGBoost — and the SHAP explainability layer.",
              color: "blue" as const,
              offset: "md:mt-10",
            },
            {
              role: "Product & Frontend",
              name: "Aarush Sharma",
              image: "/aarush.png",
              desc: "Crafted the user experience — dashboards, 3D visualizations, and the interface that makes complex data instantly readable.",
              color: "purple" as const,
              offset: "md:mt-20",
            },
          ].map((member, i) => (
            <Reveal key={i} delay={i * 0.12} className={member.offset}>
              <GlowCard
                glowColor={member.color}
                customSize
                forceDark
                className="w-full group"
              >
                {/* Avatar with Image */}
                <div className="w-full aspect-[3/2.2] bg-gradient-to-br from-white/[0.04] to-white/[0.01] rounded-lg border border-white/[0.06] flex items-center justify-center relative overflow-hidden mb-2">
                  {/* Grid overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(255,255,255,0.02) 30px,rgba(255,255,255,0.02) 31px),repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(255,255,255,0.02) 30px,rgba(255,255,255,0.02) 31px)",
                    }}
                  />

                  {/* Image */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-80 grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
                  />

                  {/* Gradient line animation */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-400/60 to-blue-500/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>

                {/* Text Content */}
                <div className="pt-2">
                  <div className="text-[0.58rem] tracking-[0.25em] uppercase text-orange-400 font-bold mb-2">
                    {member.role}
                  </div>
                  <div className="text-[1.05rem] font-bold text-white mb-3 tracking-[-0.01em]">
                    {member.name}
                  </div>
                  <div className="text-[0.8rem] leading-[1.65] text-white/40 font-light">
                    {member.desc}
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════ CTA ══════ */}
      <Divider />
      <section
        id="contact"
        className="px-8 md:px-14 py-40 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 items-center"
      >
        <Reveal>
          <SectionNum>12 / The Beginning</SectionNum>
          <h2
            className="font-serif text-[clamp(2.5rem,5vw,6rem)] font-bold leading-[1.04] text-foreground"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            We built this
            <br />
            in a hackathon.
            <br />
            <em className="text-muted-foreground italic font-normal">Not because</em>
            <br />
            <em className="text-muted-foreground italic font-normal">it was easy —</em>
            <br />
            because it was
            <br />
            necessary.
          </h2>
        </Reveal>

        <Reveal direction="right" delay={0.2}>
          <div className="flex flex-col gap-8 items-start md:items-end">
            <p className="text-[0.95rem] leading-[1.75] text-muted-foreground font-light md:text-right">
              And we're just getting started. StructureX is a proof-of-concept
              today — and a platform for tomorrow.
            </p>
            <motion.a
              href="#"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-4 px-10 py-5 bg-white text-black text-[0.75rem] font-bold tracking-[0.16em] uppercase hover:bg-orange-400 hover:text-white transition-colors duration-300"
            >
              View Project
              <span className="text-base">→</span>
            </motion.a>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <Divider />
      <footer className="px-8 md:px-14 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground font-bold">
          Team Decoders × StructureX
        </span>
        <span className="text-[0.65rem] text-muted-foreground/40 tracking-[0.08em]">
          Built at Hackathon 2025. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
