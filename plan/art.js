/* REBUILD 기획서 화면 시안 v3: 양배추 용사단 그림체를 더 다듬은 버전. 모든 그림은 코드로 찍은 오리지널 도트예요. */
{
const W=640,H=360;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hex=s=>{s=s.replace('#','');return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
const R=(c,x,y,w,h,col)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const P=(c,x,y,col)=>R(c,x,y,1,1,col);
const ell=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));c.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}};
const line=(c,x0,y0,x1,y1,col)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;c.fillStyle=col;for(;;){c.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const hash=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
function outline(cv,col){const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),p=d.data,a=new Uint8Array(w*h),[r,g,b]=hex(col);for(let i=0;i<w*h;i++)a[i]=p[i*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;if((x>0&&a[i-1])||(x<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])){p[i*4]=r;p[i*4+1]=g;p[i*4+2]=b;p[i*4+3]=255}}c.putImageData(d,0,0);return cv}
const shade=(col,k)=>{const[r,g,b]=hex(col);const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0');return'#'+f(r)+f(g)+f(b)};
const OL='#2a2648';
const shadowE=(c,x,y,rx,ry,a=.25)=>{c.fillStyle=`rgba(44,38,110,${a})`;for(let k=-ry;k<=ry;k++){const w=Math.round(rx*Math.sqrt(1-(k*k)/(ry*ry||1)));c.fillRect(Math.round(x-w),Math.round(y+k),w*2+1,1)}};

/* ── 애니풍 도트 캐릭터: 곡선으로 그린 뒤 정해 둔 색으로만 다시 찍어요 (기본 30×47, 발끝 y=45) ── */
const IND='#2a2648';
function anime(o,f=0,s=1,opt={}){const BW=30,BH=47,cv=mk(BW*s,BH*s),c=cv.getContext('2d');c.save();c.scale(s,s);
const pal=new Set([IND]);const F=(col)=>{pal.add(col);c.fillStyle=col;return c};
const poly=(pts,col)=>{F(col);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)c.quadraticCurveTo(p[0],p[1],p[2],p[3]);else c.lineTo(p[0],p[1])}c.closePath();c.fill()};
const el=(x,y,rx,ry,col,rot=0)=>{F(col);c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fill()};
const rc=(x,y,w,h,col)=>{F(col);c.fillRect(x,y,w,h)};
const sh=col=>shade(col,-.28),hi=col=>shade(col,.28);
const lx=f===1?-1:f===2?1:0,ly1=f===1?-1:0,ly2=f===2?-1:0;
/* 뒷머리(긴 머리) */
if(o.hair&&o.long){poly([[6,10],[5,22,7,30],[11,28],[19,28],[23,30],[25,22,24,10]],sh(o.hair));}
/* 다리·신발 */
if(!o.robe){poly([[10,32],[14.2,32],[13.6,41+ly1],[10.4,41+ly1]],o.pants);poly([[15.2,32],[19.6,32],[19.2,41+ly2],[16,41+ly2]],sh(o.pants));
poly([[9.6,39.5+ly1],[13.9,39.5+ly1],[14.4,45+ly1],[9,45+ly1]],o.shoe);poly([[15.6,39.5+ly2],[19.6,39.5+ly2],[20.6,45+ly2],[15.4,45+ly2]],sh(o.shoe));rc(9.6,39.5+ly1,4,1,hi(o.shoe))}
else{poly([[8.5,30],[21.5,30],[23,44],[7,44]],o.robe);poly([[16,30],[21.5,30],[23,44],[17,44]],sh(o.robe));rc(8,42.6,6,2,o.shoe);rc(16,42.6,6,2,sh(o.shoe))}
/* 몸통 */
poly([[9,21.5],[21,21.5],[22,33],[8,33]],o.body);poly([[15.5,21.5],[21,21.5],[22,33],[16.5,33]],sh(o.body));poly([[9,21.5],[11,21.5],[10.2,33],[8,33]],hi(o.body));
if(o.shirt)poly([[12.6,21.5],[17.4,21.5],[15,26.5]],o.shirt);
if(o.apron){poly([[10.5,25],[19.5,25],[20.6,34.5],[9.4,34.5]],o.apron);poly([[16,25],[19.5,25],[20.6,34.5],[17,34.5]],sh(o.apron));rc(10.5,25,9,.9,hi(o.apron))}
if(o.armor){poly([[9,21.5],[21,21.5],[21.4,28],[8.6,28]],o.armor);poly([[15.5,21.5],[21,21.5],[21.4,28],[16,28]],sh(o.armor));rc(9,21.5,12,.9,hi(o.armor));el(15,24.6,1.2,1.2,o.emb)}
if(o.belt){rc(8.2,30.6,13.6,1.4,o.belt);rc(14.2,30.6,1.6,1.4,'#f6d35a')}
if(o.scarf){poly([[10,20.5],[20,20.5],[20.5,23],[9.5,23]],o.scarf);poly([[17,22],[20,22],[21,27],[18.6,27.4]],sh(o.scarf))}
/* 팔 */
const ar=opt.atk?-3:(f===1?1:f===2?-1:0);
poly([[9.6,22],[7.4,22.6],[5.6,30.6+ar*.3],[8,31+ar*.3]],o.sleeve||o.body);el(6.9,31.6+ar*.3,1.6,1.6,o.skin);
if(!opt.noArm){if(o.metal){poly([[20.4,22],[22.6,22.6],[24.4,30.6],[22,31]],'#b8c4d6');poly([[21.8,22.4],[22.6,22.6],[24.4,30.6],[23.2,30.8]],'#7d8aa4');el(22.2,25.2,1,1,'#5ff0e6');el(23.4,31.6,1.8,1.6,'#8e9ab4');rc(20.8,22.4,1,8,'#eef3fa')}
else{poly([[20.4,22],[22.6,22.6],[24.4,30.6-ar*.3],[22,31-ar*.3]],sh(o.sleeve||o.body));el(23.1,31.6-ar*.3,1.6,1.6,sh(o.skin))}}
/* 목·머리 */
rc(13.4,18.4,3.2,3.4,sh(o.skin));
if(o.hair&&!o.hood)el(15,10.6,9.6,9.2,sh(o.hair));
if(o.hood){el(15,10.8,10.4,10,o.hood);poly([[5,12],[25,12],[24,22],[6,22]],o.hood);poly([[18,4],[25,12],[24,22],[20,22]],sh(o.hood))}
poly([[7.2,10],[7.6,16.2,11,18.6],[15,20.6],[19,18.6],[22.4,16.2,22.8,10],[22.6,4.4,15,4],[7.4,4.4,7.2,10]],o.skin);
poly([[18.6,8],[22.8,10],[22.4,16.2,19,18.6],[15,20.6],[18,17]],sh(o.skin));
/* 볼·눈·입 */
el(10.2,15.8,1.6,.9,'#ff9db0');el(19.8,15.8,1.6,.9,'#ff9db0');
const eye=(x,flip)=>{if(o.closed){rc(x-.2,13.4,3.4,.9,IND);return}if(o.angry){poly([[x-.6,11.6],[x+3.4,12.8],[x+3,13.6],[x-.4,12.6]],IND);el(x+1.5,14.4,1.4,1.3,'#e8304a');return}
rc(x,11.8,3,4.4,o.eye||'#3a6ac8');rc(x,11.8,3,1.8,sh(o.eye||'#3a6ac8'));rc(x,15.2,3,1,hi(o.eye||'#3a6ac8'));rc(x+(flip?1.6:.4),12.4,1,1.2,'#ffffff');rc(x-.6,11,4.2,1,IND);rc(flip?x-1:x+3,10.8,1,1,IND)};
eye(10.4,0);eye(16.4,1);
if(!o.beard)rc(14.4,17.6,1.4,.8,'#b0505a');
if(o.beard){poly([[8.4,14.4],[21.6,14.4],[20,20],[15,23],[10,20]],o.beard);poly([[16,14.4],[21.6,14.4],[20,20],[15,23]],sh(o.beard));rc(12.4,16.6,5.2,1,sh(o.beard))}
if(o.ears){poly([[7.6,10.6],[1.4,7.6],[7.8,14]],o.skin);poly([[22.4,10.6],[28.6,7.6],[22.2,14]],sh(o.skin))}
/* 앞머리 */
if(o.hair&&!o.hood){const h=o.hair;poly([[5.8,11],[6,2.8,15,1.8],[24,2.8,24.2,11],[22.6,9],[21.2,12.6],[19.6,8.2],[17.4,11.6],[15.6,7.4],[13.2,11.4],[11.4,7.8],[9.4,12.4],[8,9]],h);
poly([[17,2.4],[24,2.8,24.2,11],[22.6,9],[21.2,12.6],[19.6,8.2],[18,6]],sh(h));
F(hi(h));c.beginPath();c.ellipse(13.6,5,5.4,1.2,-.12,0,7);c.fill();rc(9.6,4.8,1.6,.8,shade(h,.55));
if(o.spike){poly([[11,3],[13,-1.4],[15,2.6]],h);poly([[16,2.6],[19.4,-.6],[19.6,3.6]],sh(h))}
if(o.pony){poly([[22,6],[27.6,8],[27,17],[24.2,14]],h);poly([[24,10],[27.6,8],[27,17]],sh(h))}
if(o.twin){poly([[6,8],[1.6,12],[2.6,22],[5.6,16]],h);poly([[24,8],[28.4,12],[27.4,22],[24.4,16]],sh(h));el(6,7.6,1.4,1.4,'#ff6f9a');el(24,7.6,1.4,1.4,'#ff6f9a')}}
if(o.bald){poly([[7.4,8],[7.6,3.6,15,3.2],[22.4,3.6,22.6,8]],hi(o.skin));poly([[6.8,9],[8.6,9],[8.6,14],[6.8,13]],o.hair2);poly([[21.4,9],[23.2,9],[23.2,13],[21.4,14]],sh(o.hair2))}
if(o.band){poly([[7,7.2],[23,7.2],[23,8.8],[7,8.8]],o.band);poly([[22.4,7.6],[26.6,9.6],[25.4,11]],o.band)}
if(o.helm){poly([[6.4,10],[6.4,1.6,15,1.2],[23.6,1.6,23.6,10],[21.6,9.4],[21.6,7.6],[8.4,7.6],[8.4,9.4]],o.helm);poly([[16,1.4],[23.6,1.6,23.6,10],[21.6,9.4],[21.6,7.6],[18,7.6]],sh(o.helm));rc(9,2.8,6,1,hi(o.helm));if(o.plume)poly([[13.6,1.6],[15,-2.8],[19.6,-1.6],[16.4,1.6]],o.plume)}
if(o.cap){poly([[6.6,9],[6.8,1.8,15,1.6],[23.2,1.8,23.4,9]],o.cap);poly([[16,1.8],[23.2,1.8,23.4,9],[18,9]],sh(o.cap));poly([[5.4,8.4],[24.6,8.4],[25.6,10.2],[4.4,10.2]],sh(o.cap));if(o.capMark)el(15,5.4,1.4,1.4,o.capMark)}
c.restore();
/* 정해 둔 색으로 다시 찍기 */
const L=[...pal].map(hex),d=c.getImageData(0,0,cv.width,cv.height),p=d.data;
for(let i=0;i<p.length;i+=4){if(p[i+3]<110){p[i+3]=0;continue}let b=0,bd=1e9;for(let k=0;k<L.length;k++){const q=L[k],e=(p[i]-q[0])**2*.3+(p[i+1]-q[1])**2*.59+(p[i+2]-q[2])**2*.11;if(e<bd){bd=e;b=k}}p[i]=L[b][0];p[i+1]=L[b][1];p[i+2]=L[b][2];p[i+3]=255}
c.putImageData(d,0,0);
/* 색 윤곽: 바깥 테두리를 옆 색보다 어둡게(남색 섞기) */
const w=cv.width,hh=cv.height,d2=c.getImageData(0,0,w,hh),q=d2.data,src=new Uint8ClampedArray(q),[ir,ig,ib]=hex(IND);
for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(src[i+3])continue;let n=-1;for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=hh)continue;const j=(yy*w+xx)*4;if(src[j+3]){n=j;break}}if(n<0)continue;q[i]=src[n]*.25+ir*.75;q[i+1]=src[n+1]*.25+ig*.75;q[i+2]=src[n+2]*.25+ib*.75;q[i+3]=255}
c.putImageData(d2,0,0);return cv}
const SK='#ffd9bd';
const LOOK={
hero:{skin:SK,hair:'#5a3a2e',spike:1,eye:'#2f9ad8',body:'#2f3a6e',shirt:'#f4f2ff',scarf:'#e8485a',pants:'#3a3354',shoe:'#6b4430',belt:'#5e3a22',metal:1},
chief:{skin:'#f2c8a8',hair:'#eceaf4',beard:'#f6f4fb',closed:1,body:'#4f9a72',robe:'#4f9a72',shoe:'#6b4430',belt:'#d8b04a'},
shop:{skin:SK,hair:'#e0703c',pony:1,eye:'#3aa86a',body:'#d9473a',shirt:'#fff4e6',apron:'#fff0d8',pants:'#3a3a4a',shoe:'#5e3a22',band:'#f6d35a'},
smith:{skin:'#e8a87c',bald:1,hair2:'#6a3a24',beard:'#7a4428',body:'#3e3a52',sleeve:'#e8a87c',apron:'#8a5a34',pants:'#34304a',shoe:'#3d2a20',band:'#d9473a',eye:'#7a4a2a'},
guard:{skin:SK,helm:'#c6d0e0',plume:'#e8485a',eye:'#3a6ac8',body:'#4a5470',armor:'#aab6cc',emb:'#f6d35a',pants:'#34384e',shoe:'#5e3a22'},
girl:{skin:SK,hair:'#ff9ac8',twin:1,eye:'#b45ad8',body:'#ffffff',scarf:'#5ab8f0',pants:'#5a7ad8',shoe:'#e8485a'},
mage:{skin:'#f2c8a8',hood:'#6a52c8',eye:'#5ff0e6',body:'#6a52c8',robe:'#5a44b4',shoe:'#3a2a4a',belt:'#f6d35a'},
gob:{skin:'#86c85a',ears:1,angry:1,hair:'#4a3a2a',spike:1,body:'#8a5a34',sleeve:'#86c85a',pants:'#6b3f22',shoe:'#4a2e18',belt:'#4a2e18'}};
const SPR={};for(const k in LOOK)SPR[k]=[0,1,2].map(f=>anime(LOOK[k],f));
SPR.heroAtk=anime(LOOK.hero,0,1,{atk:1});
function slime(col,sq){const cv=mk(18,14),c=cv.getContext('2d');const w=sq?7:6,h=sq?4:5,cy=12-h;
ell(c,9,cy+1,w+1,h,col);R(c,3,12,13,1,shade(col,-.25));ell(c,9,cy+2,w,h-1,shade(col,-.12));ell(c,9,cy,w,h-1,col);ell(c,7,cy-1,3,1,shade(col,.4));P(c,5,cy-1,'#ffffff');P(c,6,cy-2,'#ffffff');
R(c,6,cy+1,1,2,OL);R(c,11,cy+1,1,2,OL);P(c,8,cy+3,OL);P(c,9,cy+3,OL);P(c,4,cy+3,'#ff9aa8');P(c,13,cy+3,'#ff9aa8');
return outline(cv,shade(col,-.6))}
const SLM={g:[slime('#62d46a',0),slime('#62d46a',1)],b:[slime('#5ab0f2',0),slime('#5ab0f2',1)],r:[slime('#f0645a',0),slime('#f0645a',1)]};

