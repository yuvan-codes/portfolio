"use client";

import { useEffect, useState } from "react";
import { ACCENT, LINE, MUTED, INK, BG_SURFACE, Reveal, Eyebrow, Section } from "./ui";

const TERMINAL_LINES = [
  "> loading sample dataset ........  15+ yrs SOFR / Fed Funds",
  "> building yield curve ..........  OK",
  "> running backtest suite ........  10+ strategies",
  "> regime: NORMAL     strategy: MOMENTUM",
  "> attribution report generated ..  OK",
];

function useTerminalLines(playKey) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    const id = setInterval(() => {
      setI((v) => (v + 1 < TERMINAL_LINES.length ? v + 1 : v));
    }, 550);
    return () => clearInterval(id);
  }, [playKey]);
  return TERMINAL_LINES.slice(0, i + 1);
}

function ReplayTerminal() {
  const [playKey, setPlayKey] = useState(0);
  const lines = useTerminalLines(playKey);
  const done = lines.length === TERMINAL_LINES.length;

  return (
    <div className="rounded-md overflow-hidden font-mono text-[13px]" style={{ border: `1px solid ${LINE}`, background: BG_SURFACE }}>
      <div className="flex items-center justify-between px-4 py-2.5 text-[11px]" style={{ borderBottom: `1px solid ${LINE}`, color: MUTED }}>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: MUTED }} />
          MARKET_ENGINE — SAMPLE REPLAY (data feed offline)
        </span>
        {done && (
          <button
            onClick={() => setPlayKey((k) => k + 1)}
            className="tracking-wide"
            style={{ color: ACCENT }}
          >
            ↻ REPLAY
          </button>
        )}
      </div>
      <div className="px-5 pt-5 pb-3.5" style={{ minHeight: 150 }}>
        {lines.map((l, i) => (
          <div key={i} className="py-[3px]" style={{ color: i === lines.length - 1 ? ACCENT : MUTED }}>
            {l}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-px" style={{ borderTop: `1px solid ${LINE}`, background: LINE }}>
        {[
          ["DATA", "15+ YRS"],
          ["STRATEGIES", "10+"],
          ["SPEED-UP", "~60%"],
        ].map(([l, v]) => (
          <div key={l} className="px-4 py-3.5" style={{ background: BG_SURFACE }}>
            <div className="text-[10px] tracking-wide" style={{ color: MUTED }}>
              {l}
            </div>
            <div className="text-[17px] mt-1" style={{ color: INK }}>
              {v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessRow({ n, label, text }) {
  return (
    <div className="flex gap-4 py-3.5" style={{ borderTop: `1px solid ${LINE}` }}>
      <span className="font-mono text-xs" style={{ color: ACCENT, minWidth: 22 }}>
        {n}
      </span>
      <div>
        <div className="font-display font-semibold text-[15px]" style={{ color: INK }}>
          {label}
        </div>
        <div className="text-sm leading-relaxed mt-1" style={{ color: MUTED }}>
          {text}
        </div>
      </div>
    </div>
  );
}

export default function FlagshipProject() {
  return (
    <Section id="work">
      <Reveal>
        <Eyebrow n="04">Things I&apos;ve built</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3 className="font-display font-semibold mb-2.5" style={{ color: INK, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
          Turning market data into decisions.
        </h3>
        <p className="text-base max-w-xl" style={{ color: MUTED }}>
          A quantitative research platform for short-term interest-rate
          futures (SOFR &amp; Fed Funds) — yield curve analytics, strategy
          backtesting and automated performance attribution. The original
          data feed is no longer connected, so this panel replays a sample
          run rather than live prices.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 mt-12 items-center">
        <Reveal delay={0.1}>
          <ReplayTerminal />
        </Reveal>
        <Reveal delay={0.16}>
          <div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 mb-8 font-mono text-xs" style={{ color: MUTED }}>
              <div>
                <div style={{ color: ACCENT }}>DOMAIN</div>
                <div className="mt-1" style={{ color: INK }}>
                  Quantitative Finance
                </div>
              </div>
              <div>
                <div style={{ color: ACCENT }}>FOCUS</div>
                <div className="mt-1" style={{ color: INK }}>
                  Analytics · Backtesting
                </div>
              </div>
              <div>
                <div style={{ color: ACCENT }}>DATA</div>
                <div className="mt-1" style={{ color: INK }}>
                  SOFR / Fed Funds futures
                </div>
              </div>
            </div>
            <ProcessRow n="01" label="Problem" text="Yield-curve data has no signal until it's structured, cleaned and compared across tenors and regimes." />
            <ProcessRow n="02" label="Approach" text="Built a Python research platform processing 15+ years of SOFR / Fed Funds data — yield curve analytics, spread analysis and macro event tracking." />
            <ProcessRow n="03" label="Result" text="Backtested 10+ strategies across market regimes, cutting evaluation time ~60% versus manual spreadsheet analysis, with automated performance attribution reporting." />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
