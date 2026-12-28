import { createFileRoute, notFound } from "@tanstack/react-router";
import { CaseStudy } from "../portfolio-v2/PortfolioV2";
import { projects } from "../portfolio-v2/projects";
export const Route=createFileRoute("/work/$slug")({
 loader:({params})=>{const project=projects.find(p=>p.slug===params.slug);if(!project)throw notFound();return project},
 head:({loaderData})=>({meta:[{title:loaderData?loaderData.name+" | Linuka Bandara":"Work | Linuka Bandara"},{name:"description",content:loaderData?.overview??"Selected engineering work"}],links:loaderData?[{rel:"canonical",href:"https://www.linukabandara.me/work/"+loaderData.slug}]:[]}),
 component:ProjectPage
});
function ProjectPage(){return <CaseStudy p={Route.useLoaderData()}/>}
