import type { ReactElement } from "react";
import { Avatar, BOX, Bar, Check, Ctx, Fill, Frame, HEAD, LINE, Label, MUTED, Pill } from "./ui";

type D = (c: Ctx) => ReactElement;
const letters = "ABCDEFGH";
const OK = "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200";
const WARN = "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200";

export const tenants: D = (c) => (
  <Frame tab={`${c.title} / Companies`} c={c} chip={`${c.n(1, 3, 40)} Workspaces`}>
    <div className="grid grid-cols-[1fr_60px_52px] gap-x-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase dark:border-white/10"><span>Company</span><span>Plan</span><span>Status</span></div>
    {[0, 1, 2, 3, 4].map((i) => (
      <div key={i} className="grid grid-cols-[1fr_60px_52px] items-center gap-x-2 border-b border-slate-100 py-1.5 dark:border-white/5">
        <span className="flex min-w-0 items-center gap-1.5"><Avatar l={letters[i]} c={c} i={i} /><span className="truncate">Company {letters[i]}</span></span>
        <Pill cls={c.a.soft}>{["Custom", "Team", "Plus"][c.r(i, 3)]}</Pill><Pill cls={i === 3 ? WARN : OK}>{i === 3 ? "Paused" : "Active"}</Pill>
      </div>
    ))}
  </Frame>
);

