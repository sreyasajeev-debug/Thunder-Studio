const CONTACT_EMAIL = "info@thunderstudios.in";

const { useState, useRef, useEffect, useCallback } = React;
const IMG = (n) => `img/${n}.webp`;

/* ---- Icons (redrawn from the Figma vectors) ---- */
const ArrowUR = ({ size = 11.25, color = "currentColor", w = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const PlayIcon = ({ size = 12.34, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="5.2" stroke={color} strokeWidth="1.3"/><path d="M5 4l3 2-3 2z" fill={color}/></svg>
);
const FilmIcon = () => (
  <svg width="11.88" height="13.36" viewBox="0 0 12 14" fill="none" aria-hidden="true"><rect x="1" y="1" width="10" height="12" rx="1.2" stroke="var(--amber-soft)" strokeWidth="1.4"/><path d="M1 4.5h10M1 9.5h10" stroke="var(--amber-soft)" strokeWidth="1.4"/></svg>
);
const LayersIcon = () => (
  <svg width="13.46" height="16.45" viewBox="0 0 14 16" fill="none" aria-hidden="true"><path d="M7 1.5L1.5 4.5 7 7.5l5.5-3z" stroke="var(--amber-soft)" strokeWidth="1.4" strokeLinejoin="round"/><path d="M1.5 8L7 11l5.5-3M1.5 11.5L7 14.5l5.5-3" stroke="var(--amber-soft)" strokeWidth="1.4" strokeLinejoin="round"/></svg>
);
const HandIcon = () => (
  <svg width="14.95" height="15.7" viewBox="0 0 15 16" fill="none" aria-hidden="true"><path d="M5 8V3a1.2 1.2 0 012.4 0v4.5M7.4 7V2.2a1.2 1.2 0 012.4 0V7M9.8 7.3V3.5a1.2 1.2 0 012.4 0V10a5 5 0 01-5 5h-.6a4.6 4.6 0 01-3.6-1.8L1.3 11a1.3 1.3 0 012-1.6L5 11" stroke="var(--amber-soft)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const GripIcon = () => (
  <svg width="8.41" height="13.46" viewBox="0 0 9 14" fill="none" aria-hidden="true"><path d="M2.5 2v10M6.5 2v10" stroke="var(--ink-2)" strokeWidth="1.8" strokeLinecap="round"/></svg>
);
const DocIcon = () => (
  <svg width="15.13" height="16.81" viewBox="0 0 15 17" fill="none" aria-hidden="true"><path d="M9 1.5H3.5a1.5 1.5 0 00-1.5 1.5v11a1.5 1.5 0 001.5 1.5h8a1.5 1.5 0 001.5-1.5V5.5z" stroke="var(--ink-2)" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 1.5v4h4M5 10.5l2 2 3.5-4" stroke="var(--ink-2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const DownloadIcon = () => (
  <svg width="13.45" height="13.45" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1.5v8M3.8 6.5L7 9.7l3.2-3.2M1.5 12.5h11" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="var(--text)" strokeWidth="1.8" strokeLinecap="round"/></svg>
);

/* ---- Content (verbatim from the Figma frame) ---- */
const NAV = [
  { id: "studio", label: "VFX Studio" },
  { id: "about", label: "about" },
];
const CARDS = [
  { img: "card-vfx", title: "Visual Effects (VFX)", body: "Transforming imagination into reality with high-quality visual effects that enhance storytelling and create powerful cinematic moments.", tags: [["Creature FX", "Pyro & Water Sim"], ["Deep Comp (Nuke)", "ACES Pipeline"]] },
  { img: "card-previz", title: "Pre-Production & Previz", body: "Building a strong creative foundation through visual planning, concept development, and production preparation.", tags: [["Concept Art", "Techviz & Stunts"], ["UE5 In-Camera VFX", "Camera Tracking"]] },
  { img: "card-motion", title: "Motion Graphics", body: "Creating engaging motion graphics that combine design, animation, and storytelling to communicate ideas through visuals.", tags: [["Main Title Sequences", "Holographic FUI"], ["3D Kinetic Type", "Brand Identity"]] },
];
const FILTERS = [
  { id: "all", label: "All Films" },
  { id: "blockbusters", label: "Blockbusters" },
  { id: "creature", label: "Creature FX" },
  { id: "previs", label: "Pre-Vis & Virtual" },
];
// Same posters as the Know More section (key = layout slot on the stage)
const POSTERS = [
  { slot: "l2", img: "fm-devil", name: "Devil", year: "2023", cats: ["all", "previs"] },
  { slot: "l1", img: "fm-kalki", name: "Kalki", year: "2024", cats: ["all", "blockbusters", "creature", "previs"] },
  { slot: "c", img: "fm-kaaka", name: "Kaaka", year: "2026", cats: ["all", "blockbusters", "previs"] },
  { slot: "r1", img: "fm-jailer", name: "Jailer", year: "2023", cats: ["all", "blockbusters"] },
  { slot: "r2", img: "fm-ranabaali", name: "Ranabaali", year: "2026", cats: ["all", "blockbusters", "previs"] },
];
const PASSES = [
  { num: "PASS 01", kind: "Chroma Keying", title: "Deep Edge Extraction", pos: 22 },
  { num: "PASS 02", kind: "Matchmove", title: "3D Camera Solving", pos: 42 },
  { num: "PASS 03", kind: "FX Simulation", title: "Houdini Volumetrics", pos: 62 },
  { num: "PASS 04", kind: "Compositing", title: "Nuke Optical Grading", pos: 82 },
];
const AWARD = "VES Awards for Outstanding Visual Effects in a Photoreal Feature";

/* ---- Header ---- */
function Header({ active, onNav, onContact }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState(null);
  const [ind, setInd] = useState({ x: 0, w: 0, on: false });
  const navRef = useRef(null);
  const barRef = useRef(null);
  const go = (id) => { setOpen(false); onNav(id); };
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  // Sliding highlight: follows the hovered link, rests on the current page
  useEffect(() => {
    const place = () => {
      const nav = navRef.current; if (!nav) return;
      const target = hover || active;
      const el = target && nav.querySelector(`[data-id="${target}"]`);
      if (!el) { setInd((v) => ({ ...v, on: false })); return; }
      setInd({ x: el.offsetLeft, w: el.offsetWidth, on: true });
    };
    place();
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [hover, active]);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <header className={"header" + (scrolled || open ? " is-solid" : "")}>
      <div className="wrap">
        <a href="#home" className="logo" aria-label="Thunder Studios home" onClick={(e) => { e.preventDefault(); setOpen(false); onNav("studio"); }}>
          <img src={IMG("logo")} alt="Thunder Studios" />
        </a>
        <nav className="nav" aria-label="Primary" ref={navRef} onMouseLeave={() => setHover(null)}>
          <span className="nav-ind" aria-hidden="true" style={{ width: ind.w, transform: `translateX(${ind.x}px)`, opacity: ind.on ? 1 : 0 }}></span>
          {NAV.map((n) => (
            <button key={n.id} data-id={n.id} className={(active === n.id ? "is-active" : "") + (hover && hover !== n.id && active === n.id ? " is-dim" : "")} aria-current={active === n.id ? "page" : undefined}
              onMouseEnter={() => setHover(n.id)} onFocus={() => setHover(n.id)} onBlur={() => setHover(null)} onClick={() => go(n.id)}>{n.label}</button>
          ))}
        </nav>
        <button className="pill nav-cta" onClick={onContact}>Get in touch <ArrowUR /></button>
        <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}><span></span></button>
      </div>
      <div className="mobile-menu" id="mobile-menu" hidden={!open}>
        <div className="wrap">
          {NAV.map((n) => (
            <button key={n.id} className={active === n.id ? "is-active" : ""} onClick={() => go(n.id)}>{n.label}</button>
          ))}
          <button className="pill" onClick={() => { setOpen(false); onContact(); }}>Get in touch <ArrowUR /></button>
        </div>
      </div>
      <span className="hdr-progress" ref={barRef} aria-hidden="true"></span>
    </header>
  );
}

/* ---- Hero: animated banner built from the still image ---- */
function HeroEmbers() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, parts = [], raf = 0, running = false, visible = true, last = 0;
    // Pre-rendered glowing ember sprite
    const sp = document.createElement("canvas"); sp.width = sp.height = 32;
    const sc = sp.getContext("2d");
    const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,240,200,1)"); g.addColorStop(.25, "rgba(255,170,60,.9)");
    g.addColorStop(.6, "rgba(255,90,20,.25)"); g.addColorStop(1, "rgba(255,60,0,0)");
    sc.fillStyle = g; sc.fillRect(0, 0, 32, 32);
    // Embers rise from the flames at the goddess's base, along the fire breath, and from the ground
    const spawn = (p, initial) => {
      const r = Math.random(); let x, y;
      if (r < .45) { x = .24 + Math.random() * .3; y = .62 + Math.random() * .38; }
      else if (r < .8) { const t = Math.random(); x = .58 + t * .34; y = .28 + t * .52 + (Math.random() - .5) * .08; }
      else { x = Math.random(); y = .85 + Math.random() * .2; }
      p.x = x * W; p.y = initial ? Math.random() * H : y * H;
      p.vy = -(0.25 + Math.random() * 0.9) * (H / 555);
      p.vx = (Math.random() - .35) * 0.35;
      p.size = (1.2 + Math.random() * 3.2) * (W / 1438 + .35);
      p.life = initial ? Math.random() * 200 : 0; p.max = 160 + Math.random() * 260;
      p.ph = Math.random() * 6.28; p.w = .6 + Math.random() * 1.6;
      return p;
    };
    const resize = () => {
      const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(120, Math.max(36, (W * H) / 7000)));
      parts = Array.from({ length: n }, () => spawn({}, true));
    };
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(3, (t - (last || t)) / 16.67); last = t;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.life += dt; p.ph += .03 * dt * p.w;
        p.x += (p.vx + Math.sin(p.ph) * .35) * dt; p.y += p.vy * dt;
        const k = p.life / p.max;
        if (k >= 1 || p.y < -10) { spawn(p, false); continue; }
        const a = k < .15 ? k / .15 : 1 - (k - .15) / .85;
        ctx.globalAlpha = Math.max(0, a * (.75 + .25 * Math.sin(p.ph * 3)));
        const s = p.size * (1 - k * .5) * 4;
        ctx.drawImage(sp, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    const start = () => { if (!running && visible && !document.hidden) { running = true; last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    const ro = new ResizeObserver(resize);
    const onVis = () => (document.hidden ? stop() : start());
    resize(); ro.observe(cv); io.observe(cv);
    document.addEventListener("visibilitychange", onVis);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} className="hm-layer hm-canvas" style={{ "--depth": 14 }} aria-hidden="true"></canvas>;
}

function HeroMedia() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0, tx = 0, ty = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty("--mx", tx.toFixed(3)); el.style.setProperty("--my", ty.toFixed(3)); });
    };
    const leave = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div className="hero-media" ref={ref}>
      <div className="hm-layer hm-center" style={{ "--depth": 6 }}><img src={IMG("hero-center-hd")} alt="Fire-breathing goddess VFX shot from a Thunder Studios production" /></div>
      <div className="hm-layer hm-glow" style={{ "--depth": 6 }}></div>
      <div className="hm-layer hm-sweep" style={{ "--depth": 6 }}></div>
      <HeroEmbers />
      <span className="hm-scroll" aria-hidden="true"></span>
    </div>
  );
}

