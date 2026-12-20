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

/* ── 양배추 용사단식 캐릭터: 글자 하나 = 픽셀 하나 (12칸 너비) ── */
function paint(rows,pal,sc=1){const w=Math.max(...rows.map(r=>r.length)),cv=mk(w*sc,rows.length*sc),c=cv.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const col=pal[ch];if(col){c.fillStyle=col;c.fillRect(x*sc,y*sc,sc,sc)}}));return cv}
const OUT='#141218';
const HEADS={
hero:["...oooooo...","..ohhHhhho..",".ohHHhhhhho.",".ohsshsshho.",".osssssssSo.",".osesssesSo.",".osrsmssrSo.","..oSSSSSSo.."],
chief:["...oooooo...","..ohhhhhho..",".ohHHhhhhho.",".ohssssssho.",".osesssesSo.",".obbbbbbbBo.",".obbbmbbbBo.","..obbbbbBo.."],
shop:["...oooooo...","..occyccco..",".oCCCCCCCCo.",".ohssssssho.",".osssssssSo.",".osesssesSo.",".osrsmssrSo.","..oSSSSSSo.."],
smith:["...oooooo...","..osssssso..",".occcccccco.",".osssssssSo.",".osesssesSo.",".obbbbbbbBo.",".obbbmbbbBo.","..obbbbbBo.."],
guard:["....oyyo....","...oyyyyo...","..occccCco..",".oCCCCCCCCo.",".osssssssSo.",".osesssesSo.",".osrsmssrSo.","..oSSSSSSo.."],
girl:["...oooooo...","..ohhhhhho..","yohHHhhhhhoy","ohhsshsshhho","ohsssssssSho","ohsesssesSho","ohsrsmssrSho","ohoSSSSSSoho"],
mage:["....oooo....","...occyco...","..occccCco..",".occccccCCo.",".ocsssssSCo.",".ocesssesCo.",".ocsrsmsrCo.","..oCSSSSCo.."],
gob:["...oooooo...","..ohhhhhho..","o.osssssSo.o","ososssssSoSo",".osesssesSo.",".osssmmssSo.","..oSSSSSSo.."]};
const BODIES={
std:["..occwwcco..",".osccccccCso",".oocbbbbCoo.","..occcCCCo.."],
hero:["..occwwcco..",".osccccccCmo",".oocbbbbComo","..occcCCCoo."],
apron:["..occwwcco..",".osaaaaaaAso",".ooaaaaaaAoo","..oaaaaAAo.."],
robe:["..occwwcco..",".osccccccCso",".oocbbbbCCoo","..occcccCCo..","..occcccCCo.","..oCCCCCCCo.","...oo...oo.."]};
const LEGS=[["..opo..opo..","..oko..oko.."],[".opo...opo..",".oko....oko."],["...opo.opo..","...oko.oko.."]];
const BASEPAL={o:OUT,s:'#f2c79a',S:'#c99570',e:OUT,r:'#f49aa8',m:'#b4505a',k:'#5e3a22',p:'#3a3550',b:'#5e3a22',w:'#f4f2ff'};
const CH={
hero:{body:'hero',pal:{h:'#7a4a2a',H:'#a86a3e',c:'#3d7bd9',C:'#2a56a0',w:'#ffffff',m:'#b8c2d0'}},
chief:{body:'robe',pal:{h:'#e6e6ee',H:'#ffffff',b:'#f4f4f8',B:'#c8c8d4',c:'#4f9a5a',C:'#36703f',w:'#d8b04a',m:'#b07070'}},
shop:{body:'apron',pal:{c:'#d9473a',C:'#9c2f26',y:'#f6d35a',h:'#7a4a2a',a:'#f6ecd6',A:'#d4c4a4',w:'#ffffff'}},
smith:{body:'apron',pal:{c:'#d9473a',C:'#9c2f26',b:'#8a4a26',B:'#5e3018',s:'#e0a070',S:'#b07848',a:'#8a5a34',A:'#5e3a22',w:'#4a4458'}},
guard:{body:'std',pal:{y:'#e8485a',c:'#c2ccd8',C:'#8a94a8',w:'#f6d35a',b:'#4a3428',p:'#3a3f52'}},
girl:{body:'std',pal:{h:'#ff8fb4',H:'#ffc4da',y:'#5ab0f2',c:'#ffffff',C:'#c8c8e0',w:'#5ab0f2',b:'#5ab0f2',p:'#5a4a7a'}},
mage:{body:'robe',pal:{c:'#7a5ac8',C:'#523a98',y:'#f6d35a',w:'#f6d35a',b:'#f6d35a'}},
gob:{body:'std',pal:{h:'#3a2a1a',s:'#7cc84e',S:'#4f9a34',e:'#e8304a',m:OUT,c:'#8a5a34',C:'#5e3a22',w:'#8a5a34',b:'#4a2e18',p:'#6b3f22',k:'#4a2e18'}}};
function charRows(k,f){const d=CH[k],B=BODIES[d.body];return d.body==='robe'?[...HEADS[k],...B]:[...HEADS[k],...B,...LEGS[f]]}
const charPal=k=>Object.assign({},BASEPAL,CH[k].pal);
/* 캐릭터 v2: 양배추 용사단 비율 그대로, 16칸 너비로 키워 눈·머리결·옷 주름을 더 그려요 */
function chibi2(o,f=0){const cv=mk(o.kasa?21:18,o.kasa?27:23),c=cv.getContext('2d'),X=o.kasa?2:1;if(o.kasa)c.translate(0,4);
const sk=o.skin||'#f6c9a0',skS=shade(sk,-.16),D=OUT;
const lu=f===1?-1:0,ru=f===2?-1:0;
/* 다리·신발 */
if(!o.robe){R(c,X+5,15+lu,3,4,o.pants);P(c,X+5,15+lu,shade(o.pants,.25));R(c,X+9,15+ru,3,4,shade(o.pants,-.15));
R(c,X+4,18+lu,4,2,o.shoe);P(c,X+4,18+lu,shade(o.shoe,.35));R(c,X+9,18+ru,4,2,shade(o.shoe,-.12));P(c,X+9,18+ru,shade(o.shoe,.2))}
else{R(c,X+4,15,9,4,o.robe);R(c,X+3,17,11,2,o.robe);R(c,X+11,15,2,4,shade(o.robe,-.25));R(c,X+12,17,2,2,shade(o.robe,-.25));R(c,X+4,16,1,3,shade(o.robe,.2));for(let i=0;i<11;i+=3)P(c,X+3+i,18,shade(o.robe,-.15));R(c,X+4,19,3,1,o.shoe);R(c,X+10,19,3,1,o.shoe)}
/* 몸통 */
R(c,X+4,11,9,5,o.body);R(c,X+5,16,7,0,o.body);P(c,X+4,15,shade(o.body,-.1));R(c,X+4,11,1,4,shade(o.body,.25));R(c,X+11,11,2,5,shade(o.body,-.22));R(c,X+7,13,1,2,shade(o.body,-.12));
if(o.collar){P(c,X+6,11,o.collar);P(c,X+7,11,o.collar);P(c,X+9,11,o.collar);P(c,X+10,11,o.collar);P(c,X+8,12,o.collar)}
if(o.scarf){R(c,X+5,11,7,1,o.scarf);R(c,X+10,12,2,3,shade(o.scarf,-.2));P(c,X+10,12,o.scarf)}
if(o.apron){R(c,X+5,12,7,5,o.apron);R(c,X+5,12,7,1,shade(o.apron,.3));R(c,X+10,13,2,4,shade(o.apron,-.18));R(c,X+6,14,3,2,shade(o.apron,-.08));P(c,X+5,11,o.apron);P(c,X+11,11,o.apron)}
if(o.armor){R(c,X+4,11,9,3,o.armor);R(c,X+4,11,9,1,shade(o.armor,.4));R(c,X+11,11,2,3,shade(o.armor,-.25));P(c,X+8,12,o.emb);P(c,X+8,13,shade(o.emb,-.25))}
if(o.belt){R(c,X+4,15,9,1,o.belt);P(c,X+8,15,'#f6d35a')}
/* 팔 */
const al=f===1?1:f===2?-1:0;
R(c,X+2,11+al,2,4,o.sleeve||o.body);P(c,X+2,11+al,shade(o.sleeve||o.body,.25));R(c,X+2,15+al,2,2,sk);P(c,X+3,16+al,skS);
if(o.noArm){}else if(o.metal){R(c,X+13,11,2,5,'#b8c4d6');P(c,X+13,11,'#eef3fa');P(c,X+14,12,'#7d8aa4');P(c,X+13,13,'#5ff0e6');R(c,X+14,14,1,2,'#7d8aa4');R(c,X+13,16,2,1,'#8e9ab4')}
else{R(c,X+13,11-al,2,4,shade(o.sleeve||o.body,-.18));R(c,X+13,15-al,2,2,skS)}
/* 머리 */
ell(c,X+8,6,6,5,sk);R(c,X+13,4,1,5,skS);R(c,X+5,11,7,1,skS);
const ey=7;
const eye=(x,flip)=>{if(o.closed){R(c,x,ey+1,2,1,D);P(c,flip?x+1:x,ey,D);return}if(o.angry){R(c,x,ey,2,2,'#e8304a');P(c,x,ey,'#ff8a8a');R(c,flip?x:x-1,ey-1,3,1,D);return}
R(c,x,ey,2,3,D);P(c,flip?x:x+1,ey,'#ffffff');P(c,x,ey+2,o.eye||'#3a7ad8');P(c,x+1,ey+2,o.eye||'#3a7ad8');P(c,flip?x+1:x,ey+1,o.eye?shade(o.eye,-.3):'#2a4a98')};
eye(X+4,0);eye(X+10,1);
R(c,X+3,10,2,1,'#f6a0b0');R(c,X+12,10,2,1,'#f6a0b0');
if(!o.beard){P(c,X+8,10,'#b4505a');if(o.smile){P(c,X+7,10,'#b4505a');P(c,X+9,10,'#b4505a');P(c,X+8,11,'#e07080')}}
if(o.beard){const b=o.beard;R(c,X+3,9,11,2,b);R(c,X+4,11,9,2,b);R(c,X+6,13,5,1,b);R(c,X+11,9,3,3,shade(b,-.18));R(c,X+6,10,5,1,shade(b,-.25));P(c,X+5,9,shade(b,.3));P(c,X+8,11,shade(b,.3));R(c,X+3,10,1,1,'#f6a0b0')}
if(o.ears){R(c,X,5,3,2,sk);P(c,X-1,4,sk);R(c,X+14,5,3,2,skS);P(c,X+17,4,skS)}
/* 머리카락 */
const h=o.hair;
if(h){const hS=shade(h,-.22),hH=shade(h,.3);
ell(c,X+8,4,6,3,h);R(c,X+2,4,2,5,h);R(c,X+13,4,2,6,hS);R(c,X+12,2,2,4,hS);
R(c,X+3,7,1,1,h);R(c,X+5,6,1,1,h);R(c,X+7,6,2,1,h);R(c,X+10,6,1,2,h);R(c,X+12,6,1,1,hS);
R(c,X+5,2,4,1,hH);P(c,X+4,3,hH);P(c,X+9,2,shade(h,.5));P(c,X+6,4,hS);P(c,X+10,4,hS);
if(o.spike){P(c,X+6,0,h);P(c,X+7,0,h);P(c,X+10,0,hS);P(c,X+5,1,h)}
if(o.pony){R(c,X+14,5,2,6,h);R(c,X+15,10,1,2,hS);P(c,X+14,5,hH)}
if(o.twin){R(c,X,5,2,7,h);R(c,X+15,5,2,7,hS);P(c,X,11,hS);P(c,X+2,4,o.ribbon);P(c,X+3,4,o.ribbon);P(c,X+13,4,o.ribbon);P(c,X+14,4,o.ribbon)}
if(o.long){R(c,X+2,8,2,6,h);R(c,X+13,8,2,6,hS)}}
if(o.bald){ell(c,X+8,3,5,2,shade(sk,.12));P(c,X+6,2,shade(sk,.45));R(c,X+2,5,2,4,o.hair2);R(c,X+13,5,2,4,shade(o.hair2,-.2))}
if(o.band){R(c,X+2,4,13,2,o.band);R(c,X+2,4,13,1,shade(o.band,.3));R(c,X+14,5,2,3,shade(o.band,-.2));P(c,X+16,7,o.band)}
if(o.cap){const k=o.cap;ell(c,X+8,3,6,3,k);R(c,X+2,4,13,2,k);R(c,X+12,1,2,5,shade(k,-.22));R(c,X+1,6,15,1,shade(k,-.35));R(c,X+2,6,6,1,shade(k,-.2));R(c,X+5,1,3,1,shade(k,.35));if(o.capMark){P(c,X+8,3,o.capMark);P(c,X+8,2,shade(o.capMark,.4))}}
if(o.helm){const k=o.helm;ell(c,X+8,4,7,4,k);R(c,X+1,5,15,2,k);R(c,X+12,2,3,5,shade(k,-.28));R(c,X+1,7,15,1,shade(k,-.35));R(c,X+8,0,1,7,shade(k,.45));R(c,X+4,2,2,1,shade(k,.45));if(o.plume){R(c,X+7,-1,3,2,o.plume);P(c,X+10,0,shade(o.plume,-.2))}}
if(o.hood){const k=o.hood;ell(c,X+8,4,7,4,k);R(c,X+1,4,3,9,k);R(c,X+13,4,3,9,shade(k,-.25));R(c,X+4,4,9,2,k);R(c,X+5,1,3,1,shade(k,.3));P(c,X+8,0,k);P(c,X+8,-1,'#f6d35a');R(c,X+4,6,9,1,shade(k,-.35))}
if(o.kasa){const k=o.kasa,kd=shade(k,-.3),kl=shade(k,.3);for(let y=-4;y<=2;y++){const hw=Math.round((y+4)*1.35)+1;R(c,X+8-hw,y,hw*2+1,1,k);R(c,X+8,y,hw+1,1,kd);P(c,X+8-hw,y,kl)}
R(c,X-2,3,21,2,k);R(c,X-2,3,21,1,kl);R(c,X+9,3,10,2,kd);R(c,X-1,5,19,1,shade(k,-.5));for(let i=-1;i<19;i+=3)P(c,X+i,4,kd);P(c,X+8,-4,'#5e3a22');
R(c,X+3,6,11,1,shade(o.skin||'#f6c9a0',-.3));P(c,X+4,12,o.cord);P(c,X+12,12,o.cord)}
c.setTransform(1,0,0,1,0,0);return outline(cv,OUT)}
const CH2={
hero:{skin:'#f6c9a0',hair:'#e8486a',long:1,eye:'#e8304a',body:'#3a3a7a',collar:'#f4f2ff',scarf:'#d82a40',pants:'#25254a',shoe:'#c8a060',belt:'#d82a40',metal:1,kasa:'#d8b070',cord:'#d82a40'},
chief:{skin:'#eec29a',hair:'#e6e6ee',beard:'#f6f6fa',closed:1,body:'#4f9a5a',robe:'#4f9a5a',shoe:'#6b4430',belt:'#d8b04a',collar:'#d8b04a'},
shop:{cap:'#d9473a',capMark:'#f6d35a',hair:'#7a4a2a',eye:'#3aa86a',body:'#d9473a',apron:'#f6ecd6',pants:'#3a3a4a',shoe:'#5e3a22',smile:1},
smith:{skin:'#e2a272',bald:1,hair2:'#7a3f22',beard:'#8a4a26',body:'#4a4458',sleeve:'#e2a272',apron:'#8a5a34',pants:'#34304a',shoe:'#3d2a20',band:'#d9473a',eye:'#6a4a2a'},
guard:{helm:'#c6d0e0',plume:'#e8485a',body:'#4a5470',armor:'#aab6cc',emb:'#f6d35a',pants:'#34384e',shoe:'#5e3a22',belt:'#5e3a22'},
girl:{hair:'#ff8fb4',twin:1,ribbon:'#5ab0f2',eye:'#b45ad8',body:'#ffffff',collar:'#5ab0f2',pants:'#5a7ad8',shoe:'#e8485a',smile:1},
mage:{hood:'#7a5ac8',eye:'#5ff0e6',body:'#7a5ac8',robe:'#6a4ab8',shoe:'#3a2a4a',belt:'#f6d35a'},
gob:{skin:'#86c85a',ears:1,angry:1,hair:'#3a2a1a',spike:1,body:'#8a5a34',sleeve:'#86c85a',pants:'#6b3f22',shoe:'#4a2e18',belt:'#4a2e18'}};
const SPR={};for(const k in CH2)SPR[k]=[0,1,2].map(f=>chibi2(CH2[k],f));
const big=(cv,k)=>{const o=mk(cv.width*k,cv.height*k),c=o.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,o.width,o.height);return o};

