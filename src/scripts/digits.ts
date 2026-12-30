import model from './digit-model.json';

export type Point = [number,number];
const layers=model.map(({weights,scale,bias})=>{
  const packed=new Int8Array(Uint8Array.from(atob(weights),c=>c.charCodeAt(0)).buffer);
  return {bias,w:Float32Array.from(packed,q=>q*scale)};
});

// Center the strokes without stretching narrow digits. Rasterize at 8x the
// model resolution and average blocks, retaining antialiasing at the edges.
export function raster(strokes:Point[][],radius=4.6){
  const flat=strokes.flat();
  if(!flat.length)return null;
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(const [x,y] of flat){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const span=Math.max(x1-x0,y1-y0);
  if(span<.065)return null;
  const ink=new Uint8Array(4096),pixels=new Float32Array(64);
  const stamp=(x:number,y:number)=>{
    for(let j=Math.max(0,Math.ceil(y-radius));j<=Math.min(63,y+radius);j++)
      for(let i=Math.max(0,Math.ceil(x-radius));i<=Math.min(63,x+radius);i++)
        if((i-x)**2+(j-y)**2<=radius*radius)ink[j*64+i]=1;
  };
  for(const path of strokes){
    let a=0,b=0;
    path.forEach(([rawX,rawY],k)=>{
      const x=32+(rawX-(x0+x1)/2)*53/span,y=32+(rawY-(y0+y1)/2)*53/span;
      if(!k)stamp(x,y);
      else{
        const n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)));
        for(let j=1;j<=n;j++)stamp(a+(x-a)*j/n,b+(y-b)*j/n);
      }
      a=x;b=y;
    });
  }
  for(let i=0;i<4096;i++)pixels[(i>>9)*8+((i%64)>>3)]+=ink[i]/64;
  return pixels;
}

export function classify(pixels:Float32Array){
  let input: ArrayLike<number>=pixels;
  layers.forEach(({w,bias},layer)=>{
    const source=input;
    input=bias.map((b,i)=>{
      let sum=b;
      for(let j=0;j<source.length;j++)sum+=source[j]*w[i*source.length+j];
      return layer===layers.length-1?sum:Math.max(0,sum);
    });
  });
  const scores=Array.from(input),max=Math.max(...scores);
  const probs=scores.map(s=>Math.exp((s-max)/1.65));
  const total=probs.reduce((a,b)=>a+b);
  return probs.map((p,digit)=>({digit,score:p/total})).sort((a,b)=>b.score-a.score);
}

// The pixel model discards pen order. Compare the trajectory against common
// handwriting variants as independent evidence, especially for retraced lines.
// Each pair of digits below is an (x,y) point on a 10 by 10 reference grid.
const forms=[
  ['51 31 13 16 28 49 69 88 96 93 81 51','51 32 24 26 38 59 78 86 84 72 51'],
  ['40 49','14 41 49','23 51 39','33 60 39','23 50 59 29 89'],
  ['13 21 51 72 73 64 19 89','11 61 82 83 75 46 18 99','12 31 61 82 74 26 18 19 38 67 99','11 71 82 84 66 29 99','21 50 71 73 55 27 18 39 97'],
  ['11 81 44 65 86 87 79 49 28','12 31 61 72 73 54 34 65 86 87 79 39 18','11 61 52 34 65 86 78 59 29','12 41 71 83 64 45 75 87 69 39 18'],
  ['71 06 96 76 71 79','41 15 16 96 66 61 69'],
  ['91 21 14 54 75 86 88 69 39 18','81 31 24 55 76 77 58 29 18','90 20 15 34 64 86 88 69 39 18'],
  ['81 51 32 14 17 38 59 78 86 75 54 35 16','70 31 14 17 39 69 87 86 74 44 25 17','71 42 24 16 28 49 78 86 74 44 26'],
  ['11 91 39','10 80 59','13 11 91 55 49'],
  ['51 31 22 23 45 76 87 78 59 39 18 17 35 74 82 61 41','55 23 22 41 71 83 64 25 17 29 59 88 86 55','54 34 22 31 61 72 64 45 26 28 39 69 88 86 54','41 21 12 14 46 48 29 09 07 16 36 78 99 96 84 52 20','61 41 22 23 56 58 39 19 08 17 36 77 88 96 84 51','41 22 24 45 67 68 49 29 18 17 35 74 81 60 30'],
  ['84 72 51 31 13 24 45 74 82 88 79','71 41 23 24 35 55 74 71 78 59 29','71 41 22 13 24 45 74 82 39','83 61 31 12 14 35 65 83 86 68 49']
];
const count=32;
function trajectory(path:Point[]){
  const length=[0];
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  path.forEach(([x,y],i)=>{
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    if(i)length.push(length[i-1]+Math.hypot(x-path[i-1][0],y-path[i-1][1]));
  });
  const span=Math.max(right-left,bottom-top);
  if(!span)return [];
  const width=Math.max(right-left,span*.55),height=Math.max(bottom-top,span*.75);
  const result:Point[]=[];
  for(let i=0,j=1;i<count;i++){
    const d=length[length.length-1]*i/(count-1);
    while(j<path.length-1&&length[j]<d)j++;
    const f=(d-length[j-1])/(length[j]-length[j-1]||1);
    const [x,y]=path[j-1];
    result.push([(x+(path[j][0]-x)*f-(left+right)/2)/width,(y+(path[j][1]-y)*f-(top+bottom)/2)/height]);
  }
  return result;
}
const references=forms.map(variants=>variants.map(s=>trajectory(s.split(' ').map(p=>[+p[0],+p[1]] as Point))));

