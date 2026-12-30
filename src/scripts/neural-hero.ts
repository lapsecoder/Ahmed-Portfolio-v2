// A projected network with bilateral lobes. All links and pulses are drawn
// locally, independent of WebGL and of the digit classifier below.
export function mountNeuralHero(root:HTMLElement){
  const canvas=root.querySelector('canvas')!,ctx=canvas.getContext('2d')!;
  const surface=root.querySelector<HTMLButtonElement>('.signal')!;
  const toggle=root.querySelector<HTMLButtonElement>('.motion')!;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,sqrt,PI}=Math;
  let seed=71913;
  const rand=()=> (seed=(1664525*seed+1013904223)>>>0)/4294967296;
  const dots=Array.from({length:680},(_,i)=>{
    const side=i%2?1:-1,k=Math.floor(i/2);
    const y=1-2*(k+.5)/340,az=k*2.39996+side*.08;
    const x=sqrt(1-y*y)*cos(az),z=sqrt(1-y*y)*sin(az);
    const fold=1+.062*sin(17*x+7*y)*cos(10*z-4*y)+.04*sin(18*y+5*x);
    const size=(k%6?1:.42+.52*rand())*fold;
    const X=side*(10+100*(1+x*size)*(1-.12*y));
    const Y=161*y*size+18*x*x-18*z+12*sin(x*4+y*2);
    const Z=121*z*size;
    return {X,Y,Z,x:0,y:0,z:0,r:rand()**5*2.2+.64,hot:rand()<.17,light:0};
  });
  const edges:{a:number;b:number;phase:number}[]=[];
  dots.forEach((p,i)=>{
    const nearby=dots.map((q,j)=>({j,d:(p.X-q.X)**2+(p.Y-q.Y)**2+(p.Z-q.Z)**2})).sort((a,b)=>a.d-b.d);
    for(const {j} of nearby.slice(1,6))if(j>i)edges.push({a:i,b:j,phase:rand()});
    if(i%16===0)edges.push({a:i,b:i%2?i-1:i+1,phase:rand()});
  });
  let mx=280,my=245,inside=false,last=0,t=0,paused=reduce.matches,visible=false,frame=0;
  let impulse=-10,origin=dots[0],dark=false;
  const ink=()=>dark?'#f2c8a0':'#4a3024';
  const copper=()=>dark?'#ff9c60':'#af4119';
  function spot(x:number,y:number,r:number){
    ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fill();
  }
  function paint(){
    ctx.clearRect(0,0,560,490);
    const yaw=.32*sin(.33*t)+.14+(inside?(mx-280)*.0014:0);
    const pitch=-.32+.08*sin(t*.55)+(inside?(my-245)*.001:0);
    const pulseAge=t-impulse;
    const zoom=1+.015*sin(1.55*t);
    ctx.strokeStyle=ink();ctx.globalAlpha=.2;ctx.lineWidth=.65;
    for(let i=0;i<96;i++){
      const a=i*PI/48,r=i%8?222:227;
      ctx.beginPath();ctx.moveTo(280+248*cos(a),245+218*sin(a));ctx.lineTo(280+(r+30)*cos(a),245+r*sin(a));ctx.stroke();
    }
    ctx.setLineDash([2,6]);ctx.beginPath();ctx.ellipse(280,245,246,213,0,0,2*PI);ctx.stroke();ctx.setLineDash([]);
    dots.forEach(p=>{
      const xx=p.X*cos(yaw)+p.Z*sin(yaw),zz=p.Z*cos(yaw)-p.X*sin(yaw);
      const yy=p.Y*cos(pitch)-zz*sin(pitch);
      p.z=zz*cos(pitch)+p.Y*sin(pitch);
      const scale=zoom*900/(960-p.z);
      p.x=280+(xx*.986+yy*.17)*scale;
      p.y=237+(yy*.986-xx*.17)*scale;
      const d=inside?Math.hypot(p.x-mx,p.y-my):1000;
      const wave=pulseAge<1.8?Math.abs(Math.hypot(p.X-origin.X,p.Y-origin.Y,p.Z-origin.Z)-pulseAge*315):999;
      p.light=Math.max(0,1-d/85,1-wave/50);
    });
    for(const {a,b,phase} of edges){
      const p=dots[a],q=dots[b],front=(p.z+q.z+340)/680;
      const lit=(p.light+q.light)*.5;
      ctx.strokeStyle=lit>.12||phase<.53?copper():ink();
      ctx.globalAlpha=Math.min(1,.06+front*.4+lit*.72);
      ctx.lineWidth=.35+front*.9+lit*1.3;
      ctx.beginPath();ctx.moveTo(p.x,p.y);
      const bow=(phase-.5)*.32,cx=(p.x+q.x)/2+(q.y-p.y)*bow,cy=(p.y+q.y)/2-(q.x-p.x)*bow;
      ctx.quadraticCurveTo(cx,cy,q.x,q.y);ctx.stroke();
      if(phase<.035){
        const u=(t*.56+phase*88)%1,s=1-u;
        ctx.fillStyle=copper();ctx.globalAlpha=.95;
        spot(s*s*p.x+2*u*s*cx+u*u*q.x,s*s*p.y+2*u*s*cy+u*u*q.y,1.8);
      }
    }
    for(const p of dots){
      const front=(p.z+190)/380;
      const r=(p.r+(p.hot?1.35:0))*(.57+front)+p.light*2.5;
      ctx.fillStyle=p.hot||p.light>.1?copper():ink();
      if(p.hot||p.light>.1){ctx.globalAlpha=.09+p.light*.15;spot(p.x,p.y,r*2.65)}
      ctx.globalAlpha=Math.min(1,.32+front*.69+p.light);spot(p.x,p.y,r);
      if(r>2.4){ctx.fillStyle=dark?'#fff0ba':'#fff6e2';spot(p.x-.2*r,p.y-.22*r,r*.34)}
    }
    ctx.globalAlpha=1;
  }
  function request(){if(visible&&!frame&&!document.hidden)frame=requestAnimationFrame(tick)}
  function tick(now:number){
    frame=0;
    if(!visible)return;
    if(!paused&&now-last<32){request();return}
    if(!paused)t+=Math.min(.06,(now-last)/1000);
    last=now;paint();
    if(!paused)request();
  }
  function motion(){
    toggle.textContent=paused?'Play':'Pause';
    toggle.setAttribute('aria-pressed',String(paused));request();
  }
  toggle.onclick=()=>{paused=!paused;motion()};
  reduce.onchange=()=>{paused=reduce.matches;motion()};
  surface.onpointermove=e=>{
    const r=canvas.getBoundingClientRect();
    mx=(e.clientX-r.left)*560/r.width;my=(e.clientY-r.top)*490/r.height;inside=true;request();
  };
  surface.onpointerleave=()=>{inside=false;request()};
  surface.onclick=e=>{
    const rect=canvas.getBoundingClientRect();
    const x=e.detail?(e.clientX-rect.left)*560/rect.width:280,y=e.detail?(e.clientY-rect.top)*490/rect.height:245;
    const dist=(p:typeof origin)=>Math.hypot(p.x-x,p.y-y);
    origin=dots.reduce((a,b)=>dist(a)<dist(b)?a:b);impulse=t;
    if(paused)impulse-=.24;
    request();
  };
  const theme=()=>{dark=document.documentElement.classList.contains('dark');request()};
  new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new ResizeObserver(()=>{
    const scale=Math.max(1,Math.min(2,canvas.clientWidth*devicePixelRatio/560));
    canvas.width=Math.round(560*scale);canvas.height=Math.round(490*scale);
    ctx.setTransform(canvas.width/560,0,0,canvas.height/490,0,0);request();
  }).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(canvas);
  document.addEventListener('visibilitychange',request);
  motion();theme();
}