/* 슬라임: 양배추 용사단 모양 그대로, 색만 바꿈 */
const SLIME_R=[["....oooo....","..oollggoo..",".olggggggGo.",".oggeggegGo.","oggggggggGGo","oGggggggGGGo","oGGGGGGGGGGo",".oooooooooo."],["............","...oooooo...",".oollgggggo.","olggeggeggGo","oggggggggGGo","oGGGGGGGGGGo",".oooooooooo.","............"]];
const slp=(g,G,l)=>({o:OUT,g,G,l,e:OUT});
const SLM={g:SLIME_R.map(r=>paint(r,slp('#4fc06a','#2f8a48','#c8f8d0'))),b:SLIME_R.map(r=>paint(r,slp('#4aa0f0','#2a64b0','#cfe8ff'))),r:SLIME_R.map(r=>paint(r,slp('#e8584a','#a8302a','#ffd0c8')))};

/* ── 지형 ── */
const TILE=16;
function grassTile(seed){const cv=mk(TILE,TILE),c=cv.getContext('2d');R(c,0,0,TILE,TILE,'#5cbf4a');
for(let y=0;y<TILE;y++)for(let x=0;x<TILE;x++){const n=vn((x+seed*7)/5,(y+seed*3)/5);if(n>.68)P(c,x,y,'#68c856');else if(n<.28)P(c,x,y,'#54b444')}
for(let k=0;k<7;k++){const x=1+Math.floor(hash(k,seed)*14),y=2+Math.floor(hash(k,seed+7)*13);P(c,x,y,'#3f9a34');P(c,x-1,y-1,'#4aa83c');P(c,x+1,y-1,'#7ed866');P(c,x,y-2,'#8ee070')}
if(hash(seed,1)<.5){const x=3+Math.floor(hash(seed,2)*10),y=3+Math.floor(hash(seed,3)*10),fc=['#ffffff','#ffe066','#ff8fb4','#9ec8ff'][seed%4];P(c,x,y-1,fc);P(c,x-1,y,fc);P(c,x+1,y,fc);P(c,x,y+1,fc);P(c,x,y,'#f6b632');P(c,x,y+2,'#3f9a34')}
if(hash(seed,4)<.3){const x=2+Math.floor(hash(seed,5)*12),y=2+Math.floor(hash(seed,6)*12);P(c,x,y,'#a8a294');P(c,x+1,y,'#d4cec0');P(c,x,y+1,'#8e887a')}
return cv}
const GT=Array.from({length:12},(_,i)=>grassTile(i*31+5));
function cobble(c,x0,y0,w,h){for(let y=y0;y<y0+h;y+=6){const off=(Math.floor((y-y0)/6)%2)*5;for(let x=x0-off;x<x0+w;x+=10){const a=Math.max(x,x0),b=Math.min(x+9,x0+w);if(b<=a)continue;const tone=['#c8c2b4','#d4cec0','#bcb6a8'][Math.floor(hash(x,y)*3)];R(c,a,y,b-a,5,tone);R(c,a,y,b-a,1,'#e6e0d2');R(c,a,y+4,b-a,1,'#a8a294')}}
R(c,x0,y0-1,w,1,'#8e887a');R(c,x0,y0+h,w,2,'#8e887a');R(c,x0,y0+h,w,1,'#a8a294')}
function dirt(c,x0,y0,w,h){R(c,x0,y0,w,h,'#d8b07a');for(let k=0;k<w*h/12;k++){const x=x0+hash(k,x0)*w,y=y0+hash(k,y0)*h;P(c,x,y,hash(k,3)<.5?'#c89a62':'#e6c690')}R(c,x0,y0,w,1,'#b88a52');R(c,x0,y0+h-1,w,1,'#c89a62')}
function plateau(c,x,y,w,h,face=12){R(c,x+3,y+h+face,w,4,'rgba(20,50,30,.25)');R(c,x-1,y-1,w+2,h+face+2,OUT);
R(c,x,y+h,w,face,'#a8643a');for(let r=0;r<face;r+=4)for(let i=((r/4)%2)*5;i<w;i+=10)R(c,x+i,y+h+r,9,3,'#b8743e');for(let r=0;r<face;r+=4)R(c,x,y+h+r+3,w,1,'#8a4e2a');R(c,x+w-2,y+h,2,face,'#8a4e2a');
for(let yy=0;yy<h;yy+=TILE)for(let xx=0;xx<w;xx+=TILE)c.drawImage(GT[(xx+yy)%6],0,0,Math.min(TILE,w-xx),Math.min(TILE,h-yy),x+xx,y+yy,Math.min(TILE,w-xx),Math.min(TILE,h-yy));
c.fillStyle='rgba(255,255,255,.10)';c.fillRect(x,y,w,2);for(let k=0;k<w;k+=3)R(c,x+k,y+h,2,1+Math.floor(hash(k,y)*2),'#4ea83e')}
function treeBlock(c,x,y,w,h){/* 양배추 용사단식 나무 덩어리 + 둥근 잎 */R(c,x+3,y+h+2,w,4,'rgba(20,50,30,.25)');R(c,x-1,y-1,w+2,h+2,OUT);R(c,x,y,w,h,'#2e8a3a');
for(let k=0;k<w*h/18;k++){const px=x+2+hash(k,x)*(w-6),py=y+2+hash(k,y)*(h-6);ell(c,px,py,3,2,hash(k,2)<.5?'#3fa344':'#2a7a34');P(c,px-1,py-1,'#62c25a')}R(c,x,y,w,2,'#4cb048');R(c,x,y+h-3,w,3,'#226a2c')}
function tree(c,x,y,r,fruit){R(c,x-r+3,y-2,r*2,4,'rgba(20,50,30,.25)');R(c,x-2,y-r,4,r,'#7a4a2a');R(c,x+1,y-r,1,r,'#5e3a22');const cy=y-r-r*.6;
ell(c,x,cy,r+1,Math.round(r*.9)+1,OUT);ell(c,x,cy,r,Math.round(r*.9),'#2e8a3a');ell(c,x-1,cy-1,r-2,Math.round(r*.75),'#3fa344');ell(c,x-r*.35,cy-r*.35,Math.round(r*.45),Math.round(r*.35),'#5cbf52');P(c,x-r*.5,cy-r*.5,'#9ee27a');
for(let k=0;k<r*2;k++){const a=hash(k,x)*6.28,q=hash(k,y)*r*.8;P(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.8,hash(k,2)<.5?'#2a7a34':'#6ccc58')}
if(fruit)for(let k=0;k<4;k++){const a=hash(k,x+1)*6.28,q=hash(k,y+1)*r*.55;R(c,x+Math.cos(a)*q,cy+Math.sin(a)*q*.7,2,2,'#f0483c')}}
/* 집: 정면 벽 + 기와 지붕, 진한 테두리 */
function house(c,x,y,w,roof,o={}){const wh=o.wh||24,rh=o.rh||20;R(c,x+4,y+wh,w+2,4,'rgba(20,50,30,.25)');
R(c,x-1,y-1,w+2,wh+2,OUT);R(c,x,y,w,wh,'#f2e4c2');R(c,x,y,w,2,'#ddc898');R(c,x,y+wh-5,w,5,'#a8a294');R(c,x,y+wh-5,w,1,'#c8c2b4');for(let i=0;i<w;i+=7)R(c,x+i,y+wh-4,1,4,'#8e887a');
for(const bx of [0,w-3])R(c,x+bx,y,3,wh-5,'#8a5a34');R(c,x,y+10,w,2,'#8a5a34');
const dx=x+Math.floor(w/2)-5;R(c,dx-1,y+wh-17,12,17,OUT);R(c,dx,y+wh-16,10,16,'#a8683a');R(c,dx,y+wh-16,10,2,'#c8884c');R(c,dx+4,y+wh-14,1,14,'#7a4a2a');P(c,dx+7,y+wh-8,'#f6d35a');
const win=(wx,wy)=>{R(c,wx-1,wy-1,10,9,OUT);R(c,wx,wy,8,7,'#8fd8f6');R(c,wx,wy,8,2,'#d0f0ff');R(c,wx+3,wy,1,7,OUT);R(c,wx,wy+3,8,1,OUT);P(c,wx+1,wy+1,'#ffffff');R(c,wx-1,wy+7,10,3,'#8a5a34');for(let i=0;i<4;i++)P(c,wx+i*2+1,wy+7,['#ff6f9a','#ffe066','#ffffff','#ff6f9a'][i])};
win(x+6,y+3);win(x+w-14,y+3);if(w>80)win(x+w/2-26,y+3),win(x+w/2+18,y+3);
const ry=y-rh;R(c,x-5,ry-1,w+10,rh+3,OUT);
for(let yy=0;yy<rh;yy++){const col=(yy%4<2)?roof[0]:roof[1];R(c,x-4,ry+yy,w+8,1,col)}for(let yy=0;yy<rh;yy+=4)for(let i=((yy/4)%2)*4;i<w+8;i+=8)R(c,x-4+i,ry+yy+2,1,2,roof[2]);
R(c,x-4,ry,w+8,2,roof[3]);R(c,x-4,y-1,w+8,2,roof[2]);
if(o.chim){R(c,x+w-20,ry-9,9,11,OUT);R(c,x+w-19,ry-8,7,10,'#b8b4aa');R(c,x+w-19,ry-8,7,2,'#e0dcd2')}
if(o.flag){R(c,x+w/2-1,ry-18,2,18,OUT);R(c,x+w/2+1,ry-18,12,8,o.flag);R(c,x+w/2+1,ry-18,12,2,shade(o.flag,.3));P(c,x+w/2+6,ry-15,'#f6d35a')}}
function fountain(c,x,y){R(c,x-22,y+10,48,4,'rgba(20,50,30,.22)');ell(c,x,y,24,13,OUT);ell(c,x,y,23,12,'#a8a294');ell(c,x,y-1,22,11,'#d4cec0');ell(c,x,y,18,8,'#2f86c8');ell(c,x-3,y-2,11,4,'#4fa8e6');R(c,x-23,y,47,6,'#bcb6a8');R(c,x-23,y+5,47,1,'#8e887a');for(let i=-22;i<24;i+=8)R(c,x+i,y,1,6,'#8e887a');
R(c,x-4,y-16,9,16,OUT);R(c,x-3,y-15,7,15,'#d4cec0');R(c,x-3,y-15,2,15,'#e6e0d2');ell(c,x,y-17,6,3,OUT);ell(c,x,y-17,5,2,'#d4cec0')}
function stall(c,x,y,a){R(c,x+3,y+12,46,3,'rgba(20,50,30,.22)');R(c,x-1,y-1,48,14,OUT);R(c,x,y,46,12,'#a0643a');R(c,x,y,46,2,'#c8925a');for(let i=0;i<46;i+=7)R(c,x+i,y+3,1,9,'#7a4a2a');
const it={food:[['#f0483c','a'],['#f6d35a','a'],['#4fc06a','c'],['#ff9a3a','a'],['#4fc06a','c']],pot:[['#f0483c','p'],['#4aa0f0','p'],['#b77bff','p'],['#f0483c','p'],['#4fc06a','p']],gear:[['#b8c2d0','g'],['#d8b04a','g'],['#8a94a8','g'],['#b8c2d0','g'],['#d8b04a','g']]}[a.items];
it.forEach(([col,k],i)=>{const ix=x+4+i*8;if(k==='p'){R(c,ix,y-5,5,6,col);R(c,ix+1,y-7,3,2,'#d6f0fa');P(c,ix+1,y-4,'#ffffff')}else if(k==='c'){ell(c,ix+2,y-2,3,3,'#3a9a3a');ell(c,ix+2,y-2,2,2,col)}else if(k==='g'){R(c,ix,y-4,5,5,col);P(c,ix+2,y-2,OUT)}else{ell(c,ix+2,y-2,2,2,col);P(c,ix+1,y-3,'#ffffff')}});
R(c,x+1,y-22,2,22,OUT);R(c,x+43,y-22,2,22,OUT);R(c,x-4,y-28,56,8,OUT);for(let i=0;i<7;i++){R(c,x-3+i*8,y-27,8,6,i%2?'#ffffff':a.col);R(c,x-3+i*8+2,y-21,4,2,i%2?'#ffffff':a.col)}}
function fenceH(c,x0,x1,y){for(let x=x0;x<=x1;x+=8){R(c,x-1,y-10,5,12,OUT);R(c,x,y-9,3,10,'#c8925a');P(c,x,y-9,'#e0b07a')}R(c,x0,y-7,x1-x0+3,2,OUT);R(c,x0,y-7,x1-x0+3,1,'#e0b07a');R(c,x0,y-3,x1-x0+3,2,OUT);R(c,x0,y-3,x1-x0+3,1,'#c8925a')}
function fenceV(c,x,y0,y1){for(let y=y0;y<=y1;y+=6){R(c,x-1,y-10,5,12,OUT);R(c,x,y-9,3,10,'#c8925a')}}
function cabbage(c,x,y){ell(c,x,y,4,3,OUT);ell(c,x,y,3,2,'#58b84a');ell(c,x,y-1,2,1,'#a8e88a');P(c,x+2,y+1,'#3a8a34')}
const lamp=(c,x,y)=>{R(c,x,y+1,6,2,'rgba(20,50,30,.25)');R(c,x-1,y-20,4,21,OUT);R(c,x,y-19,2,20,'#4a4e5a');R(c,x-3,y-27,8,8,OUT);R(c,x-2,y-26,6,6,'#ffe58a');P(c,x-1,y-25,'#ffffff');R(c,x-3,y-28,8,1,'#4a4e5a')};
const board=(c,x,y)=>{R(c,x+2,y,18,3,'rgba(20,50,30,.25)');R(c,x+1,y-14,3,15,OUT);R(c,x+14,y-14,3,15,OUT);R(c,x-2,y-22,21,13,OUT);R(c,x-1,y-21,19,11,'#c8925a');R(c,x+1,y-20,6,7,'#fff6e0');R(c,x+9,y-19,7,6,'#fff6e0');P(c,x+3,y-20,'#d9473a');P(c,x+12,y-19,'#d9473a')};
const barrel=(c,x,y)=>{R(c,x-1,y-11,10,12,OUT);R(c,x,y-10,8,10,'#a8683a');R(c,x,y-10,8,1,'#c8925a');R(c,x,y-8,8,1,'#7d889c');R(c,x,y-3,8,1,'#7d889c');R(c,x+6,y-9,2,9,'#7a4a2a')};
const crate=(c,x,y)=>{R(c,x-1,y-10,12,11,OUT);R(c,x,y-9,10,9,'#b8804a');R(c,x,y-9,10,2,'#dcaa6e');line(c,x+1,y-6,x+8,y-1,'#8a5a34')};
const bush=(c,x,y,s)=>{ell(c,x,y-s/2,s+1,Math.ceil(s*.6)+1,OUT);ell(c,x,y-s/2,s,Math.ceil(s*.6),'#3fa344');ell(c,x-1,y-s/2-1,s-2,Math.ceil(s*.4),'#5cbf52');P(c,x-s/2,y-s+1,'#9ee27a');P(c,x+s/3,y-s/2,'#ff8fb4')};
function forge(c,x,y){R(c,x+4,y+2,70,4,'rgba(20,50,30,.25)');R(c,x-1,y-27,68,29,OUT);R(c,x,y-26,66,28,'#98948b');for(let r=0;r<28;r+=5)for(let i=(r/5%2)*5;i<66;i+=10){R(c,x+i,y-26+r,9,4,'#b8b4aa');R(c,x+i,y-26+r,9,1,'#d8d4ca')}
R(c,x+6,y-17,22,15,OUT);R(c,x+7,y-16,20,14,'#3a2020');ell(c,x+17,y-6,8,3,'#e8692c');ell(c,x+17,y-6,5,1,'#ffd24a');
R(c,x-5,y-42,76,17,OUT);for(let yy=0;yy<15;yy++)R(c,x-4,y-41+yy,74,1,yy%4<2?'#6c7384':'#5a5f6e');R(c,x+48,y-56,10,16,OUT);R(c,x+49,y-55,8,14,'#98948b')}
const anvil=(c,x,y)=>{R(c,x,y+1,14,2,'rgba(20,50,30,.25)');R(c,x+1,y-5,8,6,OUT);R(c,x+2,y-4,6,4,'#4a4e5a');R(c,x-3,y-10,16,6,OUT);R(c,x-2,y-9,14,4,'#6c7384');R(c,x-2,y-9,14,1,'#a4abba')};
const rack=(c,x,y)=>{R(c,x-1,y-20,22,3,OUT);R(c,x,y-19,20,1,'#a0643a');[0,7,14].forEach((i,k)=>{R(c,x+i+1,y-24,3,22,OUT);R(c,x+i+2,y-23,1,20,k===1?'#d8b04a':'#dfe6ef')});R(c,x,y-1,20,2,OUT)};
function bridge(c,x,y,w){R(c,x-1,y-13,w+2,28,OUT);for(let i=0;i<w;i+=5){R(c,x+i,y-12,5,26,i%10?'#c8925a':'#b07c48');R(c,x+i,y-12,1,26,'#8a5a34')}for(let i=0;i<=w;i+=12){R(c,x+i-1,y-18,4,8,OUT);R(c,x+i,y-17,2,6,'#7a4a2a');R(c,x+i-1,y+12,4,8,OUT);R(c,x+i,y+13,2,6,'#5e3a22')}R(c,x,y-17,w,2,OUT);R(c,x,y-16,w,1,'#a0643a')}

