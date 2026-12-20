/* REBUILD 기획서 화면 시안 v2: 맑은 낮의 판타지 마을과 들판. 모든 그림은 코드로 찍은 오리지널 도트예요. */
{
const W=960,H=540;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hex=s=>{s=s.replace('#','');return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
const R=(c,x,y,w,h,col)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const P=(c,x,y,col)=>R(c,x,y,1,1,col);
const ell=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));c.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}};
const line=(c,x0,y0,x1,y1,col,t=1)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;c.fillStyle=col;for(;;){c.fillRect(x0,y0,t,t);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const poly=(c,pts,col)=>{c.fillStyle=col;let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.floor(a);y<=Math.ceil(b);y++){const yy=y+.5,xs=[];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];if((p[1]<=yy&&q[1]>yy)||(q[1]<=yy&&p[1]>yy))xs.push(p[0]+(yy-p[1])/(q[1]-p[1])*(q[0]-p[0]))}xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2){const x0=Math.round(xs[i]),x1=Math.round(xs[i+1]);if(x1>x0)c.fillRect(x0,y,x1-x0,1)}}};
const hash=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const dith=(x,y)=>BY[(y&3)*4+(x&3)]/16-.47;
function outline(cv,col){const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,a=new Uint8Array(w*h),[r,g,b]=hex(col);for(let i=0;i<w*h;i++)a[i]=p[i*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;if((x>0&&a[i-1])||(x<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])){p[i*4]=r;p[i*4+1]=g;p[i*4+2]=b;p[i*4+3]=255}}c.putImageData(d,0,0);return cv}
const shade=(col,k)=>{const[r,g,b]=hex(col);const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0');return'#'+f(r)+f(g)+f(b)};
const OL='#2b1d2a';
/* 블록 상자: 위는 밝게, 오른쪽과 아래는 어둡게(해는 왼쪽 위) */
const box=(c,x,y,w,h,col,top=2)=>{R(c,x,y,w,h,col);R(c,x,y,w,top,shade(col,.28));R(c,x+w-2,y+top,2,h-top,shade(col,-.22));R(c,x,y+h-1,w-2,1,shade(col,-.14));R(c,x,y+top,1,h-top-1,shade(col,.12))};
const shadowE=(c,x,y,rx,ry)=>{c.fillStyle='rgba(40,70,60,.28)';for(let k=-ry;k<=ry;k++){const w=Math.round(rx*Math.sqrt(1-(k*k)/(ry*ry)));c.fillRect(Math.round(x-w),Math.round(y+k),w*2+1,1)}};

/* ── 블록 캐릭터 ── 40×62 칸, 발 위치 (20,58) */
function blocky(o,f=0,pose='',ol=true){const cv=mk(44,64),c=cv.getContext('2d');const ox=2;
const legL=f===1?-2:f===2?1:0,legR=-legL;
/* 다리 */
if(!o.robe){box(c,ox+11,42+Math.min(0,legL),8,13+Math.abs(legL)*0,o.pants);box(c,ox+21,42+Math.min(0,legR),8,13,o.pants);box(c,ox+10,54+legL,10,4,o.shoe,1);box(c,ox+20,54+legR,10,4,o.shoe,1)}
else{box(c,ox+9,40,22,17,o.robe);R(c,ox+19,42,1,15,shade(o.robe,-.3));box(c,ox+10,55,9,3,o.shoe,1);box(c,ox+21,55,9,3,o.shoe,1)}
/* 몸통 */
box(c,ox+9,23,22,19,o.shirt);
if(o.apron){box(c,ox+12,30,16,13,o.apron);R(c,ox+16,34,8,4,shade(o.apron,-.12));R(c,ox+12,30,16,1,shade(o.apron,-.3))}
if(o.tabard){box(c,ox+13,25,14,18,o.tabard);ell(c,ox+20,32,3,3,o.emb);P(c,ox+19,31,shade(o.emb,.5))}
if(o.belt){R(c,ox+9,38,22,3,o.belt);R(c,ox+18,38,4,3,'#f2c94c');P(c,ox+19,39,'#fff4b8')}
if(o.collar)R(c,ox+14,23,12,2,o.collar);
/* 팔 */
const aL=pose==='atk'?-3:f?(f===1?1:-1):0;
const armL=o.armL||o.shirt,armR=o.armR||o.shirt;
box(c,ox+3,24+aL,6,16,armL);box(c,ox+3,38+aL,6,4,o.hand||o.skin,1);
if(o.metal){box(c,ox+31,24,6,18,'#a9b4c4');R(c,ox+31,29,6,1,'#6c7688');R(c,ox+31,35,6,1,'#6c7688');P(c,ox+33,26,'#3fe0d0');P(c,ox+33,32,'#3fe0d0');box(c,ox+31,40,6,3,'#7d889c',1)}
else{box(c,ox+31,24-aL,6,16,armR);box(c,ox+31,38-aL,6,4,o.hand||o.skin,1)}
/* 머리 */
box(c,ox+10,3,20,20,o.skin,0);R(c,ox+28,5,2,18,shade(o.skin,-.18));
const ey=o.eyeY||12;
R(c,ox+14,ey,3,4,'#2b1d2a');R(c,ox+23,ey,3,4,'#2b1d2a');P(c,ox+14,ey,'#ffffff');P(c,ox+23,ey,'#ffffff');
if(o.angry){R(c,ox+13,ey-2,4,1,'#2b1d2a');R(c,ox+23,ey-2,4,1,'#2b1d2a');P(c,ox+16,ey-1,'#2b1d2a');P(c,ox+23,ey-1,'#2b1d2a')}
if(o.mouth!=='none'){if(o.angry){R(c,ox+17,ey+7,6,1,'#2b1d2a')}else{P(c,ox+16,ey+6,'#2b1d2a');R(c,ox+17,ey+7,6,1,'#2b1d2a');P(c,ox+23,ey+6,'#2b1d2a')}}
R(c,ox+12,ey+5,2,1,shade('#ff8f8f',.2));R(c,ox+26,ey+5,2,1,shade('#ff8f8f',.2));
if(o.beard){box(c,ox+10,ey+5,20,o.beardLen||8,o.beard,1);R(c,ox+16,ey+7,8,1,shade(o.beard,-.35));if(o.beardLen>9)R(c,ox+13,ey+5+o.beardLen,14,3,o.beard)}
if(o.ears){box(c,ox+4,8,6,5,o.skin,1);box(c,ox+30,8,6,5,o.skin,1);P(c,ox+3,7,o.skin);P(c,ox+37,7,o.skin)}
/* 머리카락·모자 */
if(o.hair){R(c,ox+10,3,20,4,o.hair);R(c,ox+10,3,20,1,shade(o.hair,.3));R(c,ox+10,7,3,5,o.hair);R(c,ox+27,7,3,6,shade(o.hair,-.15));if(o.bangs){R(c,ox+13,7,6,2,o.hair);R(c,ox+21,7,4,1,o.hair)}}
if(o.cap){box(c,ox+9,0,22,7,o.cap);R(c,ox+8,7,24,2,shade(o.cap,-.25));R(c,ox+10,9,20,1,'rgba(60,30,20,.25)');if(o.capMark){ell(c,ox+20,3,2,2,o.capMark);P(c,ox+19,2,'#fff4b8')}}
if(o.helm){box(c,ox+9,0,22,9,o.helm);R(c,ox+9,8,22,2,shade(o.helm,-.3));R(c,ox+19,0,2,9,shade(o.helm,.35));R(c,ox+8,9,3,8,shade(o.helm,-.1));R(c,ox+29,9,3,8,shade(o.helm,-.3))}
if(o.bald){R(c,ox+10,3,20,2,shade(o.skin,.25))}
if(o.band){R(c,ox+10,6,20,2,o.band)}
if(ol)outline(cv,OL);return cv}
const SK='#f2c28c',SK2='#e0a878';
const LOOK={
hero:{skin:SK,hair:'#6b4128',bangs:1,shirt:'#3d7bd9',pants:'#3b3a5c',shoe:'#6b4128',belt:'#7a4f2e',metal:1,collar:'#f2f2f2'},
chief:{skin:SK2,hair:'#eaeaea',beard:'#f4f4f4',beardLen:11,robe:'#4f9a5a',shirt:'#4f9a5a',shoe:'#6b4128',belt:'#c8a040'},
shop:{skin:SK,cap:'#d9473a',capMark:'#f2c94c',shirt:'#d9473a',pants:'#2f2f3f',shoe:'#2f2f3f',collar:'#2f2f3f',apron:'#f3e7cf'},
smith:{skin:'#d9955f',bald:1,beard:'#7a3f22',beardLen:7,shirt:'#4a4458',apron:'#8a5a34',pants:'#3a3550',shoe:'#3d2a20',armL:'#d9955f',armR:'#d9955f',band:'#c0392b'},
guard:{skin:SK,helm:'#b7c2d0',shirt:'#5a6478',tabard:'#2f5fb3',emb:'#f2c94c',pants:'#3a3f52',shoe:'#4a3428'},
adv:{skin:'#c98a5a',hair:'#2b2b38',bangs:1,shirt:'#c46a2c',pants:'#4b3a2a',shoe:'#3d2a20',belt:'#3d2a20'},
gob:{skin:'#79c24c',ears:1,angry:1,shirt:'#79c24c',armL:'#79c24c',armR:'#79c24c',hand:'#6aae40',pants:'#7a4f2e',shoe:'#5b3a22',belt:'#5b3a22'},
gobBoss:{skin:'#5aa63a',ears:1,angry:1,helm:'#8a8f9a',shirt:'#5aa63a',armL:'#5aa63a',armR:'#5aa63a',pants:'#6b2f2f',shoe:'#3d2a20',belt:'#c8a040',tabard:'#6b2f2f',emb:'#e8e0c0'}};
const SPR={};for(const k in LOOK)SPR[k]=[0,1,2].map(f=>blocky(LOOK[k],f));
SPR.heroAtk=blocky(LOOK.hero,0,'atk');
/* 슬라임 */
function slime(col,sq){const cv=mk(30,24),c=cv.getContext('2d');const rx=12+sq,ry=9-sq,cy=22-ry;
ell(c,15,cy,rx,ry,col);ell(c,15,cy+2,rx-1,ry-2,shade(col,-.18));ell(c,15,cy-1,rx-2,ry-2,col);ell(c,12,cy-3,rx-6,ry-5,shade(col,.3));R(c,8,cy-5,3,2,'#ffffff');P(c,12,cy-6,'#ffffff');
R(c,11,cy,2,3,'#1d2b2a');R(c,18,cy,2,3,'#1d2b2a');P(c,11,cy,'#ffffff');P(c,18,cy,'#ffffff');R(c,14,cy+3,3,1,'#1d2b2a');
return outline(cv,shade(col,-.55))}
const SLM={g:[slime('#6fd35a',0),slime('#6fd35a',2)],b:[slime('#5aa9f2',0),slime('#5aa9f2',2)]};

/* ── 무기·소품 ── */
function sword(c,x,y,ang){c.save();c.translate(x,y);c.rotate(ang);R(c,-1,-24,3,20,'#e8eef6');R(c,-1,-24,1,20,'#ffffff');R(c,1,-24,1,20,'#9aa7b8');R(c,-4,-4,9,2,'#c8a040');R(c,0,-2,2,6,'#7a4f2e');c.restore()}

/* ── 들판과 마을 배경 ── */
const RIVER=y=>610+Math.sin(y/70)*18+y*.08;
const PATHS=[[[0,470],[120,430],[250,400],[340,330],[420,300],[560,318],[640,322],[740,330],[860,300],[980,280]],[[340,330],[380,260],[440,214],[480,196]]];
const pathDist=(x,y)=>{let m=1e9;for(const pl of PATHS)for(let i=0;i+1<pl.length;i++){const[a,b]=pl[i],[cx,cy]=pl[i+1],dx=cx-a,dy=cy-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy))),ex=a+dx*t-x,ey=b+dy*t-y;m=Math.min(m,Math.hypot(ex,ey))}return m};
const PLAZA={x:340,y:318,r:62};
function ground(){const cv=mk(W,H),c=cv.getContext('2d'),img=c.createImageData(W,H),p=img.data;
const G=['#5fae46','#6dbd4f','#7cc95a','#8bd466'].map(hex),D=['#c99e62','#d6ae72','#e2be84','#ecd09c'].map(hex),Wt=['#2f86c8','#3a9ad8','#4fb0e6','#7fcaf0'].map(hex),S=['#e8d29a','#f0deac'].map(hex),ST=['#a9a7a0','#bdbab2','#cfccc3'].map(hex);
for(let y=0;y<H;y++){const rx=RIVER(y);for(let x=0;x<W;x++){let col;const n=vn(x/46,y/46)*.6+vn(x/14,y/14)*.4;const dr=x-rx;
if(Math.abs(dr)<24){const t=Math.abs(dr)/24;let k=t<.35?3:t<.6?2:t<.85?1:0;k=Math.max(0,Math.min(3,Math.round(3-t*3+dith(x,y)*.9+ (vn(x/9,(y-performanceNow)/6)-.5)*.6)));col=Wt[k];if(hash(x>>1,y)>.993)col=hex('#e6f6ff')}
else if(Math.abs(dr)<29)col=S[(Math.abs(dr)<26.5?0:1)];
else{const pd=pathDist(x,y)-(16+vn(x/11,y/11)*5);const plz=Math.hypot((x-PLAZA.x)/1.25,y-PLAZA.y)-PLAZA.r;
if(plz<0&&x<560){const bx=Math.floor((x+(Math.floor(y/9)%2)*7)/14),by=Math.floor(y/9);const edge=((x+(Math.floor(y/9)%2)*7)%14===0)||(y%9===0);col=edge?hex('#8f8c85'):ST[Math.floor(hash(bx,by)*3)];if(!edge&&(y%9===1))col=hex('#dcd9d0')}
else if(pd<0){col=D[Math.max(0,Math.min(3,Math.floor(n*3.2+dith(x,y)*.9+.4)))];if(pd>-2)col=hex('#b58c55');if(hash(x,y)>.992)col=hex('#9c7a4a')}
else{col=G[Math.max(0,Math.min(3,Math.floor(n*4.1-.4+dith(x,y)*.7)))]}}
const i=(y*W+x)*4;p[i]=col[0];p[i+1]=col[1];p[i+2]=col[2];p[i+3]=255}}
c.putImageData(img,0,0);
/* 풀잎·꽃 */
for(let k=0;k<2600;k++){const x=Math.floor(hash(k,7)*W),y=Math.floor(hash(k,13)*H);if(pathDist(x,y)<22||Math.abs(x-RIVER(y))<34||Math.hypot((x-PLAZA.x)/1.25,y-PLAZA.y)<PLAZA.r+4)continue;const g=hash(k,3);
if(g<.72){P(c,x,y,'#4f9a3c');P(c,x+1,y-1,'#4f9a3c');P(c,x-1,y-1,'#9be07a');P(c,x,y-2,'#9be07a')}
else if(g<.8){const fc=['#ffffff','#ffe066','#ff9ec4','#b7a6ff'][k%4];P(c,x,y,fc);P(c,x-1,y,fc);P(c,x+1,y,fc);P(c,x,y-1,fc);P(c,x,y+1,fc);P(c,x,y,'#f2b632')}
else if(g<.83){R(c,x,y,4,2,'#9f9b92');R(c,x,y,3,1,'#cfccc3')}}
return cv}
let performanceNow=0;
const GROUND=ground();

