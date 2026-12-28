import {useEffect,useMemo,useState} from "react";
type Repo={name:string;html_url:string;language:string|null;stargazers_count:number;fork:boolean;description:string|null;pushed_at:string};
type Day={date:string;count:number;level:number};
type Data={repos:Repo[]|null;days:Day[]|null;count:number|null;time:number};
const username="LinukaBandara", key="portfolio-v2-public-github", ttl=60*60*1000;
const palette=["#2f81f7","#2dabc7","#f2d34a","#9261ce","#2fb996","#9c9c9c"];
async function json<T>(url:string,signal:AbortSignal):Promise<T|null>{try{const r=await fetch(url,{signal,headers:{Accept:"application/json"}});return r.ok?await r.json() as T:null}catch{return null}}
async function fetchData(signal:AbortSignal):Promise<Data>{
 const [profile,first,dayResult]=await Promise.all([json<{public_repos:number}>(`https://api.github.com/users/${username}`,signal),json<Repo[]>(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`,signal),json<{contributions:Day[]}>(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`,signal)]);
 let repos=Array.isArray(first)?first:null;
 if(repos&&(profile?.public_repos??0)>100){for(let page=2;page<=Math.min(10,Math.ceil((profile?.public_repos??0)/100));page++){const r=await json<Repo[]>(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed&page=${page}`,signal);if(!Array.isArray(r)){repos=null;break}repos.push(...r)}}
 const days=Array.isArray(dayResult?.contributions)?dayResult.contributions.filter(d=>typeof d.date==="string"&&Number.isFinite(d.count)&&Number.isFinite(d.level)).sort((a,b)=>a.date.localeCompare(b.date)):null;
 return {repos,days,count:typeof profile?.public_repos==="number"?profile.public_repos:repos?.length??null,time:Date.now()}
}
export function GithubHub(){
 const [data,setData]=useState<Data|null>(null),[loading,setLoading]=useState(true),[attempt,setAttempt]=useState(0);
 useEffect(()=>{const controller=new AbortController();let cached:Data|null=null;try{cached=JSON.parse(sessionStorage.getItem(key)||"null")}catch{}if(cached){setData(cached);if(attempt===0&&cached.time>Date.now()-ttl&&cached.repos&&cached.days){setLoading(false);return}}
 setLoading(true);fetchData(controller.signal).then(result=>{if(controller.signal.aborted)return;const merged={...result,repos:result.repos??cached?.repos??null,days:result.days??cached?.days??null,count:result.count??cached?.count??null};setData(merged);setLoading(false);if(result.repos&&result.days){try{sessionStorage.setItem(key,JSON.stringify(merged))}catch{}}});return()=>controller.abort()},[attempt]);
 const languages=useMemo(()=>{const counts=new Map<string,number>();data?.repos?.filter(r=>!r.fork&&r.language).forEach(r=>counts.set(r.language!,1+(counts.get(r.language!)??0)));const sorted=[...counts].sort((a,b)=>b[1]-a[1]);if(sorted.length>5)sorted.splice(5,sorted.length-5,["Other",sorted.slice(5).reduce((s,n)=>s+n[1],0)]);const sum=sorted.reduce((s,n)=>s+n[1],0);return sorted.map(([name,n],i)=>({name,pct:n/sum*100,color:palette[i]}))},[data]);
 const gradient=languages.map((l,i)=>{const start=languages.slice(0,i).reduce((s,n)=>s+n.pct,0);return `${l.color} ${start}% ${start+l.pct}%`}).join(",");
 const days=data?.days?.slice(-371)??[];const first=days[0]?new Date(days[0].date+"T12:00:00Z").getUTCDay():0;const padded=[...Array.from({length:first},()=>null),...days];const weeks=Math.ceil(padded.length/7);
 const monthLabels=Array.from({length:weeks},(_,i)=>{const d=padded[i*7]??padded[i*7+1];if(!d)return "";const date=new Date(d.date+"T12:00:00Z");return i===0||date.getUTCDate()<=7?date.toLocaleString("en",{month:"short",timeZone:"UTC"}):""});
 const stars=data?.repos?.reduce((s,r)=>s+r.stargazers_count,0);
 return <section id="github" className="pv-section pv-github">
  <div className="pv-wrap pv-github-grid">
   <div className="pv-github-intro"><p className="pv-kicker"><b>03</b> / GITHUB</p><h2>Engineering in Public.</h2><p>I actively build, iterate and share my work on GitHub — from real-world applications to AI experiments and developer tools.</p><a className="pv-btn pv-outline" href="https://github.com/LinukaBandara" target="_blank" rel="noreferrer"><span className="pv-gh-icon">●</span> View GitHub Profile ↗</a></div>
   <div className="pv-gh-panel"><div className="pv-gh-head"><strong>◉ &nbsp; LinukaBandara</strong><a href="https://github.com/LinukaBandara" target="_blank" rel="noreferrer" className="pv-small-button">Profile ↗</a></div>
    <div className="pv-gh-metrics">{[[data?.count,"Repositories"],[data?.days?.reduce((s,d)=>s+d.count,0),"Contributions"],[data?.repos?new Set(data.repos.map(r=>r.language).filter(Boolean)).size:null,"Languages"],[stars,"Stars"]].map(([value,label])=><div key={String(label)}><strong>{typeof value==="number"?value.toLocaleString():"—"}</strong><small>{label}</small></div>)}</div>
    {days.length?<div className="pv-gh-scroll"><div className="pv-heat" style={{gridTemplateColumns:`repeat(${weeks}, minmax(4px,1fr))`}} aria-label="GitHub contributions, last year">{monthLabels.map((m,i)=><span key={"m"+i} className="pv-month">{m}</span>)}{Array.from({length:7},(_,row)=>Array.from({length:weeks},(_,col)=>{const d=padded[col*7+row];return <span key={row+"-"+col} className={"pv-day pv-level-"+(d?Math.max(0,Math.min(4,d.level)):0)} title={d?`${d.date}: ${d.count} contributions`:""} aria-label={d?`${d.date}: ${d.count} contributions`:undefined}/> }))}</div></div>:<div className="pv-gh-state">{loading?"Loading public contribution activity…":"Contribution activity unavailable. View the source profile."}</div>}
    <div className="pv-gh-status"><span>{loading?"Refreshing public data…":data?.repos&&data?.days?"Public activity · last year":data?.repos||data?.days?"Partial public data":"Public data unavailable"}</span><button type="button" onClick={()=>setAttempt(a=>a+1)} disabled={loading}>Refresh ↻</button></div>
   </div>
   <div className="pv-gh-panel pv-languages"><h3>Top Languages</h3>{languages.length?<div className="pv-lang-body"><div className="pv-donut" role="img" aria-label="Primary language distribution by public repository count" style={{background:`conic-gradient(${gradient})`}}/><ul>{languages.map(l=><li key={l.name}><i style={{background:l.color}}/><span>{l.name}</span><b>{l.pct.toFixed(1)}%</b></li>)}</ul></div>:<div className="pv-gh-state">{loading?"Loading languages…":"Language breakdown unavailable."}</div>}<small className="pv-language-caption">By primary language of non-fork public repos</small></div>
  </div>
  {data?.repos?.length?<div className="pv-wrap pv-recent"><h3>Recent public repositories</h3><div>{data.repos.filter(r=>!r.fork).slice(0,4).map(r=><a key={r.name} href={r.html_url} target="_blank" rel="noreferrer"><strong>{r.name} ↗</strong><small>{r.language||"Repository"} · {new Date(r.pushed_at).toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"})}</small></a>)}</div></div>:null}
 </section>
}