/* ── 들판 장면: 마을 배치 ── */
const RX=420,RW=26;
const BG=(()=>{const cv=mk(W,H),c=cv.getContext('2d');
for(let y=0;y<H;y+=TILE)for(let x=0;x<W;x+=TILE)c.drawImage(GT[Math.floor(hash(x,y)*12)],x,y);
/* 강 */
for(let y=0;y<H;y++){const cx=RX+Math.round(Math.sin(y/46)*6);R(c,cx-RW/2-3,y,RW+6,1,'#e6d4a0');R(c,cx-RW/2,y,RW,1,'#3a9ce0');R(c,cx-RW/2,y,3,1,'#86d0f6');R(c,cx+RW/2-3,y,3,1,'#2f86c8');if(hash(cx,y)>.9)R(c,cx-6+hash(y,1)*12,y,3,1,'#86d0f6')}
/* 마을 길: 가로 큰길, 세로 길, 광장 */
cobble(c,0,196,RX-14,24);cobble(c,170,84,24,112);cobble(c,170,220,24,120);cobble(c,128,170,108,76);
/* 다리 건너 흙길 */
dirt(c,RX+14,198,W-RX-14,20);
/* 텃밭 */
for(let r=0;r<3;r++){R(c,100,262+r*16,56,10,'#8a5a34');R(c,100,262+r*16,56,2,'#a8743e');for(let i=0;i<6;i++)cabbage(c,105+i*9,267+r*16)}
/* 풀 언덕(들판) */
plateau(c,466,28,108,44);plateau(c,560,110,80,34);plateau(c,470,264,64,30);plateau(c,566,250,74,50);
/* 숲 덩어리(맵 가장자리) */
treeBlock(c,-4,-4,60,26);treeBlock(c,300,-4,90,22);treeBlock(c,600,-4,44,40);treeBlock(c,-4,316,50,48);treeBlock(c,360,336,40,28);
fountain(c,182,206);
fenceH(c,8,160,346);fenceH(c,204,394,346);fenceV(c,8,240,346);
return cv})();
const PROPS=[
{y:80,d:c=>house(c,16,56,64,['#e8604e','#c8483c','#9c362d','#ff8a78'],{chim:1})},
{y:80,d:c=>house(c,92,56,64,['#5a90e6','#4a76c8','#365aa0','#8ab8f6'],{})},
{y:82,d:c=>house(c,212,54,140,['#f0a83c','#d88a24','#a9681c','#ffc86a'],{wh:28,rh:24,chim:1,flag:'#d9473a'})},
{y:300,d:c=>stall(c,214,290,{col:'#e8453c',items:'food'})},{y:300,d:c=>stall(c,272,290,{col:'#4a76c8',items:'pot'})},{y:300,d:c=>stall(c,330,290,{col:'#4fc06a',items:'gear'})},
{y:320,d:c=>forge(c,16,322)},{y:324,d:c=>anvil(c,92,326)},{y:320,d:c=>rack(c,112,322)},
{y:176,d:c=>lamp(c,164,176)},{y:176,d:c=>lamp(c,240,176)},{y:250,d:c=>lamp(c,164,252)},{y:250,d:c=>lamp(c,240,252)},
{y:192,d:c=>board(c,256,192)},{y:186,d:c=>barrel(c,348,186)},{y:188,d:c=>crate(c,360,190)},{y:300,d:c=>barrel(c,392,300)},
{y:120,d:c=>tree(c,26,120,10,1)},{y:118,d:c=>tree(c,130,118,9)},{y:118,d:c=>tree(c,370,120,11,1)},{y:150,d:c=>bush(c,60,150,6)},{y:150,d:c=>bush(c,110,152,5)},{y:150,d:c=>bush(c,300,148,6)},{y:250,d:c=>bush(c,300,252,5)},
{y:130,d:c=>tree(c,500,130,10)},{y:236,d:c=>tree(c,620,232,10,1)},{y:330,d:c=>tree(c,460,334,12)},{y:186,d:c=>bush(c,520,186,5)}];
const NPC=[{k:'chief',x:282,y:104,icon:'!'},{k:'shop',x:298,y:280,icon:'G'},{k:'smith',x:76,y:332,icon:'H'},{k:'guard',x:396,y:196},{k:'girl',x:120,y:212,walk:1},{k:'mage',x:62,y:236},{k:'gob',x:0,y:0,skip:1}];
const MON=[{k:'g',x:484,y:200},{k:'b',x:520,y:224,hp:.45},{k:'g',x:540,y:186},{k:'r',x:572,y:214},{k:'g',x:520,y:58},{k:'gob',x:610,y:196},{k:'b',x:604,y:138}];
const HERO={x:466,y:212};
function icon(c,x,y,t,tm){y+=Math.round(Math.sin(tm/260)*1.5);R(c,x-4,y-5,9,9,OUT);R(c,x-3,y-4,7,7,t==='!'?'#f6d35a':t==='G'?'#ffe58a':'#d4dbe6');
if(t==='!'){R(c,x,y-3,1,3,OUT);P(c,x,y+1,OUT)}else if(t==='G'){R(c,x-1,y-2,3,3,'#c8962a');P(c,x-1,y-2,'#fff4b8')}else{R(c,x-2,y-3,4,2,'#4a4e5a');R(c,x,y-1,1,3,'#7a4a2a')}P(c,x,y+5,OUT)}
function hpbar(c,x,y,w,f,col){R(c,x-1,y-1,w+2,4,OUT);R(c,x,y,w,2,'#5a2a2a');R(c,x,y,Math.round(w*f),2,col)}
const DG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111']};
function num(c,x,y,s,col){[...s].forEach((ch,i)=>DG[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')R(c,x+i*4+rx-1,y+ry-1,3,3,OUT)})));[...s].forEach((ch,i)=>DG[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')P(c,x+i*4+rx,y+ry,col)})))}
const SWORD=paint(["..M......","wwMmmmmmo","..M......"],{w:'#7a4a2a',M:'#d0a040',m:'#dfe3ee',o:'#9aa0b4'});
function drawField(c,t,hub){c.imageSmoothingEnabled=false;c.drawImage(BG,0,0);
for(let k=0;k<22;k++){const y=(hash(k,3)*H+t*.025*(1+hash(k,4)))%H;if(y>182&&y<214)continue;const x=RX+Math.round(Math.sin(y/46)*6)+(hash(k,5)-.5)*16;R(c,x,y,3,1,'#e6f6ff')}
bridge(c,RX-18,206,36);
/* 분수 물 */
const fq=Math.floor(t/120)%3;R(c,181,186+fq,2,6,'#cfeaff');P(c,178-fq,190+fq*2,'#86d0f6');P(c,186+fq,190+fq*2,'#86d0f6');ell(c,182,206,4+fq,1,'#86d0f6');
const fr=Math.floor(t/180)%4,wk=[0,1,0,2][fr];const L=[...PROPS];
NPC.forEach((n,i)=>{if(n.skip)return;L.push({y:n.y,d:c=>{let x=n.x;const fl=n.walk&&Math.cos(t/1800)<0;if(n.walk)x+=Math.round(Math.sin(t/1800)*26);R(c,x-5,n.y-1,11,3,'rgba(20,50,30,.28)');const s=SPR[n.k][n.walk?wk:0],b=n.walk?0:(Math.floor(t/600+i)%2);c.save();if(fl){c.translate(x*2,0);c.scale(-1,1)}c.drawImage(s,x-9,n.y-s.height+2+b);c.restore();if(n.icon)icon(c,n.x,n.y-s.height-9,n.icon,t+i*80)}})});
(hub?[]:MON).forEach((m,i)=>L.push({y:m.y,d:c=>{if(m.k==='gob'){const s=SPR.gob[wk];R(c,m.x-5,m.y-1,11,3,'rgba(20,50,30,.28)');c.drawImage(s,m.x-9,m.y-s.height+2);R(c,m.x+6,m.y-11,2,7,'#7a4a2a');R(c,m.x+5,m.y-14,4,4,'#8a5a34');hpbar(c,m.x-7,m.y-s.height-6,14,.8,'#f0483c')}
else{const ph=(t/460+i*.37)%1,j=Math.max(0,Math.sin(ph*Math.PI*2))*4,sq=ph<.12||ph>.92?1:0;R(c,m.x-5,m.y-1,11,2,'rgba(20,50,30,.28)');c.drawImage(SLM[m.k][sq],m.x-6,m.y-8-Math.round(j));hpbar(c,m.x-6,m.y-13-Math.round(j),12,m.hp||1,'#f0483c')}}}));
const HX=hub?214:HERO.x,HY=hub?236:HERO.y;if(hub)L.push({y:HY,d:c=>{R(c,HX-6,HY-1,13,3,'rgba(20,50,30,.3)');const s=SPR.hero[0];c.drawImage(s,HX-10,HY-s.height+2+(Math.floor(t/600)%2))}});if(!hub)L.push({y:HERO.y,d:c=>{const ph=(t%1200)/1200,atk=ph<.26;R(c,HERO.x-5,HERO.y-1,11,3,'rgba(20,50,30,.28)');const s=SPR.hero[atk?0:0];c.drawImage(s,HERO.x-10,HERO.y-s.height+2);
c.save();c.translate(HERO.x+4,HERO.y-6);c.rotate(atk?-1.2+ph*7:0);c.drawImage(SWORD,0,-1);c.restore();
if(atk){const a0=-1.2+ph*7;for(let k=0;k<10;k++){const a=a0-k*.1,x=HERO.x+4+Math.cos(a)*13,y=HERO.y-6+Math.sin(a)*10;R(c,x,y,2,1,k<3?'#ffffff':'#cfeaff')}}
hpbar(c,HERO.x-7,HERO.y-s.height-6,14,.86,'#62d46a')}});
L.sort((a,b)=>a.y-b.y).forEach(o=>o.d(c));
const ph=(t%1200)/1200;if(!hub&&ph>.16&&ph<.8){const q=(ph-.16)/.64;c.globalAlpha=1-q*q;num(c,484,178-q*12,'24',q<.12?'#ffffff':'#ffe066');c.globalAlpha=1}
for(let k=0;k<4;k++){const q=((t/2400)+k/4)%1;c.globalAlpha=.6*(1-q);ell(c,61+q*8+Math.sin(q*6)*2,20-q*20,2+q*4,1+q*3,'#ffffff');ell(c,333+q*8,22-q*20,2+q*3,1+q*2,'#ffffff');ell(c,68+q*6,262-q*22,2+q*3,1+q*2,'#e0e0e0');c.globalAlpha=1}
for(let k=0;k<4;k++){const q=((t/800)+k/4)%1;P(c,33+Math.sin(k*3+q*5)*3,312-q*10,q<.5?'#ffd24a':'#ff8a2a')}
for(let k=0;k<3;k++){const x=520+k*40+Math.sin(t/900+k)*18,y=100+k*60+Math.cos(t/700+k*2)*10,wg=Math.floor(t/120+k)%2,col=['#ffffff','#ffe066','#ff8fb4'][k];P(c,x-1,y,col);P(c,x+1,y,col);if(wg){P(c,x-1,y-1,col);P(c,x+1,y-1,col)}P(c,x,y,OUT)}}
function mini(cv){const c=cv.getContext('2d');c.imageSmoothingEnabled=false;const s=cv.width/W;c.drawImage(BG,0,0,W,H,0,0,cv.width,cv.height);[[16,36,64],[92,36,64],[212,30,140]].forEach(([x,y,w])=>R(c,x*s,y*s,w*s,44*s,'#c8483c'));R(c,HERO.x*s-2,HERO.y*s-2,4,4,'#ffffff');MON.forEach(m=>R(c,m.x*s-1,m.y*s-1,2,2,'#f0483c'));R(c,282*s-1,104*s-1,3,3,'#f6d35a')}


