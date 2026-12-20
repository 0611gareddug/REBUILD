/* REBUILD 기획서 화면 시안: 모든 그림은 코드로 한 점씩 찍은 오리지널 도트예요. */
{
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hex=s=>{s=s.replace('#','');return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const P=(c,x,y,col)=>R(c,x,y,1,1,col);
const ell=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));c.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}};
const line=(c,x0,y0,x1,y1,col)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;c.fillStyle=col;for(;;){c.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const poly=(c,pts,col)=>{c.fillStyle=col;let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.floor(a);y<=Math.ceil(b);y++){const yy=y+.5,xs=[];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];if((p[1]<=yy&&q[1]>yy)||(q[1]<=yy&&p[1]>yy))xs.push(p[0]+(yy-p[1])/(q[1]-p[1])*(q[0]-p[0]))}xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2){const x0=Math.round(xs[i]),x1=Math.round(xs[i+1]);if(x1>x0)c.fillRect(x0,y,x1-x0,1)}}};
const hash=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>vn(x/38,y/38)*.55+vn(x/13,y/13)*.3+vn(x/5,y/5)*.15;
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const dith=(x,y)=>BY[(y&3)*4+(x&3)]/16-.47;
function outline(cv,col){const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,a=new Uint8Array(w*h),[r,g,b]=hex(col);for(let i=0;i<w*h;i++)a[i]=p[i*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;if((x>0&&a[i-1])||(x<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])){p[i*4]=r;p[i*4+1]=g;p[i*4+2]=b;p[i*4+3]=255}}c.putImageData(d,0,0);return cv}
function quant(cv,pal,th=120){const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,L=pal.map(hex);for(let i=0;i<p.length;i+=4){if(p[i+3]<th){p[i+3]=0;continue}let best=0,bd=1e9;for(let k=0;k<L.length;k++){const q=L[k],e=(p[i]-q[0])**2*.3+(p[i+1]-q[1])**2*.59+(p[i+2]-q[2])**2*.11;if(e<bd){bd=e;best=k}}p[i]=L[best][0];p[i+1]=L[best][1];p[i+2]=L[best][2];p[i+3]=255}c.putImageData(d,0,0);return cv}
function glow(c,x,y,r,col,a=.09){c.save();c.globalCompositeOperation='lighter';const[rr,gg,bb]=hex(col);for(let k=0;k<4;k++){ell(c,x,y,Math.max(1,Math.round(r*(1-k*.23))),Math.max(1,Math.round(r*(1-k*.23)*.62)),`rgba(${rr},${gg},${bb},${a})`)}c.restore()}
function art(rows,map){const h=rows.length,w=Math.max(...rows.map(r=>r.length)),cv=mk(w,h),c=cv.getContext('2d');rows.forEach((r,y)=>{[...r].forEach((ch,x)=>{if(map[ch])P(c,x,y,map[ch])})});return cv}

/* 색: 남색·보라 바탕, 청록·분홍·노랑 빛 */
const C={o:'#0b0919',cy:'#5ff0e6',cyd:'#22a3ab',pk:'#ff6fb5',pkd:'#b4407e',ye:'#ffd84a',yed:'#c7902a',wh:'#f4f1ff'};

/* 주인공: 부품별 글자(M·m·w = 기계 팔)라서 팔만 떼어낼 수 있어요 */
const HERO=[
"..........oooooo..........",
"........oollhhhhoo........",
"......oolhhhhhhhhhoo......",
".....olhhhHhhhhhHhhho.....",
"....olhhHHHhhhhHHHhhho....",
"....ohhHHHHHHHHHHHHhho....",
"...olhHHHHHHHHHHHHHHHho...",
"...ohHHHSSSSSSSSSHHHHHo...",
"...oHHSSSSSSSSSSSSoHHHo...",
"...oHoVVVVVVVVVVVVVoHHo...",
"...oHoVwVVvvvvvvVVVoHo....",
"...ooovVVVVVVVVVVVvooo....",
"....oSSSSSSSSSSSSSSso.....",
".....osSSSSSSSSSSSsso.....",
"......ossSSSSSSSsso.......",
"....oooPPPPPPPPPPPooo.....",
"...oPPPPPPPPPPPPPPPPPo....",
"..oPPpPPPPPPPPPPPPpPPoo...",
".opPpoJJkkJJJJJJJJJopPmmo.",
".oPpoJJkkJJJJJJJJJJJomwMMo",
".opPoJkkJJJJYJJJJJJjomwMMo",
"..ooSoJkJJJJYJJJJJjjomMMmo",
"...oSoJkJJJJJJJJJjjjomMMmo",
"...oSoJJJJJJJJJJJjjjomMmmo",
"...oSoJJJJJJJJJJJjjjoommo.",
"...osoGGGGGGGGGGGGGGowmMo.",
"...oooGGGGGGGGGGGGGGowMMMo",
".....oGGGGGGooGGGGGGoMMMwo",
".....oGGGGGo..oGGGGGommmo.",
".....oGGGGGo..oGGGGGoooo..",
".....oGGGGo....oGGGGo.....",
".....oGGGGo....oGGGGo.....",
".....oBBBBo....oBBBBo.....",
"....obbBBBo....obbBBBo....",
"....oBBBBBBo...oBBBBBBo...",
"....oooooooo...ooooooooo.."];
const HM={o:C.o,H:'#2a2456',h:'#3e3a7a',l:'#6a63b8',S:'#e9c2b0',s:'#b98a8a',V:C.cy,v:C.cyd,w:'#e4fbff',Y:C.ye,P:C.pk,p:C.pkd,J:'#2b2f5c',j:'#1d2044',k:'#454c8c',M:'#8e98c8',m:'#4f577f',G:'#38336c',B:'#1b1733',b:'#3a3466'};
const hero=art(HERO,HM);
const heroBody=art(HERO.map((r,y)=>y<18||y>29?r:r.slice(0,21)+r.slice(21).replace(/[Mmwo]/g,'.')),HM);
const armOnly=art(HERO.slice(18,30).map(r=>r.slice(21).replace(/[^Mmwo]/g,'.')),HM);

