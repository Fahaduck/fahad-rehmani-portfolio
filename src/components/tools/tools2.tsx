"use client";
import { useEffect, useMemo, useState } from "react";
import { ToolShell, Copy, inp, lbl, money } from "./tools";

const btn = "inline-flex min-h-[48px] items-center justify-center bg-ink px-5 py-3 font-extrabold text-bone hover:bg-orange hover:text-white";
const btn2 = "inline-flex min-h-[48px] items-center justify-center border-2 border-ink px-5 py-3 font-extrabold hover:bg-ink hover:text-bone";
const row = "border-b border-line py-5";
const daysUntil = (d: string) => Math.ceil((new Date(d + "T12:00:00").getTime() - Date.now()) / 86400000);

type Contract = { name: string; end: string; value: number; notice: number };
export function ContractRenewal() {
  const [items, setItems] = useState<Contract[]>([]);
  const [name, setName] = useState(""); const [end, setEnd] = useState(""); const [value, setValue] = useState(12000); const [notice, setNotice] = useState(60);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("nexflow-contracts") || "[]")); } catch {} }, []);
  const save = (next: Contract[]) => { setItems(next); localStorage.setItem("nexflow-contracts", JSON.stringify(next)); };
  const sorted = [...items].sort((a, b) => a.end.localeCompare(b.end));
  const csv = "Contract,End date,Annual value,Notice days,Notice deadline\n" + sorted.map(c => [c.name, c.end, c.value, c.notice, new Date(new Date(c.end).getTime() - c.notice * 86400000).toISOString().slice(0, 10)].map(x => `"${String(x).replaceAll('"', '""')}"`).join(",")).join("\n");
  return <ToolShell title="Contract renewal tracker" intro="Renewals and notice deadlines slip because they live in inboxes. Add each contract once, see what needs action, export the list. Saved only in this browser."
    faq={[["Where is my contract data stored?", "In this browser local storage on your device. Nothing is sent to a server. Export CSV before changing devices or clearing browser data."],
    ["What is the notice deadline?", "The last date to give notice before renewal, worked out from the end date minus your notice days."],
    ["Can alerts be automated?", "Yes. A proper system watches dates daily and alerts the owner before the notice window closes."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Contract or supplier</label><input className={inp} value={name} onChange={e => setName(e.target.value)} placeholder="Office lease" /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className={lbl}>End date</label><input type="date" className={inp} value={end} onChange={e => setEnd(e.target.value)} /></div>
        <div><label className={lbl}>Annual value</label><input type="number" min={0} className={inp} value={value} onChange={e => setValue(+e.target.value)} /></div>
        <div><label className={lbl}>Notice days</label><input type="number" min={0} className={inp} value={notice} onChange={e => setNotice(+e.target.value)} /></div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button className={btn} onClick={() => { if (name.trim() && end) { save([...items, { name: name.trim(), end, value, notice }]); setName(""); } }}>Add contract</button>
        <a className={btn2} href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)} download="contract-renewals.csv">Export CSV</a>
      </div>
      <p className="text-mut">Total annual value tracked: <b className="text-ink">{money(items.reduce((s, c) => s + c.value, 0))}</b></p>
    </div>
    <div className="border-t-2 border-ink">
      {sorted.length === 0 ? <p className="py-6 text-mut">No contracts yet. Add the first one and its alert will appear here.</p> : sorted.map((c, i) => {
        const left = daysUntil(c.end); const noticeLeft = left - c.notice;
        return <div key={i} className={row}>
          <div className="flex items-start justify-between gap-4"><div><p className="text-xl font-extrabold">{c.name}</p><p className="mt-1 text-mut">Ends {c.end} · {money(c.value)} a year · notice {c.notice} days</p></div>
          <button aria-label={"Remove " + c.name} className="min-h-[44px] border-2 border-ink px-3 font-extrabold" onClick={() => save(items.filter(x => x !== c))}>×</button></div>
          <p className={"mt-3 font-extrabold " + (noticeLeft < 0 ? "text-orange" : "")}>{left < 0 ? "Expired " + Math.abs(left) + " days ago" : noticeLeft < 0 ? "Notice window closed. Renewal is " + left + " days away." : "Act within " + noticeLeft + " days to keep your options open."}</p>
        </div>;
      })}
    </div>
  </ToolShell>;
}

