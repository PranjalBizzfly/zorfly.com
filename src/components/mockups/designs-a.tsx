import type { ReactElement } from "react";
import { Avatar, BOX, Bar, Check, Ctx, Fill, Frame, HEAD, LINE, Label, MUTED, Pill, Spark } from "./ui";

type D = (c: Ctx) => ReactElement;

const letters = "ABCDEFGH";
const mark = (cls: string, s: string) => <mark className={`rounded px-1 ${cls}`}>{s}</mark>;
const RED = "bg-rose-200 text-rose-900 dark:bg-rose-500/30 dark:text-rose-100";
const AMB = "bg-amber-200 text-amber-900 dark:bg-amber-400/30 dark:text-amber-100";
const SKY = "bg-sky-200 text-sky-900 dark:bg-sky-400/30 dark:text-sky-100";

export const builder: D = (c) => (
  <Frame tab={`${c.title} / Test Builder`} c={c} chip={`${c.n(1, 8, 25)} Questions Added`}>
    <div className="grid h-full grid-cols-[1fr_96px] gap-3 sm:grid-cols-[1fr_130px]">
      <div className={`${BOX} p-3`}>
        <Label>Question {c.n(2, 1, 9)}</Label>
        <p className={`mt-1 text-xs font-semibold ${HEAD}`}>{c.tx(0)}: Which Option Is Correct?</p>
        <div className="mt-3 space-y-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 ${i === c.r(3, 4) ? `border-transparent ${c.a.soft}` : "border-slate-200 dark:border-white/10"}`}>
              <span className="font-bold">{letters[i]}</span><Bar w={40 + c.r(i + 4, 45)} />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label>Test Settings</Label>
        {[c.tx(1), c.tx(2), c.tx(3)].map((s, i) => (
          <div key={i} className="flex items-center justify-between gap-1 rounded-md border border-slate-200 px-2 py-1.5 dark:border-white/10">
            <span className="truncate">{s}</span><span className={`h-3 w-6 shrink-0 rounded-full ${i === 1 ? LINE : c.a.solid}`} />
          </div>
        ))}
        <div className={`rounded-md px-2 py-1.5 text-center font-semibold text-white ${c.a.solid}`}>Publish Test</div>
      </div>
    </div>
  </Frame>
);

