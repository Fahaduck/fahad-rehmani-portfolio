import Link from "next/link";
export function Sharp({title,intro,children}:{title:string;intro:string;children:React.ReactNode}){
 return <div className="w-full bg-[#FAF7F2] text-[#0F1F3D]"><section className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:px-8">
 <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{title}</h1>
 <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#0F1F3D]/75">{intro}</p>{children}</section></div>}
export function Rows({items}:{items:{name:string;what:string;kind?:string}[]}){
 return <div className="mt-12 border-t-2 border-[#0F1F3D]">{items.map(i=><div key={i.name} className="grid gap-2 border-b border-[#0F1F3D]/20 py-6 sm:grid-cols-[280px_1fr_160px] sm:gap-8">
 <span className="font-heading text-xl font-bold">{i.name}</span><span className="leading-relaxed text-[#0F1F3D]/75">{i.what}</span>
 <span className="text-sm text-[#0F1F3D]/60 sm:text-right">{i.kind||""}</span></div>)}</div>}
export function Cta(){return <div className="mt-14 flex flex-wrap gap-4">
 <a href="https://cal.com/fahad-rehmani-6dcwr8/intro-call" className="bg-[#0F1F3D] px-7 py-3.5 font-semibold text-white hover:bg-[#2563EB]">Book a 30 minute call</a>
 <a href="mailto:fahad@fahadrehmani.com" className="border border-[#0F1F3D] px-7 py-3.5 font-semibold hover:bg-[#0F1F3D] hover:text-white">fahad@fahadrehmani.com</a></div>}