/* ── 전투 시안: 삿갓 검객의 연속 베기 ── */
const BATTLE_BG=(()=>{const cv=mk(W,H),c=cv.getContext('2d');
for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){const v=hash(x,y),base=['#5c5670','#646078','#585268'][Math.floor(v*3)];R(c,x,y,16,16,base);R(c,x,y,16,1,'#77708c');R(c,x,y,1,16,'#6e6884');R(c,x,y+15,16,1,'#46405a');R(c,x+15,y,1,16,'#4c4660');if(v>.8){P(c,x+4+v*6,y+6,'#46405a');P(c,x+5+v*6,y+7,'#46405a')}if(v<.08){R(c,x+3,y+9,4,2,'#4f7a4a');P(c,x+4,y+8,'#6a9a5a')}}
const wall=(x,y,w,h)=>{R(c,x,y,w,h,'#3a3450');for(let yy=0;yy<h;yy+=8)for(let xx=((yy/8)%2)*8;xx<w;xx+=16){R(c,x+xx,y+yy,15,7,'#4a4462');R(c,x+xx,y+yy,15,1,'#5a5476')}R(c,x,y+h,w,4,'#241f34');R(c,x,y-4,w,4,'#6e6890')};
wall(0,4,W,58);wall(0,62,26,H);wall(W-26,62,26,H);
const door=(x)=>{R(c,x-14,24,28,38,'#120e1c');R(c,x-16,22,32,3,'#7a7490');R(c,x-16,22,3,40,'#7a7490');R(c,x+13,22,3,40,'#5a5476');for(let i=0;i<4;i++)R(c,x-12+i*7,30,2,32,'#3a3450')};
door(150);door(480);
[[70,34],[260,34],[380,34],[580,34]].forEach(([x,y])=>{R(c,x-1,y,3,12,'#5e3a22');R(c,x-3,y-2,7,3,'#3a3e4a')});
[[110,150],[540,150],[110,300],[540,300]].forEach(([x,y])=>{R(c,x-8,y-30,16,32,'#241f34');R(c,x-7,y-30,14,30,'#6e6890');R(c,x-7,y-30,4,30,'#8a84a6');R(c,x+3,y-30,4,30,'#4a4462');R(c,x-9,y-33,18,4,'#8a84a6');R(c,x+2,y+2,14,4,'rgba(0,0,0,.25)')});
const chest=(x,y)=>{R(c,x-1,y-11,18,12,OUT);R(c,x,y-10,16,10,'#a8683a');R(c,x,y-10,16,4,'#c8884c');R(c,x,y-6,16,1,'#d8b04a');R(c,x+7,y-8,2,4,'#f6d35a')};chest(300,92);chest(604,330);
[[200,320],[420,110],[470,330]].forEach(([x,y])=>{R(c,x,y,6,2,'#e8e4d0');R(c,x+2,y-2,2,6,'#e8e4d0');P(c,x+8,y+1,'#e8e4d0');P(c,x+9,y+1,'#e8e4d0')});
c.fillStyle='rgba(20,10,40,.18)';c.fillRect(0,0,W,H);
return cv})();
const GOBS=[{x:330,y:214,h:.30},{x:438,y:262,h:.46},{x:470,y:226,h:.58},{x:404,y:290,h:.60}];
const BOSS=big(SPR.gob[0],2);
const tint=(cv,col)=>{const o=mk(cv.width,cv.height),c=o.getContext('2d');c.drawImage(cv,0,0);c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,o.width,o.height);return o};
const GOBW=tint(SPR.gob[0],'#ffffff'),BOSSW=tint(BOSS,'#ffffff'),HEROG=[0,1,2].map(f=>tint(SPR.hero[f],'#6a4ad8'));
const lerp=(a,b,q)=>a+(b-a)*q,ease=q=>1-(1-q)**3;
const KEYS=[[0,190,250],[.24,190,250],[.30,350,216],[.40,350,216],[.46,452,248],[.62,452,248],[.70,540,226],[.86,540,226],[1,190,250]];
function heroAt(T){for(let i=0;i+1<KEYS.length;i++){const[a,x0,y0]=KEYS[i],[b,x1,y1]=KEYS[i+1];if(T>=a&&T<=b){const q=b>a?(T-a)/(b-a):0;return[lerp(x0,x1,ease(q)),lerp(y0,y1,ease(q)),x1!==x0]}}return[190,250,0]}
const PET=Array.from({length:26},(_,k)=>({x:hash(k,1)*W,y:hash(k,2)*H,v:.4+hash(k,3)*.6,s:hash(k,4)}));
function slash(c,x,y,r,a0,a1,q,w=6){if(q<=0||q>=1)return;const fade=1-q;c.save();c.lineCap='round';
c.globalAlpha=fade;c.strokeStyle='#6a0f28';c.lineWidth=w+3;c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();
c.strokeStyle='#e8304a';c.lineWidth=w;c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();
c.strokeStyle='#ffd0d8';c.lineWidth=Math.max(1,w/3);c.beginPath();c.arc(x,y,r-1,a0+.15,a1-.1);c.stroke();c.restore()}
function inkSplat(c,x,y,q,seed){for(let k=0;k<14;k++){const a=hash(k,seed)*6.28,v=10+hash(k,seed+1)*34,px=x+Math.cos(a)*v*q,py=y+Math.sin(a)*v*q*.7+q*q*16;if(q<1)R(c,px,py,q<.4?3:2,q<.4?2:1,k%3?'#d82a40':'#6a0f28')}}
const GL={H:['101','101','111','101','101'],I:['111','010','010','010','111'],T:['111','010','010','010','010']};
function bigText(c,x,y,s,col,sc){const g=Object.assign({},DG,GL);[...s].forEach((ch,i)=>g[ch]&&g[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1'){R(c,x+i*4*sc+rx*sc-1,y+ry*sc-1,sc+2,sc+2,OUT)}})));[...s].forEach((ch,i)=>g[ch]&&g[ch].forEach((row,ry)=>[...row].forEach((b,rx)=>{if(b==='1')R(c,x+i*4*sc+rx*sc,y+ry*sc,sc,sc,col)})))}
function drawBattle(c,t){const T=(t%3600)/3600;c.imageSmoothingEnabled=false;
const shake=(T>.70&&T<.76)?Math.round(Math.sin(t*1.3)*2):0;const[cx0,cy0]=heroAt(Math.max(0,T-.03));const camX=Math.round(Math.max(0,Math.min(W/2,cx0+40-W/4))),camY=Math.round(Math.max(0,Math.min(H/2,cy0-20-H/4)));c.fillStyle='#000';c.fillRect(0,0,W,H);c.save();c.scale(2,2);c.translate(-camX+shake,-camY);
c.drawImage(BATTLE_BG,0,0);c.save();c.globalCompositeOperation='lighter';[[70,30],[260,30],[380,30],[580,30]].forEach(([x,y],k)=>{const f=Math.round(Math.sin(t/80+k)*1.5);ell(c,x,y+40,46+f,30,'rgba(255,140,60,.06)');ell(c,x,y+30,26+f,18,'rgba(255,170,80,.07)')});c.restore();[[70,30],[260,30],[380,30],[580,30]].forEach(([x,y],k)=>{const f=Math.floor(t/90+k)%3;R(c,x-2,y-6-f,5,6+f,'#ff8a2a');R(c,x-1,y-5-f,3,4,'#ffe066');P(c,x,y-7-f,'#fff6c0')});
/* 꽃잎 */
if(0)PET.forEach((p,k)=>{const x=(p.x+t*.02*p.v*30)%W,y=(p.y+t*.015*p.v*20)%H;R(c,x,y,2,1,p.s<.5?'#ff8fb4':'#e8304a');if(Math.floor(t/200+k)%2)P(c,x+1,y+1,'#ffd0d8')});
const L=[];
/* 고블린 */
GOBS.forEach((g,i)=>{const dt=T-g.h;let ox=0,oy=0,fl=0,gone=0;if(dt>0&&dt<.05){fl=1}if(dt>0){const q=Math.min(1,dt/.12);ox=q*22*(i%2?1:1);oy=-Math.sin(q*Math.PI)*10;if(dt>.2)gone=1}
L.push({y:g.y,d:c=>{if(gone&&T<.95)return;const s=SPR.gob[Math.floor(t/180)%3===1?1:0];R(c,g.x-5+ox,g.y-1,11,3,'rgba(20,50,30,.28)');c.drawImage(fl?GOBW:s,g.x-9+ox,g.y-s.height+2+oy);R(c,g.x+5+ox,g.y-11+oy,2,7,'#7a4a2a');if(!gone)hpbar(c,g.x-7+ox,g.y-28+oy,14,dt>0?0:1,'#f0483c');if(dt>0&&dt<.25)inkSplat(c,g.x+ox,g.y-10+oy,dt/.25,i*9)}})});
/* 고블린 족장 */
L.push({y:236,d:c=>{const hit=T>.72&&T<.76;R(c,566,234,24,5,'rgba(20,50,30,.3)');c.drawImage(hit?BOSSW:BOSS,560+(T>.72&&T<.9?6:0),236-BOSS.height+4);R(c,594,196,4,30,'#7a4a2a');R(c,590,188,12,12,'#8a5a34');hpbar(c,556,180,40,T>.72&&T<.95?.35:1,'#b77bff');if(T>.72&&T<.92)inkSplat(c,580,214,(T-.72)/.2,77)}});
/* 주인공 */
const[hx,hy,mv]=heroAt(T);
L.push({y:hy,d:c=>{const s=SPR.hero[mv?1:0];
/* 잔상 */
if(mv)for(let k=4;k>=1;k--){const[px,py]=heroAt(Math.max(0,T-k*.012));c.globalAlpha=.14*(5-k);c.drawImage(HEROG[1],px-10,py-s.height+2);c.globalAlpha=1}
/* 바람에 날리는 스카프 */
for(let k=0;k<7;k++)R(c,hx-4-k*2,hy-15+Math.round(Math.sin(t/90+k*.8)*1.5)+k*.3,2,2,k<4?'#d82a40':'#9a1a30');
R(c,hx-6,hy-1,13,3,'rgba(20,50,30,.3)');c.drawImage(s,hx-10,hy-s.height+2);
/* 칼 */
const sw=(T>.30&&T<.40)||(T>.46&&T<.62)||(T>.70&&T<.86);const ang=sw?((T*40)%6.28):-.5;c.save();c.translate(hx+5,hy-9);c.rotate(ang);R(c,0,-1,4,3,OUT);R(c,1,0,2,1,'#d82a40');R(c,4,-1,15,3,OUT);R(c,4,0,14,1,'#eef3fa');P(c,18,0,'#ffffff');c.restore()}});
L.sort((a,b)=>a.y-b.y).forEach(o=>o.d(c));
/* 대시 먹선 */
if(T>.24&&T<.36){const q=(T-.24)/.12,e=Math.min(1,q*2.2);c.globalAlpha=1-q;for(let k=-1;k<=1;k++)line(c,196,240+k,196+(150)*e,240+k-34*e,k?'#6a0f28':'#e8304a');c.globalAlpha=1}
if(T>.40&&T<.48){const q=(T-.40)/.08;c.globalAlpha=1-q;line(c,356,212,448,244,'#e8304a');c.globalAlpha=1}
/* 베기 궤적 */
slash(c,345,206,20,-2.2,.6,(T-.29)/.12,6);
slash(c,452,238,24,-.4,2.6,(T-.47)/.12,6);slash(c,452,238,30,2.4,5.6,(T-.53)/.12,5);
slash(c,560,210,38,-2.6,1.2,(T-.70)/.16,9);
/* 마무리 일격 빛 */
if(T>.70&&T<.74){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(camX-10,camY-10,W,H)}
/* 피해 숫자·콤보 */
[[.30,338,184,'128'],[.46,446,222,'96'],[.56,404,262,'104'],[.72,556,170,'512']].forEach(([a,x,y,n])=>{const q=(T-a)/.3;if(q>0&&q<1){c.globalAlpha=1-q*q;bigText(c,x,y-q*14,n,n==='512'?'#ffe066':'#ffffff',n==='512'?2:1);c.globalAlpha=1}});
c.restore();
const combo=T<.30?0:T<.46?1:T<.56?3:T<.72?4:T<.95?12:0;if(combo){const pop=1;bigText(c,430,70,String(combo),'#ffe066',8);bigText(c,430+String(combo).length*32+8,86,'HIT','#ffffff',5)}}

/* ── 은신처(기기 프레임 오른쪽 화면) ── */
const HIDE_BG=(()=>{const W2=480,H2=270,cv=mk(W2,H2),c=cv.getContext('2d');
for(let x=0;x<W2;x+=12){R(c,x,0,12,150,x%24?'#5a4a6a':'#54465f');R(c,x,0,1,150,'#46384f');R(c,x+11,0,1,150,'#685878')}R(c,0,0,W2,8,'#3a2e44');R(c,0,146,W2,5,'#3a2e44');
for(let y=151;y<H2;y++)for(let x=0;x<W2;x++){const by=Math.floor((y-151)/12),e=(y-151)%12===0||((x+(by%2)*30)%60===0);P(c,x,y,e?'#6a5a3e':(by%2?'#a08a5a':'#988252'))}
/* 둥근 창: 밤하늘 달 */
ell(c,240,60,38,38,'#2a2238');ell(c,240,60,34,34,'#2c3a78');ell(c,240,66,34,28,'#3a4a8e');ell(c,256,46,9,9,'#fff3d6');ell(c,258,45,8,8,'#ffe9b0');for(let k=0;k<10;k++)P(c,214+hash(k,1)*50,36+hash(k,2)*40,'#e0e0ff');R(c,206,60,68,2,'#2a2238');R(c,239,26,2,68,'#2a2238');
/* 칼 걸이 */
R(c,330,40,90,4,'#3a2e44');[0,1,2].forEach(i=>{R(c,340+i*26,44,3,56,'#2a2238');R(c,341+i*26,46,1,50,i===1?'#e8304a':'#dfe6ef');R(c,336+i*26,90,11,3,'#d8b04a')});
/* 벽 지도·쪽지 */
R(c,60,34,80,56,'#2a2238');R(c,62,36,76,52,'#f0e6c8');for(let k=0;k<6;k++)line(c,66+k*12,48+Math.sin(k)*8,74+k*12,60+Math.cos(k)*8,'#5e3a22');P(c,110,62,'#e8304a');P(c,111,62,'#e8304a');R(c,150,40,18,22,'#ffe066');R(c,152,44,14,1,'#8a5a34');R(c,152,48,10,1,'#8a5a34');
/* 화로·등불 */
R(c,404,118,40,34,'#2a2238');R(c,406,120,36,30,'#6c7384');R(c,412,126,24,14,'#3a2020');
/* 이부자리·상자 */
R(c,40,186,110,40,'#2a2238');R(c,42,188,106,36,'#c04848');R(c,42,188,106,8,'#e8e4d0');R(c,46,200,98,2,'#9c3a3a');
R(c,360,190,36,30,'#2a2238');R(c,362,192,32,26,'#a8683a');R(c,362,192,32,6,'#c8884c');R(c,376,200,4,6,'#f6d35a');R(c,402,200,24,20,'#2a2238');R(c,404,202,20,16,'#b8c4d6');P(c,413,209,'#5ff0e6');
return cv})();
const HERO_BIG=big(SPR.hero[0],4);
function drawHide(c,t){c.imageSmoothingEnabled=false;c.drawImage(HIDE_BG,0,0);
const f=Math.floor(t/110)%3;R(c,416,128-f,16,10+f,'#ff8a2a');R(c,419,130-f,10,7,'#ffe066');c.save();c.globalCompositeOperation='lighter';ell(c,424,130,60+f,40,'rgba(255,140,60,.06)');ell(c,424,130,30,20,'rgba(255,170,80,.08)');c.restore();
const b=Math.floor(t/700)%2;R(c,206,250,70,6,'rgba(0,0,0,.3)');c.drawImage(HERO_BIG,200,256-HERO_BIG.height+8+b);
/* 먼지 */
for(let k=0;k<12;k++){const x=(hash(k,4)*480+t*.006*(1+k%3))%480,y=(hash(k,5)*200+Math.sin(t/900+k)*8);P(c,x,y,'rgba(255,240,200,.5)')}}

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
const HBs=big(chibi2(Object.assign({},CH2.hero,{noArm:1})),5),SMB=big(SPR.smith[0],5);
const ARM=paint(['oooo','oWmo','omMo','ocMo','omMo','oNNo','oooo'],{o:OUT,W:'#eef3fa',m:'#b8c4d6',M:'#7d8aa4',c:'#5ff0e6',N:'#8e9ab4'},5),ARM2=paint(['oooo','oWmo','omMo','ocMo','omMo','oNNo','oooo'],{o:OUT,W:'#fff0b0',m:'#f2c860',M:'#c89a3a',c:'#f0483c',N:'#b08a3a'},5);
const A1=ARM,A2=ARM2;
function drawSmithy(c,t){c.imageSmoothingEnabled=false;c.drawImage(SMITHY,0,0);
const f=Math.sin(t/90)*2+Math.sin(t/37);ell(c,90,124,30+Math.round(f),7,'#c84a20');ell(c,90,122,24+Math.round(f),5,'#f07a2a');ell(c,90,120,16,3,'#ffc24a');ell(c,90,119,8,1,'#fff2b0');
c.save();c.globalCompositeOperation='lighter';for(let k=0;k<4;k++)ell(c,90,120,70-k*14,34-k*7,'rgba(255,140,40,.05)');c.restore();
for(let k=0;k<6;k++){const q=((t/700)+k/6)%1;P(c,90+Math.sin(k*2.3+q*6)*16,118-q*40,q<.5?'#ffd24a':'#e8692c')}
const T=(t%4800)/4800;
shadowE(c,300,262,34,4);R(c,284,246,32,14,'#4a4e5a');R(c,270,232,60,14,'#6c7384');R(c,270,232,60,2,'#a4abba');R(c,262,234,8,7,'#6c7384');
const hx=170,hy=196;shadowE(c,hx+45,hy+104,28,5);c.drawImage(HBs,hx,hy);
const ax=hx+70,ay=hy+72;
if(T<.22){c.drawImage(A1,ax+(Math.floor(t/60)%2),ay)}else{const q=Math.min(1,(T-.22)/.1);c.save();c.translate(ax+q*40,ay+q*30);c.rotate(q*1.5);c.drawImage(A1,0,0);c.restore()}
if(T>.45){const q=Math.min(1,(T-.45)/.18);c.drawImage(A2,ax+40*(1-q),ay+12*(1-q))}
const sx=344,sy=196;shadowE(c,sx+45,sy+104,28,5);c.drawImage(SMB,sx,sy);
const hit=T>.64&&T<.98,sw=hit?Math.abs(Math.sin(((T-.64)/.34)*Math.PI*3)):0;c.save();c.translate(sx+17,sy+80);c.rotate(-.3-.9*sw);R(c,-2,-44,4,44,'#8a5a34');R(c,-2,-44,1,44,'#a0643a');R(c,-9,-54,18,11,'#6c7384');R(c,-9,-54,18,2,'#a4abba');R(c,7,-52,2,9,'#4a4e5a');c.restore();
const px=ax+10,py=ay+6,burst=(T>.17&&T<.34)||(T>.64&&T<.98);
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
const SHOPB=big(SPR.shop[0],5),HEROB=big(SPR.hero[0],5);
function drawShop(c,t){c.imageSmoothingEnabled=false;c.drawImage(SHOPR,0,0);
const b=Math.floor(t/500)%2;c.drawImage(SHOPB,286,92+b);
R(c,210,170,240,40,'#8a5a34');R(c,210,166,240,8,'#c8925a');R(c,210,166,240,1,'#e0b07a');for(let x=214;x<446;x+=30)R(c,x,178,26,28,'#a0643a');shadowE(c,330,214,124,5);
R(c,236,150,22,16,'#b8c2d0');R(c,236,150,22,3,'#e8eef6');P(c,247,157,'#5ff0e6');ell(c,400,160,6,3,'#f6d35a');ell(c,410,162,6,3,'#c8962a');ell(c,405,157,6,3,'#ffe88a');R(c,370,148,10,14,'#f0483c');R(c,372,143,6,5,'#d6f0fa');R(c,371,148,2,10,'#ffffff');
shadowE(c,330,312,28,5);c.drawImage(HEROB,286,208);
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
const scenes=[...document.querySelectorAll('canvas[data-scene]')].map(cv=>{const k=cv.dataset.scene;cv.width=k==='hide'?480:W;cv.height=k==='hide'?270:H;return{cv,c:cv.getContext('2d'),f:{hide:drawHide,field:drawField,hub:(c,t)=>drawField(c,t,1),room:drawSmithy,shop:drawShop,battle:drawBattle}[k],on:true}});
document.querySelectorAll('canvas[data-mini]').forEach(cv=>{cv.width=160;cv.height=90;mini(cv)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(s=>s.cv===e.target);if(s)s.on=e.isIntersecting}));scenes.forEach(s=>io.observe(s.cv));
let last=0;const loop=t=>{if(t-last>33){last=t;scenes.forEach(s=>{if(s.on)s.f(s.c,t)})}requestAnimationFrame(loop)};
scenes.forEach(s=>s.f(s.c,still?200:0));if(!still)requestAnimationFrame(loop);
document.querySelectorAll('canvas[data-pt]').forEach(cv=>{const[k,col]=cv.dataset.pt.split(':');cv.width=16;cv.height=16;const c=cv.getContext('2d'),d=shade(col,-.3),l=shade(col,.35);
if(k==='head'){ell(c,8,8,6,6,col);ell(c,7,7,4,4,l);R(c,3,7,10,3,'#2a2648');R(c,4,8,3,1,'#5ff0e6');R(c,9,8,3,1,'#5ff0e6');R(c,7,1,2,2,d)}
else if(k==='body'){R(c,3,2,10,12,col);R(c,3,2,10,2,l);R(c,10,4,3,10,d);R(c,6,6,4,4,d);P(c,7,7,'#5ff0e6');R(c,1,3,2,5,d);R(c,13,3,2,5,d)}
else if(k==='arm'){R(c,6,1,5,10,col);R(c,6,1,2,10,l);R(c,9,1,2,10,d);P(c,8,4,'#5ff0e6');R(c,5,11,7,4,d);R(c,5,11,7,1,col)}
else if(k==='leg'){R(c,5,1,6,9,col);R(c,5,1,2,9,l);R(c,9,1,2,9,d);P(c,8,5,'#5ff0e6');R(c,4,10,9,3,d);R(c,3,13,10,2,col)}
outline(cv,OUT)});
const APP={dun:["..oooooo..",".oSSSSSSo.","oSkkkkkkSo","oSkkkkkkSo","oSkoookkSo","oSkkkkkkSo","oSkkkkkkSo","oooooooooo"],
part:IC.part,forge:["..........","oooooooo..","oMMMMMMMoo","oowMMMMMMo","...oMMo...","...oMMo...","..oMMMMo..","..oooooo.."],shop:["...oo.....","..oYYo....",".oYYYYo...","oYyYYyYo..","oYYYYYYo..","oYYyyYYo..",".oYYYYo...","..oooo...."],
save:["oooooooooo","oCCwwwwCCo","oCCwwwwCCo","oCCCCCCCCo","oCwwwwwwCo","oCwkkkkwCo","oCwwwwwwCo","oooooooooo"],set:IC.set,exit:["ooooo.....","oWWWo..o..","oWWWo..oo.","oWWWooooRo","oWWWooooRo","oWWWo..oo.","oWWWo..o..","ooooo....."]};
const APM=Object.assign({},ICM,{S:'#8a84a6',k:'#1a1424',w:'#e8eef6',W:'#c8a060',R:'#e8304a'});
document.querySelectorAll('canvas[data-app]').forEach(cv=>{const a=art(APP[cv.dataset.app],APM);cv.width=a.width;cv.height=a.height;cv.getContext('2d').drawImage(a,0,0)});
window.__ready=true;
}
/* 손그림 월드 지도 (영상의 손그림 지도에서 영감) */
{const cv=document.querySelector('canvas[data-map]');if(cv){
const draw=()=>{const W=960,H=560;cv.width=W;cv.height=H;const c=cv.getContext('2d');
const wob=(x,y,k)=>[x+Math.sin(y*.05+k)*3+Math.sin(x*.13+k*2)*1.5,y+Math.cos(x*.05+k)*3];
c.fillStyle='#fffdf6';c.fillRect(0,0,W,H);c.lineJoin='round';c.lineCap='round';
const blob=(cx,cy,rx,ry,k,fill,lock)=>{c.beginPath();for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,r=1+Math.sin(a*3+k)*.08+Math.sin(a*5+k*2)*.05;const[x,y]=wob(cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,k);i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=lock?3:5;c.strokeStyle=lock?'#9a9a9a':'#222';if(lock)c.setLineDash([10,8]);c.stroke();c.setLineDash([])};
const ink=(lock)=>lock?'#9a9a9a':'#222';
const txt=(s,x,y,sz,lock)=>{c.font=`${sz}px Galmuri11, sans-serif`;c.textAlign='center';c.fillStyle=ink(lock);c.fillText(s,x,y)};
const tree=(x,y,l)=>{c.strokeStyle=ink(l);c.lineWidth=3;c.beginPath();c.arc(x,y-10,8,0,7);c.stroke();c.beginPath();c.moveTo(x,y-2);c.lineTo(x,y+8);c.stroke()};
const pine=(x,y,l)=>{c.strokeStyle=ink(l);c.lineWidth=3;c.beginPath();c.moveTo(x,y-16);c.lineTo(x-8,y+2);c.lineTo(x+8,y+2);c.closePath();c.stroke();c.beginPath();c.moveTo(x,y+2);c.lineTo(x,y+8);c.stroke()};
const hut=(x,y)=>{c.strokeStyle='#222';c.lineWidth=3;c.strokeRect(x-9,y-6,18,14);c.beginPath();c.moveTo(x-12,y-5);c.lineTo(x,y-16);c.lineTo(x+12,y-5);c.stroke()};
const slime=(x,y)=>{c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.moveTo(x-10,y+6);c.quadraticCurveTo(x-10,y-8,x,y-8);c.quadraticCurveTo(x+10,y-8,x+10,y+6);c.closePath();c.stroke();c.fillStyle='#222';c.fillRect(x-4,y-2,2,3);c.fillRect(x+3,y-2,2,3)};
const peak=(x,y,l)=>{c.strokeStyle=ink(l);c.lineWidth=3;c.beginPath();c.moveTo(x-9,y+4);c.lineTo(x,y-8);c.lineTo(x+9,y+4);c.stroke()};
const skull=(x,y,name,l)=>{c.strokeStyle=ink(l);c.lineWidth=3;c.beginPath();c.arc(x,y,9,Math.PI*.9,Math.PI*2.1);c.lineTo(x+6,y+10);c.lineTo(x-6,y+10);c.closePath();c.stroke();c.fillStyle=ink(l);c.fillRect(x-5,y-2,3,3);c.fillRect(x+2,y-2,3,3);txt(name,x,y+28,15,l)};
const road=(pts,l)=>{c.strokeStyle=ink(l);c.lineWidth=3;c.setLineDash([2,9]);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([])};
/* 바다 물결 */
c.strokeStyle='#8ab8d8';c.lineWidth=2;for(let k=0;k<14;k++){const x=30+(k*137)%900,y=30+(k*89)%500;if(Math.hypot(x-470,y-290)<300)continue;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y-6,x+16,y);c.quadraticCurveTo(x+24,y+6,x+32,y);c.stroke()}
/* 잠긴(다음 업데이트) 지역 */
blob(300,100,120,62,1,'#f4f4f0',1);blob(780,150,130,80,2,'#f4f4f0',1);blob(800,410,120,80,3,'#f4f4f0',1);blob(640,300,60,46,4,'#f4f4f0',1);
txt('얼음 툰드라',300,92,22,1);for(let i=0;i<4;i++)peak(240+i*36,120,1);
txt('금빛 사막',780,140,22,1);for(let i=0;i<3;i++)peak(730+i*40,176,1);skull(860,190,'모래 전갈왕',1);
txt('뱀의 늪',800,400,22,1);for(let i=0;i<3;i++)tree(750+i*36,440,1);skull(880,420,'늪뱀 여왕',1);
txt('바위 언덕',640,290,18,1);txt('(숨은 입구)',640,312,14,1);
/* 지금 만드는 지역 */
blob(220,320,110,90,5,'#fff6d8');blob(400,330,90,110,6,'#eaf8dc');blob(560,190,110,80,7,'#dcefd8');blob(560,440,110,70,8,'#ecdff8');
txt('은신처',220,290,24);hut(180,330);hut(215,345);hut(255,328);txt('거점',220,388,15);
txt('슬라임 굴',400,300,22);txt('Lv 1~10',400,322,15);slime(375,360);slime(420,380);skull(440,420,'거대 젤리왕');
txt('고블린 소굴',560,170,22);txt('Lv 10~20',560,192,15);for(let i=0;i<4;i++)pine(500+i*30,230,0);skull(640,214,'고블린 족장');
txt('메아리 동굴',560,425,22);txt('Lv 20~30',560,447,15);c.strokeStyle='#222';c.lineWidth=4;c.beginPath();c.arc(500,480,16,Math.PI,0);c.stroke();skull(630,470,'잠든 바위 거인');
road([[260,320],[330,320],[400,330]]);road([[440,300],[500,230]]);road([[440,380],[510,420]]);road([[600,240],[620,270]],1);road([[660,190],[690,170]],1);road([[620,450],[700,420]],1);road([[260,270],[280,160]],1);
/* 나침반 */
c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.arc(70,480,26,0,7);c.stroke();c.beginPath();c.moveTo(70,450);c.lineTo(62,480);c.lineTo(78,480);c.closePath();c.fillStyle='#222';c.fill();txt('북',70,442,14)};
(document.fonts&&document.fonts.load?document.fonts.load('20px Galmuri11').then(draw,draw):draw())}}