export const scorecard: D = (c) => {
  const score = c.n(1, 62, 97);
  return (
    <Frame tab={`${c.title} / Results`} c={c} chip="Auto Scored">
      <div className="flex gap-3">
        <div className={`${BOX} flex w-28 shrink-0 flex-col items-center justify-center py-3`}>
          <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-slate-200 dark:stroke-white/10" />
            <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${score * 0.94} 100`} className={c.a.stroke} />
          </svg>
          <p className={`-mt-12 mb-8 text-lg font-bold ${HEAD}`}>{score}%</p>
          <Pill cls={c.a.soft}>Passed</Pill>
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <Label>Score By Topic</Label>
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <div className="mb-1 flex justify-between"><span className="truncate">{c.tx(i)}</span><span className="font-semibold">{c.n(i + 5, 50, 100)}%</span></div>
              <Fill w={c.n(i + 5, 50, 100)} c={c} />
            </div>
          ))}
        </div>
      </div>
      <div className={`${BOX} mt-3 flex items-center justify-between p-2.5`}><span>Review Answers</span><span className={c.a.text}>View Details →</span></div>
    </Frame>
  );
};

const docFrame = (c: Ctx, kind: string, body: ReactElement, chip: string) => (
  <Frame tab={`${c.title} / ${kind}`} c={c} chip={chip}>
    <div className="mb-2.5 flex items-center gap-3">
      <Label>Question {c.n(6, 1, 4)} Of 5</Label>
      <div className="flex-1"><Fill w={c.n(7, 30, 75)} c={c} h="h-1.5" /></div>
      <span className={MUTED}>{c.n(8, 2, 9)}:{String(c.n(9, 10, 59))} Left</span>
    </div>
    <div className={`${BOX} p-3 text-xs leading-6 sm:text-[13px] sm:leading-7`}>{body}</div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      <Pill cls={RED}>Spelling</Pill><Pill cls={AMB}>Grammar</Pill><Pill cls={SKY}>Formatting</Pill>
      <span className={`ml-auto ${MUTED}`}>{c.n(1, 2, 5)} Of 5 Found</span>
    </div>
    <div className="mt-3 flex items-center justify-between">
      <span className={MUTED}>Click A Mistake To Mark It</span>
      <span className={`rounded-md px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>Submit Answer</span>
    </div>
  </Frame>
);
export const docGrammar: D = (c) =>
  docFrame(c, "Grammar Check", <p>Please review <i>{c.tx(1)}</i> before the meeting. {mark(AMB, "Their is")} a change to the plan and {mark(AMB, "we was")} not told. {mark(AMB, "Me and him")} will send an update to the team on Monday.</p>, "Grammar Flagged");
export const docSpelling: D = (c) =>
  docFrame(c, "Spelling Check", <p>We {mark(RED, "recieved")} the {mark(RED, "invoce")} for <i>{c.tx(1)}</i> on {mark(RED, "wensday")}. The {mark(RED, "accomodation")} was booked and the {mark(RED, "adress")} was confirmed. Please {mark(RED, "seperate")} the {mark(RED, "definately")} urgent items from the rest.</p>, "Spelling Flagged");
export const docFormat: D = (c) =>
  docFrame(c, "Formatting Check", <p><b>{c.tx(1)}</b><br />Total:{mark(SKY, "  $ 1200")} due {mark(SKY, "1st of march")}. {mark(SKY, "Heading In Wrong Size")} <br />Dates must match the {mark(SKY, "TEMPLATE style")}, with a single space after each full stop.{mark(SKY, "  ")}</p>, "Format Flagged");

export const image: D = (c) => (
  <Frame tab={`${c.title} / Image Faults`} c={c} chip={`${c.n(1, 2, 6)} Faults To Find`}>
    <div className="relative h-full overflow-hidden rounded-xl bg-linear-to-br from-slate-200 to-slate-300 dark:from-white/10 dark:to-white/5">
      <div className={`absolute left-4 top-4 h-16 w-28 rounded-lg ${c.a.solid} opacity-70`} />
      <div className="absolute bottom-6 left-10 h-20 w-24 rounded-full bg-white/60 dark:bg-white/20" />
      <div className="absolute right-6 top-8 h-24 w-20 rounded-lg bg-slate-400/50" />
      {[0, 1, 2].map((i) => (
        <span key={i} className="absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-rose-500 bg-rose-500/20 text-[11px] font-bold text-rose-600" style={{ left: `${12 + c.r(i + 7, 70)}%`, top: `${10 + c.r(i + 9, 60)}%` }}>{i + 1}</span>
      ))}
      <div className="absolute bottom-2 left-2 right-2 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="truncate rounded-md bg-white/85 px-2 py-1 text-slate-700">{c.tx(i)}</span>)}</div>
    </div>
  </Frame>
);

export const video: D = (c) => (
  <Frame tab={`${c.title} / Video Faults`} c={c} chip="Fault Marked">
    <div className="relative flex h-[62%] items-center justify-center rounded-xl bg-slate-900">
      <span className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${c.a.solid}`}>▶</span>
      <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-white">0:{String(c.n(1, 10, 59)).padStart(2, "0")} / 1:30</span>
    </div>
    <div className="relative mt-4 h-2 rounded-full bg-slate-200 dark:bg-white/10">
      <div className={`h-2 rounded-full ${c.a.solid}`} style={{ width: `${c.n(2, 25, 65)}%` }} />
      {[0, 1, 2].map((i) => <span key={i} className="absolute -top-1 h-4 w-1 rounded bg-rose-500" style={{ left: `${10 + c.r(i + 3, 80)}%` }} />)}
    </div>
    <div className="mt-3 space-y-1.5">{[0, 1].map((i) => <div key={i} className={`${BOX} flex items-center gap-2 px-2 py-1.5`}><Pill cls={RED}>0:{String(10 + i * 17).padStart(2, "0")}</Pill><span className="truncate">{c.tx(i)}</span></div>)}</div>
  </Frame>
);

export const spotdiff: D = (c) => (
  <Frame tab={`${c.title} / Spot The Difference`} c={c} chip={`${c.n(1, 1, 4)} Of 5 Found`}>
    <div className="grid h-full grid-cols-2 gap-3">
      {["Original", "Copy"].map((t, k) => (
        <div key={t} className={`${BOX} p-2.5`}>
          <Label>{t}</Label>
          <div className="mt-2 space-y-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`h-3 rounded ${k === 1 && i % 3 === c.r(2, 3) ? "bg-rose-300 ring-2 ring-rose-500 dark:bg-rose-500/40" : LINE}`} style={{ width: `${55 + c.r(i + 4, 40)}%` }} />
            ))}
            <div className={`mt-3 h-12 rounded-md ${k === 1 ? c.a.soft : LINE}`} />
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

export const proctor: D = (c) => (
  <Frame tab={`${c.title} / Live Proctoring`} c={c} chip="Webcam On">
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: 6 }).map((_, i) => {
        const flag = i === c.r(1, 6);
        return (
          <div key={i} className={`relative aspect-[4/3] rounded-lg bg-linear-to-br from-slate-300 to-slate-400 dark:from-white/15 dark:to-white/5 ${flag ? "ring-2 ring-rose-500" : ""}`}>
            <span className="absolute left-1/2 top-[28%] h-5 w-5 -translate-x-1/2 rounded-full bg-white/70" />
            <span className="absolute bottom-0 left-1/2 h-5 w-9 -translate-x-1/2 rounded-t-full bg-white/60" />
            <span className={`absolute bottom-1 left-1 rounded px-1 text-[11px] font-semibold ${flag ? "bg-rose-600 text-white" : "bg-black/50 text-white"}`}>{flag ? "Flagged" : `Test Taker ${i + 1}`}</span>
          </div>
        );
      })}
    </div>
    <div className={`${BOX} mt-3 flex items-center justify-between p-2`}><span className="truncate">{c.tx(2)}</span><Pill cls={RED}>Review</Pill></div>
  </Frame>
);

export const anticheat: D = (c) => (
  <Frame tab={`${c.title} / Event Log`} c={c} chip="Controls Active">
    <Label>Session Events</Label>
    <div className="mt-2 space-y-1.5">
      {[["Tab Switch", RED], ["Face Not Found", AMB], ["Copy Blocked", SKY], ["Full Screen Exit", RED], ["Second Screen Check", AMB]].map(([t, cl], i) => (
        <div key={i} className={`${BOX} flex items-center gap-2 px-2 py-1.5`}>
          <Pill cls={cl}>{`0${c.n(i, 1, 9)}:${String(c.n(i + 9, 10, 59))}`}</Pill><span className="flex-1 truncate">{t}</span><span className={MUTED}>Logged</span>
        </div>
      ))}
    </div>
    <div className="mt-3 flex gap-2">{[c.tx(1), c.tx(2)].map((s) => <span key={s} className={`truncate rounded-full px-2.5 py-1 font-semibold ${c.a.soft}`}>{s}</span>)}</div>
  </Frame>
);

export const qbank: D = (c) => (
  <Frame tab={`${c.title} / Question Bank`} c={c} chip={`${c.n(1, 40, 400)} Questions`}>
    <div className={`${BOX} mb-2 flex items-center gap-2 px-2 py-1.5 ${MUTED}`}>⌕ Search Questions</div>
    <div className="grid grid-cols-[1fr_58px_52px] gap-x-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase dark:border-white/10"><span>Question</span><span>Type</span><span>Level</span></div>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="grid grid-cols-[1fr_58px_52px] items-center gap-x-2 border-b border-slate-100 py-1.5 dark:border-white/5">
        <span className="truncate">{c.tx(i)}</span><Pill cls={c.a.soft}>{["Choice", "Image", "Video"][c.r(i, 3)]}</Pill><span className={MUTED}>{["Easy", "Medium", "Hard"][c.r(i + 3, 3)]}</span>
      </div>
    ))}
  </Frame>
);

export const learningpath: D = (c) => (
  <Frame tab={`${c.title} / Learning Path`} c={c} chip="On Track">
    <div className="relative ml-3 space-y-3 border-l-2 border-slate-200 pl-5 dark:border-white/10">
      {[0, 1, 2, 3].map((i) => {
        const done = i < c.n(1, 1, 3);
        return (
          <div key={i} className="relative">
            <span className={`absolute -left-[29px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[11px] font-bold ${done ? `${c.a.solid} text-white` : `bg-white ring-2 ring-slate-300 dark:bg-[#0e1c1d] dark:ring-white/20`}`}>{done ? "✓" : ""}</span>
            <div className={`${BOX} p-2`}><p className={`truncate font-semibold ${HEAD}`}>{c.tx(i)}</p><div className="mt-1.5"><Fill w={done ? 100 : c.n(i + 3, 0, 40)} c={c} h="h-1.5" /></div></div>
          </div>
        );
      })}
    </div>
  </Frame>
);

export const quiz: D = (c) => (
  <Frame tab={`${c.title} / Practice Mode`} c={c} chip="Instant Feedback">
    <div className="flex items-center justify-between"><Label>Question {c.n(1, 2, 9)} Of 10</Label><Pill cls={c.a.soft}>Practice</Pill></div>
    <Fill w={c.n(1, 20, 90)} c={c} h="h-1.5" />
    <p className={`mt-3 text-sm font-semibold ${HEAD}`}>{c.tx(0)}: Pick The Best Answer</p>
    <div className="mt-3 space-y-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${i === 1 ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15" : "border-slate-200 dark:border-white/10"}`}>
          <span className="font-bold">{letters[i]}</span><Bar w={35 + c.r(i + 2, 50)} />{i === 1 && <span className="ml-auto font-bold text-emerald-700 dark:text-emerald-400">✓</span>}
        </div>
      ))}
    </div>
    <div className="mt-3 hidden rounded-lg bg-emerald-50 px-3 sm:block py-2 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200"><span className="font-semibold">Correct.</span> Review the explanation before moving on.</div>
    <div className="mt-3 hidden justify-between sm:flex"><span className={MUTED}>◀ Previous</span><span className={`rounded-md px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>Next Question</span></div>
  </Frame>
);

export const kanban: D = (c) => (
  <Frame tab={`${c.title} / Recruitment Drive`} c={c} chip={`${c.n(1, 12, 90)} Candidates`}>
    <div className="grid h-full grid-cols-3 gap-2">
      {["Invited", "Testing", "Ranked"].map((col, k) => (
        <div key={col} className={`${BOX} p-1.5`}>
          <p className="mb-1.5 flex justify-between font-semibold"><span>{col}</span><span className={MUTED}>{c.n(k, 2, 9)}</span></p>
          {Array.from({ length: 3 - (k === 2 ? 1 : 0) }).map((_, i) => (
            <div key={i} className="mb-1.5 rounded-md bg-white p-1.5 shadow-sm dark:bg-white/10">
              <div className="flex items-center gap-1"><Avatar l={letters[(i + k * 2) % 8]} c={c} i={i + k} /><Bar w={55} /></div>
              <div className="mt-1.5"><Bar w={30 + c.r(i + k * 3, 50)} cls={k === 2 ? c.a.solid : ""} /></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  </Frame>
);

export const leaderboard: D = (c) => (
  <Frame tab={`${c.title} / Ranked Results`} c={c} chip="Top Match">
    <Label>Candidate Ranking</Label>
    <div className="mt-2 space-y-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i === 0 ? c.a.soft : BOX}`}>
          <span className="w-4 font-bold">{i + 1}</span><Avatar l={letters[(i + c.r(1, 3)) % 8]} c={c} i={i} /><span className="flex-1 truncate">Candidate {letters[(i + c.r(1, 3)) % 8]}</span>
          <div className="w-16"><Fill w={96 - i * c.n(2, 6, 13)} c={c} h="h-1.5" /></div><span className="w-8 text-right font-semibold">{96 - i * c.n(2, 6, 13)}</span>
        </div>
      ))}
    </div>
  </Frame>
);