/* 적: 고철 들쥐 */
function rat(f){const cv=mk(24,16),c=cv.getContext('2d');line(c,3,9,0,6+f,C.pkd);P(c,0,5+f,C.pk);ell(c,12,9,8,4,'#4f577f');ell(c,11,8,7,3,'#7781b3');R(c,8,6,7,1,'#a3acd9');R(c,9,7,3,1,'#5b6494');poly(c,[[13,4],[15,1],[17,5]],'#7781b3');poly(c,[[16,5],[19,2],[20,6]],'#4f577f');ell(c,18,9,3,2,'#7781b3');P(c,20,8,C.ye);P(c,21,10,'#2b2f5c');R(c,7+f,12,2,2,'#2b2f5c');R(c,15-f,12,2,2,'#2b2f5c');return outline(cv,C.o)}
/* 반딧불 나방 */
function moth(f){const cv=mk(22,16),c=cv.getContext('2d');const s=f?4:2;ell(c,6,7,5,s+1,'#6f66c9');ell(c,16,7,5,s+1,'#6f66c9');ell(c,6,6,3,s,'#b3a9ff');ell(c,16,6,3,s,'#b3a9ff');P(c,5,6,C.cy);P(c,17,6,C.cy);ell(c,11,9,2,4,C.ye);R(c,10,5,3,2,'#2b2f5c');P(c,10,3,'#2b2f5c');P(c,12,3,'#2b2f5c');return outline(cv,C.o)}
/* 정예: 허수아비 기계 */
function crow(f){const cv=mk(36,50),c=cv.getContext('2d');R(c,16,14,4,34,'#5a3f55');R(c,16,14,1,34,'#7a5a6e');R(c,4,20,28,3,'#5a3f55');R(c,4,20,28,1,'#7a5a6e');poly(c,[[9,22],[27,22],[30,40],[6,40]],'#3a2a5a');poly(c,[[9,22],[18,22],[14,40],[6,40]],'#4b3a73');for(let i=0;i<6;i++)poly(c,[[7+i*4,39],[10+i*4,39],[8.5+i*4,44+(i%2)*3]],i%2?'#3a2a5a':C.pkd);R(c,11,4,14,12,'#3d4470');R(c,11,4,14,2,'#5a6396');R(c,13,8,10,6,f?'#ffe98a':C.ye);R(c,14,9,2,3,'#3a2a12');R(c,20,9,2,3,'#3a2a12');line(c,4,21,0,16+f,'#8e98c8');line(c,32,21,35,15-f,'#8e98c8');P(c,0,15+f,'#d4dcf5');P(c,35,14-f,'#d4dcf5');return outline(cv,C.o)}