/* 나무 */
function tree(c,x,y,r,kind=0){shadowE(c,x+r*.35,y+4,r*.95,r*.32);R(c,x-4,y-r*.6,8,r*.6+2,'#7a4f2e');R(c,x-4,y-r*.6,3,r*.6+2,'#9a6a3e');R(c,x+2,y-r*.6,2,r*.6+2,'#5e3a22');
const cy=y-r*1.15;const cols=kind?['#2f7a46','#3c9455','#52ad66','#76c97f']:['#2e7d32','#3f9a40','#58b84f','#84d46a'];
const blobs=[[0,0,1],[-.55,.2,.7],[.55,.18,.72],[-.3,-.42,.66],[.32,-.4,.64],[0,.38,.7]];
blobs.forEach(([dx,dy,s])=>ell(c,x+dx*r,cy+dy*r,Math.round(r*s*.62),Math.round(r*s*.56),cols[0]));
blobs.forEach(([dx,dy,s])=>ell(c,x+dx*r-1,cy+dy*r-2,Math.round(r*s*.55),Math.round(r*s*.48),cols[1]));
blobs.forEach(([dx,dy,s])=>{if(dx<=0||dy<0)ell(c,x+dx*r-r*.12,cy+dy*r-r*.14,Math.round(r*s*.34),Math.round(r*s*.28),cols[2])});
ell(c,x-r*.38,cy-r*.42,Math.round(r*.18),Math.round(r*.13),cols[3]);ell(c,x+r*.1,cy-r*.55,Math.round(r*.12),Math.round(r*.09),cols[3]);
for(let k=0;k<r*1.5;k++){const a=hash(k,x)*6.28,q=hash(k,y)*r*.85;P(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.85,hash(k,2)<.5?cols[0]:cols[3])}
if(kind===2)for(let k=0;k<6;k++){const a=hash(k,x+1)*6.28,q=hash(k,y+1)*r*.6;R(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.8,3,3,'#e8453c');P(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.8,'#ffb0a0')}}

