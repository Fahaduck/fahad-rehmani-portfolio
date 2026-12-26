import {Sharp,Rows,Cta} from "./sharp";
export function AboutClient(){return <Sharp title="About Fahad Rehmani" intro="Web developer and AI automation builder, three years in the field, based in Bahawalpur, Pakistan. I founded NexFlow because small businesses keep buying tools before anyone checks where their work actually stalls.">
<Rows items={[
{name:"How I work",what:"Audit first. I map how leads, quotes, jobs and follow ups move through your business, rank the leaks by cost, then build the fix for the worst one as a paid pilot."},
{name:"What I have built",what:"A CRM and operations dashboard for a logistics company, a live client website delivered in phases, and the automation systems I run for my own work every week."},
{name:"What I will not do",what:"Sell you a tool before the audit, quote a price before scope is written, or show you numbers I cannot defend. If a claim has no source, it does not go on this site."},
{name:"Tools of the trade",what:"Next.js, React, TypeScript, Tailwind, Node, PostgreSQL, n8n style workflow automation, and AI models wired into real business processes with human approval where it matters."}]}/>
<p className="mt-10 max-w-2xl leading-relaxed text-[#0F1F3D]/75">You deal with the builder directly. No account manager relaying messages, no handoff to a team you never meet.</p><Cta/></Sharp>}