/* ── 지형 ── */
const GR=['#4ea862','#5ab86c','#68c478','#7cd286'];
let edgeW=()=>9;
function ground(map){const cv=mk(W,H),c=cv.getContext('2d'),img=c.createImageData(W,H),p=img.data;const g=GR.map(hex),d=['#c99a5e','#d6aa6c','#e0b87c','#ead0a0'].map(hex),wa=['#2f8ad0','#3c9ce0','#52b2ec','#86d0f6'].map(hex),st=['#b8b4aa','#c8c4ba','#d8d4ca'].map(hex);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=map(x,y);let col;const n=vn(x/22,y/22)*.6+vn(x/7,y/7)*.4;
if(k==='w'){const e=edgeW(x,y);col=e<2?hex('#e8f6ff'):e<4?wa[3]:wa[Math.max(0,Math.min(2,Math.floor(n*3)))]}
else if(k==='d'){col=d[Math.max(0,Math.min(3,Math.floor(n*3.4)))];if(hash(x,y)>.985)col=hex('#a8804c');if(map(x,y-1)==='g')col=hex('#b88a50')}
else if(k==='s'){const bx=Math.floor((x+(Math.floor(y/6)%2)*5)/10),by=Math.floor(y/6),e=((x+(Math.floor(y/6)%2)*5)%10===0)||(y%6===0);col=e?hex('#98948b'):st[Math.floor(hash(bx,by)*3)];if(!e&&y%6===1)col=hex('#e6e2d8')}
else{col=g[Math.max(0,Math.min(3,Math.floor(n*4.2-.5)))];if(map(x,y-1)==='d'||map(x,y-1)==='s')col=hex('#4f9c34')}
const i=(y*W+x)*4;p[i]=col[0];p[i+1]=col[1];p[i+2]=col[2];p[i+3]=255}
c.putImageData(img,0,0);
for(let k=0;k<2400;k++){const x=Math.floor(hash(k,7)*W),y=Math.floor(hash(k,13)*H);if(map(x,y)!=='g'||map(x+2,y)!=='g'||map(x-2,y)!=='g')continue;const q=hash(k,3);
if(q<.6){P(c,x,y,'#4f9c34');P(c,x-1,y-1,'#4f9c34');P(c,x+1,y-1,'#9be27a')}
else if(q<.76){const fc=['#ffffff','#ffe066','#ff8fb4','#b7a6ff','#ff7a5a'][k%5];P(c,x,y-1,fc);P(c,x-1,y,fc);P(c,x+1,y,fc);P(c,x,y+1,fc);P(c,x,y,'#f6b632');P(c,x,y+2,'#4f9c34')}
else if(q<.8){P(c,x,y,'#a8a49a');P(c,x+1,y,'#d0ccc2')}}
return cv}
function plateau(c,x,y,w,h,face=12){shadowE(c,x+w/2+5,y+h+face+3,w/2+5,5,.28);
R(c,x-1,y-1,w+2,h+face+2,OL);
R(c,x,y+h,w,face,'#c27a3e');R(c,x,y+h+face-3,w,3,'#8e4e22');R(c,x+w-3,y+h,3,face,'#a2602e');R(c,x,y+h,2,face,'#d48c4e');
for(let k=0;k<w;k+=9)R(c,x+k+2,y+h+4+((k/9)%2)*3,6,1,'#a2602e');
for(let k=0;k<w/5;k++){const px=x+3+hash(k,x)*(w-6),py=y+h+3+hash(k,y)*(face-6);P(c,px,py,hash(k,2)<.5?'#e0a066':'#8e4e22')}
R(c,x,y,w,h,'#86d75e');for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){const n=vn(xx/9,yy/9)*.7+vn(xx/3,yy/3)*.3;if(n>.64)P(c,xx,yy,'#9ee678');else if(n<.32)P(c,xx,yy,'#76cd50')}
R(c,x,y,w,2,'#b4f08e');R(c,x,y,2,h,'#a6ea80');R(c,x+w-2,y,2,h,'#68be46');
for(let k=0;k<w;k+=2){const l=2+Math.floor(hash(k,x+y)*3);R(c,x+k,y+h,2,l,k%4?'#76cd50':'#5cb43c');P(c,x+k,y+h+l,OL)}
for(let k=0;k<w*h/36;k++){const px=x+3+hash(k,x+3)*(w-6),py=y+3+hash(k,y+3)*(h-6);if(hash(k,1)<.55){P(c,px,py,'#5cb43c');P(c,px+1,py-1,'#c0f49a')}else{const fc=['#ffffff','#ffe066','#ff8fb4'][k%3];P(c,px,py-1,fc);P(c,px-1,py,fc);P(c,px+1,py,fc);P(c,px,py,'#f6b632')}}}
function tree(c,x,y,r,kind=0){shadowE(c,x+3,y+1,r+2,Math.max(3,Math.round(r/3)));R(c,x-2,y-r+2,4,r-1,'#7a4a2a');P(c,x-2,y-r+2,'#9a6a3e');R(c,x+1,y-r+2,1,r-1,'#5e3a22');P(c,x-3,y,'#7a4a2a');P(c,x+2,y,'#5e3a22');
const cy=y-r-r*.5,cols=kind===1?['#2f7a46','#3e9456','#56b06a','#82d08e']:['#2e8a3a','#3fa344','#5cbf52','#8ede6a'];
ell(c,x,cy,r+1,Math.round(r*.85)+1,OL);ell(c,x-r*.5,cy+r*.25,Math.round(r*.55)+1,Math.round(r*.5)+1,OL);ell(c,x+r*.5,cy+r*.25,Math.round(r*.55)+1,Math.round(r*.5)+1,OL);
ell(c,x,cy,r,Math.round(r*.85),cols[0]);ell(c,x-r*.5,cy+r*.25,Math.round(r*.55),Math.round(r*.5),cols[0]);ell(c,x+r*.5,cy+r*.25,Math.round(r*.55),Math.round(r*.5),cols[0]);
ell(c,x-1,cy-1,r-2,Math.round(r*.75),cols[1]);ell(c,x-r*.45,cy+r*.1,Math.round(r*.42),Math.round(r*.38),cols[1]);
ell(c,x-r*.3,cy-r*.3,Math.round(r*.45),Math.round(r*.35),cols[2]);ell(c,x+r*.35,cy-r*.05,Math.round(r*.28),Math.round(r*.22),cols[2]);
ell(c,x-r*.42,cy-r*.45,Math.round(r*.18),Math.round(r*.12),cols[3]);
for(let k=0;k<r*2;k++){const a=hash(k,x)*6.28,q=hash(k,y)*r*.8;P(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.75,hash(k,2)<.55?cols[0]:cols[3])}
if(kind===2)for(let k=0;k<5;k++){const a=hash(k,x+1)*6.28,q=hash(k,y+1)*r*.6;R(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.7,2,2,'#f0483c');P(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.7,'#ffb0a0')}}
function house(c,x,y,w,roof,o={}){const wh=o.wh||26,rh=o.rh||22;shadowE(c,x+w/2+6,y+wh+2,w/2+6,4,.22);
R(c,x,y,w,wh,'#f2e2bc');R(c,x,y,w,2,'#dcc898');const st=Math.floor((w-3)/3);for(let i=0;i<=w-3;i+=st)R(c,x+i,y,3,wh,'#8a5a34');R(c,x,y+11,w,2,'#8a5a34');R(c,x+w-3,y,3,wh,'#6e4426');
R(c,x,y+wh-4,w,4,'#a8a49a');R(c,x,y+wh-4,w,1,'#d0ccc2');for(let i=0;i<w;i+=6)P(c,x+i,y+wh-2,'#8a867d');
const dx=x+Math.floor(w/2)-5;R(c,dx-1,y+wh-17,12,17,'#5e3a22');R(c,dx,y+wh-16,10,16,'#b0703c');R(c,dx,y+wh-16,10,1,'#c8884c');R(c,dx+4,y+wh-16,1,16,'#8a5430');P(c,dx+7,y+wh-8,'#f6d35a');
const win=(wx,wy)=>{R(c,wx-1,wy-1,10,9,'#6e4426');R(c,wx,wy,8,7,'#8fd8f6');R(c,wx,wy,8,2,'#d0f0ff');R(c,wx+3,wy,1,7,'#6e4426');P(c,wx+1,wy+1,'#ffffff');R(c,wx-2,wy+7,12,2,'#8a5a34');if(o.flower)for(let i=0;i<4;i++)P(c,wx+i*2,wy+6,['#ff6f9a','#ffe066','#ffffff','#ff6f9a'][i])};
win(x+6,y+5);win(x+w-14,y+5);
const r0=x-6,r1=x+w+6,ry=y-rh;
for(let yy=0;yy<=rh;yy++){const t=yy/rh,hw=(w/2+6)*t,cx=x+w/2;R(c,cx-hw,ry+yy,hw,1,roof[0]);R(c,cx,ry+yy,hw,1,roof[1]);if(yy%4===3){for(let i=-hw;i<hw;i+=4)P(c,cx+i+((yy/4)%2)*2,ry+yy,roof[2])}}
R(c,r0,y+1,r1-r0,2,roof[2]);line(c,r0,y,x+w/2,ry,roof[3]);line(c,x+w/2,ry,r1,y,roof[2]);
if(o.chim){const cx=x+Math.round(w*.72),cy=ry+Math.round(rh*.4);R(c,cx,cy-8,7,12,'#b8b4aa');R(c,cx,cy-8,7,2,'#e0dcd2');R(c,cx+5,cy-6,2,10,'#98948b')}
if(o.sign){const sx=x+w+2,sy=y+3;R(c,sx,sy,1,8,'#5e3a22');R(c,sx-3,sy+3,12,9,'#5e3a22');R(c,sx-2,sy+4,10,7,'#d4a46a');o.sign(c,sx+3,sy+7)}}
function well(c,x,y){shadowE(c,x+3,y+7,12,3);ell(c,x,y,10,5,'#98948b');ell(c,x,y-1,9,4,'#d0ccc2');ell(c,x,y,7,3,'#2f6fa0');ell(c,x-1,y-1,4,1,'#5aa0d0');R(c,x-10,y+1,21,5,'#b8b4aa');for(let i=-10;i<=10;i+=4)R(c,x+i,y+1,1,5,'#98948b');R(c,x-9,y-16,2,17,'#8a5a34');R(c,x+8,y-16,2,17,'#6e4426');
for(let k=0;k<=8;k++){R(c,x-13+k,y-15-k,27-k*2,1,k%2?'#e0604e':'#c8483c')}R(c,x-1,y-14,2,7,'#5e3a22');R(c,x-2,y-7,4,3,'#8a5a34')}
function stall(c,x,y){shadowE(c,x+24,y+12,26,4);R(c,x,y,46,12,'#a0643a');R(c,x,y,46,2,'#c8925a');for(let i=0;i<46;i+=7)R(c,x+i,y+2,1,10,'#7a4a2a');
[[4,'#f0483c'],[12,'#f6d35a'],[20,'#62d46a'],[28,'#5ab0f2'],[36,'#ff8fb4']].forEach(([i,col])=>{R(c,x+i,y-4,5,5,col);R(c,x+i+1,y-6,3,2,'#d6f0fa');P(c,x+i+1,y-3,'#ffffff')});
R(c,x+1,y-22,2,22,'#5e3a22');R(c,x+43,y-22,2,22,'#5e3a22');for(let i=0;i<8;i++){const col=i%2?'#ffffff':'#e8453c';R(c,x-3+i*7,y-26,7,6,col);P(c,x-3+i*7+3,y-20,col)}R(c,x-3,y-27,56,1,'#9c362d')}
function fence(c,x0,y,x1){for(let x=x0;x<=x1;x+=8){R(c,x,y-8,3,9,'#b07c48');P(c,x,y-8,'#d4a46a');P(c,x+2,y-7,'#8a5a34')}R(c,x0,y-6,x1-x0+3,1,'#d4a46a');R(c,x0,y-3,x1-x0+3,1,'#a0643a')}
const crate=(c,x,y)=>{shadowE(c,x+5,y+1,6,2);R(c,x,y-9,10,9,'#b8804a');R(c,x,y-9,10,2,'#dcaa6e');R(c,x+8,y-7,2,7,'#8a5a34');line(c,x+1,y-6,x+7,y-1,'#8a5a34')};
const barrel=(c,x,y)=>{shadowE(c,x+4,y+1,6,2);R(c,x,y-10,8,10,'#a8683a');R(c,x,y-10,8,1,'#c8925a');R(c,x,y-8,8,1,'#7d889c');R(c,x,y-3,8,1,'#7d889c');R(c,x+6,y-9,2,9,'#7a4a2a')};
const rock=(c,x,y,s)=>{shadowE(c,x+2,y+1,s+1,2);ell(c,x,y-s/2,s,Math.ceil(s*.6),'#98948b');ell(c,x-1,y-s/2-1,s-1,Math.ceil(s*.45),'#c8c4ba');P(c,x-s/2,y-s,'#ece8de')};
const bush=(c,x,y,s)=>{shadowE(c,x+2,y+1,s+1,2);ell(c,x,y-s/2,s+1,Math.ceil(s*.6)+1,OL);ell(c,x,y-s/2,s,Math.ceil(s*.6),'#3fa344');ell(c,x-1,y-s/2-1,s-1,Math.ceil(s*.45),'#5cbf52');P(c,x-s/2,y-s+1,'#8ede6a');P(c,x+s/3,y-s/2,'#ff8fb4')};
function bridge(c,x,y,w){for(let i=0;i<w;i+=5){R(c,x+i,y-9,5,20,i%10?'#c8925a':'#b07c48');R(c,x+i,y-9,1,20,'#8a5a34')}R(c,x,y-12,w,3,'#8a5a34');R(c,x,y+11,w,3,'#6e4426');for(let i=0;i<=w;i+=12){R(c,x+i,y-17,3,7,'#7a4a2a');R(c,x+i,y+8,3,7,'#5e3a22')}R(c,x,y-16,w+2,1,'#a0643a')}
function forge(c,x,y){shadowE(c,x+30,y+6,34,4);R(c,x,y-22,60,24,'#98948b');for(let r=0;r<24;r+=5)for(let i=(r/5%2)*5;i<60;i+=10){R(c,x+i,y-22+r,9,4,'#b8b4aa');R(c,x+i,y-22+r,9,1,'#d8d4ca')}
R(c,x+8,y-14,18,12,'#3a2020');ell(c,x+17,y-5,7,3,'#e8692c');ell(c,x+17,y-5,4,1,'#ffd24a');
for(let yy=0;yy<=16;yy++){const hw=34*yy/16;R(c,x+30-hw,y-40+yy,hw*2,1,yy%3?'#6c7384':'#5a5f6e')}R(c,x-5,y-24,70,2,'#4a4e5a');R(c,x+44,y-50,8,18,'#98948b');R(c,x+44,y-50,8,2,'#d0ccc2')}
const anvil=(c,x,y)=>{shadowE(c,x+5,y+1,8,2);R(c,x+2,y-4,6,4,'#4a4e5a');R(c,x-2,y-8,14,4,'#6c7384');R(c,x-2,y-8,14,1,'#a4abba');R(c,x-5,y-7,3,2,'#6c7384')};
const lamp=(c,x,y)=>{shadowE(c,x+2,y+1,3,1);R(c,x,y-20,2,20,'#4a4e5a');R(c,x-2,y-25,6,6,'#3a3e4a');R(c,x-1,y-24,4,4,'#ffe58a');P(c,x,y-23,'#ffffff')};
const board=(c,x,y)=>{shadowE(c,x+8,y+1,10,2);R(c,x+1,y-16,2,16,'#6e4426');R(c,x+13,y-16,2,16,'#6e4426');R(c,x-1,y-18,18,11,'#8a5a34');R(c,x,y-17,16,9,'#c8925a');R(c,x+2,y-16,5,6,'#fff6e0');R(c,x+9,y-15,5,5,'#fff6e0');P(c,x+4,y-16,'#d9473a');P(c,x+11,y-15,'#d9473a')};