/* 집 */
function house(c,x,y,w,roof,opt={}){const hw=Math.round(w*.62),wallH=opt.wallH||46,rh=opt.rh||40;
shadowE(c,x+w/2+10,y+wallH+4,w*.58,9);
/* 벽 */
R(c,x,y,w,wallH,'#efdcb4');R(c,x,y,w,3,'#d8c094');for(let i=0;i<w;i+=w/4)R(c,x+i,y,4,wallH,'#8a5a34');R(c,x+w-4,y,4,wallH,'#6e4426');R(c,x,y+wallH-6,w,6,'#a9a49a');R(c,x,y+wallH-6,w,1,'#cfccc3');for(let i=0;i<w;i+=10)R(c,x+i,y+wallH-6,1,6,'#8f8c85');
/* 문 */
const dx=x+(opt.doorX??Math.round(w/2-9));R(c,dx-2,y+wallH-34,22,34,'#6e4426');R(c,dx,y+wallH-32,18,32,'#a0643a');for(let i=0;i<18;i+=6)R(c,dx+i,y+wallH-32,1,32,'#7a4a2a');P(c,dx+14,y+wallH-16,'#f2c94c');R(c,dx-2,y+wallH-36,22,2,'#5e3a22');
/* 창 */
const win=(wx,wy)=>{R(c,wx-2,wy-2,18,16,'#6e4426');R(c,wx,wy,14,12,'#8fd2f2');R(c,wx,wy,14,4,'#c8ecff');R(c,wx+6,wy,2,12,'#6e4426');R(c,wx,wy+5,14,1,'#6e4426');P(c,wx+2,wy+1,'#ffffff');R(c,wx-3,wy+12,20,3,'#8a5a34');if(opt.flower){R(c,wx-1,wy+10,16,3,'#5e3a22');for(let i=0;i<5;i++){P(c,wx+i*3,wy+9,['#ff7aa8','#ffe066','#ffffff'][i%3]);P(c,wx+i*3+1,wy+10,'#4f9a3c')}}};
win(x+12,y+12);win(x+w-28,y+12);
/* 지붕 */
const rx0=x-8,rx1=x+w+8,ry=y-rh;poly(c,[[rx0,y+4],[x+w/2,ry],[rx1,y+4]],roof[1]);poly(c,[[rx0,y+4],[x+w/2,ry],[x+w/2,y+4]],roof[0]);
for(let k=1;k<6;k++){const yy=ry+rh*k/6+2,hwk=(w/2+8)*k/6;R(c,x+w/2-hwk,yy,hwk*2,1,roof[2]);for(let i=-hwk;i<hwk;i+=8)P(c,x+w/2+i+(k%2)*4,yy+1,roof[2])}
R(c,rx0-1,y+3,rx1-rx0+2,3,roof[2]);line(c,rx0,y+4,x+w/2,ry,roof[3]);line(c,x+w/2,ry,rx1,y+4,roof[2]);
if(opt.chimney){const cx=x+w*.7,cy=ry+rh*.35;R(c,cx,cy-14,12,22,'#a9a49a');R(c,cx,cy-14,12,3,'#cfccc3');R(c,cx+9,cy-11,3,19,'#8f8c85')}
if(opt.sign){const sx=x+w+4,sy=y+10;R(c,sx,sy-2,2,6,'#5e3a22');R(c,sx-6,sy+4,22,16,'#8a5a34');R(c,sx-5,sy+5,20,14,'#c8925a');opt.sign(c,sx+5,sy+12)}}
/* 우물 */
function well(c,x,y){shadowE(c,x+6,y+14,22,6);ell(c,x,y,18,9,'#8f8c85');ell(c,x,y-1,17,8,'#cfccc3');ell(c,x,y,13,6,'#2f5f8a');ell(c,x-2,y-1,8,3,'#4f8fc0');for(let i=-18;i<=18;i+=6)R(c,x+i,y+6-Math.abs(i)/6,5,8,i%12?'#bdbab2':'#a9a7a0');R(c,x-18,y-30,3,32,'#7a4f2e');R(c,x+15,y-30,3,32,'#5e3a22');poly(c,[[x-24,y-28],[x,y-44],[x+24,y-28]],'#c8483c');poly(c,[[x-24,y-28],[x,y-44],[x,y-28]],'#e0604e');R(c,x-24,y-29,48,2,'#9c362d');R(c,x-2,y-28,3,14,'#5e3a22');R(c,x-4,y-14,7,5,'#8a5a34')}
/* 노점 */
function stall(c,x,y){shadowE(c,x+44,y+30,46,8);R(c,x,y,84,26,'#a0643a');R(c,x,y,84,4,'#c8925a');for(let i=0;i<84;i+=12)R(c,x+i,y+4,1,22,'#7a4a2a');
[[8,'#e8453c'],[22,'#f2c94c'],[36,'#7cc95a'],[52,'#5aa9f2'],[66,'#ff9ec4']].forEach(([i,col])=>{R(c,x+i,y-6,8,9,col);R(c,x+i+2,y-9,4,3,'#cfeaf7');R(c,x+i+1,y-5,2,3,'#ffffff')});
R(c,x+2,y-44,3,44,'#5e3a22');R(c,x+79,y-44,3,44,'#5e3a22');
for(let i=0;i<7;i++){const col=i%2?'#ffffff':'#e8453c';poly(c,[[x-4+i*13,y-50],[x+9+i*13,y-50],[x+9+i*13,y-38],[x+2.5+i*13,y-34],[x-4+i*13,y-38]],col)}R(c,x-4,y-51,92,2,'#9c362d')}
/* 울타리 */
function fence(c,x0,y0,x1,y1){const n=Math.round(Math.hypot(x1-x0,y1-y0)/12);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;R(c,x,y-14,4,16,'#a0643a');R(c,x,y-14,4,2,'#c8925a');R(c,x+3,y-12,1,14,'#7a4a2a')}line(c,x0,y0-10,x1,y1-10,'#c8925a',2);line(c,x0,y0-4,x1,y1-4,'#a0643a',2)}
/* 다리 */
function bridge(c,x,y){const bw=74,yy=y;for(let i=0;i<bw;i+=7){R(c,x+i,yy-14,7,30,i%14?'#c8925a':'#b07c48');R(c,x+i,yy-14,1,30,'#8a5a34')}R(c,x,yy-18,bw,4,'#8a5a34');R(c,x,yy+16,bw,4,'#6e4426');for(let i=0;i<=bw;i+=18){R(c,x+i,yy-26,4,10,'#7a4a2a');R(c,x+i,yy+12,4,10,'#5e3a22')}R(c,x,yy-24,bw+4,2,'#a0643a')}
/* 바위·덤불·상자 */
const rock=(c,x,y,s)=>{shadowE(c,x+3,y+2,s+2,s*.4);ell(c,x,y-s*.3,s,s*.6,'#8f8c85');ell(c,x-1,y-s*.4,s-2,s*.48,'#bdbab2');ell(c,x-s*.35,y-s*.6,s*.35,s*.2,'#dcd9d0')};
const bush=(c,x,y,s)=>{shadowE(c,x+3,y+2,s+2,s*.35);ell(c,x,y-s*.45,s,s*.6,'#3f9a40');ell(c,x-1,y-s*.55,s-2,s*.45,'#58b84f');ell(c,x-s*.4,y-s*.75,s*.35,s*.2,'#84d46a')};
const crate=(c,x,y)=>{shadowE(c,x+10,y+2,12,4);R(c,x,y-16,18,16,'#b07c48');R(c,x,y-16,18,3,'#d4a46a');R(c,x+15,y-13,3,13,'#8a5a34');line(c,x+1,y-12,x+15,y-1,'#8a5a34')};
const barrel=(c,x,y)=>{shadowE(c,x+8,y+2,10,4);R(c,x,y-18,14,18,'#a0643a');R(c,x,y-18,14,2,'#c8925a');R(c,x,y-14,14,2,'#6c7688');R(c,x,y-5,14,2,'#6c7688');R(c,x+11,y-16,3,16,'#7a4a2a')};
/* 대장간(지붕만 있는 작업장) */
function forge(c,x,y){shadowE(c,x+56,y+46,60,10);R(c,x,y,110,44,'#8f8c85');for(let r=0;r<44;r+=8)for(let i=(r/8%2)*8;i<110;i+=16){R(c,x+i,y+r,15,7,'#a9a7a0');R(c,x+i,y+r,15,1,'#cfccc3')}
R(c,x+14,y+14,30,24,'#3a2a2a');ell(c,x+29,y+30,11,6,'#e8692c');ell(c,x+29,y+31,7,3,'#ffd24a');R(c,x+60,y-8,40,10,'#5e3a22');
poly(c,[[x-8,y+2],[x+55,y-36],[x+118,y+2]],'#5a5f6e');poly(c,[[x-8,y+2],[x+55,y-36],[x+55,y+2]],'#6c7384');for(let k=1;k<5;k++){const yy=y-36+38*k/5;R(c,x+55-63*k/5,yy,126*k/5,1,'#4a4e5a')}R(c,x-9,y+1,128,3,'#3e424c');
R(c,x+86,y-44,14,30,'#8f8c85');R(c,x+86,y-44,14,3,'#cfccc3')}
const anvil=(c,x,y)=>{shadowE(c,x+10,y+2,16,4);R(c,x+4,y-8,12,8,'#4a4e5a');R(c,x-4,y-16,28,8,'#6c7384');R(c,x-4,y-16,28,2,'#9aa1b0');poly(c,[[x-4,y-16],[x-12,y-13],[x-4,y-10]],'#6c7384')};

