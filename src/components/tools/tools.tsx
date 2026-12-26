"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

export const inp = "w-full border border-ink/30 bg-white px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-orange";
export const lbl = "mb-2 block text-sm font-bold";
export const money = (n: number) => "$" + Math.round(n).toLocaleString();

export function Copy({ text }: { text: string }) {
  const [c, setC] = useState(false);
  return <button onClick={() => { navigator.clipboard?.writeText(text); setC(true); }} className="border-2 border-ink px-4 py-1.5 text-sm font-extrabold hover:bg-ink hover:text-bone">{c ? "Copied" : "Copy"}</button>;
}

export function ToolShell({ title, intro, children, faq }: { title: string; intro: string; children: React.ReactNode; faq: [string, string][] }) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "SoftwareApplication", name: title, description: intro, applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Fahad Rehmani", url: "https://fahadrehmani.com/about" } },
    { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <div className="px-5 pb-20 pt-14 sm:px-12 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.16em]"><b className="text-orange">Free tool</b> / runs in your browser</p>
      <h1 className="mt-5 max-w-4xl text-[42px] font-black leading-[0.98] tracking-[-0.045em] sm:text-[64px]">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#33322f]">{intro}</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">{children}</div>
      <div className="no-print mt-16 border-t-2 border-ink pt-10">
        <h2 className="text-3xl font-black tracking-[-0.03em]">Questions</h2>
        {faq.map(([q, a]) => (
          <div key={q} className="border-b border-line py-5">
            <h3 className="text-lg font-extrabold">{q}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-mut">{a}</p>
          </div>
        ))}
        <p className="mt-10 max-w-2xl leading-relaxed text-mut">This tool runs in your browser. Nothing you type is sent anywhere. If the result looks expensive, a free audit will show you where the leak sits and what fixing it takes.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link href="/audit" className="inline-flex min-h-[52px] items-center justify-center bg-ink px-7 py-3.5 text-center font-extrabold text-bone hover:bg-orange hover:text-white">Request the free audit</Link>
          <Link href="/tools" className="inline-flex min-h-[52px] items-center justify-center border-2 border-ink px-7 py-3.5 text-center font-extrabold hover:bg-ink hover:text-bone">All free tools</Link>
        </div>
      </div>
    </div>
  </>);
}