/* 들판 지면 */
const FW=480,FH=270;
const PATH=[[-10,236],[80,214],[160,196],[240,176],[318,146],[392,96],[490,74]];
const pdist=(x,y)=>{let m=1e9;for(let i=0;i+1<PATH.length;i++){const[a,b]=PATH[i],[cx,cy]=PATH[i+1],dx=cx-a,dy=cy-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy))),ex=a+dx*t-x,ey=b+dy*t-y;m=Math.min(m,Math.hypot(ex,ey))}return m};
const POND={x:412,y:214,rx:56,ry:30};
function field(){const cv=mk(FW,FH),c=cv.getContext('2d'),img=c.createImageData(FW,FH),p=img.data;
const G=['#141f3e','#192849','#203255','#283e62','#31496d'].map(hex),PT=['#272149','#30295a','#3a3268','#463d78'].map(hex),W=['#0c1330','#111a3e','#17234e','#1e2e60'].map(hex),SH=hex('#2a2e55'),PE=hex('#1c1836');
for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){let col;const n=fbm(x,y),d=pdist(x,y)-(13+vn(x/9,y/9)*6),e=((x-POND.x)/POND.rx)**2+((y-POND.y)/POND.ry)**2+(vn(x/6,y/6)-.5)*.18;
if(e<1){const t=Math.min(3,Math.floor((1-e)*3.2+dith(x,y)*.8+.4));col=W[3-t];if((y===POND.y-8||y===POND.y-2)&&Math.abs(x-POND.x+12)<20-Math.abs(y-POND.y)&&hash(x>>2,y)>.4)col=hex('#5a6fb0')}
else if(e<1.16)col=SH;
else if(d<0){col=d>-1.5?PE:PT[Math.max(0,Math.min(3,Math.floor(n*4+dith(x,y)*1.2)))];if(hash(x,y)>.985)col=hex('#5b5290')}
else{let t=Math.floor(n*5.2-.7+dith(x,y)*1.1);const s=Math.min(1,Math.max(0,(x-60)/300));t=Math.max(0,Math.min(4,t+(s>.5?0:0)));col=G[t]}
const i=(y*FW+x)*4;p[i]=col[0];p[i+1]=col[1];p[i+2]=col[2];p[i+3]=255}
c.putImageData(img,0,0);
/* 풀 다발과 빛나는 꽃 */
for(let k=0;k<520;k++){const x=Math.floor(hash(k,7)*FW),y=Math.floor(hash(k,13)*FH);if(pdist(x,y)<20||((x-POND.x)/POND.rx)**2+((y-POND.y)/POND.ry)**2<1.3)continue;const g=hash(k,3);if(g<.78){const h=2+Math.floor(g*4);line(c,x,y,x-1,y-h,'#3c5a80');line(c,x+1,y,x+2,y-h+1,'#2f4a70');P(c,x-1,y-h,'#55779e')}else if(g<.9){P(c,x,y,C.pk);P(c,x,y-1,'#ffb0d6');P(c,x,y+1,'#2f4a70')}else{P(c,x,y,C.cy);P(c,x+1,y,'#2aa0a8');P(c,x,y+1,'#2f4a70')}}
/* 연잎과 갈대 */
[[388,204],[430,226],[446,206],[400,228]].forEach(([x,y],i)=>{ell(c,x,y,5,3,'#1f5a5f');ell(c,x-1,y-1,3,2,'#2e7a78');P(c,x+2,y,'#0c1330');if(i===1){P(c,x,y-2,C.pk);P(c,x+1,y-2,'#ffb0d6')}});
for(let k=0;k<26;k++){const a=k/26*Math.PI*2,x=POND.x+Math.cos(a)*(POND.rx+3),y=POND.y+Math.sin(a)*(POND.ry+2);if(hash(k,9)<.5)continue;line(c,x,y,x+(hash(k,4)-.5)*3,y-6-hash(k,5)*5,'#3c6a7a');P(c,x,y-7,'#5a3f55')}
/* 바위 */
[[60,150],[222,118],[350,250],[470,150],[140,250]].forEach(([x,y])=>{ell(c,x,y,7,4,'#2a2e55');ell(c,x-1,y-1,5,3,'#3d4470');R(c,x-3,y-3,3,1,'#5a6396')});
/* 잠든 옛 기계 머리 */
const hx=118,hy=108;
ell(c,hx,hy+22,52,14,'#121a36');
ell(c,hx,hy,46,32,'#2a2f55');ell(c,hx-3,hy-3,42,28,'#3d4470');ell(c,hx-9,hy-10,28,16,'#4f5888');ell(c,hx-15,hy-15,12,6,'#6a74a8');
for(let a=-1.2;a<1.6;a+=.5){line(c,hx+Math.cos(a-1.6)*40,hy+Math.sin(a-1.6)*26,hx+Math.cos(a-1.6)*44,hy+Math.sin(a-1.6)*29,'#262a4c')}
line(c,hx-44,hy+2,hx+44,hy+2,'#262a4c');line(c,hx-40,hy+3,hx+40,hy+3,'#5a6396');
ell(c,hx+16,hy+10,11,8,'#0b0d22');ell(c,hx+16,hy+10,8,6,'#0e3c48');ell(c,hx+16,hy+10,5,4,C.cyd);ell(c,hx+15,hy+9,3,2,C.cy);P(c,hx+13,hy+8,'#e4fbff');
line(c,hx+24,hy+4,hx+30,hy-6,'#0b0d22');line(c,hx+30,hy-6,hx+28,hy-12,'#0b0d22');
ell(c,hx-22,hy+12,7,5,'#0b0d22');ell(c,hx-22,hy+12,4,3,'#1b1f3c');
for(let k=0;k<90;k++){const a=hash(k,21)*Math.PI*1.15+Math.PI*1.05,r=hash(k,22)*38,x=hx-6+Math.cos(a)*r,y=hy-4+Math.sin(a)*r*.7;R(c,x,y,2+Math.floor(hash(k,23)*3),1+Math.floor(hash(k,24)*2),hash(k,25)<.5?'#255a5c':'#2f7270')}
for(let k=0;k<14;k++){const x=hx-30+k*4,y=hy-20+Math.abs(k-7)*2;P(c,x,y-1,'#46a08e')}
[[0,1],[1,-1]].forEach(([s,t],i)=>{let x=hx+30-i*70,y=hy+20;for(let j=0;j<30;j++){const nx=x+(i?-2:2),ny=y+Math.sin(j*.5+i)*1.2+.6;line(c,x,y,nx,ny,'#1b1f3c');line(c,x,y+1,nx,ny+1,'#3d4470');x=nx;y=ny}});
/* 나무: 위에서 본 수관 */
const tree=(x,y,r)=>{ell(c,x+4,y+r*.55,r,r*.45,'#0d1430');ell(c,x,y,r,r*.85,'#14283a');ell(c,x-2,y-2,r-3,(r-3)*.85,'#1b3a4a');ell(c,x-5,y-5,r-8,(r-8)*.8,'#245062');ell(c,x-8,y-8,Math.max(2,r-15),Math.max(2,(r-15)*.8),'#2f6a74');for(let k=0;k<r*2;k++){const a=hash(k,x)*6.28,q=hash(k,y)*r*.8;P(c,x+Math.cos(a)*q,y+Math.sin(a)*q*.85,hash(k,1)<.5?'#3f8a8a':'#14283a')}};
[[14,20,26],[56,6,22],[96,14,18],[30,64,20],[150,-4,20],[200,8,16],[248,-2,22],[468,8,24],[438,-6,18],[6,120,18],[10,200,22],[470,110,16]].forEach(t=>tree(...t));
/* 워프석 */
const wx=300,wy=96;ell(c,wx,wy+16,12,4,'#121a36');poly(c,[[wx-7,wy+16],[wx-5,wy-14],[wx,wy-20],[wx+5,wy-14],[wx+7,wy+16]],'#2a2f55');poly(c,[[wx-7,wy+16],[wx-5,wy-14],[wx,wy-20],[wx,wy+16]],'#3d4470');line(c,wx-2,wy-8,wx+2,wy-4,C.pk);line(c,wx+2,wy-4,wx-2,wy,C.pk);line(c,wx-2,wy,wx+2,wy+4,C.pk);line(c,wx,wy+6,wx,wy+12,C.pkd);poly(c,[[wx-3,wy-22],[wx,wy-30],[wx+3,wy-22],[wx,wy-19]],'#ff9fd0');P(c,wx-1,wy-26,'#fff');
/* 등불 기둥 */
const lx=206,ly=156;R(c,lx,ly-22,2,22,'#3a2a3a');R(c,lx,ly-22,1,22,'#5a4058');R(c,lx-3,ly-28,8,7,'#2b2433');R(c,lx-2,ly-27,6,5,C.ye);R(c,lx-1,ly-26,2,2,'#fff6c0');R(c,lx-4,ly-29,10,1,'#5a4058');ell(c,lx+1,ly,4,1,'#0d1430');
return cv}

