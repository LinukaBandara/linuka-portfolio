import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Grain } from "@/components/grain";
export function PortfolioPage({children}:{children:ReactNode}) {
 return <div id="top" className="min-h-svh bg-bg text-fg"><Grain/><Navbar/><main className="pt-28 min-h-[65vh]">{children}</main><Footer/></div>;
}
export function PageHeading({label,title,description}:{label:string;title:string;description:string}) {
 return <header className="mb-12"><p className="section-kicker text-emerald-400/80">{label}</p><h1 className="section-title">{title}</h1><p className="mt-6 max-w-2xl text-zinc-400 leading-7">{description}</p></header>;
}
