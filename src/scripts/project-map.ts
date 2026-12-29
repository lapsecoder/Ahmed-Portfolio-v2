import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function mountMap(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const context = canvas.getContext('webgl2', { alpha:true, antialias:true });
  if (!context) return; // The four illustrated links work without WebGL.
  const renderer = new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-640,640,330,-330,1,5000);
  const v = (x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const surface=(color:number,metalness=.1,roughness=.42)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const paper=surface(0xfff6e5), rim=surface(0xc8b6a0,.45), graphite=surface(0x312d2b,.35),
    copper=surface(0xb85427,.48,.25), steel=surface(0x908981,.65,.24), black=surface(0x221f20),
    glow=new T.MeshBasicMaterial({color:0xffad69}), white=new T.MeshBasicMaterial({color:0xfff7d9});
  scene.add(new T.HemisphereLight(0xfffaff,0xffdfbe,1.7));
  for(const [x,y,z,intensity] of [[-400,680,230,2],[320,320,-350,1.55],[80,120,500,.4]]) {
    const light=new T.DirectionalLight(0xfff9ef,intensity);
    light.position.set(x,y,z); scene.add(light);
  }
  // Coordinates correspond to the initial elevated view of the tabletop.
  const floor=(x:number,y:number,h=0)=>v(x-640,h,(y-330)/.55);
  function add(parent:T.Object3D,geometry:T.BufferGeometry,material:T.Material,p=v()){
    const m=new T.Mesh(geometry,material); m.position.copy(p);parent.add(m);return m;
  }
  function group(parent:T.Object3D,p=v()){
    const g=new T.Group();g.position.copy(p);parent.add(g);return g;
  }
  const box=(g:T.Object3D,w:number,h:number,d:number,m:T.Material,p=v(),r=0)=>
    add(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,p);
  const ballGeo=new T.SphereGeometry(1,16,12);
  function bead(g:T.Object3D,p:T.Vector3,r:number,m:T.Material){
    const b=add(g,ballGeo,m,p);b.scale.setScalar(r);return b;
  }
  function ring(g:T.Object3D,r:number,t:number,m:T.Material,y=0){
    const mesh=add(g,new T.TorusGeometry(r,t,8,80),m,v(0,y));mesh.rotation.x=Math.PI/2;return mesh;
  }
  function tube(g:T.Object3D,pts:T.Vector3[],r:number,m:T.Material,count=32){
    const path=new T.CatmullRomCurve3(pts);
    add(g,new T.TubeGeometry(path,count,r,8,false),m);
    return path;
  }
  function softTexture(){
    const c=document.createElement('canvas'); c.width=c.height=128;
    const ctx=c.getContext('2d')!,grad=ctx.createRadialGradient(64,64,0,64,64,64);
    for(const [n,a] of [[0,1],[.35,.52],[.75,.09],[1,0]])grad.addColorStop(n,'rgba(255,255,255,'+a+')');
    ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c);
  }
  const soft=softTexture();
  const shade=new T.MeshBasicMaterial({map:soft,transparent:true,color:0x573420,opacity:.44,depthWrite:false});
  function bloom(g:T.Object3D,p:T.Vector3,size:number){
    const s=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xff832f,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));
    s.position.copy(p);s.scale.setScalar(size);g.add(s);return s;
  }
  const stations=[[330,466],[514,293],[812,385],[959,199]].map(([x,y])=>group(scene,floor(x,y)));
  const hubs:T.Group[]=[],halos:T.Mesh[]=[];
  stations.forEach((g,i)=>{
    const shadow=add(g,new T.PlaneGeometry(315,240),shade,v(13,.2,14));
    shadow.rotation.x=-Math.PI/2;
    const base=group(g);base.rotation.y=.74;
    box(base,117,10,117,rim,v(0,6),4);
    box(base,112,4,112,paper,v(0,12),2);
    box(base,88,12,88,copper,v(0,20),3);
    box(base,90,4,90,glow,v(0,26),2);
    box(base,110,9,110,rim,v(0,32),3);
    box(base,107,4,107,paper,v(0,38),2);
    ring(base,34,1,copper,40);
    ring(base,29,1,glow,41);
    for(let k=0;k<=i;k++)box(base,4,2,1,copper,v(29-k*7,32,55));
    bloom(g,v(0,48,6),104);
    hubs.push(group(g,v(0,54)));
    halos.push(ring(g,91,1.3,copper,1));
  });
  // Braided route with a bright inner conductor and travelling pulses.
  const route=[[330,466],[438,499],[554,473],[550,413],[426,352],[447,308],[514,293],
    [610,302],[693,363],[812,385],[898,363],[905,309],[792,241],[799,189],[868,174],[959,199]];
  const path=tube(scene,route.map(([x,y])=>floor(x,y,10)),8,graphite,240);
  const routeShade=new T.MeshBasicMaterial({color:0x4e2d16,transparent:true,opacity:.1,depthWrite:false});
  for(const r of [10,16,23])tube(scene,route.map(([x,y])=>floor(x+4,y+4,0)),r,routeShade,160);
  for(const [offset,mat] of [[-6,rim],[0,copper],[5,glow]] as const){
    const points=path.getPoints(210).map((p,i)=>{
      const tangent=path.getTangent(i/210);
      return p.add(v(-tangent.z*offset,Math.sqrt(64-offset*offset),tangent.x*offset));
    });
    tube(scene,points,offset===0?2.4:1.1,mat,210);
  }
  const pulses=Array.from({length:6},()=>{const b=bead(scene,v(),4,white);bloom(b,v(),10);return b});
  // WriteTrace — metal pen, nib and cursive stroke.
  const pen=group(hubs[0],v(-36,5,17));pen.rotation.z=-.61;pen.rotation.x=-.24;
  function barrel(top:number,bottom:number,length:number,y:number,m:T.Material){
    add(pen,new T.CylinderGeometry(top,bottom,length,28),m,v(0,y));
  }
  barrel(6,0,22,11,copper);barrel(8,6,35,39,graphite);barrel(9,9,75,94,steel);
  barrel(8,8,9,136,graphite);barrel(6,6,5,143,rim);
  for(const y of [25,49,55,59,126,132])barrel(9.4,9.4,2,y,rim);
  box(pen,3,38,4,paper,v(0,110,10),1);
  tube(hubs[0],[[-36,17],[-28,-14],[-18,-20],[-24,11],[0,-13],[-4,7],[12,-4],[18,0],[41,-14]].map(([x,z])=>v(x,4,z)),1.4,copper);
  // MovieMind — two curved strips around a connected feature graph.
  const film=hubs[1];
  for(const side of [0,Math.PI]){
    for(let j=-4;j<=4;j++){
      const a=side+j*.26;
      const cell=group(film,v(69*Math.cos(a),49,69*Math.sin(a)));
      cell.rotation.y=Math.PI/2-a;
      box(cell,18.5,47,1.8,black);
      box(cell,15,31,2.1,j%3===0?steel:graphite);
      for(const y of [-20,20])for(const x of [-6,0,6])box(cell,3,3,2.4,paper,v(x,y));
    }
  }
  const points=[v(0,96),v(0,12),...Array.from({length:8},(_,i)=>v(40*Math.cos(i*.785),i%2?40:68,38*Math.sin(i*.785)))];
  points.forEach((p,i)=>{
    bead(film,p,5,copper);
    if(i>1)for(const j of [i%2,i===9?2:i+1])tube(film,[p,points[j]],1.1,rim,2);
  });
  // ResumeForge — three marked-up document layers.
  const docs=hubs[2];docs.rotation.y=-.42;
  for(let j=2;j>=0;j--){
    const sheet=group(docs,v(10*j-10,53+5*j,-15*j+8));
    box(sheet,63,86,2,j===0?paper:rim,v(),1);
    box(sheet,27,5,1,graphite,v(-10,31,1));
    for(let i=0;i<8;i++)box(sheet,i%3?44:30,2,1,i===5?copper:steel,v(i%3?-1:-8,18-i*7,1));
  }
  ring(docs,65,3,copper,42);ring(docs,69,1,glow,46);
  // DeepShield — pixel inspection plane passing through a floating image.
  const scan=hubs[3];scan.rotation.y=.48;
  box(scan,91,84,7,graphite,v(0,52),4);
  for(let x=0;x<9;x++)for(let y=0;y<8;y++){
    const material=(x-6)**2+(y-5)**2<2?glow:y<4-Math.abs(x-3)*.65?copper:y<5-Math.abs(x-7)?steel:rim;
    box(scan,8.4,8.4,2,material,v((x-4)*9,20+y*9,4));
  }
  const beam=box(scan,113,2,20,glow,v(0,52,4));
  for(const x of [-55,55])for(const y of [5,100]){
    box(scan,3,18,3,copper,v(x,y+(y>50?-9:9),8));box(scan,18,3,3,copper,v(x*.86,y,8));
  }
  const links=Array.from(root.querySelectorAll<HTMLAnchorElement>('.station'));
  const buttons=Array.from(root.querySelectorAll<HTMLButtonElement>('[data-focus]'));
  const expand=root.querySelector<HTMLButtonElement>('[data-expand]')!;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let layoutDirty=true;
  let selected=-1,angle=0,elevation=Math.asin(.55),narrow=false,visible=true,frame=0;
  let width=1,height=1,span=1280,targetSpan=1280;
  const center=v(),destination=v(),ray=new T.Raycaster();
  const targets=stations.map(g=>{
    const hit=add(g,new T.SphereGeometry(76,12,8),new T.MeshBasicMaterial({visible:false}),v(0,68));
    return hit;
  });
  function theme(){
    const dark=document.documentElement.classList.contains('dark');
    paper.color.setHex(dark?0x65594c:0xfff6e5);rim.color.setHex(dark?0x998576:0xc8b6a0);
    graphite.color.setHex(dark?0x615046:0x312d2b);
    shade.opacity=dark ? .75 : .44;
    draw();
  }
  function focus(index:number){
    layoutDirty=true;
    selected=narrow&&index<0?0:index;
    if(selected<0){angle=0;elevation=Math.asin(.55)}
    root.classList.toggle('zoomed',selected>=0);
    destination.set(0,0,0);
    targetSpan=Math.max(1280,660*width/height);
    if(selected>=0){
      destination.copy(stations[selected].position);
      targetSpan=narrow?Math.max(360,520*width/height):Math.max(640,400*width/height);
      destination.y=narrow?6:70;
    }
    links.forEach((a,i)=>{
      a.classList.toggle('active',i===selected);
      a.hidden=selected>=0&&i!==selected;
      buttons[i].setAttribute('aria-pressed',String(i===selected));
      halos[i].visible=selected===i;
    });
    draw();
  }
  function reset(){angle=0;elevation=Math.asin(.55);focus(-1)}
  function resize(){
    width=root.clientWidth;height=root.clientHeight;
    if(!width||!height)return;
    renderer.setSize(width,height,false);
    const prev=narrow;narrow=width<980;
    focus(prev!==narrow?-1:selected);
    span=targetSpan;center.copy(destination);
  }
  function draw(){
    if(!frame&&visible)frame=requestAnimationFrame(render);
  }
  function render(time:number){
    frame=0;
    const t=motion.matches?0:time/1000;
    const blend=motion.matches?1:.135;
    span+=(targetSpan-span)*blend;center.lerp(destination,blend);
    camera.left=-span/2;camera.right=span/2;
    camera.top=span*height/width/2;camera.bottom=-camera.top;
    camera.position.set(Math.sin(angle)*Math.cos(elevation),Math.sin(elevation),Math.cos(angle)*Math.cos(elevation)).multiplyScalar(2100).add(center);
    camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    if(layoutDirty && selected<0){
      const cardWidth=links[0].offsetWidth;
      links.forEach((link,i)=>{
        const p=stations[i].position.clone().project(camera);
        const x=(p.x+1)*width/2+(i<2?-1:1)*Math.max(158,width*.14);
        const y=(1-p.y)*height/2+[-.175,-.17,.084,.03][i]*height;
        const edge=cardWidth/2+14;
        link.style.left=Math.max(edge,Math.min(width-edge,x))+'px';
        link.style.top=Math.max(116,Math.min(height-120,y))+'px';
      });
    }else if(layoutDirty){
      const link=links[selected];
      link.style.left=narrow?'50%':'78%';link.style.top=narrow?'70%':'48%';
    }
    layoutDirty=Math.abs(span-targetSpan)>.1||center.distanceTo(destination)>.1;
    hubs.forEach((h,i)=>h.position.y=54+Math.sin(1.55*t+i)*4);
    film.rotation.y=Math.sin(.6*t)*.34;
    beam.position.y=52+37*Math.sin(t*1.65);
    pulses.forEach((b,i)=>{path.getPointAt((t*.055+i/6+.06)%1,b.position);b.position.y+=11});
    renderer.render(scene,camera);
    if(!motion.matches)draw();
  }
  function pick(e:PointerEvent){
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
    return targets.indexOf(ray.intersectObjects(targets,false)[0]?.object as typeof targets[number]);
  }
  let drag:{x:number;y:number;start:number;tilt:number;id:number}|undefined;
  canvas.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return;
    drag={x:e.clientX,y:e.clientY,start:angle,tilt:elevation,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag){canvas.style.cursor=pick(e)>=0?'pointer':'grab';return}
    if(drag.id!==e.pointerId)return;
    const limit=selected<0 ? .18 : Math.PI*2;
    layoutDirty=true;
    angle=T.MathUtils.clamp(drag.start+(drag.x-e.clientX)*.006,-limit,limit);
    elevation=T.MathUtils.clamp(drag.tilt+(e.clientY-drag.y)*.004,.4,.78);
    draw();
  };
  canvas.onpointercancel=()=>{drag=undefined};
  canvas.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5){
      const index=pick(e);
      if(index>=0&&selected===index)links[index].click();
      else if(index>=0)focus(index);
      else reset();
    }
    drag=undefined;
  };
  buttons.forEach((b,i)=>b.onclick=()=>focus(i));
  root.querySelector<HTMLButtonElement>('[data-reset]')!.onclick=reset;
  expand.hidden=!document.fullscreenEnabled;
  expand.onclick=()=>document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();
  document.addEventListener('fullscreenchange',()=>{expand.title=document.fullscreenElement?'Exit full screen':'Expand map';expand.setAttribute('aria-label',expand.title)});
  root.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
  root.querySelectorAll<HTMLElement>('.map-nav,.guide').forEach(el=>el.hidden=false);
  root.classList.add('ready');
  resize();theme();
  const observer=new ResizeObserver(resize);observer.observe(root);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;draw()}).observe(root);
  motion.addEventListener('change',draw);
  document.addEventListener('visibilitychange',draw);
  new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  canvas.addEventListener('webglcontextlost',()=>{
    visible=false;root.classList.remove('ready');
    observer.disconnect();
    links.forEach(a=>{a.hidden=false;a.classList.remove('active')});
    root.querySelectorAll<HTMLElement>('.map-nav,.guide').forEach(el=>el.hidden=true);
  });
}