/* 빛: 어두운 덮개 위에 계단식 빛 */
function lights(c,t){glow(c,206,132,46,C.ye,.07);glow(c,300,80,40,C.pk,.07);glow(c,134,118,34,C.cy,.07);glow(c,412,206,70,'#3a4fb0',.05)}
function vignette(W,H){const cv=mk(W,H),c=cv.getContext('2d');for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x/W-.5)*2,dy=(y/H-.5)*2,d=dx*dx*.7+dy*dy;const a=d>1.05?.42:d>.85?.28:d>.68?.16:0;if(a&&(a<.3?((x+y)&1):1))R(c,x,y,1,1,`rgba(6,4,18,${a})`)}return cv}

/* 들판 화면 */
const FLD=field(),VG=vignette(FW,FH),RAT=[rat(0),rat(1)],MOTH=[moth(0),moth(1)],CROW=[crow(0),crow(1)];
const ENEMY=[{x:300,y:190,k:'r',fl:1},{x:282,y:224,k:'r',fl:0},{x:196,y:214,k:'r',fl:0},{x:168,y:176,k:'m'},{x:358,y:124,k:'c'}];
function hp(c,x,y,w,f,col){R(c,x-1,y-1,w+2,4,C.o);R(c,x,y,w,2,'#2b2433');R(c,x,y,Math.round(w*f),2,col)}
function drawField(c,t){c.imageSmoothingEnabled=false;c.drawImage(FLD,0,0);
const fr=Math.floor(t/260)%2;
ENEMY.forEach((e,i)=>{if(e.k==='r'){const s=RAT[(fr+i)%2];c.save();if(e.fl){c.translate(e.x*2,0);c.scale(-1,1)}c.drawImage(s,e.x-12+(i===0?Math.round(Math.sin(t/90)*1):0),e.y-14);c.restore();hp(c,e.x-9,e.y-20,18,i===0?.35:i===1?.8:1,C.pk)}
else if(e.k==='m'){const y=e.y+Math.round(Math.sin(t/300+i)*3);ell(c,e.x,e.y+12,5,1,'#0d1430');c.save();c.globalCompositeOperation='lighter';glow(c,e.x,y+1,12,C.ye,.08);c.restore();c.drawImage(MOTH[Math.floor(t/120)%2],e.x-11,y-8);hp(c,e.x-9,y-14,18,.6,C.pk)}
else{c.drawImage(CROW[fr],e.x-18,e.y-46);ell(c,e.x,e.y+3,10,2,'#0d1430');hp(c,e.x-14,e.y-54,28,.9,'#b77bff')}});
/* 주인공과 베기 */
const hx=244,hy=176,bob=Math.round(Math.sin(t/220));ell(c,hx+1,hy+1,9,3,'#0d1430');c.drawImage(hero,hx-13,hy-35+bob);hp(c,hx-11,hy-43,22,.82,'#7cf7c8');
const ph=(t%1400)/1400;if(ph<.32){const a0=-1.1+ph*4.8;for(let k=0;k<14;k++){const a=a0-k*.09,r=22+k*.2,x=hx+6+Math.cos(a)*r,y=hy-14+Math.sin(a)*r*.7;R(c,x,y,2,2,k<3?'#ffffff':k<8?C.cy:C.cyd)}}
if(ph>.1&&ph<.8){const q=(ph-.1)/.7;c.globalAlpha=1-q*q;R(c,296,180-q*16,2,1,C.ye);c.globalAlpha=1}
/* 반딧불 */
c.save();c.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const x=(hash(k,2)*FW+Math.sin(t/1800+k)*14)%FW,y=(hash(k,5)*FH+Math.cos(t/1500+k*1.7)*10)%FH,on=(Math.sin(t/400+k*2.1)+1)/2;if(on<.25)continue;R(c,x,y,1,1,k%5===0?C.cy:C.ye);if(on>.7){c.fillStyle='rgba(255,216,74,.18)';c.fillRect(Math.round(x)-1,Math.round(y),3,1);c.fillRect(Math.round(x),Math.round(y)-1,1,3)}}c.restore();
lights(c,t);c.drawImage(VG,0,0)}

