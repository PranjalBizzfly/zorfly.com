"use client";

import { useEffect, useRef, useState } from "react";

const KEY = "zorfly-intro-seen";
const SHOW_MS = 4800; // when the curtain starts to open
const END_MS = 5800; // when the intro is removed

const WORD = "Zorfly".split("");

export function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(KEY);
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setPhase("out"), seen ? 0 : reduce ? 900 : SHOW_MS);
    const t2 = setTimeout(() => setPhase("done"), seen ? 0 : reduce ? 1200 : END_MS);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("done");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      document.documentElement.classList.remove("intro-lock");
    }
  }, [phase]);

  if (phase === "done") return null;

  // Pointer parallax: the whole 3D scene leans toward the cursor.
  const onMove = (e: React.PointerEvent) => {
    const el = tilt.current;
    if (!el) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    el.style.setProperty("--ry", `${x * 18}deg`);
    el.style.setProperty("--rx", `${-y * 14}deg`);
  };

  return (
    <div
      className={`zf-intro ${phase === "out" ? "zf-out" : ""}`}
      role="dialog"
      aria-label="Welcome to Zorfly"
      aria-modal="true"
      onPointerMove={onMove}
    >
      <style>{CSS}</style>
      <div className="zf-curtain zf-top" />
      <div className="zf-curtain zf-bot" />
      <div className="zf-seam" aria-hidden />

      <div className="zf-stage">
        <div className="zf-aurora" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="zf-floor" aria-hidden />

        <div className="zf-persp">
          <div className="zf-tilt" ref={tilt}>
            <div className="zf-sway">
              {/* Act 1: a stack of assessment sheets flies in, mistakes are found and fixed */}
              <div className="zf-world" aria-hidden>
                <div className="zf-sheet zf-s3" />
                <div className="zf-sheet zf-s2" />
                <div className="zf-sheet zf-s1">
                  <div className="zf-bar3"><i /><i /><i /><b>Find The Mistakes</b></div>
                  <p className="zf-copy">
                    Please send the{" "}
                    <span className="zf-fix">
                      <u className="zf-bad">recieved</u>
                      <u className="zf-good">received</u>
                    </span>{" "}
                    invoices to the finance team by{" "}
                    <span className="zf-fix zf-fix2">
                      <u className="zf-bad">fryday</u>
                      <u className="zf-good">Friday</u>
                    </span>
                    .
                  </p>
                  <div className="zf-pills"><span>Spelling</span><span>Grammar</span><span>Format</span></div>
                  <div className="zf-scan" />
                </div>
                <div className="zf-chip zf-c1"><i />Webcam Proctoring</div>
                <div className="zf-chip zf-c2"><i />Automated Scoring</div>
                <div className="zf-chip zf-c3"><i />Targeted Learning</div>
              </div>

              {/* Act 2: the brand, built from real depth */}
              <div className="zf-brand">
                <div className="zf-coin" aria-hidden>
                  <div className="zf-face zf-front">Z</div>
                  <div className="zf-face zf-back">Z</div>
                  <div className="zf-rim" />
                </div>
                <h1 className="zf-word" aria-label="Zorfly">
                  {WORD.map((c, i) => (
                    <span key={i} style={{ animationDelay: `${3 + i * 0.08}s` }} aria-hidden>
                      {c}
                    </span>
                  ))}
                </h1>
                <p className="zf-tag">Find The Mistakes. Hire The Best.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="zf-meter" aria-hidden>
          <div className="zf-bar"><i /></div>
        </div>
      </div>

      <button type="button" className="zf-skip" onClick={() => setPhase("done")}>
        Skip Intro
      </button>
    </div>
  );
}