/* 배경 조립 */
const BG=(()=>{const cv=mk(W,H),c=cv.getContext('2d');c.drawImage(GROUND,0,0);
fence(c,690,212,930,180);fence(c,700,470,940,450);
bridge(c,RIVER(322)-38,322);
well(c,340,312);
return cv})();
/* 깊이 정렬용 물체 목록 */
const PROPS=[
{y:150,d:c=>house(c,70,104,120,['#e0604e','#c8483c','#9c362d','#f08070'],{chimney:1,flower:1})},
{y:122,d:c=>house(c,250,76,104,['#5a8ee0','#4a76c8','#365aa0','#8ab4f0'],{flower:1})},
{y:176,d:c=>house(c,420,118,140,['#e8a23c','#cf862a','#a9681c','#f6c46a'],{chimney:1,wallH:58,rh:48,flower:1,sign:(c,x,y)=>{R(c,x-2,y-2,10,4,'#f2c94c');P(c,x+3,y-4,'#f2c94c')}})},
{y:264,d:c=>stall(c,150,256)},
{y:452,d:c=>forge(c,40,408)},{y:452,d:c=>anvil(c,170,452)},
{y:260,d:c=>barrel(c,246,262)},{y:272,d:c=>crate(c,262,276)},{y:282,d:c=>crate(c,120,286)},
{y:52,d:c=>tree(c,20,52,30)},{y:40,d:c=>tree(c,210,40,24,1)},{y:30,d:c=>tree(c,600,30,30)},{y:70,d:c=>tree(c,660,70,26,2)},{y:36,d:c=>tree(c,760,36,32,1)},{y:60,d:c=>tree(c,890,60,34)},{y:250,d:c=>tree(c,950,250,26,2)},
{y:540,d:c=>tree(c,560,540,34)},{y:548,d:c=>tree(c,880,548,36,1)},{y:380,d:c=>tree(c,470,384,24,2)},{y:530,d:c=>tree(c,300,530,28,1)},
{y:200,d:c=>bush(c,560,200,12)},{y:440,d:c=>bush(c,520,440,10)},{y:410,d:c=>rock(c,820,410,9)},{y:200,d:c=>rock(c,840,236,7)},{y:500,d:c=>bush(c,640,500,12)},{y:330,d:c=>rock(c,930,360,8)},{y:180,d:c=>bush(c,40,200,11)},{y:396,d:c=>bush(c,410,400,10)}];

/* 인물 배치 */
const NPC=[
{k:'chief',x:520,y:236,icon:'!'},{k:'shop',x:198,y:252,icon:'G'},{k:'smith',x:146,y:462,icon:'H'},{k:'guard',x:RIVER(300)-52,y:300},{k:'adv',x:404,y:372,walk:1},{k:'guard',x:300,y:420}];
const MON=[{k:'g',x:764,y:300},{k:'b',x:808,y:378,hp:.5},{k:'g',x:742,y:404},{k:'g',x:870,y:332},{k:'gob',x:864,y:246},{k:'gob',x:900,y:410,hp:.7}];
const HERO={x:716,y:342};

