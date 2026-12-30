"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useM } from "@/lib/providers";
import { INCIDENTS } from "@/data/incidents";

export default function Home() {
  const { tr, lang } = useM();
  const heroCanvas = useRef<HTMLCanvasElement>(null);

  // decorative animated network
  useEffect(() => {
    const c = heroCanvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    type P = { x: number; y: number; vx: number; vy: number; t: "ok" | "broken" };
    let pts: P[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      pts = Array.from({ length: 30 }, () => ({
        x: Math.random() * r.width,
        y: Math.random() * r.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        t: Math.random() > 0.85 ? "broken" : "ok",
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const r = c.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 180) {
            const a = (1 - d / 180) * 0.16;
            ctx.strokeStyle = `rgba(92, 155, 255, ${a})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > r.width) p.vx *= -1;
        if (p.y < 0 || p.y > r.height) p.vy *= -1;
        ctx.fillStyle = p.t === "broken" ? "rgba(239, 68, 68, 0.7)" : "rgba(92, 155, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.t === "broken" ? 2 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Stats
  const totalLost = INCIDENTS.reduce((s, i) => s + i.lossM, 0);
  const bridgeLost = INCIDENTS.filter((i) => i.archetypeEn.toLowerCase().includes("bridge")).reduce((s, i) => s + i.lossM, 0);

  return (
    <main>
      <section className="relative overflow-hidden">
        <canvas ref={heroCanvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 40% at 30% 30%, rgba(8,9,15,0) 0%, rgba(8,9,15,0.7) 70%, rgba(8,9,15,1) 100%)" }}
          aria-hidden="true"
        />
        <div className="container-cm relative py-24 md:py-36">
          <div className="max-w-4xl animate-slow-in">
            <div className="eyebrow mb-5">{tr("heroEyebrow")}</div>
            <h1 className="display-1 mb-8">{tr("heroTitle")}</h1>
            <p className="lede max-w-3xl">{tr("heroSubtitle")}</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/architectures" className="btn-primary">{tr("heroCta")} →</Link>
              <a href="#premise" className="btn-ghost">{tr("heroSecondary")}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-smoke/40 py-16">
        <div className="container-cm grid gap-px bg-smoke/40 md:grid-cols-3">
          <div className="bg-ink p-8">
            <div className="eyebrow-breach mb-3">{tr("statLost")}</div>
            <div className="stat-num text-4xl text-breach md:text-5xl">${(bridgeLost / 1000).toFixed(2)}B</div>
          </div>
          <div className="bg-ink p-8">
            <div className="eyebrow mb-3">{tr("statIncidents")}</div>
            <div className="stat-num text-4xl text-paper md:text-5xl">{INCIDENTS.length}</div>
          </div>
          <div className="bg-ink p-8">
            <div className="eyebrow-psy mb-3">{tr("statSystems")}</div>
            <div className="stat-num text-4xl text-psy md:text-5xl">9</div>
          </div>
        </div>
      </section>

      {/* PREMISES */}
      <section id="premise" className="py-24 md:py-32">
        <div className="container-cm">
          <div className="eyebrow mb-3">{tr("premiseEyebrow")}</div>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-3">
            <Premise n="I" titleK="premise1Title" bodyK="premise1Body" />
            <Premise n="II" titleK="premise2Title" bodyK="premise2Body" />
            <Premise n="III" titleK="premise3Title" bodyK="premise3Body" />
          </div>
        </div>
      </section>

      {/* MODULE INDEX */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-cm">
          <div className="eyebrow mb-3">{tr("modIndexEyebrow")}</div>
          <h2 className="display-2 mb-12 max-w-3xl">{tr("modIndexTitle")}</h2>

          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <Mod href="/architectures" n="I" titleK="cardArchTitle" descK="cardArchDesc" />
            <Mod href="/trust" n="II" titleK="cardTrustTitle" descK="cardTrustDesc" />
            <Mod href="/risks" n="III" titleK="cardRisksTitle" descK="cardRisksDesc" breach />
            <Mod href="/simulate" n="IV" titleK="cardSimTitle" descK="cardSimDesc" />
            <Mod href="/psy" n="V" titleK="cardPsyTitle" descK="cardPsyDesc" psy span />
          </div>
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-cm">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="prose-body mb-10 max-w-3xl">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,214 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 108 款在线工具后，第 1 步先拿 $9 核心 5 件套 Starter Pack（省 $86），或直接把 106 套自托管 Node/CLI 源码包（$59 对比 $2,214 省 $2,155）与《现实主权》数字 OS（¥99 / $29）打包带走。"
              : "Renting fragmented SaaS & AI APIs drains $2,214 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 108 live tools, step 1 is starting with our $9 Top-5 Starter Pack ($95 value — save $86) or bundling all 106 self-hosted Node/CLI kits ($59 vs $2,214 — save $2,155) plus the Reality Sovereignty Digital OS ($29)."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://sovereign-ai.psyverse.fun/?src=chainmind-psyverse&tier=starter#bundle-checkout"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-blueprint">
                {lang === "zh" ? "低门槛入门 · $9 对比 $95（省 $86）" : "STARTER PACK · $9 VS $95 (SAVE $86)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-blueprint">
                {lang === "zh" ? "Sovereign AI 核心 5 件套 ($9) →" : "$9 Top-5 Starter Pack (ZIP) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "含 CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard，支持 5 链 USDC/USDT、PayPal 与微信 ¥65 秒发。"
                  : "CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard MIT source ZIP with instant 5-chain USDC/USDT or PayPal checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=chainmind-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-psy">
                {lang === "zh" ? "全栈源码合辑 · $59 对比 $2,214（省 $2,155）" : "FULL BUNDLE · $59 VS $2,214 (SAVE $2,155)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-psy">
                {lang === "zh" ? "Sovereign AI All-106-Kit（108 工具）→" : "Sovereign AI All-106-Kit Bundle (108 Tools) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "108 款在线 Base USDC x402 API & MCP 端点 + 106 套 MIT 自托管源码包 + 《现实主权》数字 OS（¥99/$29）。"
                  : "108 live Base USDC x402 APIs & MCP endpoints plus 106 MIT self-hosted kits with 5-chain USDC/USDT verification."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
            <a href="https://psyverse.fun/pay?src=chainmind-psyverse&sku=master" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "《现实主权》数字 OS ($29) ↗" : "Reality Sovereignty ($29) ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/sample?src=chainmind-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=chainmind-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=chainmind-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=chainmind-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=chainmind-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Premise({ n, titleK, bodyK }: { n: string; titleK: any; bodyK: any }) {
  const { tr } = useM();
  return (
    <div>
      <div className="font-mono text-sm tracking-[0.2em] text-blueprint">{n}</div>
      <h3 className="display-3 mt-4 mb-5">{tr(titleK)}</h3>
      <p className="prose-body">{tr(bodyK)}</p>
    </div>
  );
}

function Mod({
  href,
  n,
  titleK,
  descK,
  breach,
  psy,
  span,
}: {
  href: string;
  n: string;
  titleK: any;
  descK: any;
  breach?: boolean;
  psy?: boolean;
  span?: boolean;
}) {
  const { tr } = useM();
  const labelColor = breach ? "text-breach" : psy ? "text-psy" : "text-blueprint";
  const hoverColor = breach ? "group-hover:text-breach" : psy ? "group-hover:text-psy" : "group-hover:text-blueprint";
  return (
    <Link
      href={href}
      className={`group bg-ink p-10 transition-colors hover:bg-ink2 md:p-12 ${span ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-baseline justify-between">
        <span className={`font-mono text-xs tracking-[0.2em] ${labelColor}`}>{n}</span>
        <span className="font-mono text-xs tracking-[0.18em] text-bone transition-colors group-hover:text-paper">→</span>
      </div>
      <h3 className={`display-2 mt-4 transition-colors ${hoverColor}`}>{tr(titleK)}</h3>
      <p className="prose-body mt-4 max-w-md">{tr(descK)}</p>
    </Link>
  );
}