/* ── 들판 장면 ── */
const RIV=y=>392+Math.sin(y/40)*10+y*.05;
const PATH=[[[0,290],[70,268],[150,250],[210,216],[262,206],[330,212],[392,214],[450,214],[520,206],[640,196]],[[210,216],[232,170],[262,136]]];
const pd=(x,y)=>{let m=1e9;for(const pl of PATH)for(let i=0;i+1<pl.length;i++){const[a,b]=pl[i],[cx,cy]=pl[i+1],dx=cx-a,dy=cy-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy))),ex=a+dx*t-x,ey=b+dy*t-y;m=Math.min(m,Math.hypot(ex,ey))}return m};
const PLZ={x:210,y:212,r:38};
const fmap=(x,y)=>{const rx=RIV(y);if(Math.abs(x-rx)<14)return'w';if(Math.abs(x-rx)<17)return'd';if(Math.hypot((x-PLZ.x)/1.3,y-PLZ.y)<PLZ.r&&x<300)return's';if(pd(x,y)<9+vn(x/9,y/9)*3)return'd';return'g'};
edgeW=(x,y)=>14-Math.abs(x-RIV(y));
const GROUND=ground(fmap);
const BG=(()=>{const cv=mk(W,H),c=cv.getContext('2d');c.drawImage(GROUND,0,0);
plateau(c,470,38,96,38);plateau(c,566,110,74,30);plateau(c,452,278,72,32);plateau(c,578,266,62,46);
fence(c,440,168,600);fence(c,446,256,560);
bridge(c,RIV(210)-22,210,44);
well(c,210,206);
return cv})();
const PROPS=[
{y:78,d:c=>house(c,28,52,70,['#e8604e','#c8483c','#9c362d','#ff8a78'],{chim:1,flower:1})},
{y:62,d:c=>house(c,140,36,58,['#5a90e6','#4a76c8','#365aa0','#8ab8f6'],{flower:1})},
{y:132,d:c=>house(c,252,98,80,['#f0a83c','#d88a24','#a9681c','#ffc86a'],{chim:1,wh:30,rh:24,flower:1,sign:(c,x,y)=>{R(c,x-2,y-1,6,2,'#f6d35a');P(c,x,y-3,'#f6d35a')}})},
{y:180,d:c=>stall(c,92,172)},{y:288,d:c=>forge(c,22,288)},{y:290,d:c=>anvil(c,100,290)},{y:208,d:c=>board(c,286,208)},
{y:176,d:c=>barrel(c,150,176)},{y:184,d:c=>crate(c,160,186)},{y:180,d:c=>crate(c,76,182)},{y:248,d:c=>lamp(c,264,248)},{y:140,d:c=>lamp(c,170,140)},
{y:30,d:c=>tree(c,10,30,14)},{y:24,d:c=>tree(c,110,24,11,1)},{y:20,d:c=>tree(c,224,20,13)},{y:40,d:c=>tree(c,350,40,15,2)},{y:22,d:c=>tree(c,430,22,12,1)},
{y:362,d:c=>tree(c,330,362,16)},{y:356,d:c=>tree(c,168,356,14,1)},{y:350,d:c=>tree(c,600,350,16)},{y:268,d:c=>tree(c,320,268,12,2)},{y:112,d:c=>tree(c,612,112,12)},
{y:120,d:c=>bush(c,350,120,5)},{y:300,d:c=>bush(c,420,300,5)},{y:236,d:c=>rock(c,500,236,4)},{y:150,d:c=>rock(c,516,150,3)},{y:330,d:c=>bush(c,260,330,6)},{y:112,d:c=>bush(c,18,112,5)},{y:90,d:c=>rock(c,500,90,4)}];
const NPC=[{k:'chief',x:292,y:150,icon:'!'},{k:'shop',x:115,y:168,icon:'G'},{k:'smith',x:86,y:298,icon:'H'},{k:'guard',x:Math.round(RIV(196))-26,y:196},{k:'girl',x:236,y:258,walk:1},{k:'mage',x:170,y:232}];
const MON=[{k:'g',x:478,y:204},{k:'b',x:504,y:236,hp:.45},{k:'g',x:520,y:186},{k:'r',x:552,y:226},{k:'g',x:510,y:66},{k:'gob',x:594,y:206},{k:'b',x:604,y:140}];
const HERO={x:462,y:220};
function icon(c,x,y,t,tm){y+=Math.round(Math.sin(tm/260)*1.5);R(c,x-4,y-5,9,9,OL);R(c,x-3,y-4,7,7,t==='!'?'#f6d35a':t==='G'?'#ffe58a':'#d4dbe6');
if(t==='!'){R(c,x,y-3,1,3,OL);P(c,x,y+1,OL)}else if(t==='G'){R(c,x-1,y-2,3,3,'#c8962a');P(c,x-1,y-2,'#fff4b8')}else{R(c,x-2,y-3,4,2,'#4a4e5a');R(c,x,y-1,1,3,'#7a4a2a')}P(c,x,y+5,OL)}
function hpbar(c,x,y,w,f,col){R(c,x-1,y-1,w+2,4,OL);R(c,x,y,w,2,'#5a2a2a');R(c,x,y,Math.round(w*f),2,col);R(c,x,y,Math.round(w*f),1,shade(col,.4))}
const DG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111']};
function num(c,x,y,s,col){[...s].forEach((ch,i)=>DG[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')R(c,x+i*4+rx-1,y+ry-1,3,3,OL)})));[...s].forEach((ch,i)=>DG[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')P(c,x+i*4+rx,y+ry,col)})))}
function sword(c,x,y,a){c.save();c.translate(x,y);c.rotate(a);R(c,0,-12,2,10,'#eef3fa');P(c,0,-12,'#ffffff');R(c,1,-11,1,9,'#a4b0c0');R(c,-2,-2,6,1,'#d8b04a');R(c,0,-1,2,3,'#7a4a2a');c.restore()}
function drawField(c,t){c.imageSmoothingEnabled=false;c.drawImage(BG,0,0);
for(let k=0;k<26;k++){const y=(hash(k,3)*H+t*.02*(1+hash(k,4)))%H,x=RIV(y)+(hash(k,5)-.5)*16;if(y>196&&y<226)continue;R(c,x,y,2,1,'#e8f6ff')}
const fr=Math.floor(t/170)%4,wk=[0,1,0,2][fr];const L=[];PROPS.forEach(p=>L.push(p));
NPC.forEach((n,i)=>L.push({y:n.y,d:c=>{let x=n.x;const fl=n.walk&&Math.cos(t/1800)<0;if(n.walk)x+=Math.round(Math.sin(t/1800)*24);shadowE(c,x+1,n.y,8,2);const s=SPR[n.k][n.walk?wk:0],b=n.walk?0:(Math.floor(t/600+i)%2);c.save();if(fl){c.translate(x*2,0);c.scale(-1,1)}c.drawImage(s,x-15,n.y-45+b);c.restore();if(n.icon)icon(c,n.x,n.y-54,n.icon,t+i*80)}}));
MON.forEach((m,i)=>L.push({y:m.y,d:c=>{if(m.k==='gob'){shadowE(c,m.x+1,m.y,6,2);c.drawImage(SPR.gob[wk],m.x-15,m.y-45);R(c,m.x-12,m.y-22,2,10,'#7a4a2a');R(c,m.x-13,m.y-26,4,5,'#8a5a34');hpbar(c,m.x-8,m.y-50,16,.8,'#f0483c')}
else{const ph=(t/460+i*.37)%1,j=Math.max(0,Math.sin(ph*Math.PI*2))*5,sq=ph<.1||ph>.94?1:0;shadowE(c,m.x,m.y,6-Math.round(j/3),2);c.drawImage(SLM[m.k][sq],m.x-9,m.y-13-Math.round(j));hpbar(c,m.x-7,m.y-19-Math.round(j),14,m.hp||1,'#f0483c')}}}));
L.push({y:HERO.y,d:c=>{const ph=(t%1200)/1200,atk=ph<.26;shadowE(c,HERO.x+1,HERO.y,6,2);c.drawImage(atk?SPR.heroAtk:SPR.hero[0],HERO.x-15,HERO.y-45);sword(c,HERO.x-8,HERO.y-14,atk?-.4+ph*8:-.2);
if(atk){const a0=-1.4+ph*7.4;for(let k=0;k<12;k++){const a=a0-k*.09,x=HERO.x+3+Math.cos(a)*18,y=HERO.y-18+Math.sin(a)*13;R(c,x,y,2,2,k<3?'#ffffff':k<8?'#d8f0ff':'#8fd2f2')}}
hpbar(c,HERO.x-8,HERO.y-52,16,.86,'#62d46a')}});
L.sort((a,b)=>a.y-b.y).forEach(o=>o.d(c));
const ph=(t%1200)/1200;if(ph>.16&&ph<.8){const q=(ph-.16)/.64;c.globalAlpha=1-q*q;num(c,480,170-q*12,'24',q<.12?'#ffffff':'#ffe066');c.globalAlpha=1}
for(let k=0;k<4;k++){const q=((t/2400)+k/4)%1;c.globalAlpha=.6*(1-q);ell(c,80+q*8+Math.sin(q*6)*2,18-q*22,2+q*4,1+q*3,'#ffffff');ell(c,310+q*8,72-q*22,2+q*3,1+q*2,'#ffffff');ell(c,70+q*6,234-q*24,2+q*3,1+q*2,'#e0e0e0');c.globalAlpha=1}
for(let k=0;k<4;k++){const q=((t/800)+k/4)%1;P(c,39+Math.sin(k*3+q*5)*3,280-q*10,q<.5?'#ffd24a':'#ff8a2a')}
for(let k=0;k<4;k++){const x=380+k*60+Math.sin(t/900+k)*20,y=100+k*50+Math.cos(t/700+k*2)*12,wg=Math.floor(t/120+k)%2,col=['#ffffff','#ffe066','#ff8fb4','#b7a6ff'][k];P(c,x-1,y,col);P(c,x+1,y,col);if(wg){P(c,x-1,y-1,col);P(c,x+1,y-1,col)}P(c,x,y,OL)}
const cx=(t*.008)%(W+300)-200;ell(c,cx,140,70,22,'rgba(20,50,80,.08)');ell(c,cx+50,156,46,16,'rgba(20,50,80,.08)')}
function mini(cv){const c=cv.getContext('2d');c.imageSmoothingEnabled=false;const s=cv.width/W;c.drawImage(BG,0,0,W,H,0,0,cv.width,cv.height);[[28,30,70],[140,14,58],[252,74,80]].forEach(([x,y,w])=>R(c,x*s,y*s,w*s,40*s,'#c8483c'));R(c,HERO.x*s-2,HERO.y*s-2,4,4,'#ffffff');MON.forEach(m=>R(c,m.x*s-1,m.y*s-1,2,2,'#f0483c'));R(c,292*s-1,150*s-1,3,3,'#f6d35a')}

