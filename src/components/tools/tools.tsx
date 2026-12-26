"use client";
import { useMemo, useState } from "react";
const inp="w-full border border-[#0F1F3D]/30 bg-white px-4 py-3 text-[#0F1F3D]";
const lbl="block text-sm font-semibold mb-2";
function Copy({text}:{text:string}){const[c,setC]=useState(false);return <button onClick={()=>{navigator.clipboard?.writeText(text);setC(true)}} className="border border-[#0F1F3D] px-4 py-2 text-sm font-semibold hover:bg-[#0F1F3D] hover:text-white">{c?"Copied":"Copy"}</button>}
export function ToolShell({title,intro,children,faq}:{title:string;intro:string;children:React.ReactNode;faq:[string,string][]}){
 return <div className="w-full bg-[#FAF7F2] text-[#0F1F3D]"><section className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:px-8">
 <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{title}</h1>
 <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0F1F3D]/75">{intro}</p>
 <div className="mt-12 grid gap-12 lg:grid-cols-2">{children}</div>
 <div className="mt-16 border-t-2 border-[#0F1F3D] pt-10"><h2 className="font-heading text-3xl font-bold">Questions</h2>
 {faq.map(([q,a])=><div key={q} className="border-b border-[#0F1F3D]/20 py-5"><h3 className="font-heading text-lg font-bold">{q}</h3><p className="mt-2 max-w-2xl leading-relaxed text-[#0F1F3D]/75">{a}</p></div>)}
 <p className="mt-10 max-w-2xl leading-relaxed text-[#0F1F3D]/75">This tool runs in your browser. Nothing you type is sent anywhere. If the result looks expensive, a free audit will show you where the leak sits and what fixing it takes.</p>
 <div className="mt-6 flex flex-wrap gap-4"><a href="/nexflow" className="bg-[#C9A227] px-7 py-3.5 font-semibold text-[#0F1F3D] hover:bg-[#0F1F3D] hover:text-white">Request the free audit</a>
 <a href="/tools" className="border border-[#0F1F3D] px-7 py-3.5 font-semibold hover:bg-[#0F1F3D] hover:text-white">All free tools</a></div>
 </div></section></div>}
export function MissedLead(){
 const[missed,setMissed]=useState(5);const[value,setValue]=useState(800);const[close,setClose]=useState(30);
 const monthly=missed*4.33*(close/100)*value;
 return <ToolShell title="Missed lead cost calculator" intro="Missed calls and unanswered messages feel small one at a time. Put your own numbers in and see what a month of them costs."
 faq={[["How is this calculated?","Missed leads per week, times 4.33 weeks, times your close rate, times average job value. Your numbers, your result. No industry averages are hidden in it."],["What counts as a missed lead?","A call that went to voicemail, a form nobody answered the same day, a message read and forgotten. If nobody owned the next step, count it."],["What do I do with the number?","Compare it with the cost of fixing the follow up. Most owners find the fix is cheaper than one month of the leak."]]}>
 <div className="space-y-6">
  <div><label className={lbl}>Missed leads per week</label><input type="number" min={0} className={inp} value={missed} onChange={e=>setMissed(+e.target.value)}/></div>
  <div><label className={lbl}>Average job value (USD)</label><input type="number" min={0} className={inp} value={value} onChange={e=>setValue(+e.target.value)}/></div>
  <div><label className={lbl}>Close rate (%)</label><input type="number" min={0} max={100} className={inp} value={close} onChange={e=>setClose(+e.target.value)}/></div>
 </div>
 <div className="border-t-2 border-[#0F1F3D]">
  {[["Leak per month",monthly],["Leak per year",monthly*12]].map(([k,v])=><div key={k as string} className="flex items-baseline justify-between border-b border-[#0F1F3D]/20 py-6"><span className="font-heading text-xl font-bold">{k}</span><span className="font-heading text-3xl font-bold">${Math.round(v as number).toLocaleString()}</span></div>)}
  <p className="mt-6 leading-relaxed text-[#0F1F3D]/75">That is work you already paid to attract, walking to whoever answered first.</p>
 </div></ToolShell>}