// Banded dynamic time warping allows the turns to fall at slightly different
// points along a stroke, but keeps their order and endpoints significant.
function distance(a:Point[],b:Point[]){
  let prev=new Float64Array(count+1).fill(Infinity),row=new Float64Array(count+1);
  prev[0]=0;
  for(let i=1;i<=count;i++){
    row.fill(Infinity);
    const [x,y]=a[i-1];
    for(let j=Math.max(1,i-5);j<=Math.min(count,i+5);j++){
      const dx=x-b[j-1][0],dy=y-b[j-1][1];
      row[j]=dx*dx+dy*dy+Math.min(prev[j-1],prev[j]+.004,row[j-1]+.004);
    }
    const tmp=row;row=prev;prev=tmp;
  }
  return prev[count]/count;
}

// At a crossing, measure the two signed areas. A figure eight winds
// around its two lobes in opposite directions. Ignore small pen hooks.
function opposingLoops(path:Point[]){
  const cross=(a:Point,b:Point,c:Point)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const area=(loop:Point[])=>loop.reduce((sum,p,i)=>sum+cross([0,0],p,loop[(i+1)%loop.length]),0)/2;
  for(let i=0;i<path.length-1;i++){
    for(let j=i+5;j<Math.min(path.length-1,i+path.length-4);j++){
      const a=path[i],b=path[i+1],c=path[j],d=path[j+1];
      if(cross(a,b,c)*cross(a,b,d)>=0||cross(c,d,a)*cross(c,d,b)>=0)continue;
      const first=area(path.slice(i+1,j+1));
      const second=area(path.slice(j+1).concat(path.slice(0,i+1)));
      if(first*second<0&&Math.min(Math.abs(first),Math.abs(second))>.035)return true;
    }
  }
  return false;
}

// Compare the ink itself in addition to the sequence. Sample each stroke
// independently so lifting the pen never inserts a phantom diagonal.
const additionalShapes=[
  ['50 21 13 16 28 59 88 96 93 81 50'],
  ['13 41 49/19 89','23 51 59/19 89'],
  ['00 20 31 32 34 26 09 99','01 31 52 54 46 19 99','12 31 51 72 73 64 18/18 99'],
  ['10 50 42 24 55 77 68 49 29'],
  ['60 03 93/60 59','60 03 93/60 69','70 04 94/70 69','50 03 93/50 59','60 04 94/60 69','60 05 95/60 69','40 15 96/70 79','10 15 85/60 69','60 13 04 94/60 59'],
  ['11 14 44 76 78 59 29/11 81'],
  ['80 41 14 17 39 69 87 85 64 44 25 16'],
  ['10 90 39/25 75','11 91 49/35 85'],
  ['50 21 13 35 65 83 71 50/35 17 29 69 87 65 35'],
  ['41 20 02 04 16 46 65 73 71 50 20/72 69','51 21 03 15 36 65 73 61 41/71 79','50 21 13 24 55 74 72 60 40/72 79','31 11 03 15 46 65 74 72 60 30/73 69']
];