export const portal: D = (c) => (
  <Frame tab={`${c.title} / Candidate Portal`} c={c} chip="Invite Only">
    <div className={`rounded-xl bg-linear-to-br ${c.a.grad} p-3 text-white`}>
      <p className="text-[11px] font-semibold uppercase opacity-80">Welcome</p>
      <p className="mt-0.5 text-sm font-bold">{c.tx(0)}</p>
      <div className="mt-2 inline-block rounded-md bg-white px-3 py-1 font-semibold text-slate-800">Start Assessment</div>
    </div>
    <div className="mt-3 space-y-1.5">
      {[1, 2, 3].map((i) => <div key={i} className={`${BOX} flex items-center gap-2 p-2`}><Check on={i === 1} c={c} /><span className="flex-1 truncate">{c.tx(i)}</span><span className={MUTED}>{i === 1 ? "Done" : "To Do"}</span></div>)}
    </div>
  </Frame>
);

export const analytics: D = (c) => {
  const vals = Array.from({ length: 10 }, (_, i) => c.n(i, 20, 90));
  return (
    <Frame tab={`${c.title} / Dashboard`} c={c} chip="Updated Today">
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <div key={i} className={`${BOX} p-2`}><p className={MUTED}>{c.tx(i)}</p><p className={`mt-1 text-base font-bold ${HEAD}`}>{c.n(i + 1, 12, 98)}{i === 1 ? "%" : ""}</p></div>)}
      </div>
      <div className={`${BOX} mt-2 p-2`}><Label>Trend</Label><Spark vals={vals} c={c} h={56} /></div>
      <div className="mt-2 flex h-14 items-end gap-1.5">{vals.slice(0, 8).map((v, i) => <div key={i} className={`flex-1 rounded-t ${i === c.r(4, 8) ? c.a.solid : "bg-slate-200 dark:bg-white/15"}`} style={{ height: `${v}%` }} />)}</div>
    </Frame>
  );
};

