import {Sharp,Rows,Cta} from "./sharp";
export function CaseClient(){return <Sharp title="Work" intro="Real work, described plainly. Results belong to clients, so this page lists what was built and how, without invented percentages.">
<Rows items={[
{name:"NexFlow",what:"AI consulting practice. Free audit, paid pilot, complete system. This site and the audit tools under /tools are part of it.",kind:"Founder"},
{name:"Logistics CRM and dashboard",what:"Custom CRM with an operations dashboard for a logistics company. Jobs, statuses and daily operations in one place instead of scattered messages.",kind:"Client system"},
{name:"Client website, live",what:"WordPress build for a live client, delivered in phases with written sign off at each stage.",kind:"Client build"},
{name:"Personal systems",what:"Video production and automation tooling I build and run myself, including rendering pipelines and publishing workflows.",kind:"Own work"}]}/>
<p className="mt-10 max-w-2xl leading-relaxed text-[#0F1F3D]/75">Want the same treatment for your business? Start with the audit. It costs nothing and the written plan is yours either way.</p><Cta/></Sharp>}