/* REBUILD 기획서 시안: 3D 로우폴리 2.5D 횡스크롤. 모든 모델은 코드로 만든 오리지널이에요. */
{
const T3=window.THREE;
const C=(h)=>new T3.Color(h);
const mat=(c,o={})=>new T3.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o));
const M={grass:mat('#6cc24a'),grass2:mat('#5ab23e'),dirt:mat('#b8743e'),dirt2:mat('#8e5228'),path:mat('#d8b07a'),bark:mat('#7a4a2a'),leaf:mat('#3fa344'),leaf2:mat('#5cbf52'),leaf3:mat('#2e8a3a'),
wall:mat('#f2e4c2'),beam:mat('#8a5a34'),roofR:mat('#d9533f'),roofB:mat('#4a76c8'),roofO:mat('#e89a34'),stone:mat('#b8b4aa'),stone2:mat('#98948b'),
skin:mat('#f6c9a0'),hair:mat('#e8486a'),coat:mat('#3a3a7a'),coat2:mat('#2a2a5a'),red:mat('#d82a40'),straw:mat('#d8b070'),dark:mat('#2a2438'),white:mat('#f4f2ff'),steel:mat('#c8d0dc'),gold:mat('#e8c060'),
slime:mat('#62d46a',{transparent:true,opacity:.92}),slimeB:mat('#5ab0f2',{transparent:true,opacity:.92}),gob:mat('#86c85a'),gobC:mat('#8a5a34'),eye:new T3.MeshBasicMaterial({color:'#1a1424'}),eyeR:new T3.MeshBasicMaterial({color:'#ff3050'}),
glow:new T3.MeshBasicMaterial({color:'#ffe58a'}),ring:new T3.MeshBasicMaterial({color:'#5ff0e6'}),mtn:mat('#7d8fc4'),mtn2:mat('#9aaad8'),snow:mat('#f4f6ff'),hill:mat('#79c86a'),hill2:mat('#8ad47a'),
white2:new T3.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:1,side:T3.DoubleSide}),slash:new T3.MeshBasicMaterial({color:'#ff4a64',transparent:true,opacity:1,side:T3.DoubleSide}),cloud:mat('#ffffff')};
const box=(w,h,d,m)=>new T3.Mesh(new T3.BoxGeometry(w,h,d),m);
const at=(o,x,y,z)=>{o.position.set(x,y,z);return o};
const shadowOn=o=>{o.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true}});return o};