/* 머리 위 표시 */
function icon(c,x,y,t,tm){const b=Math.round(Math.sin(tm/250)*2);y+=b;R(c,x-7,y-9,14,14,OL);R(c,x-6,y-8,12,12,t==='!'?'#f2c94c':t==='G'?'#ffe066':'#cfd6e2');
if(t==='!'){R(c,x-1,y-6,3,6,'#2b1d2a');R(c,x-1,y+1,3,2,'#2b1d2a')}else if(t==='G'){ell(c,x,y-2,3,3,'#c8a040');P(c,x-1,y-3,'#fff4b8')}else{R(c,x-4,y-5,7,3,'#4a4e5a');R(c,x-1,y-2,2,6,'#7a4f2e')}P(c,x-1,y+6,OL);R(c,x-2,y+5,5,1,t==='!'?'#f2c94c':'#cfd6e2')}
function hpbar(c,x,y,w,f,col){R(c,x-1,y-1,w+2,5,OL);R(c,x,y,w,3,'#5a3a3a');R(c,x,y,Math.round(w*f),3,col);R(c,x,y,Math.round(w*f),1,shade(col,.4))}

/* 들판 장면 그리기 */
const sparks=[];
function drawField(c,t){c.imageSmoothingEnabled=false;c.drawImage(BG,0,0);
/* 강물 반짝임 */
for(let k=0;k<40;k++){const y=(hash(k,3)*H+t*.03*(1+hash(k,4)))%H,x=RIVER(y)+(hash(k,5)-.5)*30;if(Math.abs(x-RIVER(y))<20&&!(y>300&&y<342)){R(c,x,y,3,1,'#e6f6ff')}}
const fr=Math.floor(t/180)%4,walk=[0,1,0,2][fr];
const L=[];PROPS.forEach(p=>L.push({y:p.y,d:p.d}));
NPC.forEach((n,i)=>L.push({y:n.y,d:c=>{let x=n.x;if(n.walk)x+=Math.round(Math.sin(t/1600)*30);shadowE(c,x+1,n.y,12,4);const s=SPR[n.k][n.walk?walk:0];const bob=n.walk?0:Math.round(Math.sin(t/500+i)*.6);c.save();if(n.walk&&Math.cos(t/1600)<0){c.translate(x*2,0);c.scale(-1,1)}c.drawImage(s,x-22,n.y-58+bob);c.restore();if(n.icon)icon(c,n.x,n.y-72,n.icon,t+i*90)}}));
MON.forEach((m,i)=>L.push({y:m.y,d:c=>{if(m.k==='gob'){const s=SPR.gob[walk];shadowE(c,m.x+1,m.y,11,4);c.save();c.translate(m.x,m.y);c.scale(.85,.85);c.drawImage(s,-22,-58);c.restore();R(c,m.x+14,m.y-40,3,16,'#7a4f2e');R(c,m.x+12,m.y-46,7,8,'#8a5a34');hpbar(c,m.x-12,m.y-58,24,m.hp||1,'#e8453c')}
else{const ph=(t/420+i*.7)%1,jump=Math.max(0,Math.sin(ph*Math.PI*2))*7,sq=ph<.12||ph>.92?1:0;shadowE(c,m.x,m.y,11-Math.round(jump/3),3);c.drawImage(SLM[m.k][sq],m.x-15,m.y-22-Math.round(jump));hpbar(c,m.x-11,m.y-34-Math.round(jump),22,m.hp||1,'#e8453c')}}}));
L.push({y:HERO.y,d:c=>{const ph=(t%1300)/1300,atk=ph<.28;shadowE(c,HERO.x+1,HERO.y,12,4);c.drawImage(atk?SPR.heroAtk:SPR.hero[walk===0?0:walk],HERO.x-22,HERO.y-58);
sword(c,HERO.x-16,HERO.y-18,atk?-.3+ph*9:-.15);
if(atk){const a0=-1.3+ph*7;for(let k=0;k<16;k++){const a=a0-k*.08,r=30,x=HERO.x+Math.cos(a)*r+6,y=HERO.y-22+Math.sin(a)*r*.75;R(c,x,y,3,3,k<4?'#ffffff':k<10?'#cfeaff':'#8fd2f2')}}
hpbar(c,HERO.x-14,HERO.y-70,28,.86,'#5bd65b')}});
L.sort((a,b)=>a.y-b.y).forEach(o=>o.d(c));
/* 피해 숫자 */
const ph=(t%1300)/1300;if(ph>.18&&ph<.85){const q=(ph-.18)/.67;c.globalAlpha=1-q*q;dmgText(c,770,262-q*22,'24',q<.1?'#ffffff':'#ffe066');c.globalAlpha=1}
/* 굴뚝 연기 */
for(let k=0;k<5;k++){const q=((t/2600)+k/5)%1;c.globalAlpha=.55*(1-q);ell(c,154+q*16+Math.sin(q*6)*3,46-q*40,4+q*6,3+q*4,'#f4f4f4');ell(c,544+q*14,88-q*36,3+q*5,2+q*4,'#f4f4f4');ell(c,132+q*10,364-q*34,3+q*5,2+q*4,'#d6d6d6');c.globalAlpha=1}
/* 대장간 불씨 */
for(let k=0;k<6;k++){const q=((t/900)+k/6)%1;P(c,69+Math.sin(k*3+q*5)*6,436-q*16,q<.5?'#ffd24a':'#e8692c')}
/* 나비 */
for(let k=0;k<4;k++){const x=520+k*90+Math.sin(t/900+k)*30,y=160+k*70+Math.cos(t/700+k*2)*18,wg=Math.floor(t/120+k)%2;const col=['#ffffff','#ffe066','#ff9ec4','#b7a6ff'][k];R(c,x-2,y,2,wg?2:1,col);R(c,x+1,y,2,wg?2:1,col);P(c,x,y,'#2b1d2a')}
/* 구름 그림자 */
c.fillStyle='rgba(30,60,90,.10)';const cx=(t*.012)%(W+400)-300;ell(c,cx,200,120,40,'rgba(30,60,90,.10)');ell(c,cx+90,226,80,30,'rgba(30,60,90,.10)')}
/* 도트 숫자 */
const DG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111']};
function dmgText(c,x,y,s,col){const sc=3;[...s].forEach((ch,i)=>{const g=DG[ch];g.forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1'){R(c,x+i*4*sc+rx*sc-1,y+ry*sc-1,sc+2,sc+2,OL)}}))});[...s].forEach((ch,i)=>{DG[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')R(c,x+i*4*sc+rx*sc,y+ry*sc,sc,sc,col)}))})}

/* 미니맵 */
function mini(cv){const c=cv.getContext('2d');c.imageSmoothingEnabled=false;const s=cv.width/W;c.drawImage(GROUND,0,0,W,H,0,0,cv.width,cv.height);
[[70,104,120],[250,76,104],[420,118,140]].forEach(([x,y,w])=>R(c,x*s,(y-20)*s,w*s,60*s,'#c8483c'));R(c,HERO.x*s-2,HERO.y*s-2,4,4,'#ffffff');R(c,HERO.x*s-1,HERO.y*s-1,2,2,'#3d7bd9');MON.forEach(m=>R(c,m.x*s-1,m.y*s-1,3,3,'#e8453c'));R(c,520*s-2,236*s-2,4,4,'#f2c94c')}

