import { useState } from "react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
export function ProjectCard({project}:{project:CaseStudy}) {
 return <article className="project-card flex flex-col">
 {project.image && <a href={"/work/"+project.slug} className="block"><img src={project.image} alt={project.name+" application interface"} loading="lazy" className="w-full aspect-[16/10] object-cover object-top border-b border-white/10"/></a>}
 <div className="p-6 flex flex-col flex-1"><p className="font-mono text-xs text-emerald-400">{project.classification}</p><h2 className="mt-3 font-display text-2xl font-semibold"><a href={"/work/"+project.slug}>{project.name}</a></h2><p className="mt-1 text-sm text-zinc-400">{project.tagline}</p><p className="mt-5 text-sm leading-6 text-zinc-400">{project.summary}</p><div className="mt-5 flex flex-wrap gap-2">{project.tech.slice(0,4).map(tech=><span key={tech} className="project-tag text-zinc-300">{tech}</span>)}</div><div className="pt-6 mt-auto"><a className="outline-pill" href={"/work/"+project.slug}>Read case study</a></div></div></article>;
}
export function CaseStudies({featured=false}:{featured?:boolean}) {
 const [filter,setFilter] = useState("All");
 const categories=["All",...new Set(caseStudies.map(project=>project.category))];
 const items=featured?caseStudies.slice(0,6):caseStudies.filter(project=>filter==="All"||project.category===filter);
 return <div>{!featured&&<div className="flex flex-wrap gap-2 mb-8" aria-label="Project categories">{categories.map(category=><button key={category} type="button" aria-pressed={filter===category} onClick={()=>setFilter(category)} className={filter===category?"primary-pill":"outline-pill"}>{category}</button>)}</div>}<div className="grid gap-5 md:grid-cols-2">{items.map(project=><ProjectCard key={project.slug} project={project}/>)}</div>{featured&&<a className="outline-pill mt-8" href="/work">Explore all projects</a>}</div>;
}