export function MissedLead() {
  const [missed, setMissed] = useState(5); const [value, setValue] = useState(800); const [close, setClose] = useState(30);
  const monthly = missed * 4.33 * (close / 100) * value;
  return <ToolShell title="Missed lead cost calculator" intro="Missed calls and unanswered messages feel small one at a time. Put your own numbers in and see what a month of them costs."
    faq={[["How is this calculated?", "Missed leads per week, times 4.33 weeks, times your close rate, times average job value. Your numbers, your result. No industry averages are hidden in it."],
    ["What counts as a missed lead?", "A call that went to voicemail, a form nobody answered the same day, a message read and forgotten. If nobody owned the next step, count it."],
    ["What do I do with the number?", "Compare it with the cost of fixing the follow up. Most owners find the fix is cheaper than one month of the leak."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Missed leads per week</label><input type="number" min={0} className={inp} value={missed} onChange={(e) => setMissed(+e.target.value)} /></div>
      <div><label className={lbl}>Average job value (USD)</label><input type="number" min={0} className={inp} value={value} onChange={(e) => setValue(+e.target.value)} /></div>
      <div><label className={lbl}>Close rate (%)</label><input type="number" min={0} max={100} className={inp} value={close} onChange={(e) => setClose(+e.target.value)} /></div>
    </div>
    <div className="border-t-2 border-ink">
      {[["Leak per month", monthly], ["Leak per year", monthly * 12]].map(([k, v]) => (
        <div key={k as string} className="flex items-baseline justify-between border-b border-line py-6">
          <span className="text-xl font-extrabold">{k}</span>
          <span className="text-3xl font-black text-orange">{money(v as number)}</span>
        </div>
      ))}
      <p className="mt-6 leading-relaxed text-mut">That is work you already paid to attract, walking to whoever answered first.</p>
    </div>
  </ToolShell>;
}

export function QuoteFollowUp() {
  const [trade, setTrade] = useState("plumbing"); const [name, setName] = useState(""); const [tone, setTone] = useState("friendly");
  const hi = name ? `Hi ${name},` : "Hi there,";
  const msgs = useMemo(() => [
    ["Day 2", `${hi} just checking the ${trade} quote landed alright. Happy to walk through any line of it, or adjust the scope if the budget needs it.`],
    ["Day 5", `${hi} following up on the ${trade} quote from earlier this week. If timing is the issue, I can hold a slot and we pick a date that suits you.`],
    ["Day 10", `${hi} last note from me on the ${trade} quote. If you went another way, no hard feelings. If it is still open, reply here and I will get it scheduled.`],
  ], [hi, trade]);
  return <ToolShell title="Quote follow up generator" intro="Quotes die quietly. These three messages chase without pestering, spaced over ten days. Edit them into your own voice before sending."
    faq={[["When should I send these?", "Day 2, day 5 and day 10 after the quote. Most replies come from the second message, because the first is easy to defer."],
    ["Should follow ups be automated?", "The sending can be. The reply handling should stay human until the job is booked. That is the system an audit would design for you."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Your trade</label><input className={inp} value={trade} onChange={(e) => setTrade(e.target.value)} /></div>
      <div><label className={lbl}>Customer first name (optional)</label><input className={inp} value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div><label className={lbl}>Tone</label>
        <select className={inp} value={tone} onChange={(e) => setTone(e.target.value)}><option value="friendly">Friendly</option><option value="direct">Direct</option></select>
        <p className="mt-2 text-sm text-mut">Tone note: {tone === "friendly" ? "warm, low pressure." : "shorten each message to two sentences before sending."}</p></div>
    </div>
    <div className="border-t-2 border-ink">
      {msgs.map(([d, m]) => (
        <div key={d} className="border-b border-line py-6">
          <div className="flex items-center justify-between"><span className="text-lg font-extrabold">{d}</span><Copy text={m} /></div>
          <p className="mt-3 leading-relaxed text-[#33322f]">{m}</p>
        </div>
      ))}
    </div>
  </ToolShell>;
}

const leaks = ["Calls go to voicemail with no same day callback", "Quotes sent with no follow up schedule", "Jobs assigned from memory or group chat", "Invoices chased manually, late", "Reviews never asked for after a good job", "Leads live in inboxes, not one list", "Scheduling done by phone tag", "Repeat customers never contacted again"];
export function AuditChecklist() {
  const [checked, setChecked] = useState<boolean[]>(Array(leaks.length).fill(false));
  const score = checked.filter(Boolean).length;
  return <ToolShell title="AI audit checklist" intro="Tick every leak that sounds familiar. The count tells you whether automation would pay for itself or sit unused."
    faq={[["What score means I need help?", "Three or more leaks usually means money is leaving weekly. One or two can often be fixed with process alone, and an audit will say so."],
    ["Does ticking boxes commit me to anything?", "No. This runs in your browser and sends nothing. The free audit is a separate request, only if you want it."]]}>
    <div className="border-t-2 border-ink">
      {leaks.map((l, i) => (
        <label key={l} className="flex cursor-pointer items-start gap-4 border-b border-line py-5">
          <input type="checkbox" className="mt-1 h-5 w-5 accent-[#e85d04]" checked={checked[i]} onChange={() => setChecked(checked.map((c, j) => (j === i ? !c : c)))} />
          <span className="leading-relaxed">{l}</span>
        </label>
      ))}
    </div>
    <div>
      <p className="text-6xl font-black">{score}<span className="text-2xl text-mut"> / {leaks.length} leaks</span></p>
      <p className="mt-5 max-w-md leading-relaxed text-mut">{score === 0 ? "Tick what applies. Be honest, nobody sees this but you." : score < 3 ? "A tight operation. Fix these with process first, automate later." : score < 6 ? "Enough leakage to justify a proper audit. The written plan will rank these by cost." : "Work is leaking at every stage. An audit will find the most expensive leak first and fix that before anything else."}</p>
    </div>
  </ToolShell>;
}

export function ReviewReply() {
  const [review, setReview] = useState(""); const [tone, setTone] = useState("grateful");
  const drafts = review.trim() ? [
    tone === "grateful"
      ? "Thank you for the kind words. We are glad the work went well, and we will pass this on to the team. If anything comes up down the road, you know where to find us."
      : "Thanks for taking the time to write this. We read every review and we act on them. If there is anything we could have done better, tell us directly and we will make it right.",
    "Appreciate the feedback. Good work is the standard here, and reviews like this keep the crew honest. Thanks for choosing us.",
  ] : [];
  return <ToolShell title="Review reply generator" intro="Paste a customer review and get reply drafts you can edit and post. Answering reviews is free marketing most owners skip."
    faq={[["Should I reply to negative reviews?", "Yes, calmly and in public. Future customers read your reply more than the complaint. Acknowledge, offer to fix it offline, keep it short."],
    ["Can replies be automated?", "Drafting can. Posting should stay human, because tone mistakes in public cost more than the minutes saved."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Paste the review</label><textarea rows={6} className={inp} value={review} onChange={(e) => setReview(e.target.value)} placeholder="Great service, arrived on time..." /></div>
      <div><label className={lbl}>Tone</label><select className={inp} value={tone} onChange={(e) => setTone(e.target.value)}><option value="grateful">Grateful</option><option value="professional">Professional</option></select></div>
    </div>
    <div className="border-t-2 border-ink">
      {drafts.length === 0 ? <p className="py-6 leading-relaxed text-mut">Your drafts will appear here.</p> : drafts.map((d, i) => (
        <div key={i} className="border-b border-line py-6">
          <div className="flex items-center justify-between"><span className="text-lg font-extrabold">Draft {i + 1}</span><Copy text={d} /></div>
          <p className="mt-3 leading-relaxed text-[#33322f]">{d}</p>
        </div>
      ))}
    </div>
  </ToolShell>;
}

export function InvoiceMaker() {
  const [from, setFrom] = useState("Your Business"); const [to, setTo] = useState("Customer Name");
  const [num, setNum] = useState("INV-001"); const [tax, setTax] = useState(0);
  const [items, setItems] = useState([{ desc: "Service call", qty: 1, price: 250 }, { desc: "Parts", qty: 1, price: 80 }]);
  const sub = items.reduce((s, i) => s + i.qty * i.price, 0);
  const total = sub * (1 + tax / 100);
  const set = (i: number, k: string, v: string) => setItems(items.map((it, j) => j === i ? { ...it, [k]: k === "desc" ? v : +v || 0 } : it));
  return <ToolShell title="Invoice maker" intro="A clean invoice in a minute. Fill the lines, check the total, then print it or save it as PDF from your browser."
    faq={[["How do I save it as PDF?", "Press Print, then choose Save as PDF in the print dialog. Only the invoice prints, not the form."],
    ["Is my data stored?", "No. Everything stays in your browser tab. Close the tab and it is gone."],
    ["Can invoicing be automated?", "Yes. Accepted quote to invoice to reminder is one of the flows an audit usually connects first."]]}>
    <div className="no-print space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lbl}>From</label><input className={inp} value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div><label className={lbl}>Bill to</label><input className={inp} value={to} onChange={(e) => setTo(e.target.value)} /></div>
        <div><label className={lbl}>Invoice number</label><input className={inp} value={num} onChange={(e) => setNum(e.target.value)} /></div>
        <div><label className={lbl}>Tax (%)</label><input type="number" min={0} className={inp} value={tax} onChange={(e) => setTax(+e.target.value)} /></div>
      </div>
      {items.map((it, i) => (
        <div key={i} className="grid grid-cols-[1fr_70px_100px_36px] gap-2">
          <input aria-label="Description" className={inp} value={it.desc} onChange={(e) => set(i, "desc", e.target.value)} />
          <input aria-label="Qty" type="number" min={0} className={inp} value={it.qty} onChange={(e) => set(i, "qty", e.target.value)} />
          <input aria-label="Price" type="number" min={0} className={inp} value={it.price} onChange={(e) => set(i, "price", e.target.value)} />
          <button aria-label="Remove line" onClick={() => setItems(items.filter((_, j) => j !== i))} className="border-2 border-ink font-extrabold hover:bg-ink hover:text-bone">×</button>
        </div>
      ))}
      <div className="flex gap-3">
        <button onClick={() => setItems([...items, { desc: "", qty: 1, price: 0 }])} className="border-2 border-ink px-5 py-2.5 font-extrabold hover:bg-ink hover:text-bone">Add line</button>
        <button onClick={() => window.print()} className="bg-ink px-5 py-2.5 font-extrabold text-bone hover:bg-orange hover:text-white">Print / save PDF</button>
      </div>
    </div>
    <div className="border-2 border-ink bg-white p-7">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-2xl font-black">{from}</p><p className="mt-4 text-sm text-mut">Bill to</p><p className="font-bold">{to}</p></div>
        <div className="text-right"><p className="font-mono text-xs uppercase tracking-[0.14em] text-orange">Invoice</p><p className="text-xl font-extrabold">{num}</p></div>
      </div>
      <div className="mt-8 border-t-2 border-ink">
        {items.map((it, i) => (
          <div key={i} className="flex justify-between border-b border-line py-3">
            <span>{it.desc || "Item"} <span className="text-mut">× {it.qty}</span></span><span className="font-bold">{money(it.qty * it.price)}</span>
          </div>
        ))}
        <div className="flex justify-between py-3 text-mut"><span>Subtotal</span><span>{money(sub)}</span></div>
        {tax > 0 && <div className="flex justify-between py-1 text-mut"><span>Tax {tax}%</span><span>{money(total - sub)}</span></div>}
        <div className="flex justify-between border-t-2 border-ink py-4 text-xl font-black"><span>Total due</span><span className="text-orange">{money(total)}</span></div>
      </div>
    </div>
  </ToolShell>;
}

export function HourlyRate() {
  const [salary, setSalary] = useState(60000); const [costs, setCosts] = useState(12000);
  const [hours, setHours] = useState(25); const [weeks, setWeeks] = useState(48); const [margin, setMargin] = useState(20);
  const billable = Math.max(1, hours * weeks);
  const breakEven = (salary + costs) / billable;
  const charge = breakEven * (1 + margin / 100);
  return <ToolShell title="Hourly rate calculator" intro="Price from your real costs, not from what the competitor charges. Break even first, then margin on top."
    faq={[["What counts as billable hours?", "Hours a customer actually pays for. Admin, quoting, travel and callbacks are real work, but they are not billable. Most owners overestimate this number."],
    ["Why 48 weeks?", "Holidays, sickness and slow weeks happen. Pricing on 52 weeks leaves you short every year."],
    ["What margin should I add?", "Enough to cover tax surprises, equipment and profit. If the charge out rate scares you, check the billable hours before cutting the margin."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Pay you want per year (USD)</label><input type="number" min={0} className={inp} value={salary} onChange={(e) => setSalary(+e.target.value)} /></div>
      <div><label className={lbl}>Business costs per year (USD)</label><input type="number" min={0} className={inp} value={costs} onChange={(e) => setCosts(+e.target.value)} /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className={lbl}>Billable hours / week</label><input type="number" min={1} className={inp} value={hours} onChange={(e) => setHours(+e.target.value)} /></div>
        <div><label className={lbl}>Working weeks / year</label><input type="number" min={1} max={52} className={inp} value={weeks} onChange={(e) => setWeeks(+e.target.value)} /></div>
      </div>
      <div><label className={lbl}>Margin on top (%)</label><input type="number" min={0} className={inp} value={margin} onChange={(e) => setMargin(+e.target.value)} /></div>
    </div>
    <div className="border-t-2 border-ink">
      {[["Break even rate / hour", breakEven], ["Charge out rate / hour", charge], ["Day rate (8 hours)", charge * 8]].map(([k, v]) => (
        <div key={k as string} className="flex items-baseline justify-between border-b border-line py-6">
          <span className="text-xl font-extrabold">{k}</span><span className="text-3xl font-black text-orange">{money(v as number)}</span>
        </div>
      ))}
      <p className="mt-6 leading-relaxed text-mut">Based on {billable.toLocaleString()} billable hours a year. Charge less than break even and every job costs you money.</p>
    </div>
  </ToolShell>;
}

export function ReviewQr() {
  const [link, setLink] = useState("");
  const clean = link.trim();
  const qr = clean ? `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=12&color=111110&bgcolor=FAF7F2&data=${encodeURIComponent(clean)}` : "";
  return <ToolShell title="Google review link and QR maker" intro="Paste your Google review link and get a QR code for the counter, the van or the invoice. Customers scan, review, done."
    faq={[["Where do I find my review link?", "In your Google Business Profile, open Ask for reviews and copy the short link Google gives you."],
    ["Where should the QR code go?", "Where the happy moment happens: counter, receipt, invoice, van door. Ask right after a good job, not a week later."],
    ["Can review requests be automated?", "Yes. A message after job completion with this link is one of the cheapest systems an audit sets up."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Your Google review link</label>
        <input className={inp} value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://g.page/r/your-business/review" /></div>
      {clean && <div className="flex items-center gap-3"><Copy text={clean} /><span className="break-all text-sm text-mut">{clean}</span></div>}
      <p className="leading-relaxed text-mut">The QR image is generated by a public QR service from the link you enter. Nothing else is sent.</p>
    </div>
    <div className="border-2 border-ink bg-white p-8 text-center">
      {qr ? <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} alt="QR code for your Google review link" width={320} height={320} className="mx-auto" />
        <p className="mt-5 text-2xl font-black">Happy with the work?</p>
        <p className="mt-1 text-mut">Scan and leave us a review.</p>
        <a href={qr} download="review-qr.png" className="no-print mt-6 inline-flex min-h-[52px] w-full items-center justify-center bg-ink px-6 py-3 font-extrabold text-bone hover:bg-orange hover:text-white sm:w-auto">Download QR</a>
      </> : <p className="py-16 leading-relaxed text-mut">Your QR code will appear here.</p>}
    </div>
  </ToolShell>;
}

export function OverdueReminder() {
  const [name, setName] = useState(""); const [num, setNum] = useState("INV-001");
  const [amount, setAmount] = useState(500); const [days, setDays] = useState(14);
  const hi = name ? `Hi ${name},` : "Hi there,";
  const msgs = [
    ["Friendly, day 1 late", `${hi} quick note that invoice ${num} for ${money(amount)} was due recently. Could you check it when you get a moment? Happy to resend it if it went astray.`],
    ["Firm, a week late", `${hi} invoice ${num} for ${money(amount)} is now ${days} days overdue. Please arrange payment this week, or tell me if there is a problem with the invoice so we can sort it out.`],
    ["Final notice", `${hi} this is a final reminder on invoice ${num} for ${money(amount)}, now ${days} days overdue. If payment is not received within 7 days, we will pause further work until the balance is cleared.`],
  ];
  return <ToolShell title="Overdue invoice reminder writer" intro="Chasing money feels awkward, so owners delay it and cash flow suffers. Three messages, polite to firm, ready to copy."
    faq={[["When should each message go?", "Friendly the day after due, firm at a week, final notice at two to three weeks. Short, specific, always with the invoice number and amount."],
    ["Should reminders be automated?", "Yes, this is a textbook automation. The system sends on schedule, you only step in when a customer replies with a real issue."]]}>
    <div className="space-y-6">
      <div><label className={lbl}>Customer first name (optional)</label><input className={inp} value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div className="grid grid-cols-3 gap-4">
        <div><label className={lbl}>Invoice no.</label><input className={inp} value={num} onChange={(e) => setNum(e.target.value)} /></div>
        <div><label className={lbl}>Amount (USD)</label><input type="number" min={0} className={inp} value={amount} onChange={(e) => setAmount(+e.target.value)} /></div>
        <div><label className={lbl}>Days overdue</label><input type="number" min={0} className={inp} value={days} onChange={(e) => setDays(+e.target.value)} /></div>
      </div>
    </div>
    <div className="border-t-2 border-ink">
      {msgs.map(([d, m]) => (
        <div key={d} className="border-b border-line py-6">
          <div className="flex items-center justify-between"><span className="text-lg font-extrabold">{d}</span><Copy text={m} /></div>
          <p className="mt-3 leading-relaxed text-[#33322f]">{m}</p>
        </div>
      ))}
    </div>
  </ToolShell>;
}