/* ── 대장간 안: 부품 교체 ── */
function smithy(){const cv=mk(W,H),c=cv.getContext('2d');
/* 벽: 나무 판자 */
for(let x=0;x<W;x+=24){R(c,x,0,24,330,x%48?'#b07c48':'#a8723f');R(c,x,0,2,330,'#8a5a34');R(c,x+22,0,2,330,'#c8925a');for(let y=40+((x/24)%3)*30;y<330;y+=90)ell(c,x+12,y,3,2,'#8a5a34')}
R(c,0,0,W,24,'#6e4426');for(let x=0;x<W;x+=120)R(c,x+50,0,20,330,'#7a4a2a');
/* 창문과 햇살 */
const wx=330;R(c,wx-8,52,150,110,'#6e4426');R(c,wx,60,134,94,'#9fd8f5');R(c,wx,60,134,30,'#c8ecff');ell(c,wx+102,88,14,8,'#ffffff');ell(c,wx+88,92,10,6,'#ffffff');R(c,wx,132,134,22,'#7cc95a');ell(c,wx+32,134,20,10,'#3f9a40');R(c,wx+66,60,4,94,'#6e4426');R(c,wx,104,134,4,'#6e4426');R(c,wx-14,158,162,8,'#8a5a34');
poly(c,[[wx,154],[wx+134,154],[wx+300,540],[wx+60,540]],'rgba(255,246,200,.16)');
/* 바닥: 돌판 */
for(let y=330;y<H;y++)for(let x=0;x<W;x++){const bx=Math.floor((x+(Math.floor((y-330)/30)%2)*30)/60),by=Math.floor((y-330)/30);const e=((x+(by%2)*30)%60<2)||((y-330)%30<2);R(c,x,y,1,1,e?'#7d7a74':['#a9a7a0','#b3b0a8','#9f9c95'][Math.floor(hash(bx,by)*3)])}
R(c,0,326,W,6,'#5e3a22');
/* 화덕 */
const fx=-560;R(c,600+fx,120,220,230,'#8f8c85');for(let r=0;r<230;r+=16)for(let i=(r/16%2)*16;i<220;i+=32){R(c,600+fx+i,120+r,31,15,'#a9a7a0');R(c,600+fx+i,120+r,31,2,'#cfccc3')}
R(c,640+fx,210,140,110,'#3a2020');ell(c,710+fx,300,64,22,'#c84a20');ell(c,710+fx,298,52,16,'#f07a2a');ell(c,710+fx,296,36,10,'#ffc24a');ell(c,710+fx,294,20,5,'#fff2b0');
R(c,630+fx,200,160,12,'#6c7384');R(c,630+fx,200,160,3,'#9aa1b0');R(c,660+fx,40,100,80,'#7d7a74');R(c,660+fx,40,100,4,'#a9a7a0');
/* 벽 도구 */
[[500,90,'hammer'],[550,84,'tongs'],[600,92,'saw'],[880,86,'hammer']].forEach(([x,y,k])=>{R(c,x+6,y-8,3,6,'#5e3a22');if(k==='hammer'){R(c,x+6,y,4,52,'#8a5a34');R(c,x-2,y,20,12,'#6c7384');R(c,x-2,y,20,3,'#9aa1b0')}else if(k==='tongs'){line(c,x+4,y,x+10,y+60,'#4a4e5a',3);line(c,x+14,y,x+8,y+60,'#4a4e5a',3)}else{R(c,x,y,8,14,'#8a5a34');R(c,x+2,y+14,28,10,'#bdc4d0');for(let i=0;i<28;i+=3)P(c,x+2+i,y+24,'#6c7384')}});
/* 부품 진열 선반 */
R(c,480,190,200,8,'#6e4426');R(c,480,198,200,2,'#4a2e1a');[[492,'#a9b4c4'],[530,'#c8a040'],[570,'#6c7384'],[610,'#a9b4c4'],[650,'#7d889c']].forEach(([x,col],i)=>{R(c,x,162,14,28,col);R(c,x,162,14,3,shade(col,.3));R(c,x+11,165,3,25,shade(col,-.25));P(c,x+5,170,'#3fe0d0')});
/* 물통·석탄 */
R(c,260,270,70,60,'#7a4a2a');R(c,260,270,70,6,'#a0643a');ell(c,295,274,30,4,'#4f8fc0');R(c,260,290,70,3,'#4a4e5a');R(c,260,312,70,3,'#4a4e5a');
for(let k=0;k<40;k++)ell(c,232+hash(k,1)*20,330-hash(k,2)*14,3,2,hash(k,3)<.5?'#2b2b2b':'#3d3d3d');
return cv}
const SMITHY=smithy();
/* 교체 장면용 큰 인물 */
const big=(s,k)=>{const cv=mk(s.width*k+6,s.height*k+6),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(s,3,3,s.width*k,s.height*k);
const w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,q=new Uint8ClampedArray(p);const same=(i,j)=>q[i]===q[j]&&q[i+1]===q[j+1]&&q[i+2]===q[j+2]&&q[j+3]>0;
for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(!q[i+3])continue;let f=0;if(!same(i,i-w*4))f=.22;else if(!same(i,i-4))f=.1;if(!same(i,i+w*4)||!same(i,i+4))f=-.2;if(f){for(let k2=0;k2<3;k2++)p[i+k2]=f>0?q[i+k2]+(255-q[i+k2])*f:q[i+k2]*(1+f)}
else if(((x*7+y*13)%23===0))for(let k2=0;k2<3;k2++)p[i+k2]=q[i+k2]*.94}
c.putImageData(d,0,0);outline(cv,OL);outline(cv,OL);return cv};
const HERO_NOARM=(()=>{const o=Object.assign({},LOOK.hero,{metal:0});const cv=blocky(o,0,'',false);cv.getContext('2d').clearRect(33,22,11,24);return cv})();
const ARM=(()=>{const cv=mk(8,22),c=cv.getContext('2d');box(c,1,1,6,18,'#a9b4c4');R(c,1,6,6,1,'#6c7688');R(c,1,12,6,1,'#6c7688');P(c,3,3,'#3fe0d0');P(c,3,9,'#3fe0d0');box(c,1,17,6,3,'#7d889c',1);return cv})();
const ARM2=(()=>{const cv=mk(8,22),c=cv.getContext('2d');box(c,1,1,6,18,'#e8c060');R(c,1,6,6,1,'#9c7a2a');R(c,1,12,6,1,'#9c7a2a');P(c,3,3,'#e8453c');P(c,3,9,'#e8453c');box(c,1,17,6,3,'#b08a3a',1);return cv})();
const SC=4,HB=big(HERO_NOARM,SC),SM=big(blocky(LOOK.smith,0,'',false),SC),A1=big(ARM,SC),A2=big(ARM2,SC);
function drawSmithy(c,t){c.imageSmoothingEnabled=false;c.drawImage(SMITHY,0,0);
const T=(t%4800)/4800;
/* 불 일렁임 */
const fl=Math.sin(t/90)*3+Math.sin(t/37)*2;ell(c,150,294,20+fl,5,'#fff2b0');ell(c,150,286,10+fl,6,'#ffc24a');c.save();c.globalCompositeOperation='lighter';for(let k=0;k<4;k++)ell(c,150,280,130-k*26,70-k*14,'rgba(255,140,40,.05)');c.restore();for(let k=0;k<8;k++){const q=((t/700)+k/8)%1;P(c,150+Math.sin(k*2.3+q*6)*30,290-q*80,q<.5?'#ffd24a':'#e8692c')}
/* 작업대 */
R(c,236,420,420,20,'#6e4426');R(c,236,420,420,5,'#a0643a');R(c,252,440,16,80,'#5e3a22');R(c,622,440,16,80,'#5e3a22');
/* 주인공(팔 빠진 몸) */
const hx=246,hy=150;shadowE(c,hx+90,hy+240,70,10);c.drawImage(HB,hx,hy);
/* 옛 팔: 떨어짐 */
const ax=hx+3+32*SC,ay=hy+3+23*SC;
if(T<.22){c.drawImage(A1,ax-3+(Math.floor(t/60)%2),ay-3)}else{const q=Math.min(1,(T-.22)/.1);c.save();c.translate(ax-3+q*30,ay-3+q*150);c.rotate(q*1.35);c.drawImage(A1,0,0);c.restore()}
/* 새 팔: 대장장이가 끼움 */
if(T>.45){const q=Math.min(1,(T-.45)/.2),nx=ax-3+70*(1-q),ny=ay-3+30*(1-q);c.drawImage(A2,nx,ny)}
/* 대장장이 */
const sx=452,sy=150;shadowE(c,sx+90,sy+240,70,10);c.drawImage(SM,sx,sy);
/* 망치 */
const hit=T>.66&&T<.98,sw=hit?Math.abs(Math.sin(((T-.66)/.32)*Math.PI*3)):0;c.save();c.translate(sx+24,sy+166);c.rotate(-.25-.75*sw);R(c,-4,-110,8,110,'#8a5a34');R(c,-4,-110,3,110,'#a0643a');R(c,-22,-132,44,26,'#6c7384');R(c,-22,-132,44,6,'#9aa1b0');R(c,18,-126,4,20,'#4a4e5a');c.restore();
/* 불꽃 */
const px=ax+12,py=ay+8;const burst=(T>.16&&T<.34)||(T>.66&&T<.98);
if(burst){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<5;k++)ell(c,px,py,40-k*8,30-k*6,'rgba(255,200,80,.07)');c.restore();R(c,px-4,py-4,8,8,'#ffffff');
for(let k=0;k<60;k++){const life=((t/650)+hash(k,3))%1,a=hash(k,7)*Math.PI*2,v=30+hash(k,9)*110;const x=px+Math.cos(a)*v*life,y=py+Math.sin(a)*v*life*.7+life*life*90;const col=life<.25?'#ffffff':life<.55?'#ffe066':'#ff8a2a';R(c,x,y,life<.4?3:2,2,col);if(life<.3)R(c,x-Math.cos(a)*4,y-Math.sin(a)*3,2,2,'#ffd24a')}}
if(T<.16&&Math.floor(t/80)%3===0){R(c,px+4,py,3,3,'#ffffff');R(c,px+8,py-4,2,2,'#ffe066')}
/* 증기 */
if(T>.9){for(let k=0;k<8;k++){const q=(T-.9)/.1;c.globalAlpha=.5*(1-q);ell(c,px-20+k*6,py-10-q*50-k*3,8+k%3*3,5,'#f4f4f4');c.globalAlpha=1}}
/* 단계 글자 */
}

