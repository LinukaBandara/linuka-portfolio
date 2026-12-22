import {createFileRoute} from "@tanstack/react-router";
import {PortfolioPage} from "@/components/portfolio-page";
import {About} from "@/sections/about";
import {Education} from "@/sections/education";

export const Route=createFileRoute("/about")({head:()=>({meta:[{title:"About | Linuka Bandara"}],links:[{rel:"canonical",href:"https://www.linukabandara.me/about"}]}),component:Page});
function Page(){return <PortfolioPage><About/><Education/></PortfolioPage>}