/* ── 사람 모델 ── */
function person(o){const g=new T3.Group(),b=new T3.Group();g.add(b);
const legM=o.legs||M.coat2,bodyM=o.body||M.coat;
const L1=at(box(.22,.6,.24,legM),-.14,.3,0),L2=at(box(.22,.6,.24,legM),.14,.3,0);b.add(L1,L2);
const sh1=at(box(.26,.14,.34,o.shoe||M.bark),-.14,.07,.05),sh2=at(box(.26,.14,.34,o.shoe||M.bark),.14,.07,.05);L1.add(sh1);L2.add(sh2);sh1.position.set(0,-.27,.05);sh2.position.set(0,-.27,.05);
const body=at(new T3.Mesh(new T3.CylinderGeometry(.3,.38,.75,6),bodyM),0,.95,0);b.add(body);
if(o.apron){const a=at(box(.5,.55,.06,o.apron),0,.9,.33);b.add(a)}
if(o.belt){b.add(at(box(.66,.1,.66,o.belt),0,.72,0))}
const A1=new T3.Group(),A2=new T3.Group();at(A1,-.42,1.25,0);at(A2,.42,1.25,0);const armM=o.arm||bodyM;
A1.add(at(box(.18,.55,.18,armM),0,-.27,0));A2.add(at(box(.18,.55,.18,armM),0,-.27,0));A1.add(at(new T3.Mesh(new T3.IcosahedronGeometry(.11,0),M.skin),0,-.6,0));A2.add(at(new T3.Mesh(new T3.IcosahedronGeometry(.11,0),M.skin),0,-.6,0));b.add(A1,A2);
const H=new T3.Group();at(H,0,1.72,0);b.add(H);
H.add(new T3.Mesh(new T3.IcosahedronGeometry(.42,1),o.skinM||M.skin));
const e1=at(box(.07,.13,.02,o.angry?M.eyeR:M.eye),-.14,0,.4),e2=at(box(.07,.13,.02,o.angry?M.eyeR:M.eye),.14,0,.4);H.add(e1,e2);
if(o.hairM){const hr=at(new T3.Mesh(new T3.IcosahedronGeometry(.45,1),o.hairM),0,.12,-.06);hr.scale.set(1,.8,1);H.add(hr);if(o.long){const t=at(box(.5,.7,.2,o.hairM),0,-.35,-.3);H.add(t)}}
if(o.beard){const bd=at(new T3.Mesh(new T3.ConeGeometry(.3,.55,5),o.beard),0,-.38,.18);bd.rotation.x=Math.PI;H.add(bd)}
if(o.kasa){const k=at(new T3.Mesh(new T3.ConeGeometry(.95,.42,10),M.straw),0,.42,0);H.add(k);H.add(at(new T3.Mesh(new T3.CylinderGeometry(.05,.05,.05,6),M.bark),0,.65,0))}
if(o.cap){const k=at(new T3.Mesh(new T3.CylinderGeometry(.42,.44,.25,8),o.cap),0,.3,0);H.add(k);H.add(at(box(.5,.05,.3,o.cap),0,.2,.38))}
if(o.helm){const k=at(new T3.Mesh(new T3.SphereGeometry(.47,8,4,0,Math.PI*2,0,Math.PI/2),o.helm),0,.04,0);H.add(k);H.add(at(box(.08,.3,.4,M.red),0,.5,0))}
if(o.band){H.add(at(box(.9,.1,.9,o.band),0,.18,0))}
if(o.ears){const a=at(new T3.Mesh(new T3.ConeGeometry(.12,.4,4),o.skinM),-.45,.05,0);a.rotation.z=1.2;const c=a.clone();c.position.x=.45;c.rotation.z=-1.2;H.add(a,c)}
let scarf=null;if(o.scarf){scarf=new T3.Group();at(scarf,0,1.45,-.1);for(let i=0;i<5;i++){const s=at(box(.22,.12,.1,o.scarf),-.2-i*.2,0,0);scarf.add(s)}b.add(scarf)}
shadowOn(g);return{g,b,L1,L2,A1,A2,H,scarf}}

/* ── 몬스터 ── */
function slimeM(m){const g=new T3.Group();const s=at(new T3.Mesh(new T3.IcosahedronGeometry(.55,1),m),0,.45,0);s.scale.set(1.15,.8,1);g.add(s);g.add(at(box(.08,.16,.02,M.eye),-.18,.5,.5),at(box(.08,.16,.02,M.eye),.18,.5,.5));shadowOn(g);g.userData.body=s;return g}

