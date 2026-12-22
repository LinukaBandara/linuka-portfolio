import {createFileRoute} from "@tanstack/react-router";
import {PortfolioPage,PageHeading} from "@/components/portfolio-page";
import {Education} from "@/sections/education";

export const Route=createFileRoute("/resume")({head:()=>({meta:[{title:"Resume | Linuka Bandara"}],links:[{rel:"canonical",href:"https://www.linukabandara.me/resume"}]}),component:Page});
function Page(){return <PortfolioPage><section className="section-shell"><div className="mx-auto max-w-[1120px]"><PageHeading label="Resume" title="Experience & education." description="Software engineering, independent products and commercial development."/><a className="primary-pill" href="/resume.pdf" download="Linuka-Bandara-Resume.pdf">Download resume (PDF)</a><div className="mt-8"><a className="outline-pill" href="/resume.pdf" target="_blank" rel="noreferrer">Open PDF</a></div><Education/></div></section></PortfolioPage>}
