import { AnimatePresence, animate, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1];
const SITE = "https://www.snapser.com";
const REPO = "https://github.com/dhruvpaleja/snapser-by-dhruv";
const WORDS = ["games.", "apps.", "Roblox.", "Steam.", "Discord."];
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (n) => Math.round(n).toLocaleString("en-US");

/* ---------- motion helpers ---------- */
function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    let lenis, id = 0, alive = true;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const href = a?.getAttribute("href");
      if (!a || !href || href === "#" || !lenis) return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -100 }); }
    };
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    document.addEventListener("click", onClick);
    return () => { alive = false; cancelAnimationFrame(id); lenis?.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}

function Reveal({ children, delay = 0, className = "", y = 20, as = "div", ...rest }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </M>
  );
}

const B = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] font-medium transition duration-300 active:scale-[.97]";
const SZ = "h-[50px] px-6 text-[16px]";
const CYAN = "bg-cyan text-void hover:-translate-y-0.5 hover:bg-[#33dbff]";
const GHOST = "border border-white/20 text-white hover:-translate-y-0.5 hover:bg-white/10";

function ConceptStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center border-b border-white/10 bg-[#0b0b0c] px-3 text-center text-[12px] leading-none text-white/80" style={{ fontFamily: "system-ui, sans-serif" }}>
      <span>Concept by <a href="https://dhruvpaleja.vercel.app" className="text-white underline underline-offset-2">Dhruv Paleja</a> &middot; not Snapser&rsquo;s official site</span>
    </div>
  );
}

function Nav() {
  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-7 z-50 border-b border-line/70 bg-white">
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-9 px-5 sm:px-8">
        <a href="#top" aria-label="Snapser concept, top"><img src="m/logo.png" alt="snapser" width="146" height="28" className="h-7 w-auto" /></a>
        <nav className="hidden items-center gap-8 text-[14px] font-medium text-steel md:flex">
          <a href="#how" className="transition hover:text-slate">How it works</a>
          <a href="#regions" className="transition hover:text-slate">Regions</a>
          <a href="#crawler" className="transition hover:text-slate">Crawler view</a>
          <a href="#fix" className="transition hover:text-slate">The fix</a>
        </nav>
        <a href={SITE} className={`${B} ml-auto h-10 px-4 text-[14px] ${CYAN}`}>Open snapser.com</a>
      </div>
    </motion.header>
  );
}