export const invoice: D = (c) => (
  <Frame tab={`${c.title} / Billing`} c={c} chip="Paid">
    <div className={`${BOX} p-3`}>
      <div className="flex justify-between"><p className={`font-bold ${HEAD}`}>Invoice #{c.n(1, 1000, 9999)}</p><Pill cls={OK}>Paid</Pill></div>
      <div className="mt-3 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="flex items-center justify-between gap-2"><span className="truncate">{c.tx(i)}</span><Bar w={20} cls="shrink-0" /></div>)}</div>
      <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 font-semibold dark:border-white/10"><span>Total</span><span className={c.a.text}>Sample Amount</span></div>
    </div>
    <div className="mt-3 flex gap-2"><span className={`rounded-md px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>Download Pdf</span><span className={`rounded-md px-3 py-1.5 font-semibold ${LINE}`}>Send Copy</span></div>
  </Frame>
);

export const auditlog: D = (c) => (
  <Frame tab={`${c.title} / Audit Log`} c={c} chip="Every Change Recorded">
    <div className="space-y-1.5 font-mono text-[11px] sm:text-[11px]">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={`${BOX} flex items-center gap-2 px-2 py-1.5`}>
          <span className={MUTED}>{String(c.n(i, 8, 17)).padStart(2, "0")}:{String(c.n(i + 6, 10, 59))}</span>
          <Pill cls={["bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200", OK, WARN][c.r(i, 3)]}>{["Update", "Create", "Review"][c.r(i, 3)]}</Pill>
          <span className="min-w-0 flex-1 truncate font-sans">{c.tx(i)}</span>
        </div>
      ))}
    </div>
  </Frame>
);

export const matrix: D = (c) => (
  <Frame tab={`${c.title} / Roles`} c={c} chip="Least Access">
    <div className="grid grid-cols-[1fr_repeat(3,44px)] items-center gap-y-1.5 text-center">
      <span />{["View", "Edit", "Admin"].map((h) => <span key={h} className="text-[11px] font-semibold uppercase">{h}</span>)}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="contents">
          <span className="truncate text-left font-medium">{c.tx(i)}</span>
          {[0, 1, 2].map((k) => <span key={k} className="flex justify-center"><Check on={k <= c.r(i + 3, 3) - (i % 2 && k === 2 ? 1 : 0) && c.r(i + 3, 3) >= k} c={c} /></span>)}
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-white/10">
      <span className={MUTED}>Changes Apply To New Sessions</span>
      <span className={`rounded-md px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>Save Roles</span>
    </div>
  </Frame>
);

export const isolation: D = (c) => (
  <Frame tab={`${c.title} / Data Isolation`} c={c} chip="Separate Databases">
    <div className="grid h-full grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className={`${BOX} flex flex-col items-center gap-2 p-2`}>
          <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-base text-white ${c.a.solid}`}>⛁</span>
          <p className="font-semibold">Company {letters[i]}</p>
          <Bar w={80} /><Bar w={60} /><Bar w={70} />
          <span className="mt-auto flex items-center gap-1 text-emerald-700 dark:text-emerald-400"><Check on c={c} /> Locked</span>
        </div>
      ))}
    </div>
  </Frame>
);

export const integrations: D = (c) => (
  <Frame tab={`${c.title} / Connections`} c={c} chip="Connected">
    <div className="relative h-full">
      <div className={`absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-linear-to-br ${c.a.grad} text-xl font-extrabold text-white shadow-lg`}>Z</div>
      {[[12, 12], [72, 8], [8, 66], [74, 68], [40, 2], [42, 80]].map(([x, y], i) => (
        <div key={i} className={`${BOX} absolute flex w-[27%] items-center gap-1 px-1.5 py-1.5`} style={{ left: `${x}%`, top: `${y}%` }}>
          <span className={`h-2 w-2 shrink-0 rounded-full ${i % 3 === 1 ? "bg-amber-400" : "bg-emerald-500"}`} /><span className="truncate">{c.tx(i)}</span>
        </div>
      ))}
    </div>
  </Frame>
);

export const chat: D = (c) => (
  <Frame tab={`${c.title} / Support`} c={c} chip="Ticket Open">
    <div className="space-y-2">
      <div className={`max-w-[75%] rounded-2xl rounded-bl-sm px-3 py-2 ${LINE}`}>Hi, I need help with {c.tx(0)}.</div>
      <div className={`ml-auto max-w-[75%] rounded-2xl rounded-br-sm px-3 py-2 text-white ${c.a.solid}`}>Happy to help. Can you share the details?</div>
      <div className={`max-w-[60%] rounded-2xl rounded-bl-sm px-3 py-2 ${LINE}`}><Bar w={90} /><Bar w={60} cls="mt-1.5" /></div>
      <div className={`${BOX} flex items-center gap-2 p-2`}><Pill cls={c.a.soft}>Servexa</Pill><span className="truncate">{c.tx(1)}</span><Pill cls={OK}>Open</Pill></div>
    </div>
    <div className={`${BOX} mt-3 px-3 py-2 ${MUTED}`}>Type Your Message</div>
  </Frame>
);

export const plans: D = (c) => (
  <Frame tab={`${c.title} / Plans`} c={c} chip="Talk To Us" tag="Sample">
    <div className="grid h-full grid-cols-3 gap-2">
      {["Starter", "Team", "Custom"].map((n, i) => (
        <div key={n} className={`flex flex-col rounded-xl border p-2 ${i === c.r(1, 3) ? `border-transparent bg-linear-to-b ${c.a.grad} text-white` : "border-slate-200 dark:border-white/10"}`}>
          <p className="font-bold">{n}</p><p className="mt-1 text-sm font-bold">Custom</p>
          <div className="mt-2 space-y-1.5">{[0, 1, 2, 3].map((k) => <div key={k} className="flex items-center gap-1"><span>✓</span><span className="truncate">{c.tx(k + i)}</span></div>)}</div>
          <span className={`mt-auto rounded-md px-1 py-1 text-center font-semibold ${i === c.r(1, 3) ? "bg-white text-slate-800" : c.a.soft}`}>Get A Quote</span>
        </div>
      ))}
    </div>
  </Frame>
);

export const faqsearch: D = (c) => (
  <Frame tab={`${c.title} / Help`} c={c} chip="Quick Answers">
    <div className={`${BOX} flex items-center gap-2 px-3 py-2 ${MUTED}`}>⌕ Search For Answers</div>
    <div className="mt-3 space-y-1.5">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`${BOX} p-2`}>
          <div className="flex items-center justify-between"><span className={`truncate font-semibold ${HEAD}`}>{c.tx(i)}?</span><span className={c.a.text}>{i === 0 ? "−" : "+"}</span></div>
          {i === 0 && <div className="mt-2 space-y-1.5"><Bar w={90} /><Bar w={65} /></div>}
        </div>
      ))}
    </div>
  </Frame>
);

export const contact: D = (c) => (
  <Frame tab={`${c.title} / Contact`} c={c} chip="Reply Soon">
    <div className="grid grid-cols-2 gap-2">
      {["Name", "Work Email", "Phone", "Company"].map((l, i) => (
        <div key={l}><p className="mb-1 font-semibold">{l}</p><div className={`${BOX} flex items-center px-2 py-1.5 ${MUTED}`}>{i === 2 ? "+91" : ""}<Bar w={50} cls="ml-1" /></div></div>
      ))}
    </div>
    <p className="mb-1 mt-2 font-semibold">Message</p>
    <div className={`${BOX} h-16 p-2`}><Bar w={85} /><Bar w={60} cls="mt-2" /></div>
    <div className={`mt-3 inline-block rounded-md px-4 py-1.5 font-semibold text-white ${c.a.solid}`}>Send Message</div>
  </Frame>
);

export const legaldoc: D = (c) => (
  <Frame tab={`${c.title} / Policy`} c={c} chip="Plain Words" tag="Sample">
    <div className="grid h-full grid-cols-[88px_1fr] gap-3">
      <div className="space-y-1.5 border-r border-slate-200 pr-2 dark:border-white/10">
        <Label>Contents</Label>{[0, 1, 2, 3, 4].map((i) => <p key={i} className={`truncate ${i === 1 ? `font-bold ${c.a.text}` : MUTED}`}>{i + 1}. {c.tx(i)}</p>)}
      </div>
      <div className="space-y-2">
        <p className={`text-sm font-bold ${HEAD}`}>1. {c.tx(1)}</p>
        {[0, 1, 2].map((k) => <div key={k} className="space-y-1.5"><Bar w={100} /><Bar w={90 - k * 10} /></div>)}
        <p className={`pt-1 text-sm font-bold ${HEAD}`}>2. {c.tx(2)}</p><Bar w={95} /><Bar w={70} />
      </div>
    </div>
  </Frame>
);

export const articlecover: D = (c) => (
  <Frame tab={`${c.title} / Read`} c={c} chip={`${c.n(1, 4, 12)} Min Read`} tag="Sample">
    <div className={`flex h-24 items-end rounded-xl bg-linear-to-br ${c.a.grad} p-3 text-white`}><p className="text-sm font-bold leading-snug">{c.title}</p></div>
    <div className="mt-3 flex items-center gap-2"><Avatar l="Z" c={c} /><span className="font-semibold">Zorfly Team</span><Pill cls={c.a.soft}>Guide</Pill></div>
    <div className="mt-3 space-y-1.5"><Bar w={100} /><Bar w={92} /><Bar w={96} /><Bar w={60} /></div>
    <div className="mt-3 flex gap-1.5">{[1, 2, 3].map((i) => <span key={i} className={`truncate rounded-full px-2 py-0.5 ${LINE}`}>{c.tx(i)}</span>)}</div>
  </Frame>
);

export const ticket: D = (c) => (
  <Frame tab={`${c.title} / Event`} c={c} chip="Save Your Seat" tag="Sample">
    <div className="flex h-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
      <div className={`flex w-[62%] flex-col justify-center bg-linear-to-br ${c.a.grad} p-4 text-white`}>
        <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">Live Session</p>
        <p className="mt-1 text-sm font-bold leading-snug">{c.title}</p>
        <p className="mt-3 opacity-90">Day {c.n(1, 3, 27)} / {c.n(2, 9, 17)}:00</p>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 border-l-2 border-dashed border-slate-300 p-2 dark:border-white/20">
        <div className="grid grid-cols-5 gap-0.5">{Array.from({ length: 25 }).map((_, i) => <span key={i} className={`h-2 w-2 ${c.r(i + 20, 2) ? "bg-slate-800 dark:bg-white" : "bg-transparent"}`} />)}</div>
        <span className={`rounded-md px-2 py-1 font-semibold ${c.a.soft}`}>Register</span>
      </div>
    </div>
  </Frame>
);

export const network: D = (c) => (
  <Frame tab={`${c.title} / Network`} c={c} chip="Grow Together">
    <svg viewBox="0 0 200 130" className="h-[75%] w-full">
      {[[30, 30], [170, 28], [28, 100], [172, 100], [100, 15], [100, 118]].map(([x, y], i) => <line key={i} x1="100" y1="65" x2={x} y2={y} className="stroke-slate-300 dark:stroke-white/20" strokeWidth="1.5" strokeDasharray="3 3" />)}
      {[[30, 30], [170, 28], [28, 100], [172, 100], [100, 15], [100, 118]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" className="fill-slate-200 dark:fill-white/20" />)}
      <circle cx="100" cy="65" r="17" className={`${c.a.stroke} fill-current ${c.a.text}`} strokeWidth="0" />
      <text x="100" y="70" textAnchor="middle" className="fill-white text-[14px] font-bold">Z</text>
    </svg>
    <div className="mt-1 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <span key={i} className={`truncate rounded-md px-2 py-1 text-center font-semibold ${c.a.soft}`}>{c.tx(i)}</span>)}</div>
  </Frame>
);

export const press: D = (c) => (
  <Frame tab={`${c.title} / Newsroom`} c={c} chip="Official">
    <div className="space-y-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className={`${BOX} flex gap-2 p-2`}>
          <div className={`h-12 w-12 shrink-0 rounded-lg bg-linear-to-br ${c.a.grad} ${i === 0 ? "opacity-100" : "opacity-70"}`} />
          <div className="min-w-0 flex-1"><Pill cls={c.a.soft}>{["Announcement", "Update", "Resource"][i]}</Pill><p className={`mt-1 truncate font-semibold ${HEAD}`}>{c.tx(i)}</p><Bar w={70} cls="mt-1.5" /></div>
        </div>
      ))}
    </div>
  </Frame>
);

export const shield: D = (c) => (
  <Frame tab={`${c.title} / Security`} c={c} chip="Protected">
    <div className="flex gap-3">
      <div className={`flex h-20 w-16 shrink-0 items-center justify-center rounded-b-[2rem] rounded-t-lg bg-linear-to-b ${c.a.grad} text-2xl text-white shadow-lg`}>✓</div>
      <div className="min-w-0 flex-1 space-y-2">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex items-center gap-2"><Check on={i !== 4} c={c} /><span className="truncate">{c.tx(i)}</span></div>)}</div>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-2">{["Privacy", "Access", "Backups"].map((t, i) => <div key={t} className={`${BOX} p-2 text-center`}><p className={`font-semibold ${HEAD}`}>{t}</p><div className="mt-1.5"><Fill w={c.n(i, 70, 100)} c={c} h="h-1.5" /></div></div>)}</div>
    <div className={`${BOX} mt-3 flex items-center justify-between p-2.5`}><span className="flex items-center gap-2"><span className={`mk-live h-2 w-2 rounded-full ${c.a.solid}`} />Last Security Review: {c.n(22, 2, 28)} Days Ago</span><span className={`font-semibold ${c.a.text}`}>View Report →</span></div>
  </Frame>
);

export const coupon: D = (c) => (
  <Frame tab={`${c.title} / Offer`} c={c} chip="Ask For Terms" tag="Sample">
    <div className={`relative flex h-full flex-col items-center justify-center rounded-xl bg-linear-to-br ${c.a.grad} p-4 text-center text-white`}>
      <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-white dark:bg-[#0e1c1d]" />
      <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-white dark:bg-[#0e1c1d]" />
      <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">Campaign</p>
      <p className="mt-1 text-lg font-extrabold leading-tight">{c.title}</p>
      <p className="mt-3 rounded-md border-2 border-dashed border-white/70 px-3 py-1 font-mono font-bold tracking-widest">ZORFLY{c.n(1, 10, 99)}</p>
      <p className="mt-3 opacity-90">{c.tx(1)}</p>
    </div>
  </Frame>
);

export const team: D = (c) => (
  <Frame tab={`${c.title} / About`} c={c} chip="Our Story">
    <div className="grid grid-cols-3 gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={`${BOX} flex flex-col items-center gap-1 p-2`}><Avatar l={letters[i]} c={c} i={i} /><p className="w-full truncate text-center font-semibold">{c.tx(i)}</p><Bar w={60} /></div>
      ))}
    </div>
    <div className={`mt-3 rounded-lg p-2 ${c.a.soft}`}><p className="truncate font-semibold">{c.tx(7)}</p></div>
  </Frame>
);

export const sitemap: D = (c) => (
  <Frame tab={`${c.title} / Site Map`} c={c} chip="Find Any Page">
    <div className={`${BOX} mb-3 flex items-center gap-2 px-2.5 py-1.5 ${MUTED}`}>
      <span>⌕</span><span>Search Pages…</span><span className="ml-auto rounded border border-slate-300 px-1 text-[11px] dark:border-white/20">/</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      {[0, 1].map((k) => (
        <div key={k} className="space-y-1.5">
          <div className={`rounded-md px-2 py-1 font-semibold text-white ${c.a.solid}`}>{c.tx(k)}</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className="ml-3 flex items-center gap-1.5 border-l-2 border-slate-200 pl-2 dark:border-white/15"><span className="truncate">{c.tx(i + k * 4 + 2)}</span></div>)}
        </div>
      ))}
    </div>
  </Frame>
);

export const esg: D = (c) => (
  <Frame tab={`${c.title} / Responsibility`} c={c} chip="Our Approach">
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 36 36" className="h-24 w-24 shrink-0 -rotate-90">
        {[[15, 70, "stroke-emerald-500"], [10.5, 55, "stroke-sky-500"], [6, 85, "stroke-amber-500"]].map(([r, v, cl], i) => (
          <g key={i}><circle cx="18" cy="18" r={r as number} fill="none" strokeWidth="2.6" className="stroke-slate-200 dark:stroke-white/10" /><circle cx="18" cy="18" r={r as number} fill="none" strokeWidth="2.6" strokeLinecap="round" strokeDasharray={`${((v as number) * 2 * Math.PI * (r as number)) / 100} 200`} className={cl as string} /></g>
        ))}
      </svg>
      <div className="min-w-0 flex-1 space-y-2">{["Environment", "Social", "Governance"].map((t, i) => <div key={t} className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${["bg-emerald-500", "bg-sky-500", "bg-amber-500"][i]}`} /><span className="font-semibold">{t}</span></div>)}</div>
    </div>
    <div className="mt-4 space-y-1.5">{[1, 2, 3].map((i) => <div key={i} className={`${BOX} flex items-center gap-2 p-2`}><Check on c={c} /><span className="truncate">{c.tx(i)}</span></div>)}</div>
  </Frame>
);