/* ── 대장간 안 ── */
function smithy(){const cv=mk(W,H),c=cv.getContext('2d');
for(let x=0;x<W;x+=12){R(c,x,0,12,120,x%24?'#b8804a':'#b07a44');R(c,x,0,1,120,'#8a5a34');R(c,x+11,0,1,120,'#cc9a60')}R(c,0,0,W,10,'#6e4426');for(let x=60;x<W;x+=140)R(c,x,0,10,120,'#7a4a2a');R(c,0,116,W,6,'#6e4426');
R(c,262,22,70,52,'#6e4426');R(c,266,26,62,44,'#9fdcf6');R(c,266,26,62,14,'#d0f0ff');ell(c,310,38,7,3,'#ffffff');R(c,266,58,62,12,'#76cd50');ell(c,280,60,10,4,'#3fa344');R(c,296,26,2,44,'#6e4426');R(c,266,46,62,2,'#6e4426');R(c,258,74,78,4,'#8a5a34');
for(let y=122;y<H;y++)for(let x=0;x<W;x++){const by=Math.floor((y-122)/14),bx=Math.floor((x+(by%2)*14)/28),e=((x+(by%2)*14)%28===0)||((y-122)%14===0);P(c,x,y,e?'#8a867d':['#b8b4aa','#c4c0b6','#aeaaa0'][Math.floor(hash(bx,by)*3)]);if(!e&&(y-122)%14===1)P(c,x,y,'#d8d4ca')}
c.fillStyle='rgba(255,246,200,.14)';c.beginPath();c.moveTo(266,78);c.lineTo(328,78);c.lineTo(420,H);c.lineTo(250,H);c.fill();
R(c,30,30,120,110,'#98948b');for(let r=0;r<110;r+=7)for(let i=(r/7%2)*7;i<120;i+=14){R(c,30+i,30+r,13,6,'#b8b4aa');R(c,30+i,30+r,13,1,'#d8d4ca')}R(c,50,80,80,56,'#3a2020');R(c,44,74,92,6,'#6c7384');R(c,44,74,92,1,'#a4abba');R(c,70,0,40,30,'#8a867d');
[[370,30,'h'],[396,26,'t'],[420,32,'h'],[446,28,'s']].forEach(([x,y,k])=>{R(c,x+3,y-4,1,4,'#5e3a22');if(k==='h'){R(c,x+3,y,2,26,'#8a5a34');R(c,x-1,y,10,6,'#6c7384');R(c,x-1,y,10,1,'#a4abba')}else if(k==='t'){line(c,x+2,y,x+5,y+30,'#4a4e5a');line(c,x+7,y,x+4,y+30,'#4a4e5a')}else{R(c,x,y,4,7,'#8a5a34');R(c,x+1,y+7,14,5,'#c8d0dc');for(let i=0;i<14;i+=2)P(c,x+1+i,y+12,'#7d889c')}});
R(c,480,60,130,4,'#6e4426');R(c,480,64,130,1,'#4a2e18');[[488,'#b8c2d0'],[510,'#e8c060'],[532,'#6c7384'],[556,'#b8c2d0'],[580,'#9aa7b8']].forEach(([x,col])=>{R(c,x,46,7,14,col);R(c,x,46,7,2,shade(col,.35));R(c,x+5,48,2,12,shade(col,-.25));P(c,x+3,50,'#5ff0e6')});
R(c,480,98,130,4,'#6e4426');R(c,480,102,130,1,'#4a2e18');for(let k=0;k<5;k++){R(c,490+k*24,84,14,14,'#a8683a');R(c,490+k*24,84,14,2,'#c8925a');R(c,490+k*24,88,14,1,'#7d889c')}
R(c,170,110,30,26,'#a0643a');R(c,170,110,30,3,'#c8925a');ell(c,185,112,13,2,'#4f8fc0');R(c,170,120,30,1,'#4a4e5a');R(c,170,130,30,1,'#4a4e5a');
for(let k=0;k<30;k++)ell(c,150+hash(k,1)*16,138-hash(k,2)*8,2,1,hash(k,3)<.5?'#2b2b2b':'#444444');
/* 아래쪽 작업대·통·상자 */
shadowE(c,110,330,70,5);R(c,40,296,140,30,'#8a5a34');R(c,40,292,140,7,'#c8925a');R(c,40,292,140,1,'#e0b07a');R(c,46,326,8,16,'#5e3a22');R(c,166,326,8,16,'#5e3a22');
[[52,'#b8c2d0'],[74,'#e8c060'],[96,'#6c7384']].forEach(([x,col])=>{R(c,x,280,16,12,col);R(c,x,280,16,2,shade(col,.35));R(c,x+13,282,3,10,shade(col,-.25))});R(c,124,284,30,4,'#6c7384');R(c,150,280,6,12,'#8a5a34');
[[470,320],[500,330],[560,318]].forEach(([x,y])=>{shadowE(c,x+9,y+2,11,3);R(c,x,y-20,18,20,'#a8683a');R(c,x,y-20,18,2,'#c8925a');R(c,x,y-16,18,2,'#7d889c');R(c,x,y-6,18,2,'#7d889c');R(c,x+14,y-18,4,18,'#7a4a2a')});
[[590,300],[606,286]].forEach(([x,y])=>{shadowE(c,x+10,y+2,12,3);R(c,x,y-18,20,18,'#b8804a');R(c,x,y-18,20,3,'#dcaa6e');R(c,x+17,y-15,3,15,'#8a5a34');line(c,x+2,y-14,x+16,y-2,'#8a5a34')});
R(c,220,260,200,70,'#7a3a3a');R(c,224,264,192,62,'#9c4848');for(let i=0;i<192;i+=8)R(c,224+i,294,4,2,'#d8b04a');
return cv}
const SMITHY=smithy();
const up=(s,k=2)=>{const cv=mk(s.width*k+2,s.height*k+2),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(s,1,1,s.width*k,s.height*k);return cv};
const HB=anime(LOOK.hero,0,3,{noArm:1}),SMB=anime(LOOK.smith,0,3);
const armPart=(a,b,j)=>{const cv=mk(18,32),c=cv.getContext('2d');c.fillStyle=a;c.beginPath();c.moveTo(4,2);c.lineTo(10,2);c.lineTo(15,26);c.lineTo(8,27);c.fill();c.fillStyle=b;c.beginPath();c.moveTo(8,2);c.lineTo(10,2);c.lineTo(15,26);c.lineTo(12,27);c.fill();c.fillStyle=j;c.beginPath();c.arc(8,10,2.4,0,7);c.fill();c.fillStyle=b;c.beginPath();c.ellipse(11.5,28,4.5,3.4,0,0,7);c.fill();return outline(cv,OL)};const ARM=armPart('#b8c4d6','#7d8aa4','#5ff0e6');
const ARM2=armPart('#f6cf6a','#c89a3a','#f0483c');
const A1=ARM,A2=ARM2;
function drawSmithy(c,t){c.imageSmoothingEnabled=false;c.drawImage(SMITHY,0,0);
const f=Math.sin(t/90)*2+Math.sin(t/37);ell(c,90,124,30+Math.round(f),7,'#c84a20');ell(c,90,122,24+Math.round(f),5,'#f07a2a');ell(c,90,120,16,3,'#ffc24a');ell(c,90,119,8,1,'#fff2b0');
c.save();c.globalCompositeOperation='lighter';for(let k=0;k<4;k++)ell(c,90,120,70-k*14,34-k*7,'rgba(255,140,40,.05)');c.restore();
for(let k=0;k<6;k++){const q=((t/700)+k/6)%1;P(c,90+Math.sin(k*2.3+q*6)*16,118-q*40,q<.5?'#ffd24a':'#e8692c')}
const T=(t%4800)/4800;
shadowE(c,300,262,34,4);R(c,284,246,32,14,'#4a4e5a');R(c,270,232,60,14,'#6c7384');R(c,270,232,60,2,'#a4abba');R(c,262,234,8,7,'#6c7384');
const hx=170,hy=168;shadowE(c,hx+46,hy+134,26,5);c.drawImage(HB,hx,hy);
const ax=hx+59,ay=hy+64;
if(T<.22){c.drawImage(A1,ax+(Math.floor(t/60)%2),ay)}else{const q=Math.min(1,(T-.22)/.1);c.save();c.translate(ax+q*40,ay+q*30);c.rotate(q*1.5);c.drawImage(A1,0,0);c.restore()}
if(T>.45){const q=Math.min(1,(T-.45)/.18);c.drawImage(A2,ax+40*(1-q),ay+12*(1-q))}
const sx=344,sy=168;shadowE(c,sx+46,sy+134,26,5);c.drawImage(SMB,sx,sy);
const hit=T>.64&&T<.98,sw=hit?Math.abs(Math.sin(((T-.64)/.34)*Math.PI*3)):0;c.save();c.translate(sx+20,sy+94);c.rotate(-.3-.9*sw);R(c,-2,-44,4,44,'#8a5a34');R(c,-2,-44,1,44,'#a0643a');R(c,-9,-54,18,11,'#6c7384');R(c,-9,-54,18,2,'#a4abba');R(c,7,-52,2,9,'#4a4e5a');c.restore();
const px=ax+8,py=ay+8,burst=(T>.17&&T<.34)||(T>.64&&T<.98);
if(burst){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<4;k++)ell(c,px,py,22-k*5,16-k*4,'rgba(255,200,80,.08)');c.restore();R(c,px-2,py-2,4,4,'#ffffff');
for(let k=0;k<44;k++){const life=((t/620)+hash(k,3))%1,a=hash(k,7)*Math.PI*2,v=16+hash(k,9)*60,x=px+Math.cos(a)*v*life,y=py+Math.sin(a)*v*life*.7+life*life*50;R(c,x,y,life<.35?2:1,1,life<.25?'#ffffff':life<.55?'#ffe066':'#ff8a2a')}}
if(T<.17&&Math.floor(t/80)%3===0){P(c,px+2,py,'#ffffff');P(c,px+4,py-2,'#ffe066')}
if(T>.9)for(let k=0;k<6;k++){const q=(T-.9)/.1;c.globalAlpha=.5*(1-q);ell(c,px-8+k*4,py-6-q*26-k*2,4+k%2*2,3,'#f4f4f4');c.globalAlpha=1}}