export function NoShowPlanner() {
  const [appts, setAppts] = useState(40); const [rate, setRate] = useState(15); const [ticket, setTicket] = useState(120); const [biz, setBiz] = useState("our clinic");
  const lostWeek = appts * rate / 100; const lostMonth = lostWeek * 4.33 * ticket;
  const msgs = [["At booking", `Thanks for booking with ${biz}. Your appointment is confirmed. Reply here if you need to move it, it helps us offer the slot to someone waiting.`],
  ["48 hours before", `Reminder from ${biz}: your appointment is in two days. Reply YES to confirm, or tell us now if you need a different time.`],
  ["Morning of", `See you today at ${biz}. Running late or cannot make it? Reply here so we can adjust instead of losing the slot.`],
  ["After a no show", `We missed you today at ${biz}. No hard feelings. Reply with a better day and we will rebook you.`]];
  return <ToolShell title="No show reduction planner" intro="Empty slots are paid staff and rent with no revenue. Size the leak, then copy a reminder sequence that gives patients an easy way to reschedule."
    faq={[["What reminder timing works?", "Confirmation at booking, a reminder 48 hours before with a reply option, and a short message on the morning. The reply path matters more than the wording."],
    ["Should I charge no show fees?", "That is a policy decision for your practice. Reminders and easy rescheduling usually recover slots before fees are needed."],
    ["Can this run automatically?", "Yes. Booking, reminders, confirmations and waitlist offers can run as one system with staff handling exceptions."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Business name</label><input className={inp} value={biz} onChange={e => setBiz(e.target.value)} /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className={lbl}>Appointments / week</label><input type="number" min={0} className={inp} value={appts} onChange={e => setAppts(+e.target.value)} /></div>
        <div><label className={lbl}>No show rate (%)</label><input type="number" min={0} max={100} className={inp} value={rate} onChange={e => setRate(+e.target.value)} /></div>
        <div><label className={lbl}>Average ticket</label><input type="number" min={0} className={inp} value={ticket} onChange={e => setTicket(+e.target.value)} /></div>
      </div>
      <div className="border-t-2 border-ink pt-5"><p className="text-xl font-extrabold">Empty slots a week: <span className="text-orange">{lostWeek.toFixed(1)}</span></p>
      <p className="mt-2 text-xl font-extrabold">Revenue at risk a month: <span className="text-orange">{money(lostMonth)}</span></p></div>
    </div>
    <div className="border-t-2 border-ink">{msgs.map(([d, m]) => <div key={d} className={row}><div className="flex items-center justify-between gap-3"><span className="text-lg font-extrabold">{d}</span><Copy text={m} /></div><p className="mt-3 leading-relaxed">{m}</p></div>)}</div>
  </ToolShell>;
}

export function OnboardingBuilder() {
  const [agency, setAgency] = useState("marketing agency"); const [service, setService] = useState("lead generation"); const [client, setClient] = useState("");
  const hi = client ? `Hi ${client},` : "Hi there,";
  const steps = [["Day 0", "Welcome and access", "Contract signed, invoice sent, access checklist shared: accounts, brand files, logins, approvals contact."],
  ["Day 1", "Kickoff call", "Goals, audience, offer, deadlines and who approves what. Notes sent the same day."],
  ["Day 2 to 3", "Assets and setup", "Tracking, forms, CRM fields and reporting view built. Client checks access works."],
  ["Day 5", "First deliverable", "First draft or campaign live for review, with one clear feedback path."],
  ["Day 7", "Week one report", "What shipped, what the numbers say, next week plan. No surprises."]];
  const msgs = [["Welcome", `${hi} welcome aboard. We start ${service} this week. First step is the access checklist I am sending next, it takes about ten minutes. Kickoff call follows once access is in.`],
  ["Access chase", `${hi} quick nudge on access for ${service}. Once those logins are in, setup starts the same day and the timeline holds.`],
  ["Week one", `${hi} week one of ${service} is done. Report attached: what shipped, early numbers, and next steps. Reply here with anything you want changed.`]];
  const plan = steps.map(s => s.join(" | ")).join("\n");
  return <ToolShell title="Client onboarding portal builder" intro="Boutique agencies lose momentum in week one. Generate a clear onboarding timeline and the client messages that keep access, kickoff and first delivery moving."
    faq={[["What belongs in an onboarding portal?", "Access checklist, timeline, assets, approvals, invoices and reports in one place the client can open without asking you."],
    ["Why does week one matter?", "Clients judge the whole engagement by the first week. Silence after payment is where doubt starts."],
    ["Can onboarding be automated?", "Yes. Forms, reminders, task creation and status updates can run automatically, with your team handling judgement calls."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Agency type</label><input className={inp} value={agency} onChange={e => setAgency(e.target.value)} /></div>
      <div><label className={lbl}>Service sold</label><input className={inp} value={service} onChange={e => setService(e.target.value)} /></div>
      <div><label className={lbl}>Client first name (optional)</label><input className={inp} value={client} onChange={e => setClient(e.target.value)} /></div>
      <p className="text-mut">Built for a {agency}. Copy the timeline into your portal or proposal.</p>
      <Copy text={plan} />
    </div>
    <div className="border-t-2 border-ink">
      {steps.map(([d, t, x]) => <div key={d} className={row}><p className="font-mono text-sm font-bold text-orange">{d}</p><p className="mt-1 text-xl font-extrabold">{t}</p><p className="mt-2 leading-relaxed text-mut">{x}</p></div>)}
      {msgs.map(([d, m]) => <div key={d} className={row}><div className="flex items-center justify-between gap-3"><span className="text-lg font-extrabold">{d} message</span><Copy text={m} /></div><p className="mt-3 leading-relaxed">{m}</p></div>)}
    </div>
  </ToolShell>;
}

type Inv = { client: string; amount: number; due: string };
export function InvoiceChasing() {
  const [items, setItems] = useState<Inv[]>([{ client: "Acme Ltd", amount: 2400, due: new Date(Date.now() - 9 * 86400000).toISOString().slice(0, 10) }]);
  const [client, setClient] = useState(""); const [amount, setAmount] = useState(1000); const [due, setDue] = useState("");
  const total = items.reduce((s, i) => s + i.amount, 0);
  const schedule = (i: Inv) => { const late = -daysUntil(i.due); const stage = late < 0 ? "Due soon reminder" : late <= 3 ? "Friendly nudge" : late <= 14 ? "Firm follow up" : "Final notice and pause work"; return { late, stage, msg: `Hi ${i.client}, invoice for ${money(i.amount)} ${late < 0 ? "is due on " + i.due : "is " + late + " days overdue"}. Please arrange payment, or reply here if anything on the invoice needs fixing.` }; };
  return <ToolShell title="Invoice chasing autopilot planner" intro="List open invoices and get a chase schedule for each one, from friendly nudge to final notice. The plan a system would run for you, generated in your browser."
    faq={[["How often should invoices be chased?", "Before due date, on due date, then at 3, 7, 14 and 30 days late. Short messages with amount and due date every time."],
    ["When do I pause work?", "Set the rule in your terms before it happens, then apply it calmly at final notice stage."],
    ["Can chasing be automated?", "Yes. Reminders, payment links, escalation and pause rules are a standard finance automation."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Client</label><input className={inp} value={client} onChange={e => setClient(e.target.value)} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lbl}>Amount</label><input type="number" min={0} className={inp} value={amount} onChange={e => setAmount(+e.target.value)} /></div>
        <div><label className={lbl}>Due date</label><input type="date" className={inp} value={due} onChange={e => setDue(e.target.value)} /></div>
      </div>
      <button className={btn + " w-full sm:w-auto"} onClick={() => { if (client.trim() && due) { setItems([...items, { client: client.trim(), amount, due }]); setClient(""); } }}>Add invoice</button>
      <p className="text-xl font-extrabold">Open total: <span className="text-orange">{money(total)}</span></p>
    </div>
    <div className="border-t-2 border-ink">
      {items.map((i, idx) => { const s = schedule(i); return <div key={idx} className={row}>
        <div className="flex items-start justify-between gap-3"><div><p className="text-xl font-extrabold">{i.client} · {money(i.amount)}</p><p className="mt-1 font-bold text-orange">{s.stage}</p></div><Copy text={s.msg} /></div>
        <p className="mt-3 leading-relaxed">{s.msg}</p>
        <button className="mt-3 min-h-[44px] font-extrabold underline" onClick={() => setItems(items.filter((_, j) => j !== idx))}>Mark paid</button>
      </div>; })}
    </div>
  </ToolShell>;
}

type Chan = { name: string; spend: number; leads: number; sales: number };
export function AdRoi() {
  const [items, setItems] = useState<Chan[]>([{ name: "Google Ads", spend: 1500, leads: 60, sales: 12 }, { name: "Meta Ads", spend: 900, leads: 80, sales: 6 }, { name: "Referrals", spend: 200, leads: 20, sales: 9 }]);
  const [avg, setAvg] = useState(800);
  const calc = items.map(c => ({ ...c, revenue: c.sales * avg, roi: c.spend ? ((c.sales * avg - c.spend) / c.spend) * 100 : 0, cpl: c.leads ? c.spend / c.leads : 0, close: c.leads ? c.sales / c.leads * 100 : 0 }));
  const best = [...calc].sort((a, b) => b.roi - a.roi)[0]; const worst = [...calc].sort((a, b) => a.roi - b.roi)[0];
  const set = (i: number, k: keyof Chan, v: string) => setItems(items.map((c, j) => j === i ? { ...c, [k]: k === "name" ? v : +v || 0 } : c));
  return <ToolShell title="Ad spend ROI tracker" intro="Channels look busy until revenue is attached. Enter spend, leads and sales per channel and see cost per lead, close rate and return side by side."
    faq={[["What counts as a sale?", "A paid job or order from that channel, not a click or enquiry. Use the same attribution window for every channel."],
    ["What ROI is good?", "It depends on margin. A channel returning less than its spend is losing money before staff time. Compare channels against each other first."],
    ["Can tracking be automated?", "Yes. Ad platforms, CRM and invoicing can feed one dashboard so this table updates itself."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Average sale value</label><input type="number" min={0} className={inp} value={avg} onChange={e => setAvg(+e.target.value)} /></div>
      {items.map((c, i) => <div key={i} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <input aria-label="Channel" className={inp} value={c.name} onChange={e => set(i, "name", e.target.value)} />
        <input aria-label="Spend" type="number" className={inp} value={c.spend} onChange={e => set(i, "spend", e.target.value)} />
        <input aria-label="Leads" type="number" className={inp} value={c.leads} onChange={e => set(i, "leads", e.target.value)} />
        <input aria-label="Sales" type="number" className={inp} value={c.sales} onChange={e => set(i, "sales", e.target.value)} />
      </div>)}
      <p className="text-sm text-mut">Columns: channel, spend, leads, sales.</p>
      <button className={btn2} onClick={() => setItems([...items, { name: "New channel", spend: 0, leads: 0, sales: 0 }])}>Add channel</button>
    </div>
    <div className="border-t-2 border-ink">
      {calc.map(c => <div key={c.name} className={row}><p className="text-xl font-extrabold">{c.name}</p>
        <p className="mt-2 leading-relaxed text-mut">Revenue {money(c.revenue)} · cost per lead {money(c.cpl)} · close rate {c.close.toFixed(0)}%</p>
        <p className="mt-1 text-2xl font-black text-orange">{c.roi.toFixed(0)}% ROI</p></div>)}
      {best && worst && <p className="mt-6 leading-relaxed"><b>Best:</b> {best.name}. <b>Worst:</b> {worst.name}. Move budget slowly and watch close rate, not just lead volume.</p>}
    </div>
  </ToolShell>;
}

const compliance: Record<string, string[]> = {
  legal: ["Client files access limited by matter team", "Conflict checks recorded before engagement", "Retention and deletion dates set per file", "AI drafts reviewed by a qualified lawyer", "Client data never pasted into public AI tools", "Engagement letters signed and stored centrally", "Deadline diary with backup owner", "Access removed same day when staff leave"],
  healthcare: ["Patient records access limited by role", "Consent recorded before messages and recalls", "Appointment reminders contain no clinical detail", "AI notes reviewed by clinician before filing", "Breach reporting path known by all staff", "Devices locked and encrypted", "Retention schedule for records documented", "Access removed same day when staff leave"],
  finance: ["Client money movements need second approval", "Advice records complete and retrievable", "Identity checks recorded for every client", "AI summaries reviewed before client use", "Sensitive data kept out of public AI tools", "Complaints log reviewed monthly", "Backups tested, not just scheduled", "Access removed same day when staff leave"],
};
export function ComplianceChecklist() {
  const [industry, setIndustry] = useState("legal"); const [checked, setChecked] = useState<boolean[]>([]);
  const list = compliance[industry]; const score = list.filter((_, i) => checked[i]).length;
  const gaps = list.filter((_, i) => !checked[i]);
  return <ToolShell title="Compliance audit checklist" intro="A plain self check for regulated small firms: legal, healthcare and finance. Tick what is true today, see the gaps ranked for fixing. This is a planning aid, not legal advice."
    faq={[["Is this legal or regulatory advice?", "No. It is an operational self check to find obvious gaps before a proper review with your regulator guidance or adviser."],
    ["Why privacy first AI?", "Regulated firms cannot send client data to public models. Private setups and human review keep efficiency without breaking trust."],
    ["What do I fix first?", "Access control and same day removal for leavers. Those two close the most common audit findings fastest."]]}>
    <div className="space-y-5">
      <div><label className={lbl}>Industry</label><select className={inp} value={industry} onChange={e => { setIndustry(e.target.value); setChecked([]); }}>
        <option value="legal">Legal</option><option value="healthcare">Healthcare</option><option value="finance">Finance</option></select></div>
      <div className="border-t-2 border-ink">{list.map((x, i) => <label key={x} className="flex cursor-pointer items-start gap-4 border-b border-line py-5">
        <input type="checkbox" className="mt-1 h-5 w-5 accent-[#e85d04]" checked={!!checked[i]} onChange={() => setChecked(list.map((_, j) => j === i ? !checked[j] : !!checked[j]))} /><span className="leading-relaxed">{x}</span></label>)}</div>
    </div>
    <div>
      <p className="text-6xl font-black">{score}<span className="text-2xl text-mut"> / {list.length} in place</span></p>
      <p className="mt-5 leading-relaxed text-mut">{score === list.length ? "Strong base. Keep evidence current, auditors ask for proof not promises." : "Gaps to close, in order:"}</p>
      {gaps.length > 0 && <ol className="mt-4 list-decimal space-y-3 pl-6">{gaps.map(g => <li key={g} className="leading-relaxed">{g}</li>)}</ol>}
      {gaps.length > 0 && <div className="mt-6"><Copy text={"Compliance gaps (" + industry + "):\n" + gaps.map((g, i) => (i + 1) + ". " + g).join("\n")} /></div>}
    </div>
  </ToolShell>;
}