function shape(paths:Point[][]){
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const path of paths)for(const [x,y] of path){
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  const span=Math.max(right-left,bottom-top);
  if(!span)return [];
  const w=Math.max(right-left,.53*span),h=Math.max(bottom-top,.6*span);
  const points:Point[]=[];
  for(const path of paths){
    let remaining=0;
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];
      const dx=(b[0]-a[0])/w,dy=(b[1]-a[1])/h;
      const length=Math.hypot(dx,dy);
      if(!length)continue;
      const x=(a[0]-(left+right)/2)/w,y=(a[1]-(top+bottom)/2)/h;
      for(;remaining<length;remaining+=.06){
        points.push([x+dx*remaining/length,y+dy*remaining/length]);
        if(points.length>=128)return points;
      }
      remaining-=length;
    }
  }
  return points;
}
const inkReferences=forms.map((list,digit)=>[...list,...additionalShapes[digit]].map(code=>
  shape(code.split('/').map(stroke=>stroke.split(' ').map(p=>[+p[0],+p[1]] as Point)))
));

// Symmetric Chamfer distance penalizes both missing and extra lines.
function shapeDistance(a:Point[],b:Point[]){
  const nearest=new Float64Array(b.length).fill(.16);
  let cost=0;
  for(const [x,y] of a){
    let minimum=.16;
    for(let i=0;i<b.length;i++){
      const dx=x-b[i][0],dy=y-b[i][1],d=dx*dx+dy*dy;
      if(d<nearest[i])nearest[i]=d;
      if(d<minimum)minimum=d;
    }
    cost+=minimum;
  }
  return (cost/a.length+nearest.reduce((sum,d)=>sum+d,0)/b.length)/2;
}

function pathEvidence(path:Point[]){
  const trace=trajectory(path);
  if(!trace.length)return null;
  const reverse=[...trace].reverse();
  const distances=references.map(variants=>Math.min(...variants.map(ref=>Math.min(distance(trace,ref),distance(reverse,ref)))));
  const end=trace[count-1];
  let twoLoops=false;
  if(Math.hypot(end[0]-trace[0][0],end[1]-trace[0][1])<.34){
    twoLoops=opposingLoops(trace);
    for(const digit of [0,8]){
      for(let offset=2;offset<count;offset+=2){
        const shifted=trace.slice(offset).concat(trace.slice(0,offset));
        const backwards=[...shifted].reverse();
        for(const ref of references[digit]){
          distances[digit]=Math.min(distances[digit],distance(shifted,ref),distance(backwards,ref));
        }
      }
    }
  }
  const best=Math.min(...distances);
  const weight=Math.max(0,1-best/.105);
  return distances.map((d,i)=>(twoLoops&&i===8?3.8:0)-weight*Math.min(6,(d-best)*88));
}

export function recognize(strokes:Point[][],pixels:Float32Array){
  const neural=classify(pixels);
  const paths=strokes.filter(path=>path.length>1);
  const ink=shape(paths);
  if(!ink.length)return neural;
  const sequence=paths.length===1?pathEvidence(paths[0]):null;
  // Align a few plausible slants. Each transform applies to the whole
  // drawing so separate bars, loops and stems stay in the same frame.
  const variants=[ink];
  for(const [tilt,skew] of [[.14,0],[-.14,0],[0,.2],[0,-.2],[.14,-.16],[-.14,.16]]){
    variants.push(shape(paths.map(line=>line.map(([x,y])=>[x+(skew-tilt)*y,y+tilt*x] as Point))));
  }
  const distances=inkReferences.map(list=>{
    let best=Infinity;
    for(const ref of list)for(let i=0;i<variants.length;i++){
      best=Math.min(best,shapeDistance(variants[i],ref)+(i===0?0:.00035));
    }
    return best;
  });
  const best=Math.min(...distances);
  const reliability=Math.max(0,1-best/.019);
  const combined=neural.map(({digit,score})=>{
    const geometry=-reliability*Math.min(7,(distances[digit]-best)*460);
    const motion=(sequence?.[digit]??0)*(1-.23*reliability);
    return {digit,score:Math.exp((.72*Math.log(score+.015)+geometry+motion)/1.5)};
  });
  const sum=combined.reduce((s,g)=>s+g.score,0);
  return combined.map(g=>({digit:g.digit,score:g.score/sum})).sort((a,b)=>b.score-a.score);
}