/* ── 상점 안: 반신 초상화 ── */
function shopRoom(){const cv=mk(W,H),c=cv.getContext('2d');
for(let x=0;x<W;x+=24){R(c,x,0,24,H,x%48?'#c8925a':'#c08a52');R(c,x,0,2,H,'#a0643a');R(c,x+22,0,2,H,'#d8a870')}
R(c,0,0,W,20,'#8a5a34');
/* 창 */
R(c,40,50,180,140,'#8a5a34');R(c,48,58,164,124,'#9fd8f5');R(c,48,58,164,40,'#c8ecff');ell(c,90,90,18,9,'#ffffff');ell(c,110,86,14,8,'#ffffff');R(c,48,150,164,32,'#7cc95a');ell(c,150,150,30,14,'#3f9a40');ell(c,70,154,22,10,'#58b84f');R(c,128,58,4,124,'#8a5a34');R(c,48,118,164,4,'#8a5a34');R(c,32,188,196,10,'#a0643a');
c.fillStyle='rgba(255,246,200,.16)';poly(c,[[48,182],[212,182],[520,540],[200,540]],'rgba(255,246,200,.16)');
/* 선반 */
for(let s=0;s<3;s++){const y=110+s*110;R(c,560,y,400,10,'#8a5a34');R(c,560,y,400,3,'#b07c48');R(c,560,y+10,400,3,'#5e3a22');
for(let k=0;k<11;k++){const x=574+k*34,kind=(k+s)%4;if(kind===0){const col=['#e8453c','#5aa9f2','#7cc95a','#b77bff'][(k+s*3)%4];R(c,x+6,y-30,16,30,col);R(c,x+6,y-30,16,4,shade(col,.35));R(c,x+10,y-40,8,10,'#cfeaf7');R(c,x+9,y-44,10,4,'#8a5a34');R(c,x+8,y-26,3,14,'#ffffff')}else if(kind===1){R(c,x+2,y-24,26,24,'#a9b4c4');R(c,x+2,y-24,26,4,'#d4dbe6');R(c,x+23,y-20,5,20,'#7d889c');P(c,x+12,y-14,'#3fe0d0')}else if(kind===2){R(c,x+4,y-20,22,20,'#b07c48');R(c,x+4,y-20,22,4,'#d4a46a');line(c,x+5,y-16,x+24,y-2,'#8a5a34')}else{ell(c,x+15,y-10,10,10,'#f2c94c');ell(c,x+13,y-12,6,6,'#ffe066')}}}
/* 걸린 칼 */
[[480,70],[530,60],[580,74]].forEach(([x,y],i)=>{R(c,x,y,5,90,'#dfe6ef');R(c,x,y,2,90,'#ffffff');R(c,x-8,y+88,21,5,'#c8a040');R(c,x,y+93,5,20,'#7a4f2e');R(c,x+1,y-6,3,6,'#5e3a22')});
/* 바닥 */
R(c,0,470,W,70,'#8a5a34');for(let x=0;x<W;x+=48)R(c,x,470,2,70,'#6e4426');
return cv}
const SHOPR=shopRoom();
/* 상점 주인 반신: 3/4로 돌린 블록 */
function portrait(){const cv=mk(440,440),c=cv.getContext('2d');
const cube=(x,y,w,h,d,front,side,top)=>{poly(c,[[x,y],[x+d,y-d*.55],[x+w+d,y-d*.55],[x+w,y]],top);poly(c,[[x+w,y],[x+w+d,y-d*.55],[x+w+d,y+h-d*.55],[x+w,y+h]],side);R(c,x,y,w,h,front)};
/* 몸통 */
const bx=90,by=250;
cube(bx,by,200,200,50,'#d9473a','#a8342b','#ea6a5c');
/* 셔츠 주름과 단추줄 */
R(c,bx+96,by+10,4,190,'#b23a2f');for(let i=0;i<5;i++)ell(c,bx+106,by+40+i*34,3,3,'#f2c94c');
line(c,bx+30,by+60,bx+70,by+120,'#c23d32',2);line(c,bx+150,by+80,bx+176,by+150,'#c23d32',2);
/* 앞치마 */
poly(c,[[bx+40,by+70],[bx+170,by+70],[bx+186,by+200],[bx+24,by+200]],'#f3e7cf');poly(c,[[bx+40,by+70],[bx+170,by+70],[bx+172,by+84],[bx+38,by+84]],'#fffaf0');R(c,bx+64,by+120,70,40,'#e4d4b4');R(c,bx+64,by+120,70,4,'#d4c09c');line(c,bx+150,by+90,bx+166,by+198,'#ddcdb0',2);
/* 이름표 */
R(c,bx+130,by+36,40,18,'#f2c94c');R(c,bx+130,by+36,40,4,'#ffe58a');R(c,bx+136,by+44,28,2,'#8a5a34');
/* 깃 */
poly(c,[[bx+60,by],[bx+100,by+30],[bx+140,by],[bx+128,by],[bx+100,by+18],[bx+72,by]],'#2f2f3f');
/* 목 */
R(c,bx+80,by-14,60,16,'#e0a878');
/* 왼팔: 카운터 위 병을 듦 */
cube(bx-46,by+10,46,120,20,'#d9473a','#a8342b','#ea6a5c');
/* 오른팔: 손 흔들기 */
c.save();c.translate(bx+250,by+20);c.rotate(-.55);cube(0,0,44,120,18,'#d9473a','#a8342b','#ea6a5c');cube(0,-46,44,46,18,'#f2c28c','#d9a06a','#ffd8ac');R(c,4,-54,8,10,'#f2c28c');R(c,14,-58,8,14,'#f2c28c');R(c,24,-56,8,12,'#f2c28c');R(c,34,-50,8,8,'#f2c28c');c.restore();
/* 머리 */
const hx=110,hy=70;c.save();c.translate(hx+90,hy+90);c.rotate(-.06);c.translate(-hx-90,-hy-90);
cube(hx,hy,170,170,46,'#f2c28c','#d9a06a','#ffd8ac');
/* 얼굴 명암 */
R(c,hx,hy+150,170,20,'#e6b07a');R(c,hx+150,hy,20,170,'#e6b07a');R(c,hx,hy,6,170,'#ffd8ac');
/* 볼 */
ell(c,hx+34,hy+112,14,7,'#f4a090');ell(c,hx+138,hy+112,12,7,'#f4a090');R(c,hx+28,hy+108,4,2,'#ffd0c4');
/* 눈 */
const eye=(x,y)=>{R(c,x,y,20,30,'#2b1d2a');R(c,x+3,y+3,7,9,'#ffffff');R(c,x+12,y+20,4,4,'#5a4a6a')};
eye(hx+46,hy+66);eye(hx+108,hy+66);
/* 눈썹 */
R(c,hx+40,hy+50,30,7,'#6b4128');R(c,hx+104,hy+46,30,7,'#6b4128');R(c,hx+40,hy+50,30,2,'#8a5a3a');
/* 콧수염과 웃는 입 */
poly(c,[[hx+58,hy+118],[hx+86,hy+110],[hx+114,hy+118],[hx+124,hy+132],[hx+86,hy+122],[hx+48,hy+132]],'#6b4128');R(c,hx+60,hy+118,52,3,'#8a5a3a');
poly(c,[[hx+62,hy+134],[hx+110,hy+134],[hx+100,hy+150],[hx+72,hy+150]],'#7a2f2a');R(c,hx+72,hy+144,28,6,'#e06a6a');R(c,hx+66,hy+134,40,4,'#ffffff');
/* 모자 */
cube(hx-6,hy-34,182,52,48,'#d9473a','#a8342b','#ea6a5c');
poly(c,[[hx-14,hy+18],[hx+178,hy+18],[hx+210,hy+38],[hx-4,hy+38]],'#b83a30');poly(c,[[hx-14,hy+18],[hx+178,hy+18],[hx+182,hy+24],[hx-12,hy+24]],'#e0604e');
R(c,hx,hy+38,176,10,'rgba(120,60,30,.28)');
/* 모자 배지: 금화 */
ell(c,hx+84,hy-8,16,16,'#c8a040');ell(c,hx+82,hy-10,13,13,'#f2c94c');R(c,hx+76,hy-16,4,4,'#fff4b8');R(c,hx+80,hy-16,4,14,'#c8a040');
c.restore();
/* 손에 든 물약 */
const px=bx-50,py=by+150;R(c,px+6,py-64,40,60,'#5aa9f2');R(c,px+6,py-64,40,10,'#8ac8ff');R(c,px+14,py-84,24,20,'#cfeaf7');R(c,px+12,py-94,28,12,'#8a5a34');R(c,px+12,py-54,6,40,'#d4ecff');R(c,px+36,py-62,8,56,'#3a86d0');cube(bx-48,by+128,50,40,20,'#f2c28c','#d9a06a','#ffd8ac');for(let i=0;i<4;i++)R(c,bx-46+i*12,by+128,2,22,'#d9a06a');
/* 창 빛 테두리 */
R(c,hx-6,hy+40,4,120,'#fff1c8');
return outline(cv,OL)}
const PORT=portrait();
function drawShop(c,t){c.imageSmoothingEnabled=false;c.drawImage(SHOPR,0,0);const b=Math.round(Math.sin(t/600)*2),wave=Math.sin(t/260)*3;
c.save();c.translate(40,14+b);c.drawImage(PORT,0,0);c.restore();
/* 카운터 */
R(c,0,430,W,110,'#7a4a2a');R(c,0,430,W,14,'#b07c48');R(c,0,444,W,4,'#5e3a22');for(let x=0;x<W;x+=60){R(c,x+6,460,48,70,'#8a5a34');R(c,x+6,460,48,3,'#a0643a')}
/* 카운터 위 물건 */
R(c,380,404,60,26,'#a9b4c4');R(c,380,404,60,5,'#d4dbe6');P(c,408,416,'#3fe0d0');ell(c,480,424,12,6,'#f2c94c');ell(c,500,426,12,6,'#c8a040');ell(c,490,418,12,6,'#ffe066');
/* 반짝임 */
const s=Math.floor(t/300)%6;R(c,484+s,412,2,2,'#ffffff')}