export function QuoteFollowUp(){
 const[trade,setTrade]=useState("plumbing");const[name,setName]=useState("");const[tone,setTone]=useState("friendly");
 const hi=name?`Hi ${name},`:"Hi there,";
 const msgs=useMemo(()=>[
  ["Day 2",`${hi} just checking the ${trade} quote landed alright. Happy to walk through any line of it, or adjust the scope if the budget needs it.`],
  ["Day 5",`${hi} following up on the ${trade} quote from earlier this week. If timing is the issue, I can hold a slot and we pick a date that suits you.`],
  ["Day 10",`${hi} last note from me on the ${trade} quote. If you went another way, no hard feelings. If it is still open, reply here and I will get it scheduled.`]], [hi,trade]);
 return <ToolShell title="Quote follow up generator" intro="Quotes die quietly. These three messages chase without pestering, spaced over ten days. Edit them into your own voice before sending."
 faq={[["When should I send these?","Day 2, day 5 and day 10 after the quote. Most replies come from the second message, because the first is easy to defer."],["Should follow ups be automated?","The sending can be. The reply handling should stay human until the job is booked. That is the system an audit would design for you."]]}>
 <div className="space-y-6">
  <div><label className={lbl}>Your trade</label><input className={inp} value={trade} onChange={e=>setTrade(e.target.value)}/></div>
  <div><label className={lbl}>Customer first name (optional)</label><input className={inp} value={name} onChange={e=>setName(e.target.value)}/></div>
  <div><label className={lbl}>Tone</label><select className={inp} value={tone} onChange={e=>setTone(e.target.value)}><option value="friendly">Friendly</option><option value="direct">Direct</option></select>
  <p className="mt-2 text-sm text-[#0F1F3D]/60">Tone note: {tone==="friendly"?"warm, low pressure.":"shorten each message to two sentences before sending."}</p></div>
 </div>
 <div className="border-t-2 border-[#0F1F3D]">{msgs.map(([d,m])=><div key={d} className="border-b border-[#0F1F3D]/20 py-6">
  <div className="flex items-center justify-between"><span className="font-heading text-lg font-bold">{d}</span><Copy text={m}/></div>
  <p className="mt-3 leading-relaxed text-[#0F1F3D]/80">{m}</p></div>)}</div>
 </ToolShell>}
const leaks=["Calls go to voicemail with no same day callback","Quotes sent with no follow up schedule","Jobs assigned from memory or group chat","Invoices chased manually, late","Reviews never asked for after a good job","Leads live in inboxes, not one list","Scheduling done by phone tag","Repeat customers never contacted again"];
export function AuditChecklist(){
 const[checked,setChecked]=useState<boolean[]>(Array(leaks.length).fill(false));
 const score=checked.filter(Boolean).length;
 return <ToolShell title="AI audit checklist" intro="Tick every leak that sounds familiar. The count tells you whether automation would pay for itself or sit unused."
 faq={[["What score means I need help?","Three or more leaks usually means money is leaving weekly. One or two can often be fixed with process alone, and an audit will say so."],["Does ticking boxes commit me to anything?","No. This runs in your browser and sends nothing. The free audit is a separate request, only if you want it."]]}>
 <div className="border-t-2 border-[#0F1F3D]">{leaks.map((l,i)=><label key={l} className="flex cursor-pointer items-start gap-4 border-b border-[#0F1F3D]/20 py-5">
  <input type="checkbox" className="mt-1 h-5 w-5 accent-[#0F1F3D]" checked={checked[i]} onChange={()=>setChecked(checked.map((c,j)=>j===i?!c:c))}/>
  <span className="leading-relaxed">{l}</span></label>)}</div>
 <div><p className="font-heading text-6xl font-bold">{score}<span className="text-2xl text-[#0F1F3D]/50"> / {leaks.length} leaks</span></p>
 <p className="mt-5 max-w-md leading-relaxed text-[#0F1F3D]/75">{score===0?"Tick what applies. Be honest, nobody sees this but you.":score<3?"A tight operation. Fix these with process first, automate later.":score<6?"Enough leakage to justify a proper audit. The written plan will rank these by cost.":"Work is leaking at every stage. An audit will find the most expensive leak first and fix that before anything else."}</p></div>
 </ToolShell>}
export function ReviewReply(){
 const[review,setReview]=useState("");const[tone,setTone]=useState("grateful");
 const drafts=review.trim()?[
  tone==="grateful"?`Thank you for the kind words. We are glad the work went well, and we will pass this on to the team. If anything comes up down the road, you know where to find us.`:
  `Thanks for taking the time to write this. We read every review and we act on them. If there is anything we could have done better, tell us directly and we will make it right.`,
  `Appreciate the feedback. Good work is the standard here, and reviews like this keep the crew honest. Thanks for choosing us.`]:[];
 return <ToolShell title="Review reply generator" intro="Paste a customer review and get reply drafts you can edit and post. Answering reviews is free marketing most owners skip."
 faq={[["Should I reply to negative reviews?","Yes, calmly and in public. Future customers read your reply more than the complaint. Acknowledge, offer to fix it offline, keep it short."],["Can replies be automated?","Drafting can. Posting should stay human, because tone mistakes in public cost more than the minutes saved."]]}>
 <div className="space-y-6">
  <div><label className={lbl}>Paste the review</label><textarea rows={6} className={inp} value={review} onChange={e=>setReview(e.target.value)} placeholder="Great service, arrived on time..."/></div>
  <div><label className={lbl}>Tone</label><select className={inp} value={tone} onChange={e=>setTone(e.target.value)}><option value="grateful">Grateful</option><option value="professional">Professional</option></select></div>
 </div>
 <div className="border-t-2 border-[#0F1F3D]">{drafts.length===0?<p className="py-6 leading-relaxed text-[#0F1F3D]/70">Your drafts will appear here.</p>:drafts.map((d,i)=><div key={i} className="border-b border-[#0F1F3D]/20 py-6">
  <div className="flex items-center justify-between"><span className="font-heading text-lg font-bold">Draft {i+1}</span><Copy text={d}/></div>
  <p className="mt-3 leading-relaxed text-[#0F1F3D]/80">{d}</p></div>)}</div>
 </ToolShell>}
