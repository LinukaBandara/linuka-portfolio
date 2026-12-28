import { createFileRoute } from "@tanstack/react-router";
import { PortfolioV2 } from "../portfolio-v2/PortfolioV2";
export const Route = createFileRoute("/")({ component: PortfolioV2, head:()=>({links:[{rel:"canonical",href:"https://www.linukabandara.me/"}]}) });