/* 미니맵 */
function mini(cv){const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(FLD,0,0,FW,FH,0,0,cv.width,cv.height);c.fillStyle='rgba(8,6,20,.35)';c.fillRect(0,0,cv.width,cv.height);const s=cv.width/FW;R(c,244*s-1,176*s-1,3,3,'#ffffff');ENEMY.forEach(e=>R(c,e.x*s,e.y*s,2,2,e.k==='c'?'#b77bff':C.pk));R(c,300*s-1,90*s,3,3,C.pk);P(c,300*s,89*s,'#fff')}

/* 작업실 (가까이 본 화면 320×180) */
const WW=320,WH=180;
function room(){const cv=mk(WW,WH),c=cv.getContext('2d');
for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){let col=y<128?((Math.floor(x/40)%2)?'#191634':'#1c1939'):'#120f26';if(y<128&&x%40===0)col='#0f0c22';if(y<128&&x%40===1)col='#2a2552';if(y>=128){const gx=(x+(y-128)*1.6)%28<1,gy=(y-128)%10===0;if(gx||gy)col='#1b1736'}if(y===127)col='#2f2a63';R(c,x,y,1,1,col)}
/* 창문: 밤의 숲 */
R(c,14,18,74,56,'#0b0919');const sky=['#1a1846','#22205a','#2c2a6e','#3a3184','#4b3a8e'];for(let y=0;y<50;y++)for(let x=0;x<70;x++){const t=Math.floor(y/50*5+dith(x,y)*.9);R(c,16+x,20+y,1,1,sky[Math.max(0,Math.min(4,t))])}
ell(c,70,32,6,6,'#fff3d6');ell(c,71,31,5,5,'#ffe9b0');P(c,68,30,'#e6cf9a');for(let k=0;k<12;k++)P(c,18+hash(k,1)*66,22+hash(k,2)*20,'#c8c2ff');
for(let x=0;x<70;x++){const h=8+Math.floor(vn(x/5,3)*14);R(c,16+x,70-h,1,h,'#0e1430');if(hash(x,9)>.7)P(c,16+x,70-h,'#1a2f44')}
R(c,50,20,2,50,'#0b0919');R(c,16,44,70,2,'#0b0919');R(c,12,74,78,4,'#2a2552');R(c,12,74,78,1,'#3e3780');
/* 화분 */
R(c,20,64,10,10,'#5a3f55');R(c,20,64,10,2,'#7a5a6e');[[22,58],[26,54],[30,58],[24,50],[28,60]].forEach(([x,y],i)=>{ell(c,x,y,3,2,i%2?'#2e7a78':'#3fa39a');P(c,x-1,y-1,'#7ee0c8')});
/* 포스터 */
R(c,100,20,26,34,'#0b0919');R(c,101,21,24,32,'#2b1f4a');ell(c,113,34,7,7,C.pkd);ell(c,113,34,4,4,C.pk);R(c,104,46,18,2,C.cy);R(c,104,49,12,1,'#7a70c0');R(c,132,26,18,22,'#0b0919');R(c,133,27,16,20,'#1f3348');line(c,135,44,147,30,C.ye);line(c,135,40,141,34,C.cy);
/* 천장 레일과 크레인 팔 */
R(c,140,6,120,4,'#2a2552');R(c,140,6,120,1,'#4b4390');for(let x=142;x<260;x+=8)P(c,x,8,'#0f0c22');
/* 모니터 */
const mon=(x,y,w,h,f)=>{R(c,x-1,y-1,w+2,h+2,'#0b0919');R(c,x,y,w,h,'#0e2a36');for(let i=0;i<h;i+=2)R(c,x,y+i,w,1,'#10323f');if(f===0){for(let i=0;i<w-4;i++){const v=Math.sin(i*.5)*3+Math.sin(i*.17)*4;P(c,x+2+i,y+h/2+v,C.cy)}}else if(f===1){for(let i=0;i<5;i++)R(c,x+3,y+3+i*4,4+Math.floor(hash(i,x)*(w-8)),2,i===2?C.pk:C.cy)}else{ell(c,x+w/2,y+h/2,h/3,h/3,C.cyd);ell(c,x+w/2,y+h/2,h/5,h/5,C.cy);line(c,x+w/2,y+h/2,x+w-4,y+4,C.pk)}R(c,x+w/2-2,y+h+1,4,4,'#2a2552')};
mon(262,30,40,26,0);mon(268,62,30,22,1);mon(232,40,24,18,2);
/* 선반과 부품 상자 */
R(c,262,98,52,3,'#3e3780');R(c,262,101,52,1,'#0f0c22');[[266,88,10,10,'#3d4470'],[278,84,8,14,'#4b3a73'],[290,90,12,8,'#2b2f5c'],[304,86,8,12,'#5a3f55']].forEach(([x,y,w,h,col])=>{R(c,x,y,w,h,col);R(c,x,y,w,1,'#6a74a8');R(c,x+2,y+3,w-4,1,'#0f0c22')});
/* 케이블 */
for(let k=0;k<3;k++){let px=150+k*10,py=10;for(let j=0;j<20;j++){const nx=px+1.4,ny=10+Math.sin(j/20*Math.PI)*(16+k*6);line(c,px,py,nx,ny,k===1?C.pkd:'#2a2552');px=nx;py=ny}}
/* 작업대 */
R(c,108,118,104,10,'#2b2433');R(c,108,118,104,2,'#4a3d5e');R(c,112,128,6,24,'#1f1a2b');R(c,202,128,6,24,'#1f1a2b');[[120,114,10,4,'#5a6396'],[134,115,4,3,C.ye],[190,113,12,5,'#3d4470']].forEach(([x,y,w,h,col])=>R(c,x,y,w,h,col));
/* 걸이 틀 */
R(c,136,40,3,78,'#2f2a63');R(c,182,40,3,78,'#2f2a63');R(c,136,38,49,4,'#3e3780');R(c,136,38,49,1,'#5b52a8');
/* 바닥 빛 반사 */