/* 메뉴 아이콘 (낮 버전) */
const IC={
bag:["...oooo...","..obbbbo..",".oooooooo.","oBBBBBBBBo","oBbbYYbbBo","oBbbYYbbBo","oBBBBBBBBo","oBbbbbbbBo",".oooooooo."],
quest:["oooooooo..","oWWWWWWo..","oWooooWo..","oWWWWWWo..","oWoooWWo..","oWWWWWWo.o","oWooWWWoYo","oWWWWWWoYYo","ooooooooo.."],
part:["....oo....","...oMMo...","..oMwMo...","..oMMMMo..","...oMcMo..","...oMMMo..","....oMMo..","....oMMMo.","....ooooo."],
stat:["........o.","......ooG.","......oGo.","....ooGGo.","....oGoGo.","..ooGGoGo.","..oGoGoGo.","ooGGoGoGo.","ooooooooo."],
title:["..oooooo..",".oYYYYYYo.",".oYyyyyYo.",".oYyooyYo.","..oYyyYo..","...oYYo...","..oRooRo..",".oRo..oRo.",".oo....oo."],
warp:["...oooo...","..oCCCCo..",".oCooooCo.",".oCoCCoCo.",".oCoCoCCo.",".oCooooCo.","..oCCCCo..","...oCCo...","..oooooo.."],
set:["...o..o...","..oMooMo..",".oMMMMMMo.","..oMooMo..",".oMo..oMo.","..oMooMo..",".oMMMMMMo.","..oMooMo..","...o..o..."]};
const ICM={o:'#3b2416',Y:'#f2c94c',y:'#c8a040',W:'#fffaf0',B:'#c8925a',b:'#8a5a34',M:'#9aa7b8',w:'#e8eef6',c:'#3fe0d0',G:'#5bd65b',R:'#e8453c',C:'#5aa9f2'};
function art(rows,map){const h=rows.length,w=Math.max(...rows.map(r=>r.length)),cv=mk(w,h),c=cv.getContext('2d');rows.forEach((r,y)=>{[...r].forEach((ch,x)=>{if(map[ch])P(c,x,y,map[ch])})});return cv}
document.querySelectorAll('canvas[data-ic]').forEach(cv=>{const a=art(IC[cv.dataset.ic],ICM);cv.width=a.width;cv.height=a.height;cv.getContext('2d').drawImage(a,0,0)});

/* 실행 */
const scenes=[...document.querySelectorAll('canvas[data-scene]')].map(cv=>{const k=cv.dataset.scene;cv.width=W;cv.height=H;return{cv,c:cv.getContext('2d'),f:{field:drawField,room:drawSmithy,shop:drawShop}[k],on:true}});
document.querySelectorAll('canvas[data-mini]').forEach(cv=>{cv.width=192;cv.height=108;mini(cv)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(s=>s.cv===e.target);if(s)s.on=e.isIntersecting}));scenes.forEach(s=>io.observe(s.cv));
let last=0;const loop=t=>{if(t-last>33){last=t;scenes.forEach(s=>{if(s.on)s.f(s.c,t)})}requestAnimationFrame(loop)};
scenes.forEach(s=>s.f(s.c,still?200:0));if(!still)requestAnimationFrame(loop);
window.__ready=true;
}