/* ---- Hero ---- */
function Hero({ onReel }) {
  return (
    <section id="top" className="hero-wrap" aria-label="Introduction">
      <HeroMedia />
      <div className="hero">
        <div className="wrap hero-grid">
          <div className="hero-left">
            <div className="hero-copy">
              <span className="chip">Cinematic VFX • CGI • World-Building</span>
              <h1>Crafting the <em>Unseen</em></h1>
              <p className="lede">Bringing imagination to life through visual effects, creativity, and cinematic storytelling.</p>
            </div>
            <button className="btn-sq" onClick={onReel} style={{ alignSelf: "flex-start" }}>Watch 2026 Showreel <PlayIcon /></button>
          </div>
          <div className="status" role="status">
            <span className="dot" aria-hidden="true"></span>
            <b>Thunder Studios - Est. 2011</b>
            <i aria-hidden="true">|</i>
            <span>Stage 04 Active</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Expertise ---- */
function Expertise() {
  return (
    <section className="expertise" id="expertise" aria-labelledby="exp-h">
      <div className="wrap">
        <div className="exp-head">
          <div className="left">
            <div className="eyebrow"><span className="bullet"></span>Our Expertise / What we do</div>
            <h2 className="h2" id="exp-h">Bringing stories to life, <em>frame by frame.</em></h2>
          </div>
          <p className="right">From the first creative concept to the final visual, we combine artistic vision and technical expertise to deliver compelling cinematic experiences.</p>
        </div>
        <div className="cards">
          {CARDS.map((c) => (
            <article className="card" key={c.title}>
              <div className="card-media"><img src={IMG(c.img)} alt="" loading="lazy" /></div>
              <div className="card-body">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="pills">
                  {c.tags.map((row, ri) => (
                    <React.Fragment key={ri}>
                      {row.map((t, ti) => <span key={t} className={"tag" + (ri === 1 && ti === 1 ? " hl" : "")}>{t}</span>)}
                      {ri === 0 && <span className="break" aria-hidden="true"></span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Featured work ---- */
function Work({ toast, onKnowMore }) {
  const [filter, setFilter] = useState("all");
  // Fan the posters out once the stage scrolls into view
  const stageRef = useRef(null);
  const [fanned, setFanned] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) { setFanned(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setFanned(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="glow g1"></div><div className="glow g2"></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="work-head">
          <div className="left">
            <div className="eyebrow sm"><FilmIcon />Our work / Featured projects</div>
            <h2 className="h2" id="work-h">Stories brought to life through VFX.</h2>
            <p>Oscar-caliber visual effects, photoreal CGI creatures, and world-building engineered for global theatrical releases and streaming tentpoles.</p>
          </div>
          <div className="filters">
            <div className="row" role="group" aria-label="Filter films">
              {FILTERS.map((f) => (
                <button key={f.id} className={"fbtn" + (filter === f.id ? " is-active" : "")} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
              ))}
            </div>
          </div>
        </div>
        <div ref={stageRef} className={"stage fan" + (fanned ? " in" : "")} aria-label="Featured film posters">
          <span className="fan-glow" aria-hidden="true"></span>
          <span className="fan-floor" aria-hidden="true"></span>
          {POSTERS.map((p, i) => (
            <figure key={p.slot} className={`poster s-${p.slot}` + (p.cats.includes(filter) ? "" : " dim")} style={{ margin: 0, "--d": `${Math.abs(i - 2) * 120}ms` }}>
              <img src={IMG(p.img)} alt={`${p.name} poster`} loading="lazy" />
              <figcaption className="p-label">{p.name} <span>· {p.year}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="work-cta">
          <button className="pill" aria-haspopup="dialog" onClick={onKnowMore}>Know More <ArrowUR /></button>
        </div>
      </div>
    </section>
  );
}

/* ---- Before / after breakdown ---- */
function Breakdown() {
  const [pos, setPos] = useState(50);
  const [pass, setPass] = useState(0);
  const box = useRef(null);
  const dragging = useRef(false);

  const fromEvent = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  useEffect(() => {
    const move = (e) => { if (dragging.current) fromEvent(e.clientX); };
    const up = () => { dragging.current = false; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [fromEvent]);

  const onKey = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); setPos((p) => Math.max(0, p - 2)); }
    if (e.key === "ArrowRight") { e.preventDefault(); setPos((p) => Math.min(100, p + 2)); }
    if (e.key === "Home") { e.preventDefault(); setPos(0); }
    if (e.key === "End") { e.preventDefault(); setPos(100); }
  };

  return (
    <section className="breakdown" id="breakdown" aria-labelledby="bd-h">
      <div className="wrap">
        <div className="bd-head">
          <div className="left">
            <div className="eyebrow sm"><LayersIcon />Behind the frame / VFX breakdowns</div>
            <h2 className="h2" id="bd-h">Deconstruct the illusion</h2>
            <p>Experience our photoreal seamless blending. Drag the interactive amber divider below to expose the raw stage green-screen plate versus the finalized cinematic sci-fi metropolis.</p>
          </div>
          <span className="demo-badge">Interactive demo active</span>
        </div>

        <div className="compare" ref={box}
          onPointerDown={(e) => { dragging.current = true; fromEvent(e.clientX); }}>
          <img src={IMG("breakdown")} alt="Final cinematic composite of a sci-fi metropolis" draggable="false" />
          <div className="plate" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={IMG("breakdown")} alt="" draggable="false" />
          </div>
          <span className="hud l"><span className="dot"></span>Raw chroma plate • Mocap</span>
          <span className="hud r"><span className="dot"></span>Final composite • 8K ACES</span>
          <span className="hud tip"><HandIcon />&nbsp;Drag slider to reveal pipeline passes</span>
          <div className="handle" style={{ left: `${pos}%` }}>
            <div className="knob" role="slider" tabIndex={0} aria-label="Reveal raw plate versus final composite" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} onKeyDown={onKey}>
              <span><GripIcon /></span>
            </div>
          </div>
        </div>

        <div className="passes" role="group" aria-label="Pipeline passes">
          {PASSES.map((p, i) => (
            <button key={p.num} className={"pass" + (pass === i ? " is-active" : "")} aria-pressed={pass === i} onClick={() => { setPass(i); setPos(p.pos); }}>
              <div className="top"><span className="num">{p.num}</span><span className="kind">{p.kind}</span></div>
              <h3>{p.title}</h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- VFX Studio tiles ---- */
function Studio({ toast }) {
  const open = (name) => toast(`${name} opens on its own page, which isn't in this Figma frame yet.`);
  return (
    <section className="studio" id="studio" aria-labelledby="studio-h">
      <div className="glow g1"></div><div className="glow g2"></div>
      <div className="wrap">
        <div className="studio-inner">
          <div className="studio-head">
            <div>
              <div className="eyebrow">Behind the frame / VFX breakdowns</div>
              <h2 className="h2" id="studio-h">VFX studio</h2>
            </div>
            <span className="note">Proprietary 8K ACES infrastructure</span>
          </div>
          <div className="tiles">
            <button className="tile t1" onClick={() => open("Featured VFX")}>
              <img src={IMG("tile-featured")} alt="Matte painting of a palace among waterfalls" loading="lazy" />
              <span className="shade"></span>
              <span className="foot">
                <span><span className="disc" style={{ display: "block" }}>Discipline 01</span><span className="ttl" style={{ display: "block" }}>Featured VFX</span></span>
                <span className="go"><ArrowUR size={11.23} color="var(--white)" /></span>
              </span>
            </button>
            <button className="tile t2" onClick={() => open("Project Highlights")}>
              <img src={IMG("tile-highlights")} alt="Ravana effigy with twin swords and fire" loading="lazy" />
              <span className="shade"></span>
              <span className="tags">Digital matte <span className="sep">•</span></span>
              <span className="foot">
                <span><span className="disc" style={{ display: "block" }}>Discipline 02</span><span className="ttl" style={{ display: "block" }}>Project Highlights</span></span>
                <span className="go"><ArrowUR size={8.2} color="var(--white)" w={1.8} /></span>
              </span>
            </button>
            <button className="tile t3" onClick={() => open("Behind the Scenes")}>
              <img src={IMG("tile-space")} alt="Floating building drifting through a nebula" loading="lazy" />
              <span className="shade"></span>
              <span className="tags">Houdini Pyro <span className="sep">•</span> FLIP Fluids</span>
              <span className="foot">
                <span><span className="disc" style={{ display: "block" }}>Discipline 03</span><span className="ttl" style={{ display: "block" }}>Behind the Scenes</span></span>
                <span className="go"><ArrowUR size={16.51} color="var(--white)" w={1.5} /></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Honors ---- */
function Honors() {
  return (
    <section className="honors" id="honors" aria-labelledby="hon-h">
      <div className="wrap">
        <div className="honors-head">
          <h2 className="h2" id="hon-h">Honors &amp; <em>Laurels</em></h2>
          <p>Engineering photorealism, optical physics, and mythological grandeur recognized by international academies, global VFX guilds, and leading film festivals.</p>
          <div className="hon-rule" aria-hidden="true"><span></span></div>
        </div>
        <div className="awards">
          {[0, 1, 2, 3].map((i) => (
            <article className="award" key={i}>
              <div className="medal" aria-hidden="true">
                <span className="halo"></span>
                <span className="ticks"></span>
                <span className="face"><span className="crop"><img src={IMG("laurel")} alt="" loading="lazy" /></span></span>
              </div>
              <span className="medal-shadow" aria-hidden="true"></span>
              <span className="kicker">VES Awards</span>
              <h3>Outstanding Visual Effects in a Photoreal Feature</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- CTA ---- */
const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2l6.5 2.6v4.6c0 4-2.8 7.2-6.5 8.8-3.7-1.6-6.5-4.8-6.5-8.8V4.6z" stroke="var(--amber)" strokeWidth="1.5" strokeLinejoin="round"/><path d="M7.2 10.2l2 2 3.8-4" stroke="var(--amber)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="var(--amber)" strokeWidth="1.5"/><path d="M10 5.8V10l2.8 1.8" stroke="var(--amber)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const ApertureIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="var(--amber)" strokeWidth="1.5"/><path d="M10 2.5l3.3 6.2M17.4 9.2l-6.9.6M14.4 16.1L10.3 10.5M5.6 16.1l3.7-5.7M2.6 9.2l6.8 1M5.6 3.9l3.8 5.8" stroke="var(--amber)" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const CTA_POINTS = [
  { Icon: ShieldIcon, label: "NDA Guaranteed" },
  { Icon: ClockIcon, label: "48-hr script turntime" },
  { Icon: ApertureIcon, label: "ACES & Dolby Vision ready" },
];

function CTA({ onRfp, toast }) {
  return (
    <section className="cta cta2" id="contact" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cx-box">
          <img className="cx-bg" src={IMG("ab-temple")} alt="" loading="lazy" decoding="async" />
          <span className="cx-shade" aria-hidden="true"></span>
          <span className="cx-corner tl" aria-hidden="true"></span><span className="cx-corner tr" aria-hidden="true"></span>
          <span className="cx-corner bl" aria-hidden="true"></span><span className="cx-corner br" aria-hidden="true"></span>
          <div className="cx-grid">
            <div className="cx-copy">
              <span className="kicker">Commission production</span>
              <h2 id="cta-h">Have an upcoming <em>film project?</em></h2>
              <p>Collaborate directly with our senior VFX supervisors for script breakdowns, early tech-viz, and comprehensive budget bids under full non-disclosure agreements.</p>
              <div className="cx-actions">
                <button className="btn-a" onClick={onRfp}><DocIcon /> Submit RFP / Script</button>
                <button className="btn-b" onClick={() => toast("The production deck is shared on request. Submit an RFP and we'll send it.")}><DownloadIcon /> Download production deck</button>
              </div>
            </div>
            <ul className="cx-points">
              {CTA_POINTS.map(({ Icon, label }) => (
                <li key={label}><span className="ic"><Icon /></span><span>{label}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Footer ---- */
function Footer({ onNav, onContact, toast }) {
  const links = [
    ["VFX STUDIO", () => onNav("studio")],
    ["ABOUT", () => onNav("about")],
    ["CONNECT", onContact],
    ["INSTAGRAM", () => openSocial("instagram", "Instagram", toast)],
    ["LINKEDIN", () => openSocial("linkedin", "LinkedIn", toast)],
  ];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-logo"><img src={IMG("footer-logo")} alt="Thunder Studios" /></div>
        <div className="f-links">{links.map(([l, fn]) => <button key={l} onClick={fn}>{l}</button>)}</div>
        <div className="f-bottom">
          <span className="loc">HYDERABAD, INDIA · FOUNDED 2011</span>
          <span className="desc">POST-PRODUCTION · VISUAL EFFECTS · EDUCATION</span>
        </div>
      </div>
    </footer>
  );
}

/* ---- Modals ---- */
function Modal({ onClose, wide, children, label }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className={"modal" + (wide ? " wide" : "")} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={onClose} autoFocus><CloseIcon /></button>
        {children}
      </div>
    </div>
  );
}

function RfpForm({ onDone }) {
  const [err, setErr] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | not-configured | error
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get("name") || !f.get("email")) { setErr("Add your name and email so a supervisor can reply."); return; }
    if (!/^\S+@\S+\.\S+$/.test(f.get("email"))) { setErr("That email address looks incomplete. Check it and try again."); return; }
    setErr("");
    if (!FORM_ENDPOINT) { setStatus("not-configured"); return; }
    setStatus("sending");
    try {
      const body = { formType: "RFP / Script", name: f.get("name"), email: f.get("email"), projectType: f.get("type"), brief: f.get("brief") };
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      setStatus("sent");
    } catch (x) { setStatus("error"); }
  };
  if (status === "sent") return (
    <div style={{ marginTop: 16 }}>
      <p style={{ color: "var(--text-cool)", lineHeight: 1.6 }}>Thanks, your brief reached Thunder Studios. A supervisor will reply by email.</p>
      <button className="btn-a" style={{ marginTop: 20 }} onClick={onDone}>Close</button>
    </div>
  );
  if (status === "not-configured") return (
    <div style={{ marginTop: 16 }}>
      <p style={{ color: "var(--text-cool)", lineHeight: 1.6 }}><b style={{ color: "var(--amber-soft)" }}>Not sent.</b> Online briefs aren't switched on for this site yet, so this form can't deliver your message. Please email your brief to <span style={{ userSelect: "all" }}>{CONTACT_EMAIL}</span>.</p>
      <button className="btn-a" style={{ marginTop: 20 }} onClick={onDone}>Close</button>
    </div>
  );
  return (
    <form className="rfp" onSubmit={submit} noValidate>
      <label htmlFor="rfp-name">Name<input id="rfp-name" name="name" autoComplete="name" /></label>
      <label htmlFor="rfp-email">Email<input id="rfp-email" name="email" type="email" autoComplete="email" /></label>
      <label htmlFor="rfp-type">Project type
        <select id="rfp-type" name="type" defaultValue="Feature film">
          <option>Feature film</option><option>Streaming series</option><option>Commercial</option><option>Title sequence</option>
        </select>
      </label>
      <label htmlFor="rfp-brief">Brief<textarea id="rfp-brief" name="brief" rows="4" placeholder="Shot count, delivery date, key sequences"></textarea></label>
      {err && <p className="err" role="alert">{err}</p>}
      {status === "error" && <p className="err" role="alert">Your brief didn't go through. Check your connection and try again, or email {CONTACT_EMAIL}.</p>}
      <button className="btn-a" type="submit" style={{ alignSelf: "flex-start" }}><DocIcon /> Submit RFP / Script</button>
    </form>
  );
}

/* ---- About page icons ---- */
const BoltIcon = () => (
  <svg width="12" height="15" viewBox="0 0 12 15" fill="none" aria-hidden="true"><path d="M7 1L1.5 8.5H6L5 14l5.5-7.5H6z" fill="var(--amber)"/></svg>
);
const BrushIcon = () => (
  <svg width="15.5" height="14.7" viewBox="0 0 16 15" fill="none" aria-hidden="true"><path d="M14.5 1.2L7.6 8.1M6.2 9.5c-1.6-.2-3 .9-3 2.5 0 .8-.6 1.5-1.7 1.8 2.4.9 5.6.3 6-2.3" stroke="var(--amber)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.6 8.1l1.3 1.3" stroke="var(--amber)" strokeWidth="1.4" strokeLinecap="round"/></svg>
);
const BuildingIcon = () => (
  <svg width="18.2" height="16.4" viewBox="0 0 18 16" fill="none" aria-hidden="true"><path d="M1 15h16M3 15V5l6-3.5L15 5v10M7 15v-4h4v4M6.5 7.5h1M10.5 7.5h1" stroke="var(--amber)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const GroupIcon = () => (
  <svg width="18.1" height="13.2" viewBox="0 0 18 13" fill="none" aria-hidden="true"><circle cx="9" cy="4" r="2.6" stroke="var(--amber)" strokeWidth="1.4"/><path d="M4 12c0-2.6 2.2-4.3 5-4.3s5 1.7 5 4.3" stroke="var(--amber)" strokeWidth="1.4" strokeLinecap="round"/><path d="M3.6 6.6a2 2 0 110-3.8M14.4 6.6a2 2 0 100-3.8M1 11.2c0-1.5.9-2.6 2.3-3M17 11.2c0-1.5-.9-2.6-2.3-3" stroke="var(--amber)" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const SparkIcon = () => (
  <svg width="16.7" height="13.3" viewBox="0 0 17 13" fill="none" aria-hidden="true"><path d="M8.5 1v3M8.5 9v3M2.5 6.5h3M11.5 6.5h3M4.3 2.3l2 2M10.7 8.7l2 2M12.7 2.3l-2 2M6.3 8.7l-2 2" stroke="var(--amber)" strokeWidth="1.4" strokeLinecap="round"/></svg>
);
const QuoteMark = ({ className }) => (
  <svg className={className} width="24.6" height="17.4" viewBox="0 0 25 18" fill="none" aria-hidden="true"><path d="M0 18V10.4C0 4.6 3 1.1 9.1 0l1 2.4C6.8 3.4 5.3 5.4 5.1 8.3H10V18zM14.5 18V10.4C14.5 4.6 17.5 1.1 23.6 0l1 2.4c-3.3 1-4.8 3-5 5.9h4.9V18z" fill="var(--amber)"/></svg>
);
const BulbIcon = () => (
  <svg width="17.9" height="17.1" viewBox="0 0 18 17" fill="none" aria-hidden="true"><path d="M6.5 13h5M7.3 15.5h3.4M9 1.5a5 5 0 00-3 9c.5.4.7.9.7 1.5h4.6c0-.6.2-1.1.7-1.5a5 5 0 00-3-9z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const CubeIcon = () => (
  <svg width="14.7" height="15.5" viewBox="0 0 15 16" fill="none" aria-hidden="true"><path d="M7.5 1L14 4.5v7L7.5 15 1 11.5v-7zM1 4.5L7.5 8 14 4.5M7.5 8v7" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>
);
const ReelIcon = () => (
  <svg width="16.3" height="13.6" viewBox="0 0 16 14" fill="none" aria-hidden="true"><rect x="1" y="1" width="14" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.3"/><path d="M1 4.5h14M1 9.5h14M4.5 1v3.5M4.5 9.5V13M11.5 1v3.5M11.5 9.5V13" stroke="currentColor" strokeWidth="1.3"/></svg>
);
const ArrowRight = ({ w = 12.8, h = 18.2, color = "currentColor" }) => (
  <svg width={w} height={h} viewBox="0 0 13 18" fill="none" aria-hidden="true"><path d="M1.5 9h10M7.5 4.5L12 9l-4.5 4.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const ZoomIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M9.5 2H14v4.5M6.5 14H2V9.5M14 2L9 7M2 14l5-5" stroke="var(--white)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const Chevron = ({ dir = 1 }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : "none" }}><path d="M6 3l5 5-5 5" stroke="var(--white)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

/* ---- About page content (verbatim from the Figma "About" frame) ---- */
const STAGES = [
  { n: "01", t: "Pre-Production", d: "We develop concepts and visual approaches that establish a strong creative direction before production begin", Icon: BulbIcon },
  { n: "02", t: "3D Animation & Visual Effects", d: "From digital environments to complex visual effects, our artists create detailed imagery that enhances cinematic storytelling.", Icon: CubeIcon },
  { n: "03", t: "Post-Production", d: "Through compositing, visual refinement, and finishing workflows, we bring individual creative elements together into a cohesive final result.", Icon: ReelIcon },
];
const PEOPLE = [
  { img: "ab-bujji", name: "Dev Babu Gandi (Bujji)", role: "Co-Founder & VFX Producer", bio: "Co-Founder of Thunder Studios, brings over 18 years of VFX experience. With a strong background in paint/prep, matchmove, and compositing, he now leads business development and finance. He is known for delivering high-quality VFX projects on time and within budget." },
  { img: "ab-ramesh", name: "Ramesh Gadiraju", role: "VFX Supervisor", bio: "With over 20 years of VFX experience, brings expertise in shoot supervision, compositing, and production workflows. Oversees studio operations and artist training, ensuring efficient project execution and high-quality results" },
  { img: "ab-venkat", name: "Venkat Reddy", role: "CG Supervisor", bio: "With over 18 years of compositing experience and 200+ VFX projects, brings expertise in production planning, supervision, and delivering high-quality results that meet client expectations." },
];
const GALLERY = [
  { img: "ab-in-dinner", alt: "Team dinner at Thunder Studios", ratio: "482 / 322", col: 0 },
  { img: "ab-in-courtyard", alt: "Team gathered in the studio courtyard", ratio: "482 / 321", col: 0 },
  { img: "ab-in-group", alt: "Group photo outside the studio", ratio: "484 / 322", col: 0 },
  { img: "ab-in-white", alt: "Team in white shirts on Independence Day", ratio: "484 / 323", col: 0 },
  { img: "ab-in-selfie", alt: "Festival night selfie with the team", ratio: "812 / 422", col: 1 },
  { img: "ab-in-stairs", alt: "Whole team on the studio staircase", ratio: "812 / 1072", col: 1 },
];

function About({ onAtelier, onRfp, onWork, onPhoto }) {
  const [stage, setStage] = useState(null);
  return (
    <div className="ab">
      <section className="ab-hero" id="top" aria-labelledby="ab-h1">
        <img src={IMG("ab-hero")} alt="" />
        <div className="wrap">
          <div className="ab-eb"><BoltIcon />Uncompromising cinema collective</div>
          <h1 id="ab-h1">We don't just create <em>visuals</em>. We bring stories <em>to life.</em></h1>
          <div className="ab-film">
            <span className="k">Blockbuster archive // Telugu &amp; Pan-Indian cinema</span>
            <blockquote>“Pushpa, RRR, Baahubali, Syeraa, Dasara, Bimbisara — crafting legendary visual epics.”</blockquote>
            <span className="sig">Thunder Studios Signature Theatrical Filmography</span>
          </div>
        </div>
      </section>

      <section className="ab-process" id="atelier" aria-labelledby="ab-proc-h">
        <div className="wrap"><div className="ab-in">
          <div className="ab-head">
            <div className="left">
              <div className="ab-eb"><BrushIcon />Creative Process</div>
              <h2 className="ab-h2" id="ab-proc-h">Tactile Chavant Clay<br /><em>Meets</em> Neural Compute.</h2>
            </div>
            <div className="right">
              <p>Founded in 2011, Thunder Studios is a Hyderabad-based visual effects and post-production studio dedicated to transforming creative ideas into compelling cinematic experiences.</p>
              <p>From a two-member beginning to a team of 50+ artists and professionals, our journey is driven by creativity, technology, and a passion for storytelling.</p>
            </div>
          </div>
          <div className="ab-split">
            <div className="ab-shot">
              <img src={IMG("ab-process")} alt="Thunder Studios team with the 8-year sculpture, beside a studio Hulk figure" loading="lazy" />
            </div>
            <div className="ab-deck">
              <div className="ab-qcard">
                <QuoteMark />
                <p>Our passion lies in bringing imagination and technology together to create visuals that make every story more powerful.”</p>
                <QuoteMark className="q2" />
              </div>
              <div className="ab-stages" role="group" aria-label="Our process">
                {STAGES.map((s, i) => (
                  <button key={s.n} className={"ab-stage" + (stage === i ? " is-active" : "")} aria-pressed={stage === i} onClick={() => setStage(stage === i ? null : i)}>
                    <span className="row">
                      <span className="lbl"><span className="n">{s.n}</span><span className="t">{s.t}</span></span>
                      <s.Icon />
                    </span>
                    <span className="d">{s.d}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div></div>
      </section>

      <section className="ab-infra" aria-labelledby="ab-infra-h">
        <div className="wrap"><div className="ab-in">
          <div className="ab-eb"><BuildingIcon />Studio Infrastructure</div>
          <h2 className="ab-h2" id="ab-infra-h">Built for <em>creativity.</em> Driven by <em>innovation</em></h2>
          <p className="lede">At Thunder Studios, creative talent and technology work together. Our production environment supports collaboration, artistic exploration, and efficient visual effects workflows.</p>
          <div className="ab-campus-row">
            <article className="ab-campus">
              <div className="img"><img src={IMG("ab-studio")} alt="Artists at work in the Thunder Studios production room" loading="lazy" /></div>
              <div className="txt"><h3>Creative Production Studio</h3><p>A collaborative environment where talented artists and production teams work together to turn ambitious ideas into cinematic visuals.</p></div>
            </article>
            <article className="ab-campus">
              <div className="img"><img src={IMG("ab-temple")} alt="CG temple festival environment at night" loading="lazy" /></div>
              <div className="txt"><h3>Visual Effects &amp; Post-Production</h3><p>Dedicated creative and technical workflows for 3D animation, visual effects, compositing, and post-production.</p></div>
            </article>
          </div>
        </div></div>
      </section>

      <section className="ab-team" aria-labelledby="ab-team-h">
        <div className="wrap"><div className="ab-in">
          <div className="ab-team-head">
            <div className="ab-eb"><GroupIcon />Creative Minds</div>
            <h2 className="ab-h2" id="ab-team-h">The vision <em>architects.</em></h2>
          </div>
          <div className="ab-team-grid">
            {PEOPLE.map((p) => (
              <article className="ab-person" key={p.name}>
                <div className="ph"><img src={IMG(p.img)} alt={`Portrait of ${p.name}`} loading="lazy" /></div>
                <div className="txt">
                  <h3>{p.name}</h3>
                  <span className="role">{p.role}</span>
                  <p className="bio">{p.bio}</p>
                </div>
              </article>
            ))}
            <p className="ab-team-quote">“Behind every frame is a team of passionate artists, creative thinkers, and technical professionals working together to bring extraordinary stories to life. “</p>
          </div>
        </div></div>
      </section>

      <section className="ab-collective" aria-labelledby="ab-col-h">
        <div className="glow g1"></div><div className="glow g2"></div>
        <div className="wrap">
          <div className="ab-big">
            <FilmIcon />
            <h2 id="ab-col-h"><em>VFX</em> is not a one-man show, it's a collective effort, creating great VFX requires <em>great team.</em></h2>
          </div>
          <figure className="ab-teamphoto"><img src={IMG("ab-team2020")} alt="Thunder Studios Team 2020 group photo" loading="lazy" /></figure>
        </div>
      </section>

      <section className="ab-inside" aria-labelledby="ab-ins-h">
        <div className="wrap">
          <div className="ab-big">
            <FilmIcon />
            <h2 id="ab-ins-h">Inside <em>Thunder Studios</em></h2>
          </div>
          <div className="ab-gallery">
            {[0, 1].map((c) => (
              <div className="ab-gcol" key={c}>
                {GALLERY.map((g, i) => g.col === c && (
                  <button key={g.img} className="ab-gitem" style={{ aspectRatio: g.ratio }} aria-label={`Open photo: ${g.alt}`} onClick={() => onPhoto(i)}>
                    <img src={IMG(g.img)} alt={g.alt} loading="lazy" />
                    <span className="zoom"><ZoomIcon /></span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-cta" id="about-cta" aria-labelledby="ab-cta-h">
        <div className="glow"></div>
        <div className="wrap">
          <div className="ab-cta-box">
            <div className="ab-eb"><SparkIcon />Let's collaborate</div>
            <h2 id="ab-cta-h">Have a <em>vision</em>? Let's bring it to <em>life.</em></h2>
            <p>From ambitious cinematic sequences to detailed visual effects, we collaborate with filmmakers, studios, and creative teams to transform ideas into unforgettable visual experiences.</p>
            <div className="ab-cta-btns">
              <button className="btn-start" onClick={onRfp}>Start a project <ArrowRight w={13.3} h={13.3} /></button>
              <button className="btn-work" onClick={onWork}>View our work <ArrowUR size={13.3} /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Lightbox({ index, setIndex, onClose }) {
  const n = GALLERY.length;
  const step = useCallback((d) => setIndex((i) => (i + d + n) % n), [n, setIndex]);
  useEffect(() => {
    const k = (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [step]);
  const g = GALLERY[index];
  return (
    <Modal wide label="Inside Thunder Studios photos" onClose={onClose}>
      <div className="lb">
        <img src={IMG(g.img)} alt={g.alt} />
        <button className="lb-nav prev" aria-label="Previous photo" onClick={() => step(-1)}><Chevron dir={-1} /></button>
        <button className="lb-nav next" aria-label="Next photo" onClick={() => step(1)}><Chevron /></button>
      </div>
      <div className="reel-cap"><span>{g.alt}</span><span>{index + 1} / {n}</span></div>
    </Modal>
  );
}

/* ---- Know More popup: Featured Filmography ---- */
// Amber ambient glows (colors and blur from the Figma panel)
const FP_GLOWS = [
  { left: -110, top: -60, width: 340, height: 340, background: "rgba(245,158,11,0.1)", filter: "blur(62px)" },
  { right: -40, top: "18%", width: 442, height: 358, background: "rgba(231,165,0,0.1)", filter: "blur(62px)" },
  { left: "6%", top: "52%", width: 340, height: 340, background: "rgba(245,158,11,0.1)", filter: "blur(62px)" },
  { right: "4%", bottom: -40, width: 345, height: 280, background: "rgba(231,165,0,0.1)", filter: "blur(48px)" },
];
const FilmIconSm = () => (
  <svg width="9.44" height="10.62" viewBox="0 0 12 14" fill="none" aria-hidden="true"><rect x="1" y="1" width="10" height="12" rx="1.2" stroke="var(--amber-soft)" strokeWidth="1.6"/><path d="M1 4.5h10M1 9.5h10" stroke="var(--amber-soft)" strokeWidth="1.6"/></svg>
);

// Projects by year, from THUNDER_PROJECTS.xlsx (headings and titles exactly as in the sheet)
const PROJECT_YEARS = [
  { year: "2026", live: true, titles: ["KAAKA", "DADA", "VRUSHAKARMA", "ADARSHA KUTUMBHAM", "RANABAALI", "418", "MAA INTI BANGARAM", "GD NAIDU", "LENIN", "NAGABANDHAM", "PEDDI", "RAJA SHIVAJI"] },
  { year: "2025", live: false, titles: ["COOLIE", "ODELA 2", "DAAKU MAHARAJ"] },
  { year: "2024", live: false, titles: ["PUSHPA 2", "BARROZ", "MARTIN", "Chhota Bheem and the Curse of Damyaan", "Kalki", "Razakar", "Operation valentine", "Yodha", "Guntur Kaaram"] },
  { year: "2023", live: false, titles: ["DEVIL", "MANGALAVARAM", "Tiger Nageswara Rao", "Ms. shetty Mr. Polishetty", "JAILER", "BHOLA SHANKAR", "THE VILLAGE - WEB SERIES", "BEDURULANKA", "SHAKUNTHALAM", "RAVANASURA", "DASARA", "THE AGENT", "PS 2"] },
  { year: "2022", live: false, titles: ["FARZI", "WALTAIR VEERAYYA", "VARASUDU", "Warrior", "Bangara raju"] },
  { year: "2021", live: false, titles: ["SeetiMaar", "Natyam", "Uppena"] },
  { year: "2020", live: false, titles: ["Nishabdham"] },
  { year: "2019", live: false, titles: ["Evaru"] },
];
// Posters already on the site, matched to the sheet's titles. Add more here as posters arrive.
const PROJECT_POSTERS = {
  "DASARA": "dasara", "SHAKUNTHALAM": "shaakuntalam", "WALTAIR VEERAYYA": "veerayya", "VARASUDU": "vaarasudu",
  "Warrior": "warrior", "Bangara raju": "bangaraju", "Natyam": "natyam", "Uppena": "uppena", "Nishabdham": "nishabdham", "Evaru": "evaru",
  "KAAKA": "kaaka", "DADA": "dada", "VRUSHAKARMA": "vrushakarma", "ADARSHA KUTUMBHAM": "adarsha",
  "RANABAALI": "ranabaali", "418": "418", "MAA INTI BANGARAM": "maaintibangaram", "GD NAIDU": "gdnaidu",
  "LENIN": "lenin", "NAGABANDHAM": "nagabandham", "PEDDI": "peddi", "RAJA SHIVAJI": "rajashivaji",
  "COOLIE": "coolie", "ODELA 2": "odela2", "DAAKU MAHARAJ": "daakumaharaj",
  "PUSHPA 2": "pushpa2", "BARROZ": "barroz", "MARTIN": "martin",
  "Chhota Bheem and the Curse of Damyaan": "chhotabheem", "Kalki": "kalki", "Razakar": "razakar",
  "Operation valentine": "operationvalentine", "Yodha": "yodha", "Guntur Kaaram": "gunturkaaram",
  "DEVIL": "devil", "MANGALAVARAM": "mangalavaram", "Tiger Nageswara Rao": "tigernageswararao", "Ms. shetty Mr. Polishetty": "msshetty",
  "JAILER": "jailer", "BHOLA SHANKAR": "bholashankar", "THE VILLAGE - WEB SERIES": "thevillage", "BEDURULANKA": "bedurulanka",
  "RAVANASURA": "ravanasura", "THE AGENT": "theagent", "PS 2": "ps2", "FARZI": "farzi", "SeetiMaar": "seetimaar",
};
// Posters only available in small sizes: shown as normal cards, never as the large spotlight
const PROJECT_LOWRES = ["GD NAIDU", "PEDDI", "PUSHPA 2", "Chhota Bheem and the Curse of Damyaan", "MANGALAVARAM", "Tiger Nageswara Rao", "THE AGENT"];
const PROJECT_TOTAL = PROJECT_YEARS.reduce((n, g) => n + g.titles.length, 0);

function ProjectCard({ title, year, live, i, feat }) {
  const img = PROJECT_POSTERS[title];
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length));
  if (img) return (
    <figure className={"fp-card" + (feat ? " fy-feat" : "")} style={{ "--i": i }}>
      <img src={IMG(`fm-${img}`)} alt={`${title} poster`} loading="lazy" decoding="async" />
      {(live || feat) && <span className="fy-chip">{live && <i aria-hidden="true"></i>}{live ? "In production" : "Featured"}</span>}
      <figcaption>{feat && <span className="fy-feat-yr">{year}</span>}{title}</figcaption>
    </figure>
  );
  return (
    <figure className={"fp-card fy-tc" + (longest >= 13 ? " xl" : longest >= 10 ? " lg" : "")} style={{ "--i": i }}>
      <span className="fy-tc-top">
        <span className="fy-tc-yr">{year}</span>
        {live && <span className="fy-tc-live"><i aria-hidden="true"></i>In production</span>}
      </span>
      <figcaption className="fy-tc-name">{title}</figcaption>
      <span className="fy-tc-mark"><FilmIconSm />Thunder Studios</span>
    </figure>
  );
}

function FilmographyPopup({ open, onClose }) {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState("closed");
  const [activeYear, setActiveYear] = useState(PROJECT_YEARS[0].year);
  const closeBtn = useRef(null);
  const scroller = useRef(null);
  const headRef = useRef(null);
  const returnTo = useRef(null);

  // Mount, then flip to "open" on the next frames so the enter transition runs; on close, play the exit then unmount.
  useEffect(() => {
    if (open) {
      returnTo.current = document.activeElement;
      setMounted(true);
      let r2;
      const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setState("open")); });
      return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
    }
    if (mounted) {
      setState("closing");
      const t = setTimeout(() => {
        setMounted(false);
        setState("closed");
        const el = returnTo.current;
        if (el && el.focus) el.focus({ preventScroll: true });
      }, 260);
      return () => clearTimeout(t);
    }
  }, [open]);

  // While mounted: lock page scroll, focus the close button, Escape closes, Tab stays inside the popup.
  useEffect(() => {
    if (!mounted) return;
    const b = document.body;
    const prevOverflow = b.style.overflow, prevPad = b.style.paddingRight;
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    b.style.overflow = "hidden";
    if (sbw > 0) b.style.paddingRight = `${sbw}px`;
    if (scroller.current) scroller.current.scrollTop = 0;
    setActiveYear(PROJECT_YEARS[0].year);
    const f = setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 30);
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key === "Tab") {
        const sc = scroller.current;
        const items = [closeBtn.current, ...(sc ? sc.querySelectorAll(".fy-nav button") : []), sc].filter(Boolean);
        const i = items.indexOf(document.activeElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(f);
      window.removeEventListener("keydown", onKey);
      b.style.overflow = prevOverflow;
      b.style.paddingRight = prevPad;
    };
  }, [mounted, onClose]);

  // Year bar: sits under the sticky header, highlights the year in view
  const stickyTop = () => {
    const h = headRef.current;
    return h && getComputedStyle(h).position === "sticky" ? h.offsetHeight : 0;
  };
  useEffect(() => {
    if (!mounted) return;
    const sc = scroller.current, h = headRef.current; if (!sc || !h) return;
    const setTop = () => {
      const t = stickyTop(), nav = sc.querySelector(".fy-nav");
      sc.style.setProperty("--fy-top", `${t}px`);
      sc.style.setProperty("--fy-stick", `${t + (nav ? nav.offsetHeight : 0)}px`);
    };
    setTop();
    const ro = new ResizeObserver(setTop); ro.observe(h);
    const navEl = sc.querySelector(".fy-nav"); if (navEl) ro.observe(navEl);
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const nav = sc.querySelector(".fy-nav");
        const line = sc.getBoundingClientRect().top + stickyTop() + (nav ? nav.offsetHeight : 0) + 24;
        let cur = PROJECT_YEARS[0].year;
        sc.querySelectorAll(".fy").forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s.dataset.year; });
        if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4) cur = PROJECT_YEARS[PROJECT_YEARS.length - 1].year;
        setActiveYear(cur);
      });
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); cancelAnimationFrame(raf); sc.removeEventListener("scroll", onScroll); };
  }, [mounted]);
  // Keep the highlighted year visible in the year bar (it scrolls sideways on phones)
  useEffect(() => {
    const nav = scroller.current && scroller.current.querySelector(".fy-nav");
    const btn = nav && nav.querySelector("button.on");
    if (!nav || !btn || nav.scrollWidth <= nav.clientWidth) return;
    const left = btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [activeYear]);
  const jumpTo = (year) => {
    const sc = scroller.current; const el = sc && sc.querySelector(`#fy-${year}`); if (!el) return;
    const nav = sc.querySelector(".fy-nav");
    const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - stickyTop() - (nav ? nav.offsetHeight : 0) - 12;
    sc.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setActiveYear(year);
  };

  if (!mounted) return null;
  const first = PROJECT_YEARS[PROJECT_YEARS.length - 1].year, last = PROJECT_YEARS[0].year;
  return (
    <div className="fp-overlay" data-state={state} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="fp-dialog" role="dialog" aria-modal="true" aria-labelledby="fp-title">
        <button ref={closeBtn} className="fp-close" aria-label="Close featured filmography" onClick={onClose}><CloseIcon /></button>
        <div className="fp-scroll" ref={scroller} tabIndex={0} aria-label="Featured filmography by year">
          <div className="fp-head" ref={headRef}>
            <div className="txt">
              <div className="fp-eb"><FilmIconSm />Featured filmography // {first} – {last}</div>
              <h2 id="fp-title">Featured filmography</h2>
              <p>Oscar-caliber visual effects, photoreal CGI creatures, and world-building engineered for global theatrical releases and streaming tentpoles.</p>
            </div>
            <span className="fp-count"><b>{PROJECT_TOTAL}</b> projects</span>
          </div>
          <nav className="fy-nav" aria-label="Jump to year">
            {PROJECT_YEARS.map((g) => (
              <button key={g.year} type="button" className={activeYear === g.year ? "on" : ""} aria-current={activeYear === g.year ? "true" : undefined} onClick={() => jumpTo(g.year)}>
                {g.live && <i aria-hidden="true"></i>}{g.year}
              </button>
            ))}
          </nav>
          <div className="fp-body">
            {FP_GLOWS.map((g, i) => <span key={i} className="fp-glow" style={g}></span>)}
            {PROJECT_YEARS.map((g) => {
              // Posters first (sheet order kept within each group); the first poster leads as a large spotlight card
              const posters = g.titles.filter((t) => PROJECT_POSTERS[t]);
              const feat = g.titles.length >= 5 ? posters.find((t) => !PROJECT_LOWRES.includes(t)) || null : null;
              const ordered = [...(feat ? [feat] : []), ...posters.filter((t) => t !== feat), ...g.titles.filter((t) => !PROJECT_POSTERS[t])];
              const n = g.titles.length;
              return (
                <section key={g.year} className={"fy" + (g.live ? " live" : "")} id={`fy-${g.year}`} data-year={g.year} aria-labelledby={`fy-h-${g.year}`}>
                  <header className="fy-head">
                    <span className="fy-node" aria-hidden="true"></span>
                    <h3 id={`fy-h-${g.year}`}>{g.year}</h3>
                    <span className="fy-meta">{g.live ? "Running projects" : "Projects"}</span>
                    <span className="fy-num"><b>{String(n).padStart(2, "0")}</b>{n === 1 ? "title" : "titles"}</span>
                  </header>
                  <div className="fp-grid fy-grid">
                    {ordered.map((t, i) => <ProjectCard key={t} title={t} year={g.year} live={g.live} feat={t === feat} i={i} />)}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Get in Touch screen ---- */
const SERVICES = ["Visual Effects", "Pre Production", "Motion Graphics", "VFX School"];
// No form-submission service is connected yet. When one is, set this to its endpoint URL.
const CFG = window.THUNDER_CONFIG || {};
const FORM_ENDPOINT = (CFG.formEndpoint || "").trim();
const openSocial = (key, label, toast) => {
  const url = ((CFG.links || {})[key] || "").trim();
  if (url) window.open(url, "_blank", "noopener,noreferrer");
  else toast(`Our ${label} page is coming soon.`);
};

const ChevronDown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 15l-4.24-4.24 1.41-1.42L12 12.17l2.83-2.83 1.41 1.42z" fill="var(--amber)"/></svg>
);
const BackArrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const InfoIcon = ({ color = "var(--amber)" }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="7.5" stroke={color} strokeWidth="1.5"/><path d="M9 8v4.5M9 5.5v.01" stroke={color} strokeWidth="1.7" strokeLinecap="round"/></svg>
);

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
}

function ServiceSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef(null);
  const btn = useRef(null);
  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);
  const openList = () => { setHi(Math.max(0, SERVICES.indexOf(value))); setOpen(true); };
  const pick = (i) => { onChange(SERVICES[i]); setOpen(false); btn.current?.focus(); };
  const onKey = (e) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); openList(); return; }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => (h + 1) % SERVICES.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => (h - 1 + SERVICES.length) % SERVICES.length); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(hi); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };
  return (
    <div className="gt-field" ref={root}>
      <span className="lbl" id="gt-service-lbl">What service are you interested in</span>
      <button type="button" id="gt-service" ref={btn} className="gt-select" aria-haspopup="listbox" aria-expanded={open} aria-labelledby="gt-service-lbl gt-service"
        aria-controls="gt-service-list" aria-activedescendant={open ? `gt-opt-${hi}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}>
        {value ? <span>{value}</span> : <span className="ph">Select project type</span>}
        <ChevronDown />
      </button>
      {open && (
        <ul className="gt-list" id="gt-service-list" role="listbox" aria-labelledby="gt-service-lbl">
          {SERVICES.map((s, i) => (
            <li key={s} id={`gt-opt-${i}`} role="option" aria-selected={value === s} className={hi === i ? "is-active" : ""}
              onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i)}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GetInTouch({ onHome, toast }) {
  const [v, setV] = useState({ name: "", email: "", service: "", company: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | not-configured | error
  const refs = { name: useRef(null), email: useRef(null) };

  const validate = (x) => {
    const e = {};
    if (!x.name.trim()) e.name = "Enter your name.";
    else if (x.name.trim().length < 2) e.name = "Your name needs at least 2 characters.";
    if (!x.email.trim()) e.email = "Enter your email address so we can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.email.trim())) e.email = "Enter a full email address, like name@studio.com.";
    if (x.message.length > 2000) e.message = "Keep your message under 2,000 characters.";
    return e;
  };
  const set = (k) => (e) => {
    const nv = { ...v, [k]: e && e.target ? e.target.value : e };
    setV(nv);
    if (touched[k] || status !== "idle") setErrors(validate(nv));
    if (status === "not-configured" || status === "error") setStatus("idle");
  };
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(v)); };

  const summary = () => [
    `Name: ${v.name.trim()}`, `Email: ${v.email.trim()}`,
    v.service && `Service: ${v.service}`, v.company.trim() && `Company: ${v.company.trim()}`,
    v.message.trim() && `Message: ${v.message.trim()}`,
  ].filter(Boolean).join("\n");

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs); setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) {
      const first = ["name", "email"].find((k) => errs[k]);
      if (first) refs[first].current?.focus();
      return;
    }
    if (!FORM_ENDPOINT) { setStatus("not-configured"); return; }
    setStatus("sending");
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error(String(r.status));
      setStatus("idle");
      setV({ name: "", email: "", service: "", company: "", message: "" }); setTouched({});
      toast("Thanks, your message reached Thunder Studios. We'll reply by email.");
    } catch (err) {
      setStatus("error");
    }
  };

  const copyMail = async () => toast((await copyText(CONTACT_EMAIL)) ? `Copied ${CONTACT_EMAIL}` : `Select the address and copy it: ${CONTACT_EMAIL}`);
  const copySummary = async () => toast((await copyText(summary())) ? "Your message is copied. Paste it into an email to us." : "Your browser blocked copying. Select your message text and copy it instead.");

  return (
    <section className="gt" aria-labelledby="gt-h">
      <div className="wrap">
        <div className="gt-grid">
          <div className="gt-left">
            <div className="gt-intro">
              <a href="#home" className="gt-back" onClick={(e) => { e.preventDefault(); onHome(); }}><BackArrow />Back to Home</a>
              <h1 id="gt-h">Let’s Talk</h1>
              <p>THUNDER STUDIOS is incredibly passionate about its work, and we are constantly looking for methods to make our team more dynamic and innovative. We believe that every member, from the supervisor to the administrative support, is critical to the company's success. We'd like to hear from you if you're interested in joining us. If you want to work with us, please submit your CV and portfolio to hr@thunderstudios.in</p>
            </div>
            <div className="gt-block">
              <h2>Email</h2>
              <div className="gt-mail"><span className="val">{CONTACT_EMAIL}</span><button type="button" className="gt-copy" onClick={copyMail}>Copy</button></div>
            </div>
            <div className="gt-block">
              <h2>Socials</h2>
              <button type="button" className="soc" onClick={() => openSocial("instagram", "Instagram", toast)}>Instagram</button>
              <button type="button" className="soc" onClick={() => openSocial("facebook", "Facebook", toast)}>Facebook</button>
            </div>
          </div>

          <form className="gt-form" onSubmit={submit} noValidate aria-describedby="gt-status">
            <div className={"gt-field" + (errors.name && touched.name ? " has-error" : "")}>
              <label htmlFor="gt-name">Name*</label>
              <input id="gt-name" ref={refs.name} className="gt-input" name="name" autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")}
                aria-required="true" aria-invalid={!!(errors.name && touched.name)} aria-describedby={errors.name && touched.name ? "gt-name-err" : undefined} />
              {errors.name && touched.name && <span className="gt-err" id="gt-name-err">{errors.name}</span>}
            </div>
            <div className={"gt-field" + (errors.email && touched.email ? " has-error" : "")}>
              <label htmlFor="gt-email">Email*</label>
              <input id="gt-email" ref={refs.email} className="gt-input" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} onBlur={blur("email")}
                aria-required="true" aria-invalid={!!(errors.email && touched.email)} aria-describedby={errors.email && touched.email ? "gt-email-err" : undefined} />
              {errors.email && touched.email && <span className="gt-err" id="gt-email-err">{errors.email}</span>}
            </div>
            <ServiceSelect value={v.service} onChange={set("service")} />
            <div className="gt-field">
              <label htmlFor="gt-company">Company</label>
              <input id="gt-company" className="gt-input" name="company" autoComplete="organization" value={v.company} onChange={set("company")} />
            </div>
            <div className={"gt-field" + (errors.message ? " has-error" : "")}>
              <label htmlFor="gt-message">Message</label>
              <textarea id="gt-message" className="gt-input" name="message" value={v.message} onChange={set("message")}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "gt-message-err" : undefined}></textarea>
              {errors.message && <span className="gt-err" id="gt-message-err">{errors.message}</span>}
            </div>

            <div id="gt-status" aria-live="polite">
              {status === "not-configured" && (
                <div className="gt-note warn" role="status">
                  <InfoIcon />
                  <div>
                    <b>Not sent.</b> Online messages aren't switched on for this site yet, so this form can't deliver your message.
                    Please email us at <span style={{ userSelect: "all" }}>{CONTACT_EMAIL}</span> instead. Your details are still in the form.
                    <div className="acts">
                      <button type="button" className="gt-copy" onClick={copySummary}>Copy my message</button>
                      <button type="button" className="gt-copy" onClick={copyMail}>Copy email address</button>
                    </div>
                  </div>
                </div>
              )}
              {status === "error" && (
                <div className="gt-note bad" role="alert">
                  <InfoIcon color="var(--error)" />
                  <div><b>Your message didn't go through.</b> Check your connection and press Submit again, or email us at {CONTACT_EMAIL}.</div>
                </div>
              )}
            </div>

            <button type="submit" className="pill" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit"} <ArrowUR /></button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---- App ---- */
const readView = () => { const h = (window.location.hash || "").replace("#", ""); return h === "about" || h === "get-in-touch" ? h : "home"; };

function App() {
  const [view, setView] = useState(readView);
  const [modal, setModal] = useState(null);
  const [photo, setPhoto] = useState(0);
  const [films, setFilms] = useState(false);
  const closeFilms = useCallback(() => setFilms(false), []);
  const [msg, setMsg] = useState("");
  const timer = useRef(null);
  const pending = useRef(null);
  const toast = useCallback((m) => { setMsg(m); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(""), 3200); }, []);

  const scrollTo = (anchor, smooth) => {
    if (!anchor || anchor === "top") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    else document.getElementById(anchor)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
  };

  useEffect(() => {
    const onHash = () => setView(readView());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const a = pending.current; pending.current = null;
    requestAnimationFrame(() => scrollTo(a || "top", false));
  }, [view]);

  const goView = (v, anchor) => {
    if (v === view) { scrollTo(anchor, true); return; }
    pending.current = anchor || "top";
    window.location.hash = v;
  };

  const onNav = (id) => {
    if (id === "studio") goView("home", "top");
    else if (id === "about") goView("about", "top");
    else toast("The VFX School page isn't designed yet. This preview covers Home and About.");
  };
  const onContact = () => goView("get-in-touch", "top");

  return (
    <>
      <Header active={view === "about" ? "about" : view === "home" ? "studio" : ""} onNav={onNav} onContact={onContact} />
      {view === "get-in-touch" ? (
        <main className="page" key="get-in-touch">
          <GetInTouch onHome={() => goView("home", "top")} toast={toast} />
        </main>
      ) : view === "about" ? (
        <main className="page" key="about">
          <About
            onAtelier={() => goView("about", "atelier")}
            onRfp={() => setModal("rfp")}
            onWork={() => goView("home", "work")}
            onPhoto={(i) => { setPhoto(i); setModal("photo"); }}
          />
        </main>
      ) : (
        <main className="page" key="home">
          <Hero onReel={() => setModal("reel")} />
          <Expertise />
          <Work toast={toast} onKnowMore={() => setFilms(true)} />
          <Breakdown />
          <Studio toast={toast} />
          <Honors />
          <CTA onRfp={() => setModal("rfp")} toast={toast} />
        </main>
      )}
      <Footer onNav={onNav} onContact={onContact} toast={toast} />
      <FilmographyPopup open={films} onClose={closeFilms} />
      {modal === "photo" && <Lightbox index={photo} setIndex={setPhoto} onClose={() => setModal(null)} />}

      {modal === "reel" && (
        <Modal wide label="2026 Showreel" onClose={() => setModal(null)}>
          <div className="reel">
            <img src={IMG("card-motion")} alt="Showreel cover frame" />
            <div className="play"><span><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="var(--black)"/></svg></span></div>
          </div>
          <div className="reel-cap"><span>Thunder Studios · 2026 Showreel</span><span>Video file not yet linked</span></div>
        </Modal>
      )}
      {modal === "rfp" && (
        <Modal label="Submit RFP" onClose={() => setModal(null)}>
          <div className="kicker">Commission production</div>
          <h3>Submit RFP / Script</h3>
          <RfpForm onDone={() => setModal(null)} />
        </Modal>
      )}
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