return cv}
const ROOM=room();
function drawRoom(c,t){c.imageSmoothingEnabled=false;c.drawImage(ROOM,0,0);
const T=(t%4200)/4200;/* 0~.25 볼트 풀림, .25~.5 분리·불꽃, .5~.75 새 팔 내려옴, .75~1 용접 */
const bx=147,by=70;c.drawImage(heroBody,bx,by);
/* 크레인 */
const cx=bx+20,drop=T<.5?0:T<.75?(T-.5)/.25:1;const ay=by+18-24+Math.round(drop*24);R(c,cx+3,10,2,ay-10+2,'#4b4390');R(c,cx,ay-4,8,3,'#5b52a8');R(c,cx+1,ay-1,1,2,'#8e98c8');R(c,cx+6,ay-1,1,2,'#8e98c8');
/* 떨어진 옛 팔 */
if(T<.25){c.drawImage(armOnly,bx+21,by+18)}else{const q=Math.min(1,(T-.25)/.12);c.save();c.translate(bx+21+q*8,by+18+q*28);c.drawImage(armOnly,0,0);c.restore()}
/* 새 팔(청록 띠) */
if(T>=.5){c.drawImage(armOnly,cx-1,ay);R(c,cx+2,ay+3,3,1,C.cy);R(c,cx+2,ay+6,3,1,C.cy)}
/* 불꽃 */
const sx=bx+21,sy=by+19;const burst=(T>.2&&T<.42)||(T>.76&&T<.98);
c.save();c.globalCompositeOperation='lighter';
if(burst){glow(c,sx,sy,16,T>.7?'#ff9fd0':'#ffd84a',.1);R(c,sx-1,sy-1,3,3,'#fffbe8');for(let k=0;k<26;k++){const life=((t/700)+hash(k,3))%1,a=hash(k,7)*Math.PI*2-Math.PI*.2,v=8+hash(k,9)*26;const x=sx+Math.cos(a)*v*life,y=sy+Math.sin(a)*v*life*.8+life*life*22;R(c,x,y,1,1,life<.3?'#ffffff':life<.6?C.ye:k%3?'#ff8a4a':C.pk)}}
if(T<.25){if(Math.floor(t/90)%3===0)R(c,sx+2,sy+2,1,1,'#ffffff')}
glow(c,282,44,30,C.cy,.05);c.restore();
/* 증기 */
if(T>.85){c.globalAlpha=.35;for(let k=0;k<6;k++){const q=(T-.85)/.15;ell(c,sx+k*3-6,sy-4-q*14-k,3+k%2,2,'#8b86c8')}c.globalAlpha=1}
}