export const reportemail: D = (c) => (
  <Frame tab={`${c.title} / Scheduled Email`} c={c} chip="Sent Every Monday">
    <div className={`${BOX} p-3`}>
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/10"><Avatar l="Z" c={c} /><div><p className={`font-semibold ${HEAD}`}>Weekly Report: {c.tx(0)}</p><p className={MUTED}>To: Team Leads</p></div></div>
      <div className="mt-3 space-y-1.5"><Bar w={90} /><Bar w={75} /><Bar w={60} /></div>
      <div className={`mt-3 rounded-lg ${c.a.soft} p-2`}><Spark vals={Array.from({ length: 8 }, (_, i) => c.n(i, 20, 90))} c={c} h={34} /></div>
      <div className={`mt-3 inline-block rounded-md px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>Open Full Report</div>
    </div>
  </Frame>
);

export const certificate: D = (c) => (
  <Frame tab={`${c.title} / Certificate`} c={c} chip="Issued">
    <div className="relative flex h-full flex-col items-center justify-center rounded-xl border-4 border-double border-amber-300 bg-amber-50 p-3 text-center text-slate-700 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-50">
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br ${c.a.grad} text-base font-extrabold text-white`}>Z</span>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest">Certificate Of Completion</p>
      <p className="mt-1 font-serif text-base font-bold">Sample Candidate</p>
      <p className="mt-1 max-w-[80%] truncate">{c.tx(0)}</p>
      <div className="mt-3 flex gap-6"><span className="h-px w-14 self-end bg-slate-400" /><span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-700 text-white">★</span><span className="h-px w-14 self-end bg-slate-400" /></div>
    </div>
  </Frame>
);