/* ── 세계 만들기 ── */
function buildWorld(scene){
scene.background=C('#9fd8f6');scene.fog=new T3.Fog('#bfe6fa',30,95);
const hemi=new T3.HemisphereLight('#ffffff','#5a8a4a',.75);scene.add(hemi);
const sun=new T3.DirectionalLight('#fff4dc',.85);sun.position.set(-12,22,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-30;sc.right=30;sc.top=20;sc.bottom=-10;sc.near=1;sc.far=80;scene.add(sun);scene.add(sun.target);
/* 땅 */
const ground=at(box(140,4,14,M.grass),10,-2,-1);ground.receiveShadow=true;scene.add(ground);
const face=at(box(140,3.6,.4,M.dirt),10,-2.2,6.1);scene.add(face);for(let x=-58;x<80;x+=3){scene.add(at(box(2.6,.2,.42,M.dirt2),x+(x%2),-1.2-(Math.abs(x)%3)*.6,6.15))}
const path=at(box(140,.04,1.4,M.path),10,.02,.2);path.receiveShadow=true;scene.add(path);
/* 언덕 받침(플랫폼) */
[[14,2.2,4,1],[27,3.2,5,1.4],[34,1.4,3,1]].forEach(([x,h,w])=>{const p=at(box(w,h,3,M.grass),x,h/2,-1.2);p.castShadow=p.receiveShadow=true;scene.add(p);const f=at(box(w,h-.25,.2,M.dirt),x,(h-.25)/2,.31);scene.add(f)});
/* 산·언덕 */
for(let i=0;i<14;i++){const x=-55+i*10+((i*37)%7),h=10+((i*53)%9),m=at(new T3.Mesh(new T3.ConeGeometry(7+(i%3)*2,h,5),i%2?M.mtn:M.mtn2),x,h/2-1,-45-(i%3)*4);m.rotation.y=i;scene.add(m);if(h>14){const s=at(new T3.Mesh(new T3.ConeGeometry(2.2,3,5),M.snow),x,h-1.8,-45-(i%3)*4);s.rotation.y=i;scene.add(s)}}
for(let i=0;i<18;i++){const x=-58+i*8,r=5+(i%4),h=at(new T3.Mesh(new T3.SphereGeometry(r,7,4,0,Math.PI*2,0,Math.PI/2),i%2?M.hill:M.hill2),x,-1,-22-(i%3)*2);h.scale.y=.55;scene.add(h)}
/* 나무 */
const tree=(x,z,s=1,k=0)=>{const t=new T3.Group();t.add(at(new T3.Mesh(new T3.CylinderGeometry(.18,.26,1.6,5),M.bark),0,.8,0));const l=[M.leaf,M.leaf2,M.leaf3][k%3];const c1=at(new T3.Mesh(new T3.IcosahedronGeometry(1.1,0),l),0,2.2,0),c2=at(new T3.Mesh(new T3.IcosahedronGeometry(.8,0),l),.5,2.9,.1),c3=at(new T3.Mesh(new T3.IcosahedronGeometry(.7,0),l),-.5,2.6,-.2);t.add(c1,c2,c3);t.scale.setScalar(s);at(t,x,0,z);t.rotation.y=x;shadowOn(t);scene.add(t);return t};
[[-52,-4,1.3],[-46,-5,1],[-12,-4,1.2],[-8,-5.5,1.5],[-2,-4.5,1.1],[6,-5,1.3],[18,-5,1.6],[23,-4.2,1.1],[31,-5.5,1.4],[40,-4.5,1.2],[46,-5,1.5],[54,-4.8,1.3],[-30,-6,1.2],[-20,-5.5,1]].forEach(([x,z,s],i)=>tree(x,z,s,i));
[[2,2.6,.9],[21,2.8,1],[44,2.7,.9]].forEach(([x,z,s],i)=>tree(x,z,s,i+1));
/* 풀포기·꽃·바위 */
const tuftG=new T3.ConeGeometry(.12,.4,3);for(let i=0;i<220;i++){const x=-58+((i*73)%136),z=-1.8+((i*29)%70)/10;if(Math.abs(z-.2)<.8)continue;const m=at(new T3.Mesh(tuftG,i%3?M.grass2:M.leaf2),x,.2,z);scene.add(m)}
const flG=new T3.IcosahedronGeometry(.09,0);const flM=['#ffffff','#ffe066','#ff8fb4','#b7a6ff'].map(c=>new T3.MeshBasicMaterial({color:c}));for(let i=0;i<90;i++){scene.add(at(new T3.Mesh(flG,flM[i%4]),-58+((i*97)%136),.12,-2+((i*41)%74)/10))}
[[-4,1.2],[12,1.6],[38,1.4]].forEach(([x,z])=>{const r=at(new T3.Mesh(new T3.DodecahedronGeometry(.45,0),M.stone),x,.25,z);r.castShadow=true;scene.add(r)});
/* 마을 */
const house=(x,z,w,roofM,h=2.4)=>{const g=new T3.Group();g.add(at(box(w,h,2.6,M.wall),0,h/2,0));for(const bx of [-w/2+.1,w/2-.1])g.add(at(box(.18,h,2.62,M.beam),bx,h/2,0));g.add(at(box(w,.16,2.62,M.beam),0,h*.55,0));
const roof=at(new T3.Mesh(new T3.CylinderGeometry(1.75,1.75,w+.6,3,1),roofM),0,h+.8,0);roof.rotation.z=Math.PI/2;roof.rotation.x=Math.PI/6*0;roof.scale.set(1,1,1);roof.rotation.set(0,0,Math.PI/2);roof.rotation.y=0;g.add(roof);
g.add(at(box(.7,1.2,.1,M.beam),0,.6,1.32),at(box(.6,.45,.08,new T3.MeshBasicMaterial({color:'#bfe8ff'})),-w/2+.8,1.5,1.32),at(box(.6,.45,.08,new T3.MeshBasicMaterial({color:'#bfe8ff'})),w/2-.8,1.5,1.32));
at(g,x,0,z);shadowOn(g);scene.add(g);return g};
house(-50,-2.6,4,M.roofR);house(-43,-2.8,3.4,M.roofB,2.2);house(-33,-3,6,M.roofO,2.8);house(-24,-2.6,3.6,M.roofR,2.2);
/* 우물·노점·울타리·가로등 */
const well=new T3.Group();well.add(at(new T3.Mesh(new T3.CylinderGeometry(.8,.85,.8,8),M.stone),0,.4,0),at(new T3.Mesh(new T3.CylinderGeometry(.6,.6,.05,8),new T3.MeshBasicMaterial({color:'#3a86d0'})),0,.78,0),at(box(.12,1.6,.12,M.bark),-.7,1.1,0),at(box(.12,1.6,.12,M.bark),.7,1.1,0));const wr=at(new T3.Mesh(new T3.ConeGeometry(1.2,.7,4),M.roofR),0,2.2,0);wr.rotation.y=Math.PI/4;well.add(wr);at(well,-38,0,-.9);shadowOn(well);scene.add(well);
const stall=(x,c)=>{const g=new T3.Group();g.add(at(box(2.2,.8,1,M.bark),0,.4,0));[-1,1].forEach(s=>g.add(at(box(.1,1.8,.1,M.bark),s*1,.9,-.4)));for(let i=0;i<5;i++)g.add(at(box(.44,.08,1.3,i%2?M.white:c),-.88+i*.44,1.85,0));['#f0483c','#f6d35a','#62d46a','#5ab0f2'].forEach((cl,i)=>g.add(at(new T3.Mesh(new T3.IcosahedronGeometry(.13,0),new T3.MeshLambertMaterial({color:cl,flatShading:true})),-.7+i*.45,.92,.1)));at(g,x,0,-1.5);shadowOn(g);scene.add(g)};stall(-28,M.red);stall(-19,M.roofB);
for(let x=-56;x<-14;x+=1.2){if(x>-41&&x<-36)continue;scene.add(at(box(.12,.7,.12,M.bark),x,.35,1.5))}scene.add(at(box(15,.08,.06,M.bark),-48.5,.55,1.5),at(box(22,.08,.06,M.bark),-25,.55,1.5));
const lamp=x=>{const g=new T3.Group();g.add(at(box(.1,2.2,.1,M.dark),0,1.1,0),at(box(.32,.32,.32,M.glow),0,2.3,0));at(g,x,0,.9);shadowOn(g);scene.add(g)};[-46,-36,-26,-16].forEach(lamp);
/* 마을 입구 아치 */
const arch=new T3.Group();arch.add(at(box(.3,3.4,.3,M.bark),-1.4,1.7,0),at(box(.3,3.4,.3,M.bark),1.4,1.7,0),at(box(3.4,.5,.4,M.beam),0,3.3,0));at(arch,-12,0,.2);shadowOn(arch);scene.add(arch);
/* 갈고리 고리(사슬 낫을 거는 곳) */
const anchors=[];const anchor=(x,y)=>{const g=new T3.Group();g.add(at(box(.25,y,.25,M.bark),0,y/2,-.6));const arm=at(box(1.4,.2,.2,M.beam),.5,y,-.6);g.add(arm);const r=at(new T3.Mesh(new T3.TorusGeometry(.32,.07,6,12),M.ring),1.1,y-.35,-.4);g.add(r);at(g,x-1.1,0,0);shadowOn(g);scene.add(g);anchors.push({x,y:y-.35,ring:r});return r};
anchor(8,7.8);anchor(30,8.6);
/* 구름 */
const clouds=[];for(let i=0;i<9;i++){const g=new T3.Group();for(let k=0;k<3;k++)g.add(at(new T3.Mesh(new T3.IcosahedronGeometry(1.2+k*.3,0),M.cloud),k*1.4,(k%2)*.4,0));at(g,-60+i*16,13+(i%3)*2,-28);scene.add(g);clouds.push(g)}
return{anchors,clouds,sun}}

/* ── 장면 하나 ── */
function makeScene(cv,mode){const W=cv.clientWidth||960,H=cv.clientHeight||540;
const r=new T3.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});r.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T3.PCFShadowMap;r.outputEncoding=T3.sRGBEncoding;
const scene=new T3.Scene(),world=buildWorld(scene);
const cam=new T3.PerspectiveCamera(30,W/H,.5,200);
const hero=person({hairM:M.hair,long:1,kasa:1,scarf:M.red,belt:M.red,body:M.coat,legs:M.coat2,shoe:M.straw});scene.add(hero.g);
/* 칼과 사슬 낫 */
const sword=new T3.Group();sword.add(at(box(.07,.9,.03,M.steel),0,.45,0),at(box(.22,.05,.08,M.gold),0,0,0),at(box(.07,.22,.07,M.red),0,-.12,0));at(sword,0,-.62,.1);sword.rotation.x=Math.PI/2.2;hero.A2.add(sword);
const links=[];const linkG=new T3.BoxGeometry(.14,.06,.06),linkM=mat('#8a94a8');for(let i=0;i<28;i++){const l=new T3.Mesh(linkG,linkM);l.visible=false;scene.add(l);links.push(l)}
const sickle=new T3.Group();sickle.add(at(box(.08,.4,.08,M.bark),0,0,0));const blade=at(new T3.Mesh(new T3.TorusGeometry(.3,.05,4,8,Math.PI),M.steel),-.15,.2,0);sickle.add(blade);sickle.visible=false;scene.add(sickle);
/* 베기 궤적 */
const slashes=[0,1,2].map(()=>{const m=new T3.Mesh(new T3.RingGeometry(.9,1.25,20,1,0,Math.PI*1.1),M.slash.clone());m.visible=false;scene.add(m);return m});
/* 몬스터·NPC */
const mons=[],npcs=[];
if(mode==='field'){[[17.5,'gob'],[23,'s'],[25,'sb'],[36,'s'],[40,'gob']].forEach(([x,k],i)=>{let g;if(k==='gob'){const p=person({skinM:M.gob,ears:1,angry:1,hairM:M.dark,body:M.gobC,arm:M.gob,legs:M.gobC});p.g.scale.setScalar(.8);g=p.g;const club=at(box(.18,.8,.18,M.bark),0,-.7,.1);p.A2.add(club)}else g=slimeM(k==='sb'?M.slimeB:M.slime);at(g,x,0,.2);g.rotation.y=-.5;scene.add(g);mons.push({g,x0:x,k,i})})}
if(mode==='town'){[[-31,{hairM:M.white,beard:M.white,body:mat('#4f9a5a'),legs:mat('#4f9a5a')},'이장','!'],[-28,{cap:M.red,hairM:M.bark,body:M.red,apron:mat('#f6ecd6')},'상점 주인','G'],[-20,{band:M.red,beard:mat('#8a4a26'),body:mat('#4a4458'),arm:M.skin,apron:M.beam},'대장장이','H'],[-13,{helm:M.steel,body:mat('#2f6fc8'),legs:mat('#3a3f52')},'경비병',''],[-41,{hairM:mat('#ff8fb4'),body:M.white,legs:mat('#5a7ad8')},'주민','']].forEach(([x,o,name,ic])=>{const p=person(o);at(p.g,x,0,-.4);p.g.rotation.y=.35;scene.add(p.g);npcs.push({p,x,name,ic});
const lc=document.createElement('canvas');lc.width=256;lc.height=64;const lx=lc.getContext('2d');lx.font='28px Galmuri11, sans-serif';lx.textAlign='center';lx.lineWidth=6;lx.strokeStyle='#1a1424';lx.strokeText(name,128,40);lx.fillStyle=ic==='!'?'#ffe066':'#ffffff';lx.fillText(name,128,40);
const sp=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(lc),depthTest:false}));sp.scale.set(2.4,.6,1);at(sp,x,2.95,-.4);scene.add(sp);
if(ic){const ib=new T3.Mesh(new T3.OctahedronGeometry(.2,0),new T3.MeshBasicMaterial({color:ic==='!'?'#ffd23a':ic==='G'?'#ffe58a':'#cfd6e2'}));at(ib,x,3.45,-.4);scene.add(ib);npcs[npcs.length-1].ib=ib}})}
/* 타격 파편 */
const bits=[];const bitG=new T3.TetrahedronGeometry(.09,0);for(let i=0;i<40;i++){const b=new T3.Mesh(bitG,i%3?M.red:M.white);b.visible=false;scene.add(b);bits.push({m:b,v:new T3.Vector3(),life:0})}
const burst=(p,col)=>{let n=0;for(const b of bits){if(b.life>0)continue;b.m.visible=true;b.m.position.copy(p);b.v.set((Math.random()-.3)*6,Math.random()*5+1,(Math.random()-.5)*2);b.life=.6;if(++n>12)break}};