/* ── 상점 안 ── */
function shopRoom(){const cv=mk(W,H),c=cv.getContext('2d');
for(let x=0;x<W;x+=12){R(c,x,0,12,130,x%24?'#c8925a':'#c08a52');R(c,x,0,1,130,'#a0643a');R(c,x+11,0,1,130,'#dcaa70')}R(c,0,0,W,8,'#8a5a34');R(c,0,126,W,5,'#8a5a34');
for(let y=131;y<H;y++)for(let x=0;x<W;x++){const by=Math.floor((y-131)/10),e=(y-131)%10===0||((x+(by%3)*17)%40===0);P(c,x,y,e?'#9a6a3e':(by%2?'#c08a52':'#b88250'))}
for(let s=0;s<2;s++){const y=46+s*46;R(c,330,y,290,4,'#8a5a34');R(c,330,y,290,1,'#b07c48');R(c,330,y+4,290,1,'#5e3a22');
for(let k=0;k<14;k++){const x=336+k*20,kind=(k+s)%4;if(kind===0||kind===3){const col=['#f0483c','#5ab0f2','#62d46a','#b77bff'][(k+s*2)%4];R(c,x+3,y-13,10,13,col);R(c,x+3,y-13,10,2,shade(col,.35));R(c,x+5,y-18,6,5,'#d6f0fa');R(c,x+5,y-20,6,2,'#8a5a34');R(c,x+4,y-11,2,8,'#ffffff');R(c,x+11,y-12,2,12,shade(col,-.25))}else if(kind===1){R(c,x+2,y-11,14,11,'#b8c2d0');R(c,x+2,y-11,14,2,'#e8eef6');R(c,x+13,y-9,3,9,'#7d889c');P(c,x+8,y-6,'#5ff0e6')}else{ell(c,x+8,y-5,5,5,'#f6d35a');ell(c,x+7,y-6,3,3,'#ffe88a')}}}
R(c,40,24,90,60,'#8a5a34');R(c,44,28,82,52,'#9fdcf6');R(c,44,28,82,16,'#d0f0ff');ell(c,70,38,8,3,'#ffffff');R(c,44,66,82,14,'#76cd50');ell(c,100,68,14,5,'#3fa344');R(c,84,28,2,52,'#8a5a34');R(c,44,52,82,2,'#8a5a34');R(c,36,84,98,4,'#a0643a');
c.fillStyle='rgba(255,246,200,.13)';c.beginPath();c.moveTo(44,88);c.lineTo(126,88);c.lineTo(250,H);c.lineTo(60,H);c.fill();
R(c,150,104,14,12,'#b0603a');R(c,150,104,14,2,'#d08050');ell(c,157,98,8,6,'#3fa344');ell(c,155,96,5,3,'#5cbf52');P(c,160,94,'#ff8fb4');
R(c,150,240,220,80,'#9c3a3a');R(c,154,244,212,72,'#c04848');for(let i=0;i<212;i+=8)R(c,154+i,280,4,2,'#f6d35a');
return cv}
const SHOPR=shopRoom();
const SHOPB=anime(LOOK.shop,0,3),HEROB=anime(LOOK.hero,0,3);
function drawShop(c,t){c.imageSmoothingEnabled=false;c.drawImage(SHOPR,0,0);
const b=Math.floor(t/500)%2;c.drawImage(SHOPB,286,70+b);
R(c,210,170,240,40,'#8a5a34');R(c,210,166,240,8,'#c8925a');R(c,210,166,240,1,'#e0b07a');for(let x=214;x<446;x+=30)R(c,x,178,26,28,'#a0643a');shadowE(c,330,214,124,5);
R(c,236,150,22,16,'#b8c2d0');R(c,236,150,22,3,'#e8eef6');P(c,247,157,'#5ff0e6');ell(c,400,160,6,3,'#f6d35a');ell(c,410,162,6,3,'#c8962a');ell(c,405,157,6,3,'#ffe88a');R(c,370,148,10,14,'#f0483c');R(c,372,143,6,5,'#d6f0fa');R(c,371,148,2,10,'#ffffff');
shadowE(c,334,344,26,5);c.drawImage(HEROB,290,210);
const s=Math.floor(t/260)%8;if(s<3)P(c,402+s,154,'#ffffff')}