export const map: D = (c) => (
  <Frame tab={`${c.title} / Locations`} c={c} chip="Visit Or Call">
    <div className="relative h-full overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5">
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(100,116,139,.25) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
      {[0, 1, 2].map((i) => <span key={i} className={`absolute flex h-6 w-6 items-center justify-center rounded-full rounded-bl-none text-white shadow-lg ${c.a.solid}`} style={{ left: `${15 + c.r(i + 1, 65)}%`, top: `${12 + c.r(i + 4, 45)}%`, transform: "rotate(-45deg)" }}><span className="rotate-45 text-[11px] font-bold">{i + 1}</span></span>)}
      <div className="absolute inset-x-2 bottom-2 rounded-lg bg-white/90 p-2 text-slate-700 dark:bg-[#0e1c1d]/90 dark:text-slate-200"><p className="truncate font-semibold">{c.tx(0)}</p><Bar w={55} cls="mt-1.5" /></div>
    </div>
  </Frame>
);

export const jobcard: D = (c) => (
  <Frame tab={`${c.title} / Careers`} c={c} chip="Join Us" tag="Sample">
    <div className="space-y-2">
      <div className="flex items-center justify-between"><Label>{c.n(21, 3, 9)} Open Roles</Label><span className={MUTED}>Filter: All Teams ▾</span></div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`${BOX} ${i === 3 ? "hidden sm:flex" : "flex"} items-center gap-2 p-2.5`}>
          <Avatar l={letters[i]} c={c} i={i} /><div className="min-w-0 flex-1"><p className={`truncate font-semibold ${HEAD}`}>{c.tx(i)}</p><p className={MUTED}>{["Remote", "Hybrid", "On Site"][c.r(i, 3)]} / Full Time</p></div>
          <span className={`rounded-md px-2 py-1 font-semibold ${c.a.soft}`}>Apply</span>
        </div>
      ))}
    </div>
  </Frame>
);
