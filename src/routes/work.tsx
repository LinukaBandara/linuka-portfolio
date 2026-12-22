import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage, PageHeading } from "@/components/portfolio-page";
import { CaseStudies } from "@/sections/case-studies";
export const Route = createFileRoute("/work")({head:()=>({meta:[{title:"Selected Work | Linuka Bandara"},{name:"description",content:"Independent software products, AI and data engineering, and commercial solutions."}],links:[{rel:"canonical",href:"https://www.linukabandara.me/work"}]}),component:Work});
function Work(){return <PortfolioPage><section className="section-shell"><div className="mx-auto max-w-[1120px]"><PageHeading label="Selected work" title="Products & systems." description="Independent software products, applied AI, commercial solutions and developer infrastructure."/><CaseStudies/></div></section></PortfolioPage>}
