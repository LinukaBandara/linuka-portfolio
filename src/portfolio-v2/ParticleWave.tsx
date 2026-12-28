import {useEffect,useRef} from "react";
export function ParticleWave(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;const c=canvas.getContext("2d");if(!c)return;
  let width=0,height=0,dpr=1,frame=0,visible=true,active=true,last=0;let mx=-1,my=-1,px=-1,py=-1;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  const resize=()=>{const r=canvas.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);c.setTransform(dpr,0,0,dpr,0,0);if(media.matches)draw(0)};
  const parent=canvas.parentElement!;
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height};
  const leave=()=>{mx=-1;my=-1};
  const draw=(ms:number)=>{
   if(!width||!height)return;
   const t=ms*.00042;px+=(mx-px)*.075;py+=(my-py)*.075;
   c.clearRect(0,0,width,height);
   const nr=width<700?34:49,nc=width<700?115:181;
   const buckets=Array.from({length:8},()=>[] as number[][]);
   for(let j=nr-1;j>=0;j--){
    const v=j/(nr-1);
    for(let i=0;i<nc;i++){
     const u=i/(nc-1),x0=width*(.04+1.02*u+(v-.5)*.12);
     const ridge=.88-.69*Math.exp(-Math.pow((u-.49)/.22,2))-.62*Math.exp(-Math.pow((u-1.01)/.32,2))-.12*Math.exp(-Math.pow((u-.70)/.20,2));
     const flutter=.042*Math.sin(u*15+v*6+t)+.028*Math.cos(u*27-v*10+t*.7);
     const y0=height*(ridge+v*(.36+.045*Math.sin(u*11+t))+flutter+(.5-v)*.045*Math.sin(t+u*8));
     const influence=px<0?0:Math.exp(-((x0/width-px)**2+(y0/height-py)**2)*35);
     const x=x0+influence*Math.sin(v*8+t)*8,y=y0-influence*height*.095;
     const fade=Math.min(1,Math.max(0,u*3.4))*Math.min(1,Math.max(0,(1.09-u)*7));
     const crest=Math.abs(v-(.12+.075*Math.sin(u*9+t)))<.061||Math.abs(v-(.86+.06*Math.sin(u*8+t)))<.026;
     const pulse=Math.exp(-Math.pow((u-(.48+.1*Math.sin(t*.6)))/.15,2));
     const isOrange=crest||((u>.65||u<.35)&&Math.sin(i*.21+j*.25+t)> .75);
     const lum=Math.min(3,Math.floor(fade*(isOrange?1.8+pulse*1.5: .9+2.3*(1-v))));
     if(lum<0)continue;const sz=(.47+(1-v)*.76+(crest?.42:0))*Math.max(.7,Math.min(1.15,height/370));
     buckets[(isOrange?4:0)+lum].push([x,y,sz]);
    }
   }
   const colors=["rgba(200,205,210,.14)","rgba(215,220,224,.32)","rgba(230,235,238,.62)","rgba(250,250,250,.9)","rgba(255,96,9,.13)","rgba(255,99,14,.35)","rgba(255,112,22,.8)","rgba(255,175,65,1)"];
   for(let k=0;k<8;k++){c.fillStyle=colors[k];c.beginPath();for(const [x,y,r] of buckets[k]){c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)}if(k===7){c.shadowColor="#ff6200";c.shadowBlur=13*dpr}c.fill();c.shadowBlur=0}
   for(let i=0;i<22;i++){const x=width*((i*0.61803398875+.1)%1),y=height*((i*.317+.1)%1);const a=.16+.24*Math.sin(t*2+i);if(a<=0)continue;c.fillStyle="rgba(255,92,10,"+a+")";c.beginPath();c.arc(x,y,.9+(i%3)*.55,0,Math.PI*2);c.fill()}
  };
  const loop=(ms:number)=>{if(!active)return;if(visible&&!media.matches&&ms-last>30){last=ms;draw(ms)}frame=requestAnimationFrame(loop)};
  const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});io.observe(canvas);
  const changed=()=>{if(media.matches)draw(0)};media.addEventListener("change",changed);
  parent.addEventListener("pointermove",move);parent.addEventListener("pointerleave",leave);
  resize();draw(0);frame=requestAnimationFrame(loop);
  return()=>{active=false;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();media.removeEventListener("change",changed);parent.removeEventListener("pointermove",move);parent.removeEventListener("pointerleave",leave)};
 },[]);
 return <canvas ref={ref} className="pv-wave" aria-hidden="true"/>;
}