/* 상점: 반신 초상화 (선을 그리고 색을 도트로 정리) */
function portrait(){const W=130,H=150,cv=mk(W,H),c=cv.getContext('2d');
const path=(pts,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)c.quadraticCurveTo(p[0],p[1],p[2],p[3]);else c.lineTo(p[0],p[1])}c.closePath();c.fill()};
const clipDo=(pts,fn)=>{c.save();c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)c.quadraticCurveTo(p[0],p[1],p[2],p[3]);else c.lineTo(p[0],p[1])}c.closePath();c.clip();fn();c.restore()};
/* 뒷머리 */
const back=[[36,24],[64,4,96,26],[112,50,108,96],[116,128,122,150],[8,150],[14,126,22,96],[16,52,36,24]];
path(back,'#221c4a');clipDo(back,()=>{c.fillStyle='#141130';c.fillRect(0,90,40,60);c.fillRect(96,92,34,60);c.fillStyle='#33296b';c.beginPath();c.ellipse(56,40,30,20,-.3,0,7);c.fill()});
/* 목 */
path([[54,84],[76,84],[78,106],[52,106]],'#e3b3a6');c.fillStyle='#b9808a';c.fillRect(52,84,26,9);
/* 상체 */
const body=[[6,150],[10,122,30,112],[50,104],[65,110],[80,104],[100,112,118,122],[124,150]];
path(body,'#24224a');clipDo(body,()=>{c.fillStyle='#15132b';c.fillRect(0,128,40,30);c.fillRect(92,130,40,30);c.fillStyle='#383a6e';c.beginPath();c.ellipse(40,118,22,7,-.25,0,7);c.fill()});
path([[50,104],[65,114],[80,104],[78,96],[65,104],[52,96]],'#383a6e');
c.strokeStyle='#5ff0e6';c.lineWidth=1.4;c.beginPath();c.moveTo(50,105);c.lineTo(65,115);c.lineTo(80,105);c.stroke();c.beginPath();c.moveTo(65,115);c.lineTo(65,150);c.stroke();
c.fillStyle='#ff6fb5';c.fillRect(86,124,7,5);c.fillStyle='#ffd84a';c.fillRect(30,126,3,3);
/* 기계 귀 */
c.fillStyle='#4f577f';c.fillRect(30,58,9,16);c.fillStyle='#8e98c8';c.fillRect(31,59,3,13);c.fillStyle='#5ff0e6';c.fillRect(35,62,3,6);
/* 얼굴 */
const face=[[38,40],[40,72,52,84],[62,92,66,92],[70,92,80,84],[92,72,92,40]];
path(face,'#f3d6c8');clipDo(face,()=>{c.fillStyle='#e3b3a6';c.beginPath();c.ellipse(46,74,10,16,.2,0,7);c.fill();});
/* 볼터치 */
c.fillStyle='#f2a0b4';c.fillRect(46,74,6,2);c.fillRect(78,74,6,2);
/* 눈 */
const eye=(x,y,flip)=>{c.fillStyle='#ffffff';c.beginPath();c.ellipse(x,y,6.5,4.6,0,0,7);c.fill();c.fillStyle='#1d6b78';c.beginPath();c.ellipse(x+(flip?-.5:.5),y+.3,3.6,4.6,0,0,7);c.fill();c.fillStyle='#45c9c7';c.fillRect(x-2+(flip?-.5:.5),y+1,4.4,3);c.fillStyle='#0f2a3a';c.fillRect(x-1.2,y-2.6,2.6,3.4);c.fillStyle='#ffffff';c.fillRect(x+(flip?-3:1),y-2.4,2,2);c.fillStyle='#141130';c.beginPath();c.moveTo(x-8,y-2.6);c.quadraticCurveTo(x,y-7.4,x+8,y-3.6);c.lineTo(x+(flip?-9:9),y-5.2);c.lineTo(x+7,y-1.8);c.quadraticCurveTo(x,y-5.4,x-7,y-.8);c.closePath();c.fill();c.fillRect(x-6,y+4,12,1)};
eye(52,64,0);eye(78,64,1);
c.fillStyle='#87566e';c.fillRect(65,73,2,2);c.fillStyle='#b9808a';c.fillRect(61,82,8,1.4);c.fillStyle='#f2a0b4';c.fillRect(62,83.4,6,1);
/* 눈썹 */
c.fillStyle='#33296b';c.fillRect(44,52,12,1.6);c.fillRect(74,51,12,1.6);
/* 앞머리 */
const strands=[[[30,30],[46,22],[40,64]],[[38,22],[60,18],[50,58]],[[50,16],[72,18],[62,52]],[[62,16],[86,22],[80,56]],[[74,20],[98,32],[94,66]],[[86,26],[104,46],[100,98]],[[30,32],[40,40],[28,96]],[[56,20],[66,22],[58,62]]];
strands.forEach((s,i)=>{c.fillStyle=i%2?'#2c2462':'#33296b';c.beginPath();c.moveTo(s[0][0],s[0][1]);c.lineTo(s[1][0],s[1][1]);c.quadraticCurveTo((s[1][0]+s[2][0])/2+2,(s[1][1]+s[2][1])/2,s[2][0],s[2][1]);c.quadraticCurveTo((s[0][0]+s[2][0])/2-2,(s[0][1]+s[2][1])/2,s[0][0],s[0][1]);c.fill()});
path([[34,30],[60,4,96,28],[90,24],[60,14,36,34]],'#33296b');
/* 머리 윤기(천사 고리) */
c.strokeStyle='#6f66c9';c.lineWidth=2;c.beginPath();c.moveTo(40,28);c.quadraticCurveTo(60,16,84,24);c.stroke();c.strokeStyle='#9a92e6';c.lineWidth=1;c.beginPath();c.moveTo(48,22);c.quadraticCurveTo(58,18,66,19);c.stroke();
/* 앞머리 그림자 */
path([[34,30],[96,30],[98,44],[92,52],[86,46],[80,56],[74,46],[66,54],[60,44],[52,55],[46,45],[38,54],[33,44]],'#2c2462');c.fillStyle='#e3b3a6';[[38,55],[46,46],[52,56],[60,45],[66,55],[74,47],[80,57],[86,47]].forEach(([x,y],i,a)=>{if(i<a.length-1){c.beginPath();c.moveTo(x,y+.5);c.lineTo(a[i+1][0],a[i+1][1]+.5);c.lineTo(a[i+1][0],a[i+1][1]+2.2);c.lineTo(x,y+2.2);c.fill()}});
/* 옆머리 */
path([[26,50],[34,60,30,110],[22,124],[20,86]],'#2c2462');path([[98,48],[106,70,104,112],[112,122],[108,76]],'#2c2462');
/* 청록 테두리 빛(모니터 쪽) */
c.strokeStyle='#45c9c7';c.lineWidth=1.2;c.beginPath();c.moveTo(104,40);c.quadraticCurveTo(112,64,110,104);c.stroke();c.beginPath();c.moveTo(108,112);c.quadraticCurveTo(118,124,120,146);c.stroke();
c.strokeStyle='#ff6fb5';c.lineWidth=1;c.beginPath();c.moveTo(18,96);c.quadraticCurveTo(14,120,10,146);c.stroke();
/* 머리띠 기계 장식 */
c.fillStyle='#8e98c8';c.fillRect(84,22,10,4);c.fillStyle='#5ff0e6';c.fillRect(86,23,3,2);
quant(cv,['#0b0919','#141130','#221c4a','#2c2462','#33296b','#4b3f94','#6f66c9','#9a92e6','#f3d6c8','#e3b3a6','#b9808a','#87566e','#f2a0b4','#ffffff','#0f2a3a','#1d6b78','#45c9c7','#15132b','#24224a','#383a6e','#5ff0e6','#ff6fb5','#ffd84a','#4f577f','#8e98c8']);
return outline(cv,'#0b0919')}
function shop(){const cv=mk(WW,WH),c=cv.getContext('2d');
for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const t=Math.floor(y/WH*4+dith(x,y)*.8);R(c,x,y,1,1,['#141030','#18133a','#1c1744','#201a4c'][Math.max(0,Math.min(3,t))])}
/* 뒤 선반 가득한 부품 */
for(let s=0;s<3;s++){const y=34+s*40;R(c,150,y,170,3,'#3e3780');R(c,150,y+3,170,1,'#0b0919');for(let k=0;k<9;k++){const x=156+k*18+Math.floor(hash(k,s)*4),h=8+Math.floor(hash(k,s+5)*14),col=['#3d4470','#4b3a73','#5a3f55','#2b2f5c'][(k+s)%4];R(c,x,y-h,12,h,col);R(c,x,y-h,12,1,'#6a74a8');if(hash(k,s+9)>.6){R(c,x+4,y-h+3,3,2,[C.cy,C.pk,C.ye][k%3])}}}
/* 매달린 등 */
[[200,0,22],[270,0,14]].forEach(([x,y,h])=>{R(c,x,y,1,h,'#2a2552');R(c,x-4,y+h,9,5,'#2b2433');R(c,x-3,y+h+5,7,2,C.ye)});
/* 창: 숲 위의 달 */
R(c,10,12,60,44,'#0b0919');for(let y=0;y<40;y++)for(let x=0;x<56;x++)R(c,12+x,14+y,1,1,['#1a1846','#22205a','#2c2a6e','#3a3184'][Math.max(0,Math.min(3,Math.floor(y/40*4+dith(x,y)*.9)))]);ell(c,26,26,5,5,'#fff3d6');for(let x=0;x<56;x++){const h=6+Math.floor(vn(x/4,7)*12);R(c,12+x,54-h,1,h,'#0e1430')}
/* 계산대 */
R(c,0,150,WW,30,'#2b2433');R(c,0,150,WW,2,'#4a3d5e');for(let x=6;x<WW;x+=30)R(c,x,156,22,2,'#1f1a2b');
return cv}
const SHOP=shop(),PORT=portrait();
function drawShop(c,t){c.imageSmoothingEnabled=false;c.drawImage(SHOP,0,0);const b=Math.round(Math.sin(t/700)*1);c.drawImage(PORT,14,30+b);c.save();c.globalCompositeOperation='lighter';glow(c,200,28,28,C.ye,.05);glow(c,270,20,20,C.ye,.05);c.restore();c.fillStyle='#2b2433';c.fillRect(0,150,WW,30);c.fillStyle='#4a3d5e';c.fillRect(0,150,WW,2);for(let x=6;x<WW;x+=30){c.fillStyle='#1f1a2b';c.fillRect(x,156,22,2)}
/* 계산대 위 부품 */
R(c,100,140,26,10,'#3d4470');R(c,100,140,26,2,'#6a74a8');R(c,104,143,6,3,C.cy);R(c,130,144,10,6,'#5a3f55')}