/* 움직임 시간표(6초 반복) */
const A1=world.anchors[0];const P0=new T3.Vector3(3.4,1,0),Ax=A1.x,Ay=A1.y,L=Math.hypot(P0.x-Ax,P0.y-Ay),th0=Math.atan2(P0.x-Ax,-(P0.y-Ay)),th1=1.05;
const ease=q=>q<.5?2*q*q:1-((-2*q+2)**2)/2;
function heroPose(t){/* 위치, 사슬 끝, 상태 */
if(t<1){return{x:-2+5*t,y:0,st:'run'}}
if(t<1.25){const q=(t-1)/.25;return{x:3+.4*q,y:q*1,st:'throw',chain:q,tx:Ax,ty:Ay}}
if(t<2.6){const q=ease((t-1.25)/1.35),th=th0+(th1-th0)*q;return{x:Ax+L*Math.sin(th),y:Ay-L*Math.cos(th),st:'swing',chain:1,tx:Ax,ty:Ay}}
const rx=Ax+L*Math.sin(th1),ry=Ay-L*Math.cos(th1);
if(t<3.05){const q=(t-2.6)/.45;return{x:rx+3.2*q,y:ry+1.6*q-2.2*q*q,st:'air'}}
const ax=rx+3.2,ay=ry+1.6-2.2;
if(t<3.22){const q=(t-3.05)/.17;return{x:ax,y:ay,st:'throw',chain:q,tx:17.5,ty:1.1}}
if(t<3.55){const q=ease((t-3.22)/.33);return{x:ax+(16.4-ax)*q,y:ay+(.2-ay)*q,st:'pull',chain:1-q*.95,tx:17.5,ty:1.1}}
if(t<3.75)return{x:16.4+(t-3.55)*2,y:0,st:'slash1'};
if(t<4.25){const q=ease((t-3.75)/.5);return{x:16.8+5*q,y:Math.sin(q*Math.PI)*1.2,st:'dash'}}
if(t<4.7)return{x:21.8,y:0,st:'slash2'};
return{x:21.8,y:0,st:'idle'}}
const mk=document.querySelector('[data-hud-hit]');
let last=0,on=true,t0=performance.now();
const io=new IntersectionObserver(es=>es.forEach(e=>on=e.isIntersecting));io.observe(cv);
const ro=new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()});ro.observe(cv);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(now){if(!still)requestAnimationFrame(frame);if(!on&&!still)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const T=((now-t0)/1000)%6;
world.clouds.forEach((c,i)=>{c.position.x+=dt*.4;if(c.position.x>80)c.position.x=-70});
let hx,hy;
if(mode==='field'){const P=heroPose(T);hx=P.x;hy=P.y;hero.g.position.set(hx,hy,.2);hero.g.rotation.y=.55;
const run=P.st==='run'||P.st==='dash',sw=Math.sin(now/70);hero.L1.rotation.x=run?sw*.8:P.st==='swing'||P.st==='air'?-.5:0;hero.L2.rotation.x=run?-sw*.8:P.st==='swing'||P.st==='air'?.6:0;
hero.A1.rotation.z=P.chain?-2.4:run?.2:.1;hero.A1.rotation.x=run?-sw*.6:0;
const sl=P.st==='slash1'||P.st==='slash2';hero.A2.rotation.z=sl?-1.8+((T*14)%3):P.st==='pull'?-1.2:.3;hero.b.rotation.z=P.st==='swing'?-.25*Math.sin((T-1.25)*3):P.st==='pull'?-.4:0;
if(hero.scarf)hero.scarf.children.forEach((s,i)=>{s.position.y=Math.sin(now/90+i)*.06*(i+1)+(P.st==='swing'||P.st==='pull'?.1*i:0)});
/* 사슬 */
const hand=new T3.Vector3(hx-.42,hy+1.0,.2);if(P.chain){const tx=P.tx,ty=P.ty,q=P.chain;const ex=hand.x+(tx-hand.x)*q,ey=hand.y+(ty-hand.y)*q;links.forEach((l,i)=>{const s=i/(links.length-1);if(s>1){l.visible=false;return}l.visible=true;l.position.set(hand.x+(ex-hand.x)*s,hand.y+(ey-hand.y)*s-Math.sin(s*Math.PI)*(P.st==='throw'?.3:.05),.2);l.rotation.z=Math.atan2(ey-hand.y,ex-hand.x)+(i%2)*Math.PI/2});sickle.visible=true;sickle.position.set(ex,ey,.25);sickle.rotation.z=now/60}else{links.forEach(l=>l.visible=false);sickle.visible=false}
/* 고리 빛 */
world.anchors.forEach(a=>{const s=1+Math.sin(now/200)*.12;a.ring.scale.setScalar(s)});
/* 베기 궤적 */
const sl1=T>3.55&&T<3.8,sl2=T>4.25&&T<4.7;[[sl1,16.9,.9,.6],[sl2,22.3,.9,-.4],[sl2&&T>4.45,22.4,1.1,2.4]].forEach(([v,x,y,rot],i)=>{const s=slashes[i];s.visible=!!v;if(v){s.position.set(x,y,.5);s.rotation.z=rot+(T*6);s.material.opacity=.95}});
/* 몬스터 */
mons.forEach(m=>{const hitT=m.k==='gob'&&m.x0<20?3.58:m.x0<24?4.3:m.x0<26?4.5:99;const d=T-hitT;if(m.k!=='gob'){const ph=(now/420+m.i)%1;m.g.userData&&(m.g.children[0].scale.y=.8-Math.max(0,Math.sin(ph*Math.PI*2))*-.12);m.g.position.y=Math.max(0,Math.sin(ph*Math.PI*2))*.35}
if(d>0&&d<1.6){m.g.position.x=m.x0+Math.min(1,d*3)*2.6;m.g.position.y=Math.max(0,Math.sin(Math.min(1,d*2.5)*Math.PI)*1.4);m.g.rotation.z=-d*6;m.g.visible=d<1.2;if(d<.03)burst(new T3.Vector3(m.x0,1,.4))}else{m.g.position.x=m.x0;m.g.rotation.z=0;m.g.visible=true}});
if(mk){const n=T<3.55?0:T<4.3?1:T<4.5?3:T<5.8?5:0;mk.textContent=n?n+' HIT':'';mk.style.opacity=n?1:0}
cam.position.set(hx+3,hy*.7+4.6,24);cam.lookAt(hx+3,hy*.7+2.6,0)}
else{const x=-44+((T/6))*30;hero.g.position.set(x,0,.25);hero.g.rotation.y=.55;const sw=Math.sin(now/110);hero.L1.rotation.x=sw*.55;hero.L2.rotation.x=-sw*.55;hero.A1.rotation.x=-sw*.4;hero.A2.rotation.x=sw*.4;if(hero.scarf)hero.scarf.children.forEach((s,i)=>s.position.y=Math.sin(now/120+i)*.05*(i+1));
npcs.forEach((n,i)=>{n.p.b.position.y=Math.abs(Math.sin(now/500+i))*.04;if(n.ib){n.ib.position.y=3.45+Math.sin(now/260+i)*.08;n.ib.rotation.y=now/400}});
const cx=Math.max(-46,Math.min(-18,x+4));cam.position.set(cx,5.2,22);cam.lookAt(cx,2.2,0)}
bits.forEach(b=>{if(b.life<=0)return;b.life-=dt;b.v.y-=12*dt;b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=dt*10;if(b.life<=0)b.m.visible=false});
r.render(scene,cam)}
requestAnimationFrame(frame)}

const go=()=>document.querySelectorAll('canvas[data-3d]').forEach(cv=>{try{makeScene(cv,cv.dataset['3d'])}catch(e){cv.insertAdjacentHTML('afterend','<p style="position:absolute;inset:auto 0 40% 0;text-align:center;color:#fff">3D를 켤 수 없는 브라우저예요</p>')}});
(document.fonts&&document.fonts.load?document.fonts.load('28px Galmuri11').then(go,go):go());
}
