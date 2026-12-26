import {Sharp,Rows,Cta} from "./sharp";
export function ContactClient(){return <Sharp title="Contact" intro="Tell me where work stalls. A missed call problem, quotes nobody chases, jobs assigned by memory. Plain words are fine.">
<Rows items={[
{name:"Book a call",what:"30 minutes. I review your business before the call and come with observations, so the time is spent on your problem.",kind:"Cal.com"},
{name:"Email",what:"fahad@fahadrehmani.com. Describe the problem and what it costs you. I reply with next steps or an honest no.",kind:"Direct"},
{name:"Free audit",what:"The audit maps your leads, quotes, jobs and follow ups, then ranks the leaks. Written plan included, no obligation after.",kind:"Start here"}]}/><Cta/></Sharp>}