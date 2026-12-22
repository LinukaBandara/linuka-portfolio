import {createFileRoute} from "@tanstack/react-router";
import {PortfolioPage} from "@/components/portfolio-page";
import {Contact} from "@/sections/contact";

export const Route=createFileRoute("/contact")({head:()=>({meta:[{title:"Contact | Linuka Bandara"}],links:[{rel:"canonical",href:"https://www.linukabandara.me/contact"}]}),component:Page});
function Page(){return <PortfolioPage><Contact/></PortfolioPage>}