/* 메뉴 아이콘 */
const IC={
bag:["...oooo...","..obbbbo..",".oooooooo.","oBBBBBBBBo","oBbbYYbbBo","oBbbYYbbBo","oBBBBBBBBo","oBbbbbbbBo",".oooooooo."],
quest:["oooooooo..","oWWWWWWo..","oWooooWo..","oWWWWWWo..","oWoooWWo..","oWWWWWWo.o","oWooWWWoYo","oWWWWWWoYYo","ooooooooo.."],
part:["....oo....","...oMMo...","..oMwMo...","..oMMMMo..","...oMcMo..","...oMMMo..","....oMMo..","....oMMMo.","....ooooo."],
stat:["........o.","......ooG.","......oGo.","....ooGGo.","....oGoGo.","..ooGGoGo.","..oGoGoGo.","ooGGoGoGo.","ooooooooo."],
title:["..oooooo..",".oYYYYYYo.",".oYyyyyYo.",".oYyooyYo.","..oYyyYo..","...oYYo...","..oRooRo..",".oRo..oRo.",".oo....oo."],
warp:["...oooo...","..oCCCCo..",".oCooooCo.",".oCoCCoCo.",".oCoCoCCo.",".oCooooCo.","..oCCCCo..","...oCCo...","..oooooo.."],
set:["...o..o...","..oMooMo..",".oMMMMMMo.","..oMooMo..",".oMo..oMo.","..oMooMo..",".oMMMMMMo.","..oMooMo..","...o..o..."]};
const ICM={o:'#221a26',Y:'#f6d35a',y:'#c8962a',W:'#fffaf0',B:'#c8925a',b:'#8a5a34',M:'#b8c2d0',w:'#eef3fa',c:'#5ff0e6',G:'#62d46a',R:'#f0483c',C:'#5ab0f2'};
function art(rows,map){const h=rows.length,w=Math.max(...rows.map(r=>r.length)),cv=mk(w,h),c=cv.getContext('2d');rows.forEach((r,y)=>{[...r].forEach((ch,x)=>{if(map[ch])P(c,x,y,map[ch])})});return cv}
document.querySelectorAll('canvas[data-ic]').forEach(cv=>{const a=art(IC[cv.dataset.ic],ICM);cv.width=a.width;cv.height=a.height;cv.getContext('2d').drawImage(a,0,0)});
document.querySelectorAll('canvas[data-it]').forEach(cv=>{cv.width=14;cv.height=14;const c=cv.getContext('2d'),k=cv.dataset.it;
if(k==='rp'||k==='bp'){const col=k==='rp'?'#f0483c':'#5ab0f2';R(c,4,5,6,7,col);R(c,4,5,6,1,shade(col,.4));R(c,5,2,4,3,'#d6f0fa');R(c,5,1,4,1,'#8a5a34');R(c,5,6,1,4,'#ffffff')}
else if(k==='kit'){R(c,2,5,10,7,'#c8925a');R(c,2,5,10,1,'#e0b07a');R(c,5,3,4,2,'#8a5a34');R(c,6,7,2,4,'#f0483c');R(c,5,8,4,2,'#f0483c')}
else if(k==='arm'){R(c,5,2,4,8,'#8a8f9a');R(c,3,2,8,3,'#b8c2d0');R(c,5,10,4,2,'#6c7384')}
else{R(c,4,2,4,6,'#c8925a');R(c,4,8,5,3,'#8a5a34');R(c,3,11,7,1,'#5e3a22')}
outline(cv,OL)});

/* 실행 */
const scenes=[...document.querySelectorAll('canvas[data-scene]')].map(cv=>{const k=cv.dataset.scene;cv.width=W;cv.height=H;return{cv,c:cv.getContext('2d'),f:{field:drawField,room:drawSmithy,shop:drawShop}[k],on:true}});
document.querySelectorAll('canvas[data-mini]').forEach(cv=>{cv.width=160;cv.height=90;mini(cv)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(s=>s.cv===e.target);if(s)s.on=e.isIntersecting}));scenes.forEach(s=>io.observe(s.cv));
let last=0;const loop=t=>{if(t-last>33){last=t;scenes.forEach(s=>{if(s.on)s.f(s.c,t)})}requestAnimationFrame(loop)};
scenes.forEach(s=>s.f(s.c,still?200:0));if(!still)requestAnimationFrame(loop);
window.__ready=true;
}