/* 메뉴 아이콘 */
const IC={
bag:["...oooo...","..o....o..",".oooooooo.","oYYYYYYYYo","oYyyooyyYo","oYyyoYoyYo","oYyyyyyyYo","oYyyyyyyYo",".oooooooo."],
quest:["oooooooo..","oWWWWWWo..","oWooooWo..","oWWWWWWo..","oWoooWWo..","oWWWWWWo.o","oWooWWWooPo","oWWWWWWoPPo","ooooooooo.."],
part:["....oo....","...oMMo...","..oMwMo...","..oMMMMo..","...oMcMo..","...oMMMo..","....oMMo..","....oMMMo.","....ooooo."],
stat:["........o.","......ooC.","......oCo.","....ooCCo.","....oCoCo.","..ooCCoCo.","..oCoCoCo.","ooCCoCoCo.","ooooooooo."],
title:["..oooooo..",".oYYYYYYo.",".oYyyyyYo.",".oYyooyYo.","..oYyyYo..","...oYYo...","..oPooPo..",".oPo..oPo.",".oo....oo."],
warp:["...oooo...","..oPPPPo..",".oPooooPo.",".oPoPPoPo.",".oPoPoPPo.",".oPooooPo.","..oPPPPo..","...oPPo...","..oooooo.."],
set:["...o..o...","..oMooMo..",".oMMMMMMo.","..oMooMo..",".oMo..oMo.","..oMooMo..",".oMMMMMMo.","..oMooMo..","...o..o..."]};
const ICM={o:'#0b0919',Y:'#ffd84a',y:'#c7902a',W:'#e8e4ff',P:'#ff6fb5',M:'#8e98c8',w:'#d4dcf5',c:'#5ff0e6',C:'#5ff0e6'};
document.querySelectorAll('canvas[data-ic]').forEach(cv=>{const a=art(IC[cv.dataset.ic],ICM);cv.width=a.width;cv.height=a.height;cv.getContext('2d').drawImage(a,0,0)});

/* 실행 */
const scenes=[...document.querySelectorAll('canvas[data-scene]')].map(cv=>{const k=cv.dataset.scene,dims={field:[FW,FH],room:[WW,WH],shop:[WW,WH]}[k];cv.width=dims[0];cv.height=dims[1];return{cv,c:cv.getContext('2d'),f:{field:drawField,room:drawRoom,shop:drawShop}[k],on:true}});
document.querySelectorAll('canvas[data-mini]').forEach(cv=>{cv.width=96;cv.height=54;mini(cv)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(s=>s.cv===e.target);if(s)s.on=e.isIntersecting}));scenes.forEach(s=>io.observe(s.cv));
let last=0;const loop=t=>{if(t-last>33){last=t;scenes.forEach(s=>{if(s.on)s.f(s.c,t)})}if(!still)requestAnimationFrame(loop)};
scenes.forEach(s=>s.f(s.c,still?400:0));if(!still)requestAnimationFrame(loop);
window.__ready=true;
}
