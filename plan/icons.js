/* 인벤토리 장비 아이콘(코드로 찍은 도트) */
{
const hex=s=>{s=s.replace('#','');return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
const shade=(col,k)=>{const[r,g,b]=hex(col);const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0');return'#'+f(r)+f(g)+f(b)};
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},P=(c,x,y,col)=>R(c,x,y,1,1,col);
const ell=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));c.fillRect(cx-w,cy+y,w*2+1,1)}};
function outline(cv,col){const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,a=new Uint8Array(w*h),[r,g,b]=hex(col);for(let i=0;i<w*h;i++)a[i]=p[i*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;if((x>0&&a[i-1])||(x<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])){p[i*4]=r;p[i*4+1]=g;p[i*4+2]=b;p[i*4+3]=255}}c.putImageData(d,0,0)}
document.querySelectorAll('canvas[data-pt]').forEach(cv=>{const[k,col]=cv.dataset.pt.split(':');cv.width=16;cv.height=16;const c=cv.getContext('2d'),d=shade(col,-.3),l=shade(col,.35);
if(k==='head'){ell(c,8,8,6,6,col);ell(c,7,7,4,4,l);R(c,3,7,10,3,'#2a2648');R(c,4,8,3,1,'#5ff0e6');R(c,9,8,3,1,'#5ff0e6');R(c,7,1,2,2,d)}
else if(k==='body'){R(c,3,2,10,12,col);R(c,3,2,10,2,l);R(c,10,4,3,10,d);R(c,6,6,4,4,d);P(c,7,7,'#f6d35a');R(c,1,3,2,5,d);R(c,13,3,2,5,d)}
else if(k==='arm'){R(c,6,1,5,10,col);R(c,6,1,2,10,l);R(c,9,1,2,10,d);R(c,6,4,5,1,d);R(c,6,7,5,1,d);P(c,8,5,'#5ff0e6');R(c,5,11,7,4,d);R(c,5,11,7,1,col)}
else if(k==='leg'){R(c,5,1,6,9,col);R(c,5,1,2,9,l);R(c,9,1,2,9,d);R(c,5,4,6,1,d);P(c,8,6,'#5ff0e6');R(c,4,10,9,3,d);R(c,3,13,10,2,col)}
outline(cv,'#141218')});
}