export const calendar: D = (c) => {
  const hi = [c.n(1, 3, 9), c.n(2, 12, 18), c.n(3, 20, 27)];
  return (
    <Frame tab={`${c.title} / Schedule`} c={c} chip="Reminder Sent">
      <div className="grid grid-cols-[1.4fr_1fr] gap-3">
        <div className={`${BOX} p-2`}>
          <p className="mb-1.5 font-semibold">Month View</p>
          <div className={`mb-1 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase ${MUTED}`}>{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}</div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => <span key={d} className={`rounded py-0.5 ${hi.includes(d) ? `${c.a.solid} text-white font-bold` : MUTED}`}>{d}</span>)}
          </div>
        </div>
        <div className="space-y-1.5">
          <Label>Upcoming</Label>
          {[0, 1, 2].map((i) => <div key={i} className={`${BOX} p-1.5`}><p className="truncate font-semibold">{c.tx(i)}</p><p className={MUTED}>Day {hi[i]} / {c.n(i + 4, 9, 16)}:00</p></div>)}
        </div>
      </div>
      <div className={`${BOX} mt-3 flex items-center justify-between p-2`}>
        <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${c.a.solid}`} />Automated Reminder: 24 Hours Before</span>
        <span className={`font-semibold ${c.a.text}`}>Edit</span>
      </div>
    </Frame>
  );
};

export const orgchart: D = (c) => (
  <Frame tab={`${c.title} / Org Chart`} c={c} chip="Assigned">
    <div className="flex flex-col items-center">
      <div className={`rounded-lg px-3 py-1.5 font-semibold text-white ${c.a.solid}`}>{c.tx(0)}</div>
      <span className="h-3 w-px bg-slate-300 dark:bg-white/20" />
      <div className="h-px w-3/4 bg-slate-300 dark:bg-white/20" />
      <div className="mt-0 grid w-full grid-cols-3 gap-2 pt-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className={`${BOX} flex flex-col items-center gap-1 p-2`}><Avatar l={letters[i]} c={c} i={i} /><span className="w-full truncate text-center font-semibold">{c.tx(i)}</span><Check on={i !== 2} c={c} />
            <div className="mt-1 w-full space-y-1"><Bar w={70 + c.r(i + 20, 30)} /><Bar w={40 + c.r(i + 30, 40)} /></div>
          </div>
        ))}
      </div>
      <div className={`${BOX} mt-3 flex w-full items-center gap-3 p-2.5`}>
        <span className="shrink-0 font-semibold">Assigned {c.n(11, 8, 14)} Of 15</span>
        <div className="flex-1"><Fill w={c.n(12, 55, 95)} c={c} /></div>
      </div>
    </div>
  </Frame>
);

export const flow: D = (c) => (
  <Frame tab={`${c.title} / How It Works`} c={c} chip={`${c.n(1, 3, 5)} Simple Steps`}>
    <div className="space-y-2">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`${BOX} flex items-center gap-3 p-2.5`} style={{ marginLeft: `${(i % 2) * 14}px` }}>
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-bold text-white ${c.a.solid}`}>{i + 1}</span>
          <div className="min-w-0 flex-1"><p className={`truncate font-semibold ${HEAD}`}>{c.tx(i)}</p><Bar w={50 + c.r(i, 40)} cls="mt-1.5" /></div>
        </div>
      ))}
    </div>
  </Frame>
);