/* ---------- hero ---------- */
function RotatingWord({ word }) {
  return (
    <span className="relative inline-block h-[1.08em] overflow-hidden align-top text-cyan">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="inline-flex" initial="hidden" animate="show" exit="exit">
          {word.split("").map((ch, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ hidden: { y: "100%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.01, ease: "easeIn" } } }}
              transition={{ duration: 0.5, delay: k * 0.03, ease }}>{ch}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Snapser's own five steps, played as a loop: name a cluster, add Snaps, bring your code, deploy, download the SDK
const SNAPS = ["Authentication", "Matchmaking", "Parties", "Game Server Fleets", "Leaderboards", "Storage", "Analytics", "Inventory & Currencies"];
const SDKS = ["Unity", "Unreal", "C++", "Swift", "Kotlin", "Lua", "TypeScript"];
function ClusterCard() {
  const [t, setT] = useState(SNAPS.length + 4);
  useEffect(() => {
    if (reduced()) return;
    setT(0);
    const id = setInterval(() => setT((x) => (x + 1) % (SNAPS.length + 8)), 620);
    return () => clearInterval(id);
  }, []);
  const added = Math.min(t, SNAPS.length);
  const byo = t > SNAPS.length;
  const live = t > SNAPS.length + 1;
  const sdk = t > SNAPS.length + 2;
  return (
    <div className="relative w-full max-w-[470px] overflow-hidden rounded-[14px] border border-white/10 bg-[#0c1017]/90 text-left shadow-[0_40px_120px_-40px_rgba(0,209,255,.35)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[12px] text-white/50">cluster / tank-arena / prod</span>
        <span className={`ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${live ? "bg-[#28c840]/15 text-[#5ee07a]" : "bg-white/10 text-white/50"}`}>{live ? "Live in 5 regions" : "Building"}</span>
      </div>
      <div className="p-4">
        <p className="text-[12px] font-medium text-white/45">Snaps in this cluster</p>
        <div className="mt-2.5 flex min-h-[124px] flex-wrap content-start gap-2">
          <AnimatePresence>
            {SNAPS.slice(0, added).map((s) => (
              <motion.span key={s} layout initial={{ opacity: 0, y: -14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, ease }}
                className="flex items-center gap-1.5 rounded-[6px] border border-cyan/25 bg-cyan/10 px-2.5 py-1.5 text-[13px] text-white">
                <i className="h-1.5 w-1.5 rounded-full bg-cyan" />{s}
              </motion.span>
            ))}
            {byo && (
              <motion.span key="byo" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
                className="flex items-center gap-1.5 rounded-[6px] border border-orange/40 bg-orange/10 px-2.5 py-1.5 text-[13px] text-white">
                <i className="h-1.5 w-1.5 rounded-full bg-orange" />BYOSnap: ranked-rules (Go)
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-1.5">
          {["Oregon", "N. Virginia", "Frankfurt", "São Paulo", "Singapore"].map((r, k) => (
            <div key={r} className="rounded-[6px] bg-white/[.04] px-1.5 py-2 text-center">
              <span className="relative mx-auto block h-2 w-2">
                <i className={`absolute inset-0 rounded-full transition-colors ${live ? "bg-[#28c840]" : "bg-white/20"}`} />
                {live && <i className="absolute inset-0 rounded-full bg-[#28c840]" style={{ animation: `ping 1.6s ${k * 0.2}s ease-out infinite` }} />}
              </span>
              <span className="mt-1.5 block truncate text-[9px] tracking-[-0.01em] text-white/55 sm:text-[10.5px]">{r}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5 font-mono text-[12px]">
          <span className="text-white/45">SDK</span>
          <span className="flex flex-wrap gap-1.5">
            {SDKS.map((s, k) => (
              <span key={s} className={`rounded px-1.5 py-0.5 transition-all duration-500 ${sdk ? "bg-white/10 text-white/85" : "text-white/20"}`} style={{ transitionDelay: sdk ? `${k * 60}ms` : "0ms" }}>{s}</span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => { if (reduced()) return; const t = setInterval(() => setW((x) => (x + 1) % WORDS.length), 2300); return () => clearInterval(t); }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gy = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const cy = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const line = { hidden: { opacity: 0, y: 36, filter: "blur(10px)" }, show: (k) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.2 + k * 0.12, ease } }) };
  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-void pt-[130px] text-white sm:pt-[160px]">
      <motion.div style={{ y: gy }} className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_30%,#000,transparent)]" />
      <motion.div style={{ y: gy }} className="pointer-events-none absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,209,255,.22),transparent)]" />
      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 sm:px-8 lg:pb-32">
        <motion.a href="#crawler" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] text-white/80 transition hover:bg-white/10">
          <i className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />This page sends crawlers every word. snapser.com sends 0.
        </motion.a>
        <h1 className="mt-6 text-[clamp(46px,8.4vw,128px)] font-bold leading-[.96] tracking-[-0.05em]">
          <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">Backend platform</motion.span>
          <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block whitespace-nowrap">for <RotatingWord word={WORDS[w]} /></motion.span>
        </h1>
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)]">
          <div>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }} className="max-w-[540px] text-[18px] leading-[1.6] text-white/70">
              Build, extend, and deploy a custom backend at global scale in minutes. Snapser&rsquo;s homepage, rebuilt so the HTML itself carries it: view source on this page and every line is there.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#crawler" className={`${B} ${SZ} ${CYAN}`}>See what GPTBot sees</a>
              <a href="#how" className={`${B} ${SZ} ${GHOST}`}>How Snapser works</a>
            </motion.div>
          </div>
          <motion.div style={{ y: cy }} initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.35, ease }} className="flex flex-col items-center lg:-mt-40">
            <ClusterCard />
            <p className="mt-4 text-center text-[13px] text-white/45">Snapser&rsquo;s five steps, played as a loop</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- marquee of their real games and case studies ---------- */
const GAMES = [
  ["tyr.jpg", "Tyr", "Competitive tank shooter · Steam"], ["echochess.jpg", "Echo Chess", "Daily strategy puzzle · Web and Discord"],
  ["stoke.jpg", "Stoke Games", "Case study"], ["mga.jpg", "MGA", "Case study"], ["driving-empire.jpg", "Driving Empire", "Living social world · Roblox"],
  ["squid.jpg", "Squid Games", "Case study"], ["opti.jpg", "Opti Games", "Case study"], ["echo-cs.jpg", "Echo Chess", "Case study"], ["voldex-car.jpg", "Voldex", "Case study"],
];
const LOGOS = ["stoke-games", "echo-chunk", "bigrun", "folkspat", "low-drag", "modern", "opti"];
function Marquee() {
  const row = [...GAMES, ...GAMES];
  return (
    <section aria-label="Games running on Snapser" className="relative overflow-hidden bg-void pb-20">
      <div className="flex w-max gap-4 [animation:ticker_70s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map(([src, name, sub], k) => (
          <figure key={k} aria-hidden={k >= GAMES.length} className="group w-[300px] shrink-0 overflow-hidden rounded-[12px] border border-white/10 bg-white/[.03] sm:w-[340px]">
            <div className="aspect-[16/9] overflow-hidden"><img src={`m/g/${src}`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <figcaption className="px-4 py-3"><b className="block text-[15px] font-medium text-white">{name}</b><span className="text-[13px] text-white/50">{sub}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-[1280px] flex-wrap items-center justify-center gap-x-12 gap-y-6 px-5 opacity-70 sm:px-8">
        {LOGOS.map((l) => <img key={l} src={`m/l/${l}.png`} alt={l.replace("-", " ")} loading="lazy" className="h-8 w-auto object-contain brightness-0 invert" />)}
      </div>
      <p className="mt-6 text-center text-[14px] text-white/45">Trusted by the world&rsquo;s most innovative teams. Images and logos from snapser.com.</p>
      <div className="pointer-events-none absolute left-0 top-0 h-[260px] w-12 bg-gradient-to-r from-void sm:w-28" />
      <div className="pointer-events-none absolute right-0 top-0 h-[260px] w-12 bg-gradient-to-l from-void sm:w-28" />
    </section>
  );
}

/* ---------- how it works (their five steps, in order) ---------- */
const STEPS = [
  ["Pick a name for your cluster", "Snapser spins up a fully managed, production-ready Kubernetes cluster with networking, scaling and security built in."],
  ["Add production-ready capabilities", "Snaps deploy straight into your cluster: authentication, analytics, storage, chat, leaderboards, real-time services and more, each with its own data plane."],
  ["Bring your own code", "Write custom services in any language and package them as private Snaps with the Snapser CLI, next to the built-in ones."],
  ["Deploy your backend", "Deploy once and go global, with monitoring, logs, APIs, configuration and ops tools built in."],
  ["Download your SDK", "Client SDKs for every major language and platform, generated for your cluster. Or go from prompt to backend with the AI tools."],
];
function How() {
  return (
    <section id="how" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal as="h2" className="max-w-[780px] text-[clamp(36px,5vw,64px)] font-bold leading-[1.02] tracking-[-0.04em] text-void">How Snapser works</Reveal>
      <div className="mt-12 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-5">
        {STEPS.map(([h, p], k) => (
          <Reveal key={h} delay={k * 0.06} className="flex flex-col bg-white p-6">
            <span className="font-mono text-[13px] text-cyan">{k + 1}</span>
            <h3 className="mt-6 text-[19px] font-bold leading-[1.2] tracking-[-0.01em] text-void">{h}</h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate/80">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- regions ---------- */
const REGIONS = [["Oregon", "North America", 18, 34], ["N. Virginia", "North America", 27, 37], ["Frankfurt", "Europe", 51, 29], ["São Paulo", "South America", 34, 72], ["Singapore", "Asia Pacific", 77, 58]];
function Regions() {
  return (
    <section id="regions" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <Reveal as="h2" className="text-[clamp(36px,5vw,64px)] font-bold leading-[1.02] tracking-[-0.04em] text-void">Servers close to every user.</Reveal>
          <Reveal delay={0.08} as="p" className="mt-5 max-w-[520px] text-[17px] leading-[1.65] text-slate/80">Snapser runs game server fleets across five regions on four continents, with more on the way. Every match lands in the region with the lowest latency for the users in it, behind Snapser&rsquo;s protected fleet infra.</Reveal>
          <Reveal delay={0.12} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {REGIONS.map(([r, c]) => (
              <div key={r} className="rounded-[10px] border border-line bg-white px-4 py-3"><b className="block text-[16px] font-medium text-void">{r}</b><span className="text-[13px] text-steel">{c}</span></div>
            ))}
            <div className="rounded-[10px] border border-dashed border-line px-4 py-3"><b className="block text-[16px] font-medium text-steel">More regions</b><span className="text-[13px] text-steel">Coming soon</span></div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative overflow-hidden rounded-[18px] bg-void">
          <img src="m/globe.jpg" alt="" loading="lazy" className="aspect-[4/3] w-full object-cover opacity-80" />
          {REGIONS.map(([r, , x, y], k) => (
            <span key={r} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="relative block h-3 w-3"><i className="absolute inset-0 rounded-full bg-cyan" /><i className="absolute inset-0 rounded-full bg-cyan" style={{ animation: `ping 2s ${k * 0.35}s ease-out infinite` }} /></span>
              <span className="mt-1 block -translate-x-1/3 whitespace-nowrap rounded bg-void/70 px-1.5 py-0.5 text-[11px] text-white">{r}</span>
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- the wow: what each crawler actually receives ---------- */
// Fetched 6 Dec 2026 with each bot's user agent (no JavaScript, like the bots), and rendered in Chrome for the "Browser" column.
const CRAWL = [
  { route: "/", bytes: 6903, rendered: 2412, title: "Snapser" },
  { route: "/brand-facts", bytes: 6704, rendered: 373, title: "" },
  { route: "/product", bytes: 6700, rendered: 585, title: "Product" },
  { route: "/pricing", bytes: 6980, rendered: 739, title: "Pricing" },
  { route: "/compare/snapser-vs-playfab", bytes: 6719, rendered: 441, title: "" },
  { route: "/guides/best-game-backend-platforms-2026", bytes: 6732, rendered: 741, title: "" },
];
const BOTS = ["GPTBot", "ClaudeBot", "PerplexityBot", "Chrome (runs JS)"];
function Count({ value }) {
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  useEffect(() => { const c = animate(prev.current, value, { duration: 0.7, ease, onUpdate: setShown }); prev.current = value; return () => c.stop(); }, [value]);
  return <>{fmt(shown)}</>;
}
function useOwnHtml() {
  const [me, setMe] = useState(null);
  useEffect(() => {
    fetch(location.pathname, { cache: "no-store" }).then((r) => r.text()).then((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      doc.querySelectorAll("script,style,noscript").forEach((e) => e.remove());
      const parts = []; const tw = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) { const t = tw.currentNode.nodeValue.trim(); if (t) parts.push(t); }
      const text = parts.join(" ").replace(/\s+/g, " ").replace(/ ([.,:;!?’])/g, "$1");
      setMe({ bytes: new Blob([html]).size, title: doc.title, words: (text.match(/[A-Za-z]{2,}/g) || []).length, h: doc.querySelectorAll("h1,h2,h3").length, sample: text.slice(0, 150) });
    }).catch(() => {});
  }, []);
  return me;
}
function Crawler() {
  const [bot, setBot] = useState(0);
  const [ri, setRi] = useState(0);
  const me = useOwnHtml();
  const r = CRAWL[ri];
  const browser = bot === 3;
  const theirWords = browser ? r.rendered : 0;
  const theirTitle = browser ? (r.title || "(empty)") : "none";
  return (
    <section id="crawler" className="bg-void py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal as="h2" className="max-w-[900px] text-[clamp(36px,5.4vw,72px)] font-bold leading-[1] tracking-[-0.045em]">To GPTBot, snapser.com is a blank page.</Reveal>
        <Reveal delay={0.08} as="p" className="mt-5 max-w-[640px] text-[18px] leading-[1.6] text-white/65">AI crawlers mostly don&rsquo;t run JavaScript. Every route below, including the ones your own llms.txt calls canonical, sends them about 6.7 KB of script tags, no title and no words. Pick a crawler and a route.</Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-4">
          <div role="tablist" aria-label="Crawler" className="flex flex-wrap gap-2">
            {BOTS.map((b, k) => (
              <button key={b} role="tab" aria-selected={bot === k} onClick={() => setBot(k)}
                className={`rounded-[6px] px-4 py-2.5 text-[14px] font-medium transition ${bot === k ? "bg-cyan text-void" : "bg-white/[.06] text-white/75 hover:bg-white/10"}`}>{b}</button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {CRAWL.map((c, k) => (
              <button key={c.route} onClick={() => setRi(k)}
                className={`shrink-0 rounded-[6px] border px-3 py-2 font-mono text-[12.5px] transition ${ri === k ? "border-cyan/60 bg-cyan/10 text-white" : "border-white/10 text-white/55 hover:border-white/25"}`}>{c.route}</button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal className="flex flex-col overflow-hidden rounded-[14px] border border-white/10 bg-white/[.03]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="font-mono text-[13px] text-white/60">snapser.com{r.route}</span>
              <span className="rounded-full bg-orange/15 px-2.5 py-0.5 text-[12px] font-medium text-orange">today</span>
            </div>
            <div className="grid grid-cols-3 gap-px bg-white/10">
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">Words</span><b className={`block text-[40px] font-bold leading-tight tracking-[-0.03em] ${theirWords ? "text-white" : "text-orange"}`}><Count value={theirWords} /></b></div>
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">&lt;title&gt;</span><b className="block truncate pt-3 text-[18px] font-medium">{theirTitle}</b></div>
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">HTML</span><b className="block pt-3 text-[18px] font-medium">{(r.bytes / 1024).toFixed(1)} KB</b></div>
            </div>
            <pre className="m-0 flex-1 overflow-x-auto whitespace-pre-wrap break-all bg-[#0a0d13] p-5 font-mono text-[12.5px] leading-[1.7] text-white/55">
              {browser
                ? `Chrome runs the scripts, then the page appears: ${fmt(r.rendered)} words.\nA crawler that doesn't run them never gets that far.`
                : `<body class="flex h-screen flex-col antialiased">\n  <script>/* mui color-scheme */</script>\n  <div id="__next"></div>\n  <script id="__NEXT_DATA__">{"props":{"pageProps":{}}, "nextExport":true}</script>\n</body>`}
            </pre>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-[14px] border border-cyan/30 bg-cyan/[.04]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="font-mono text-[13px] text-white/60">this page, its raw HTML</span>
              <span className="rounded-full bg-cyan/15 px-2.5 py-0.5 text-[12px] font-medium text-cyan">live</span>
            </div>
            <div className="grid grid-cols-3 gap-px bg-white/10">
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">Words</span><b className="block text-[40px] font-bold leading-tight tracking-[-0.03em] text-cyan">{me ? <Count value={me.words} /> : "…"}</b></div>
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">Headings</span><b className="block pt-3 text-[18px] font-medium">{me ? me.h : "…"}</b></div>
              <div className="bg-void p-5"><span className="text-[12px] text-white/45">HTML</span><b className="block pt-3 text-[18px] font-medium">{me ? `${(me.bytes / 1024).toFixed(0)} KB` : "…"}</b></div>
            </div>
            <pre className="m-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words bg-[#0a0d13] p-5 font-mono text-[12.5px] leading-[1.7] text-white/70">
              {me ? `<title>${me.title}</title>\n\n${me.sample}…` : "Reading this page's own HTML…"}
            </pre>
          </Reveal>
        </div>
        <Reveal delay={0.1} as="p" className="mt-5 text-[14px] leading-[1.6] text-white/45">snapser.com numbers: fetched 6 Dec 2026 with each crawler&rsquo;s user agent and no JavaScript; &ldquo;Chrome&rdquo; is the same route rendered in a browser. The right side is counted live, in your browser, from this page&rsquo;s own HTML with scripts stripped.</Reveal>
      </div>
    </section>
  );
}

/* ---------- the fix ---------- */
const CODE = `// pages/_app.js: render the tree on the server too.
// A gate like this makes \`next build\` export an empty #__next:
//   const [mounted, setMounted] = useState(false)
//   useEffect(() => setMounted(true), [])
//   if (!mounted) return null
// MUI's color-scheme script (already in your <body>) handles
// the theme before paint, so the gate can go.

export default function App({ Component, pageProps }) {
  return (
    <CssVarsProvider theme={theme}>
      <Component {...pageProps} />
    </CssVarsProvider>
  )
}`;
const CHECK = `# CI: fail the build if a crawler would see a blank page
for p in / /brand-facts /product /pricing; do
  curl -s -A "GPTBot/1.2" "https://snapser.com$p" \\
    | grep -q "<title>" || { echo "blank: $p"; exit 1; }
done`;
function Fix() {
  return (
    <section id="fix" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal as="h2" className="max-w-[860px] text-[clamp(36px,5vw,64px)] font-bold leading-[1.02] tracking-[-0.04em] text-void">The fix is a few lines, not a rewrite.</Reveal>
      <Reveal delay={0.08} as="p" className="mt-5 max-w-[660px] text-[17px] leading-[1.65] text-slate/80">snapser.com is a Next.js static export (<code className="font-mono text-[15px]">nextExport: true</code>) whose exported HTML has an empty <code className="font-mono text-[15px]">#__next</code> and empty page props. That usually means something in <code className="font-mono text-[15px]">_app</code> returns nothing at build time, most often a mounted gate or a layout loaded with <code className="font-mono text-[15px]">ssr: false</code>. I can&rsquo;t see your code, so this is the likely spot, not a diagnosis.</Reveal>
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Reveal className="overflow-hidden rounded-[14px] bg-void">
          <div className="border-b border-white/10 px-5 py-3 font-mono text-[12px] text-white/50">pages/_app.js</div>
          <pre className="m-0 overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-white/80">{CODE}</pre>
        </Reveal>
        <div className="flex min-w-0 flex-col gap-5">
          <Reveal delay={0.06} className="overflow-hidden rounded-[14px] bg-void">
            <div className="border-b border-white/10 px-5 py-3 font-mono text-[12px] text-white/50">.github/workflows/crawler-check.sh</div>
            <pre className="m-0 overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-white/80">{CHECK}</pre>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[14px] border border-line p-6">
            <h3 className="text-[18px] font-bold text-void">Two smaller ones while you&rsquo;re there</h3>
            <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-slate/80">
              <li>31 of 38 sitemap URLs have a double slash (<span className="font-mono text-[13px]">snapser.com//resources/…</span>) and answer with a 308.</li>
              <li>The pages llms.txt lists as canonical (/brand-facts, /compare/*, /guides/*) aren&rsquo;t in the sitemap, and they have no title even in a browser.</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className="rounded-[14px] bg-mist p-8 sm:p-10">
          <h3 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.05] tracking-[-0.03em] text-void">Why this page</h3>
          <p className="mt-4 text-[17px] leading-[1.65] text-slate/80">You wrote an llms.txt and comparison pages for AI answers, so you clearly want to be in them. Right now the bots that build those answers fetch a blank page. This rebuild is Snapser&rsquo;s homepage in your Roboto, cyan and dark hero, prerendered at build time with the same React, so the proof is the page itself.</p>
        </Reveal>
        <Reveal delay={0.08} className="rounded-[14px] bg-void p-8 text-white sm:p-10">
          <h3 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.05] tracking-[-0.03em]">I&rsquo;m Dhruv.</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white/70">5 years building with TypeScript, React, Next.js, Node, NestJS and Python, plus AI agents and MCP, and 2 years of SEO. Remote, and I can join immediately.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="https://dhruvpaleja.vercel.app" className={`${B} h-12 px-5 text-[15px] ${CYAN}`}>See my work</a>
            <a href={REPO} className={`${B} h-12 px-5 text-[15px] ${GHOST}`}>This page&rsquo;s code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <ConceptStrip />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <How />
        <Regions />
        <Crawler />
        <Fix />
        <Me />
      </main>
      <footer className="mx-auto max-w-[1280px] border-t border-line px-5 py-10 text-[13px] leading-[1.6] text-steel sm:px-8">
        Unsolicited concept by <a href="https://dhruvpaleja.vercel.app" className="underline underline-offset-2">Dhruv Paleja</a>, not affiliated with Snapser. Copy, logos, game images and the globe come from snapser.com and belong to Snapser and their customers. Crawler numbers checked 6 Dec 2026.
      </footer>
    </>
  );
}