const CSS = `
.intro-seen .zf-intro{display:none}
.intro-lock,.intro-lock body{overflow:hidden}
.zf-intro{position:fixed;inset:0;z-index:200;display:grid;place-items:center;color:#e8fbf7;overflow:hidden}
.zf-curtain{position:absolute;left:0;right:0;height:50.5%;background:radial-gradient(120% 140% at 50% 50%,#0b1d1f,#050d0e);transition:transform .95s cubic-bezier(.76,0,.24,1)}
.zf-top{top:0}.zf-bot{bottom:0}
.zf-out .zf-top{transform:translateY(-101%)}
.zf-out .zf-bot{transform:translateY(101%)}
.zf-seam{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,transparent,#a3ede0,transparent);box-shadow:0 0 24px 4px rgba(60,197,176,.7);opacity:0}
.zf-out .zf-seam{animation:zf-seam .95s ease both}
.zf-out .zf-stage{opacity:0;transform:scale(1.1);filter:blur(6px);transition:opacity .5s ease,transform .95s ease,filter .6s ease}
.zf-stage{position:relative;display:grid;place-items:center;width:100%;height:100%;text-align:center}
.zf-stage>*{grid-area:1/1}

.zf-aurora{position:absolute;inset:0;overflow:hidden}
.zf-aurora i{position:absolute;width:60vmax;height:60vmax;border-radius:50%;filter:blur(70px);opacity:.5;animation:zf-drift 9s ease-in-out infinite alternate}
.zf-aurora i:nth-child(1){left:-15vmax;top:-20vmax;background:radial-gradient(closest-side,rgba(38,178,158,.55),transparent)}
.zf-aurora i:nth-child(2){right:-20vmax;bottom:-25vmax;background:radial-gradient(closest-side,rgba(23,120,140,.5),transparent);animation-delay:-3s}
.zf-aurora i:nth-child(3){left:30%;top:35%;width:34vmax;height:34vmax;background:radial-gradient(closest-side,rgba(163,237,224,.22),transparent);animation-delay:-6s}

/* perspective floor grid that streams toward the viewer */
.zf-floor{position:absolute;left:-50%;right:-50%;bottom:-8%;height:62%;transform:perspective(520px) rotateX(64deg);transform-origin:50% 100%;background-image:linear-gradient(rgba(163,237,224,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(163,237,224,.22) 1px,transparent 1px);background-size:64px 64px;animation:zf-flow 1.6s linear infinite;mask-image:linear-gradient(to top,#000 10%,transparent 85%);-webkit-mask-image:linear-gradient(to top,#000 10%,transparent 85%)}

.zf-persp{position:relative;perspective:1300px;perspective-origin:50% 45%;width:100%;height:100%;display:grid;place-items:center}
.zf-tilt{--rx:0deg;--ry:0deg;transform-style:preserve-3d;transform:rotateX(var(--rx)) rotateY(var(--ry));transition:transform .25s ease-out;display:grid;place-items:center}
.zf-sway{transform-style:preserve-3d;display:grid;place-items:center;animation:zf-sway 6s ease-in-out infinite alternate}
.zf-sway>*{grid-area:1/1}
.zf-world{position:relative;width:min(340px,78vw);height:230px;transform-style:preserve-3d;animation:zf-world 4.8s cubic-bezier(.5,0,.2,1) both}

.zf-sheet{position:absolute;inset:0;border-radius:16px;border:1px solid rgba(163,237,224,.28);background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.03));backdrop-filter:blur(6px);box-shadow:0 40px 90px -25px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.18);transform-style:preserve-3d;animation:zf-fly 1.1s cubic-bezier(.2,.8,.2,1) both}
.zf-s3{--z:-150px;--x:34px;--y:-26px;background:linear-gradient(150deg,rgba(38,178,158,.28),rgba(38,178,158,.04));animation-delay:.05s}
.zf-s2{--z:-75px;--x:17px;--y:-13px;background:linear-gradient(150deg,rgba(38,178,158,.2),rgba(255,255,255,.03));animation-delay:.18s}
.zf-s1{--z:0px;--x:0px;--y:0px;padding:16px 18px;text-align:left;background:linear-gradient(150deg,rgba(255,255,255,.96),rgba(228,247,243,.9));color:#0b1a1b;animation-delay:.3s;overflow:hidden}
@keyframes zf-fly{from{opacity:0;transform:translate3d(calc(var(--x) * 6),calc(var(--y) * 6),-1200px) rotateY(40deg)}to{opacity:1;transform:translate3d(var(--x),var(--y),var(--z))}}

.zf-bar3{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;margin-bottom:14px}
.zf-bar3 i{width:8px;height:8px;border-radius:50%;background:#c3d4d2}
.zf-bar3 b{margin-left:6px;font-weight:700;color:#0f3f3b}
.zf-copy{font-size:15px;line-height:2;margin:0;color:#1f3335}
.zf-fix{position:relative;display:inline-block;vertical-align:baseline}
.zf-fix u{text-decoration:none;padding:1px 6px;border-radius:6px;display:inline-block}
.zf-bad{background:rgba(255,107,107,.22);color:#b42323;box-shadow:inset 0 -2px #ff6b6b;opacity:0;animation:zf-bad 3s .9s both}
.zf-good{position:absolute;left:0;top:0;background:rgba(38,178,158,.2);color:#0f6f62;box-shadow:inset 0 -2px #26b29e;opacity:0;animation:zf-good 3s .9s both}
.zf-fix2 .zf-bad,.zf-fix2 .zf-good{animation-delay:1.25s}
@keyframes zf-bad{0%{opacity:0;transform:scale(1.3)}12%,48%{opacity:1;transform:none}60%,100%{opacity:0;transform:translateY(-6px)}}
@keyframes zf-good{0%,50%{opacity:0;transform:translateY(6px)}64%,100%{opacity:1;transform:none}}
.zf-pills{display:flex;gap:6px;margin-top:12px}
.zf-pills span{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:#d8f3ee;color:#17736a}
.zf-scan{position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,transparent,#26b29e,transparent);box-shadow:0 0 18px 3px rgba(38,178,158,.7);animation:zf-scan 1.4s .7s cubic-bezier(.5,0,.5,1) both}
@keyframes zf-scan{0%{top:0;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:calc(100% - 2px);opacity:0}}

.zf-chip{position:absolute;display:flex;align-items:center;gap:7px;padding:8px 12px;border-radius:12px;font-size:12px;font-weight:700;color:#0b1a1b;background:rgba(255,255,255,.95);box-shadow:0 18px 40px -12px rgba(0,0,0,.55);white-space:nowrap;opacity:0;animation:zf-chip .9s cubic-bezier(.2,.8,.2,1) both,zf-bob 3s ease-in-out infinite alternate}
.zf-chip i{width:8px;height:8px;border-radius:50%;background:#26b29e;box-shadow:0 0 8px #26b29e}
.zf-c1{right:-34px;top:-14px;transform:translateZ(120px);animation-delay:1s,1s}
.zf-c2{left:-30px;bottom:34px;transform:translateZ(150px);animation-delay:1.2s,1.2s}
.zf-c3{right:-18px;bottom:-22px;transform:translateZ(90px);animation-delay:1.4s,1.4s}
@keyframes zf-chip{from{opacity:0;margin-top:20px}to{opacity:1;margin-top:0}}
@keyframes zf-bob{to{translate:0 -8px}}

/* the sheets recede into the distance as the brand arrives */
@keyframes zf-world{0%,48%{transform:none;opacity:1}68%,100%{transform:translate3d(0,0,-700px) rotateY(-50deg) scale(.8);opacity:0}}

.zf-brand{display:flex;flex-direction:column;align-items:center;transform-style:preserve-3d;opacity:0;animation:zf-brand 4.8s both}
@keyframes zf-brand{0%,50%{opacity:0}58%,100%{opacity:1}}

/* a real 3D coin: front, back and a stack of rim slices */
.zf-coin{position:relative;width:112px;height:112px;transform-style:preserve-3d;animation:zf-coin 1.1s 2.3s cubic-bezier(.2,.7,.2,1) both,zf-coinspin 6s 3.4s linear infinite}
.zf-face,.zf-rim{position:absolute;inset:0;border-radius:50%}
.zf-face{display:grid;place-items:center;font:800 62px/1 var(--font-manrope),system-ui,sans-serif;color:#052a26;background:radial-gradient(circle at 30% 25%,#e6fffa,#3cc5b0 55%,#17736a);border:3px solid #a3ede0;box-shadow:inset 0 0 18px rgba(255,255,255,.5),0 0 44px rgba(60,197,176,.6);backface-visibility:hidden}
.zf-front{transform:translateZ(9px)}
.zf-back{transform:rotateY(180deg) translateZ(9px)}
.zf-rim{background:linear-gradient(90deg,#0f6f62,#6fdcca,#0f6f62);transform:translateZ(0);box-shadow:0 0 0 9px #17736a;filter:brightness(.9);inset:2px}
@keyframes zf-coin{from{opacity:0;transform:translate3d(0,40px,-500px) rotateX(70deg) rotateY(-360deg) scale(.4)}to{opacity:1;transform:none}}
@keyframes zf-coinspin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}

.zf-word{position:relative;margin-top:30px;display:flex;perspective:600px;font-family:var(--font-manrope),system-ui,sans-serif;font-weight:800;font-size:clamp(44px,10vw,84px);letter-spacing:.04em;line-height:1}
.zf-word span{display:inline-block;color:#e6fffa;opacity:0;transform-origin:50% 100%;transform:rotateX(-100deg) translateZ(-80px);text-shadow:1px 1px 0 #3cc5b0,2px 2px 0 #2aa592,3px 3px 0 #228f7f,4px 4px 0 #1b8f80,5px 5px 0 #17736a,6px 6px 0 #145b55,7px 7px 0 #0f3f3b,9px 14px 24px rgba(0,0,0,.55),0 0 38px rgba(60,197,176,.45);animation:zf-flip .85s cubic-bezier(.2,.9,.2,1) forwards}
@keyframes zf-flip{60%{opacity:1}to{opacity:1;transform:none}}
.zf-tag{margin-top:22px;font-size:clamp(12px,3.2vw,15px);font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:#a3ede0;opacity:0;animation:zf-fade .9s 3.7s ease forwards}

.zf-meter{align-self:end;margin-bottom:8vh;display:flex;justify-content:center}
.zf-bar{position:relative;width:min(220px,50vw);height:2px;border-radius:2px;background:rgba(163,237,224,.15);overflow:hidden}
.zf-bar i{position:absolute;inset:0;background:linear-gradient(90deg,#26b29e,#d6fff7);transform-origin:left;transform:scaleX(0);animation:zf-load 4.4s .2s cubic-bezier(.4,0,.2,1) forwards}

.zf-skip{position:absolute;right:20px;bottom:20px;z-index:3;padding:8px 14px;border-radius:999px;border:1px solid rgba(163,237,224,.3);background:rgba(7,17,18,.5);color:#cdf5ed;font-size:13px;font-weight:600;cursor:pointer;backdrop-filter:blur(6px);transition:background .2s,border-color .2s}
.zf-skip:hover{background:rgba(38,178,158,.25);border-color:#3cc5b0}
.zf-skip:focus-visible{outline:2px solid #a3ede0;outline-offset:2px}

@keyframes zf-sway{from{transform:rotateY(-8deg) rotateX(3deg)}to{transform:rotateY(8deg) rotateX(-3deg)}}
@keyframes zf-flow{to{background-position:0 64px}}
@keyframes zf-fade{to{opacity:1}}
@keyframes zf-load{to{transform:scaleX(1)}}
@keyframes zf-drift{to{transform:translate(6vmax,4vmax) scale(1.15)}}
@keyframes zf-seam{0%{opacity:0;transform:scaleX(.2)}30%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1)}}
@media (max-width:520px){.zf-chip{font-size:11px;padding:6px 9px}.zf-c1{right:-8px}.zf-c2{left:-8px}.zf-c3{right:-4px}.zf-copy{font-size:13.5px}}
@media (prefers-reduced-motion:reduce){
  .zf-intro *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}
  .zf-world,.zf-floor{display:none}
  .zf-brand{opacity:1;animation:none}
  .zf-curtain,.zf-out .zf-stage{transition-duration:.01s}
}
`;