export const quote: D = (c) => (
  <Frame tab={`${c.title} / Story`} c={c} chip="Shared With Permission" tag="Sample">
    <div className={`rounded-xl bg-linear-to-br ${c.a.grad} p-4 text-white`}>
      <p className="text-3xl font-serif leading-none">“</p>
      <div className="space-y-2"><div className="h-2 w-full rounded-full bg-white/70" /><div className="h-2 w-5/6 rounded-full bg-white/70" /><div className="h-2 w-2/3 rounded-full bg-white/70" /></div>
      <div className="mt-4 flex items-center gap-2"><Avatar l="S" c={c} /><span className="font-semibold">Sample Customer</span></div>
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className={`${BOX} p-2`}><p className={`text-sm font-bold ${HEAD}`}>{c.n(i, 10, 90)}</p><p className="truncate text-[11px]">{c.tx(i)}</p></div>)}</div>
  </Frame>
);

export const rating: D = (c) => (
  <Frame tab={`${c.title} / Feedback`} c={c} chip="We Read Every Note">
    <p className={`text-sm font-semibold ${HEAD}`}>How Was Your Experience?</p>
    <div className="mt-2 flex gap-1.5 text-xl">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={i < c.n(1, 3, 5) ? "text-amber-700 dark:text-amber-400" : "text-slate-400 dark:text-white/40"}>★</span>)}</div>
    <div className="mt-3 flex flex-wrap gap-1.5">{[c.tx(1), c.tx(2), c.tx(3)].map((s, i) => <span key={i} className={`rounded-full px-2.5 py-1 font-semibold ${i === 0 ? c.a.soft : LINE}`}>{s}</span>)}</div>
    <div className={`${BOX} mt-3 h-20 p-2`}><Bar w={80} /><Bar w={55} cls="mt-2" /></div>
    <div className={`mt-3 inline-block rounded-md px-4 py-1.5 font-semibold text-white ${c.a.solid}`}>Send Feedback</div>
  </Frame>
);
