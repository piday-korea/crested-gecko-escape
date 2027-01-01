// Open world for 크레의 대탈출: apartment interior, a climbable night city, districts, port, voyage and island.
import { kit, critters } from './chapters.js';

/* ---------- living room (adapted from chapter 2; opens west to the hallway and south to the balcony) ---------- */
export function home(A){
 const {THREE,V,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt}=K;
 const floor=A.addBox(-25,-1,-20,25,0,20,null);A.plane(50,40,A.floorMat,[0,0,0],[-Math.PI/2,0,0]);
 const wall=T.concrete('#6a7184',12);
 box(-26,0,-21,26,20,-20,wall,{cast:false});
 box(-26,0,20,-6,20,21,wall,{cast:false});box(6,0,20,26,20,21,wall,{cast:false});box(-6,14,20,6,20,21,wall,{cast:false});
 box(-26,0,-20,-25,20,-4,wall,{cast:false});box(-26,0,4,-25,20,20,wall,{cast:false});box(-26,14,-4,-25,20,4,wall,{cast:false});
 box(25,0,-20,26,20,20,wall,{cast:false});
 box(-26,20,-21,26,21,21,T.plain(0x2a2c36),{cast:false});
 const glass=new THREE.MeshPhysicalMaterial({color:0xbfd8ff,transparent:true,opacity:.12,roughness:.05,envMap:A.envTex,envMapIntensity:.3});
 box(-6,0,20.2,1,14,20.4,glass,{noClimb:true,cast:false});box(3.5,0,20.6,6,14,20.8,glass,{noClimb:true,cast:false});
 deco(-6.3,14,20,6.3,14.4,21.1,T.plain(0xdedad2));
 const fab=T.plain(0x3f5a62,{map:A.fabricMap});
 box(-12,0,10,4,2.6,17,fab);box(-12,2.6,10,4,3.6,16,fab,{cp:true});box(-12,2.6,16,4,8,18,fab,{cp:true});box(-13.2,0,10,-12,5,18,fab,{cp:true});box(4,0,10,5.2,5,18,fab,{cp:true});
 {const r=new THREE.Mesh(new THREE.PlaneGeometry(26,18),A.rugMat);r.rotation.x=-Math.PI/2;r.position.set(-3,.02,2);r.receiveShadow=true;A.WG.add(r);}
 box(-6,3.2,-1,2,3.6,4,A.walnut,{cp:true});for(const [x,z] of [[-6,-1],[1.5,-1],[-6,3.5],[1.5,3.5]])box(x,0,z,x+.5,3.2,z+.5,A.walnutDark);
 box(-9,0,-19.5,9,4,-15,A.walnutDark,{cp:true});box(-1,4,-18.5,1,4.6,-17,T.plain(0x111111));box(-7,4.6,-18.2,7,12,-17.6,T.plain(0x0a0a0c,{roughness:.3}),{cp:true});
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(13.6,7.1),new THREE.MeshBasicMaterial({color:0x4a7cff,toneMapped:false}));scr.position.set(0,8.3,-17.58);A.WG.add(scr);
 const tvL=pt(0x5a8cff,90,0,8,-14);
 box(17,0,-19.5,24,17,-15,A.walnut,{cp:true});const bc=[0x7d2633,0x274d6e,0xb38a2e,0x3f6a45,0xd9d2c2];for(let s=0;s<4;s++){deco(17.2,4+s*4,-19.4,23.8,4.3+s*4,-15.2,A.walnutDark);let x=17.4;while(x<23.2){const w=.4+A.rnd()*.5,h=2+A.rnd()*1.4;deco(x,4.3+s*4,-19,x+w,4.3+s*4+h,-15.6,T.plain(bc[(A.rnd()*5)|0]));x+=w+.05;}}
 box(18,0,-9,25,7,1,A.walnut,{cp:true});
 box(-22,0,12,-20,.4,14,T.plain(0x222222,{metalness:.6,roughness:.3}));box(-21.15,.4,12.85,-20.85,14,13.15,T.plain(0x333333,{metalness:.7}));
 mesh(new THREE.CylinderGeometry(1.2,1.8,2.2,20,1,true),new THREE.MeshStandardMaterial({color:0xf0e0c0,side:THREE.DoubleSide,emissive:0x664422}),-21,14.6,13);
 const lampL=pt(0xffb870,70,-21,13.5,13);
 pt(0x8090c8,40,0,18,0);
 box(-23,0,-19,-19,4,-15,T.plain(0xb8693e),{cp:true});for(let i=0;i<8;i++){const l=new THREE.Mesh(A.leafGeo,A.leafMats[i%3]);l.scale.setScalar(3+A.rnd());const a=i/8*6.28;l.position.set(-21+Math.cos(a)*.8,4+A.rnd()*3,-17+Math.sin(a)*.8);l.rotation.set(-.9-A.rnd()*.4,a+Math.PI/2,0,'YXZ');A.WG.add(l);}
 A.patrol({model:C.cat(0x9a8a78,0x4a3c30),pts:[[-16,0,-10],[12,0,-10],[12,0,6],[-16,0,6]],speed:3.4,r:2.3,yMax:2.2,msg:'고양이에게 잡혔어요! 바닥에서는 고양이를 조심하세요'});
 A.patrol({model:C.vacuum(),pts:[[-20,0,-13],[14,0,-13]],speed:2,r:1.9,yMax:1.2,pingpong:true,msg:'로봇청소기에 빨려 들어갔어요!'});
 return {name:'거실',floor,leaves:[[-4,8.5,17],[0,12.5,-17.9],[20.5,17.5,-17]],drops:[[-2,3.9,1.5],[21,7.4,-4]],foods:[{p:[-8,3.9,12],msg:'집사가 흘린 과일 조각! 기력이 가득 찼어요'}],
  anim(dt,t){tvL.intensity=70+Math.sin(t*7)*15+Math.sin(t*13)*10;scr.material.color.setHSL(.6+Math.sin(t*.7)*.05,.6,.35+Math.sin(t*5)*.05).multiplyScalar(1.6);},
  map:[[-13.2,10,5.2,18,'#3f5a62'],[-6,-1,2,4,'#7a5238'],[-9,-19.5,9,-15,'#4a3428'],[17,-19.5,24,-15,'#7a5238'],[18,-9,25,1,'#7a5238']]};
}

/* ---------- apartment facade, balconies and front yard (adapted from chapter 3) ---------- */
export function facade(A){
 const {THREE,V,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt}=K;
 const fc=T.concrete('#b3aca0',10),rail=T.plain(0xdedbd2),acm=T.plain(0xe8e6e0,{roughness:.5});
 // building shell: x -110..45, z -76..0, height 100 (living room and the terrarium room live inside at y 48)
 box(-110,0,-76,45,47,-1,null);
 box(-110,0,-1,-26,100,0,fc,{cast:false});box(26,0,-1,45,100,0,fc,{cast:false});box(-26,0,-1,26,48,0,fc,{cast:false});box(-26,69,-1,26,100,0,fc,{cast:false});
 box(-111,0,-77,-110,100,0,fc,{cast:false});box(45,0,-77,46,100,0,fc,{cast:false});
 box(-110,0,-77,-79,100,-76,fc,{cast:false});box(-59,0,-77,45,100,-76,fc,{cast:false});box(-79,0,-77,-59,68,-76,fc,{cast:false});box(-79,86,-77,-59,100,-76,fc,{cast:false});
 box(-111,100,-77,46,101,0,T.concrete('#8a857a',10),{cp:true});
 for(const [x,z] of [[-90,-50],[-20,-30],[20,-60]]){box(x,101,z,x+8,107,z+8,T.plain(0x9aa4aa,{metalness:.4}),{cp:true});}
 deco(0,101,-10,.6,130,-9.4,T.plain(0x777777,{metalness:.7}));mesh(new THREE.SphereGeometry(.6,8,6),K.T.glow(0xff2a2a,3),.3,130.5,-9.7,{cast:false});
 const winM=new THREE.MeshStandardMaterial({color:0x0a0c14,roughness:.2});const winL=new THREE.MeshStandardMaterial({color:0x0a0c14,emissive:0xffc27a,emissiveIntensity:.7,roughness:.2});
 for(let y=4;y<98;y+=16)for(let x=-104;x<40;x+=12){if(x>-30&&x<30&&y>40&&y<72)continue;deco(x,y,-.05,x+6,y+8,.06,A.rnd()<.35?winL:winM,{cast:false});}
 // the balcony in front of the living room
 box(-10,47,0,10,48,6,fc,{cp:true});box(-10,44,5.6,10,51,6,rail);box(-10,48,0,-9.6,51,6,rail);box(9.6,48,0,10,51,6,rail);
 deco(-8.5,48,1,-6.5,50.5,3,T.plain(0x8a5a3a));pt(0xffb46a,40,0,54,3);
 const ac=(x0,y0,x1,y1,z1)=>{box(x0,y0,0,x1,y1,z1,acm,{cp:true,round:.2});const gr=new THREE.Mesh(new THREE.CircleGeometry((y1-y0)*.38,24),T.plain(0x333333));gr.position.set((x0+x1)/2-2,(y0+y1)/2,z1+.01);A.WG.add(gr);};
 ac(-9,33,9,38,8);ac(-9,9,9,14,12);
 box(-10,23,0,10,24,10,fc,{cp:true});box(-10,20,9.6,10,27,10,rail);box(-10,24,0,-9.6,27,10,rail);box(9.6,24,0,10,27,10,rail);pt(0xffd8a0,30,0,30,5);
 // more balconies and AC units across the facade for free climbing
 for(const bx of[-96,-70,-44,20]){for(const by of[24,48,72]){box(bx,by-1,0,bx+14,by,5,fc,{cp:true});box(bx,by-3,4.6,bx+14,by+2.5,5,rail);}
  for(const by of[12,36,60,84])ac(bx+2,by,bx+10,by+4,5);}
 box(12,0,0,13,100,1,T.plain(0x8a8f96,{metalness:.5,roughness:.4}));for(let y=6;y<100;y+=10)deco(11.8,y,0,13.2,y+.4,1.2,T.plain(0x555a60,{metalness:.6}));
 box(-60,0,0,-59,100,1,T.plain(0x8a8f96,{metalness:.5,roughness:.4}));
 // front yard
 box(-30,0,16,-14,1.2,22,T.concrete('#5a5852',6),{cp:true});deco(-24,1.2,17,-18,1.25,21,T.plain(0x1a1a1a,{metalness:.6}),{cast:false});
 for(let i=0;i<6;i++){const l=new THREE.Mesh(A.leafGeo,A.leafMats[i%3]);l.scale.setScalar(2.5);l.position.set(-29+i*2.2,1.2,19+A.rnd()*2);l.rotation.set(-1.1,A.rnd()*6,0,'YXZ');A.WG.add(l);}
 deco(-6,0,0,6,14,.3,T.plain(0x2a2e36,{metalness:.5}));K.label('크레 아파트','#ffd9a0',16,0,17,.4,0);
 A.patrol({model:C.bird(0x8a909a),pts:[[-7,24,6],[7,24,6]],speed:1.8,r:1.5,yMax:2,pingpong:true,msg:'비둘기한테 쪼였어요!'});
 A.patrol({model:C.bird(0x6a7078),pts:[[-34,0,12],[-4,0,12]],speed:2.2,r:1.5,yMax:2,pingpong:true,phase:4,msg:'비둘기한테 쪼였어요!'});
 return {name:'크레 아파트',leaves:[[7,38.5,6],[-8,24.5,2],[-6,14.5,10],[-89,72.6,3],[-40,101.6,-40]],drops:[[0,48.4,3],[4,24.4,3],[-5,38.4,4],[-63,48.4,3]],
  pill(t){if(A.G.pos.z>16||A.G.pos.y<4)return null;const c=t%11;if(c>=8.5)return['돌풍! 벽에서 기력이 빠르게 줄어요','warn'];return[`다음 돌풍까지 ${Math.ceil(8.5-c)}초`,''];},
  update(dt,t){const G=A.G;if(G.pos.z>16||G.pos.y<4)return;if(t%11>=8.5){if(G.mode==='wall')G.stamina-=16*dt;else if(!G.grounded)G.vel.x-=6*dt;}},
  map:[[-110,-76,45,0,'#6a6660'],[-10,0,10,10,'#a8a090'],[-30,16,-14,22,'#4a6a3a']]};
}

/* ---------- procedural city (realistic pass) ---------- */
export const XR=[-480,-301,-122,57,236,415],ZR=[-348,-218,-88,42,172,302],RW=24;
const SHOPS=['편의점','카페','치킨','약국','분식','PC방','노래방','세탁소','꽃집','부동산','미용실','빵집','24시 마트','국밥','떡볶이','안경','문구','호프','족발','김밥'];
const SHOPCOL=['#38e0ff','#ffb02e','#ff3d9a','#7dff8a','#ffd24d','#b98aff','#ff6a4a','#ffffff'];
export function cityTex(A){
 const {THREE,cv,rnd}=A;
 const toNormal=(src,str)=>{const w=src.width,h=src.height,d0=src.getContext('2d').getImageData(0,0,w,h).data;const o=cv(w,h),og=o.getContext('2d'),od=og.createImageData(w,h),d=od.data;const H=(x,y)=>d0[(((y+h)%h)*w+((x+w)%w))*4]/255;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x-1,y)-H(x+1,y))*str,dy=(H(x,y-1)-H(x,y+1))*str,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;d[i]=(dx/l*.5+.5)*255;d[i+1]=(-dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255;}og.putImageData(od,0,0);return o;};
 const T=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;};
 const noise=(g,w,h,n,a,r0,r1,cols)=>{for(let i=0;i<n;i++){g.globalAlpha=a*(.3+rnd()*.7);g.fillStyle=cols[(rnd()*cols.length)|0];g.beginPath();g.arc(rnd()*w,rnd()*h,r0+rnd()*(r1-r0),0,7);g.fill();}g.globalAlpha=1;};
 // facade generator: one texture tile = 4 x 4 windows
 function facade(kind,wall,lit){
  const S=512,c=cv(S,S),g=c.getContext('2d'),e=cv(S,S),ge=e.getContext('2d'),h=cv(S,S),gh=h.getContext('2d'),r=cv(S,S),gr=r.getContext('2d');
  g.fillStyle=wall;g.fillRect(0,0,S,S);noise(g,S,S,5000,.08,.5,2.5,['#000','#fff']);g.filter='blur(8px)';noise(g,S,S,40,.06,20,60,['#000','#fff']);g.filter='none';
  ge.fillStyle='#000';ge.fillRect(0,0,S,S);gh.fillStyle='#808080';gh.fillRect(0,0,S,S);gr.fillStyle='#d8d8d8';gr.fillRect(0,0,S,S);
  const q=S/4;
  if(kind==='office'){g.fillStyle='#1a2a34';g.fillRect(0,0,S,S);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const on=rnd()<lit;const gg=g.createLinearGradient(0,j*q,0,j*q+q);gg.addColorStop(0,'#3a5a6a');gg.addColorStop(1,'#14222c');g.fillStyle=gg;g.fillRect(i*q+3,j*q+3,q-6,q-10);if(on){ge.fillStyle=rnd()<.5?'#e8f4ff':'#ffe2b0';ge.globalAlpha=.5+rnd()*.5;ge.fillRect(i*q+3,j*q+3,q-6,q-10);ge.globalAlpha=1;for(let k=0;k<3;k++){ge.fillStyle='rgba(0,0,0,.6)';ge.fillRect(i*q+8+rnd()*(q-30),j*q+q*.55,14+rnd()*20,q*.3);}}gr.fillStyle='#1a1a1a';gr.fillRect(i*q+3,j*q+3,q-6,q-10);}
   g.fillStyle='#8a949c';for(let i=0;i<=4;i++){g.fillRect(i*q-3,0,6,S);g.fillRect(0,i*q-5,S,10);}gh.fillStyle='#b0b0b0';for(let i=0;i<=4;i++){gh.fillRect(i*q-3,0,6,S);gh.fillRect(0,i*q-5,S,10);}}
  else{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*q+q*.18,y=j*q+q*.2,w=q*.64,hh=q*.55,on=rnd()<lit;
    gh.fillStyle='#3a3a3a';gh.fillRect(x-4,y-4,w+8,hh+8);gh.fillStyle='#202020';gh.fillRect(x,y,w,hh);
    g.fillStyle='#d8d4cc';g.fillRect(x-5,y-5,w+10,hh+10);g.fillStyle='#e8e4dc';g.fillRect(x-8,y+hh+4,w+16,6);
    const gl=g.createLinearGradient(x,y,x+w,y+hh);gl.addColorStop(0,'#2a3644');gl.addColorStop(.5,'#46586a');gl.addColorStop(1,'#1a222c');g.fillStyle=gl;g.fillRect(x,y,w,hh);
    g.fillStyle='#c8c4bc';g.fillRect(x+w/2-2,y,4,hh);gr.fillStyle='#202020';gr.fillRect(x,y,w,hh);
    if(on){const col=rnd()<.25?'#cfe8ff':rnd()<.5?'#ffd7a0':'#ffc070';ge.fillStyle=col;ge.globalAlpha=.55+rnd()*.45;ge.fillRect(x,y,w,hh);ge.globalAlpha=1;if(rnd()<.6){ge.fillStyle='rgba(0,0,0,.55)';ge.fillRect(x+(rnd()<.5?0:w*.55),y,w*.45,hh);}if(rnd()<.4){ge.fillStyle='rgba(0,0,0,.7)';ge.fillRect(x+w*.2,y+hh*.5,w*.25,hh*.5);}}
    if(kind==='apt'){g.fillStyle='#b8b4ac';g.fillRect(i*q+4,j*q+q*.78,q-8,4);for(let k=0;k<8;k++)g.fillRect(i*q+6+k*(q-12)/7,j*q+q*.78,2,q*.2);gh.fillStyle='#c0c0c0';gh.fillRect(i*q+4,j*q+q*.78,q-8,4);if(rnd()<.3){g.fillStyle='#e4e2dc';g.fillRect(x+w-20,y+hh+8,26,18);g.fillStyle='#777';g.beginPath();g.arc(x+w-7,y+hh+17,6,0,7);g.fill();}}
    if(kind==='brick'){}}
   if(kind==='brick'){const b=cv(S,S),gb=b.getContext('2d');gb.drawImage(c,0,0);g.fillStyle=wall;for(let yy=0;yy<S;yy+=10)for(let xx=-(yy%20);xx<S;xx+=22){g.globalAlpha=.25;g.fillStyle=rnd()<.5?'#5a2a1a':'#8a4a32';g.fillRect(xx,yy,20,8);}g.globalAlpha=1;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*q+q*.18,y=j*q+q*.2,w=q*.64,hh=q*.55;g.drawImage(b,x-8,y-8,w+16,hh+20,x-8,y-8,w+16,hh+20);}}
   // grime streaks under windows
   g.globalAlpha=.08;g.fillStyle='#000';for(let i=0;i<30;i++){const x=rnd()*S;g.fillRect(x,rnd()*S,2+rnd()*3,30+rnd()*80);}g.globalAlpha=1;}
  const m=new THREE.MeshStandardMaterial({map:T(c),emissive:0xffffff,emissiveMap:T(e),emissiveIntensity:1.1,normalMap:T(toNormal(h,3),false),roughnessMap:T(r,false),roughness:1,metalness:kind==='office'?.35:.05});m.userData.s=kind==='office'?16:14;m.userData.refl=true;return m;}
 function shop(){const S=256,c=cv(S,128),g=c.getContext('2d');g.fillStyle='#181a20';g.fillRect(0,0,S,128);const col=SHOPCOL[(rnd()*SHOPCOL.length)|0];
  const gg=g.createLinearGradient(0,20,0,128);gg.addColorStop(0,'#fff6e0');gg.addColorStop(1,'#d8c8a0');g.fillStyle=gg;g.fillRect(8,26,S-16,96);
  for(let i=0;i<10;i++){g.fillStyle=`hsl(${rnd()*360},50%,${30+rnd()*30}%)`;g.fillRect(14+rnd()*(S-40),50+rnd()*50,10+rnd()*20,10+rnd()*30);}
  g.fillStyle='#333';for(let i=1;i<4;i++)g.fillRect(i*S/4-2,26,4,96);g.fillStyle=col;g.fillRect(0,0,S,22);
  const t=T(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;const m=new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.45,roughness:.2,metalness:.1});m.userData.refl=true;return m;}
 function asphalt(){const S=1024,c=cv(S,S),g=c.getContext('2d'),r=cv(S,S),gr=r.getContext('2d'),h=cv(S,S),gh=h.getContext('2d');
  g.fillStyle='#2c2c30';g.fillRect(0,0,S,S);noise(g,S,S,90000,.3,.3,.9,['#000','#555','#777','#1a1a1a']);g.filter='blur(14px)';noise(g,S,S,60,.18,30,120,['#000','#3a3a40']);g.filter='none';
  gr.fillStyle='#e0e0e0';gr.fillRect(0,0,S,S);gr.filter='blur(18px)';for(let i=0;i<28;i++){gr.fillStyle=`rgba(20,20,20,${.5+rnd()*.5})`;gr.beginPath();gr.ellipse(rnd()*S,rnd()*S,30+rnd()*120,20+rnd()*60,rnd()*3,0,7);gr.fill();}gr.filter='none';
  gh.fillStyle='#808080';gh.fillRect(0,0,S,S);noise(gh,S,S,40000,.5,.5,1.5,['#fff','#000']);
  g.strokeStyle='rgba(10,10,10,.8)';g.lineWidth=1.5;for(let i=0;i<14;i++){g.beginPath();let x=rnd()*S,y=rnd()*S;g.moveTo(x,y);for(let k=0;k<12;k++){x+=(rnd()-.5)*40;y+=(rnd()-.5)*40;g.lineTo(x,y);}g.stroke();}
  const m=new THREE.MeshStandardMaterial({map:T(c),roughnessMap:T(r,false),roughness:1,normalMap:T(toNormal(h,.8),false),metalness:.1});m.userData.refl=true;return m;}
 function pavers(){const S=512,c=cv(S,S),g=c.getContext('2d'),h=cv(S,S),gh=h.getContext('2d');g.fillStyle='#3a3836';g.fillRect(0,0,S,S);gh.fillStyle='#000';gh.fillRect(0,0,S,S);
  for(let y=0;y<S;y+=32)for(let x=-(y/32%2)*32;x<S;x+=64){const v=90+rnd()*40;g.fillStyle=`rgb(${v},${v-4},${v-10})`;g.fillRect(x+2,y+2,60,28);gh.fillStyle='#fff';gh.fillRect(x+3,y+3,58,26);}
  noise(g,S,S,8000,.15,.4,1.4,['#000','#fff']);const m=new THREE.MeshStandardMaterial({map:T(c),normalMap:T(toNormal(h,2),false),roughness:.75});m.userData.s=8;return m;}
 function leafCard(){const S=256,c=cv(S,S),g=c.getContext('2d');for(let i=0;i<70;i++){const x=40+rnd()*176,y=40+rnd()*176,a=rnd()*6.28;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=`hsl(${95+rnd()*35},${45+rnd()*25}%,${18+rnd()*22}%)`;g.beginPath();g.ellipse(0,0,7+rnd()*5,16+rnd()*8,0,0,7);g.fill();g.restore();}const t=T(c);return new THREE.MeshStandardMaterial({map:t,alphaTest:.5,side:THREE.DoubleSide,roughness:.8});}
 return {facade,shop,asphalt,pavers,leafCard};
}
export function city(A,reserved){
 const {THREE,V,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh}=K;const rnd=A.rnd;const CT=cityTex(A);
 const X0=XR[0]-12,X1=XR[XR.length-1]+12,Z0=ZR[0]-12,Z1=ZR[ZR.length-1]+12,ZQ=425;
 const P=[140,155,82,132];
 const floor=A.addBox(X0,-1,Z0,P[0],0,ZQ,null);A.addBox(P[1],-1,Z0,X1,0,ZQ,null);A.addBox(P[0],-1,Z0,P[1],0,P[2],null);A.addBox(P[0],-1,P[3],P[1],0,ZQ,null);
 const asph=CT.asphalt();{const g=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,ZQ-Z0),asph);for(const t of [asph.map,asph.roughnessMap,asph.normalMap])t.repeat.set((X1-X0)/30,(ZQ-Z0)/30);g.rotation.x=-Math.PI/2;g.position.set((X0+X1)/2,-.01,(Z0+ZQ)/2);g.receiveShadow=true;A.WG.add(g);}
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshStandardMaterial({color:0x06121c,roughness:.08,metalness:.5}));sea.material.userData.refl=true;sea.rotation.x=-Math.PI/2;sea.position.set(0,-3,0);A.WG.add(sea);
 // lane markings and crosswalks
 const paint=new THREE.MeshStandardMaterial({color:0xd8d8d0,roughness:.6});const yel=new THREE.MeshStandardMaterial({color:0xd8b030,roughness:.6});
 const stripes=[];const addS=(x0,z0,x1,z1,m)=>stripes.push([x0,z0,x1,z1,m]);
 for(const x of XR){for(const z of ZR.concat([Z0-100]))for(let zz=z+14;zz<z+130-14;zz+=10)if(zz<Z1)addS(x-.15,zz,x+.15,zz+5,yel);}
 for(const z of ZR){for(const x of XR)for(let xx=x+14;xx<x+179-14;xx+=10)if(xx<X1)addS(xx,z-.15,xx+5,z+.15,yel);}
 for(const x of XR)for(const z of ZR){for(let k=-10;k<=10;k+=2.4){addS(x+k,z-13.5-4,x+k+1.2,z-13.5,paint);addS(x+k,z+13.5,x+k+1.2,z+17.5,paint);addS(x-17.5,z+k,x-13.5,z+k+1.2,paint);addS(x+13.5,z+k,x+17.5,z+k+1.2,paint);}}
 {const byM=new Map();for(const s of stripes){if(!byM.has(s[4]))byM.set(s[4],[]);byM.get(s[4]).push(s);}for(const [m,list] of byM){const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),m,list.length);const o=new THREE.Object3D();list.forEach((s,i)=>{o.position.set((s[0]+s[2])/2,.015,(s[1]+s[3])/2);o.scale.set(s[2]-s[0],1,s[3]-s[1]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.receiveShadow=true;A.WG.add(im);}}
 const kinds=[['apt','#b8b2a6',.35],['apt','#9a9ea4',.3],['office','#2a3a44',.5],['brick','#7a4a36',.35],['apt','#c8bca8',.3],['office','#1e2a30',.55],['brick','#5a4a44',.4],['apt','#a8a098',.28]];
 const fmats=kinds.map(k=>CT.facade(...k));
 const roofM=T.concrete('#4a4a4e',10),ledgeM=new THREE.MeshStandardMaterial({color:0xa8a49c,roughness:.7}),pav=CT.pavers(),curbM=new THREE.MeshStandardMaterial({color:0x8a8884,roughness:.8});
 const carCols=[0xb8bcc4,0x1a1a1e,0x8a1a1a,0x2a4a8a,0xe8e8e8,0x3a5a3a,0x4a4a50];
 const leaves=[],drops=[],map=[];
 const leafM=CT.leafCard();const cards=[];
 const sign=(x,y,z,ry,w)=>{const t=SHOPS[(rnd()*SHOPS.length)|0],col=SHOPCOL[(rnd()*SHOPCOL.length)|0];const s=A.neonSign(t,col,w);s.position.set(x,y,z);s.rotation.y=ry;A.WG.add(s);const l=new THREE.PointLight(new THREE.Color(col),40,26,2);l.position.set(x+Math.sin(ry)*3,y,z+Math.cos(ry)*3);A.WG.add(l);};
 const building=(x0,z0,x1,z1,h,faceRoad)=>{const m=fmats[(rnd()*fmats.length)|0];
  if(h>14&&faceRoad){box(x0,0,z0,x1,7,z1,T.concrete('#3a3a3e',8));box(x0,7,z0,x1,h,z1,m);const sm=CT.shop();const fz=faceRoad<0?z0:z1,dz=faceRoad<0?-1:1;
   const shopM=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0-2,6),sm);shopM.position.set((x0+x1)/2,3.2,fz+dz*.06);if(dz<0)shopM.rotation.y=Math.PI;A.WG.add(shopM);
   deco(x0,7,fz,x1,7.6,fz+dz*2.2,new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(rnd(),.5,.35),roughness:.6}));
   sign((x0+x1)/2,9.6,fz+dz*.3,dz<0?Math.PI:0,Math.min(14,(x1-x0)*.6));}
  else box(x0,0,z0,x1,h,z1,m);
  box(x0,h,z0,x1,h+.8,z1,roofM,{cp:true});deco(x0-.2,h+.8,z0-.2,x1+.2,h+1.6,z0+.3,ledgeM);deco(x0-.2,h+.8,z1-.3,x1+.2,h+1.6,z1+.2,ledgeM);deco(x0-.2,h+.8,z0,x0+.3,h+1.6,z1,ledgeM);deco(x1-.3,h+.8,z0,x1+.2,h+1.6,z1,ledgeM);
  map.push([x0,z0,x1,z1,'#3e3c4a']);
  for(let y=26;y<h-6;y+=26){const o=1.3,t=.7;box(x0-o,y-t,z0-o,x1+o,y,z0,ledgeM,{cp:true});box(x0-o,y-t,z1,x1+o,y,z1+o,ledgeM,{cp:true});box(x0-o,y-t,z0,x0,y,z1,ledgeM,{cp:true});box(x1,y-t,z0,x1+o,y,z1,ledgeM,{cp:true});}
  if(h>20){const n=1+(rnd()*3|0);for(let i=0;i<n;i++){const w=3+rnd()*5,cx=x0+2+rnd()*(x1-x0-w-4),cz=z0+2+rnd()*(z1-z0-w-4);if(rnd()<.5){box(cx,h+.8,cz,cx+w,h+.8+3+rnd()*3,cz+w,T.plain(0x9aa4aa,{metalness:.4,roughness:.5}),{cp:true});}else{const tk=mesh(new THREE.CylinderGeometry(w/2,w/2,5,16),T.plain(0x8aa0a8,{metalness:.5,roughness:.4}),cx+w/2,h+3.3,cz+w/2);box(cx,h+.8,cz,cx+w,h+5.8,cz+w,null,{cp:true});}}
   if(rnd()<.35){deco((x0+x1)/2,h+.8,(z0+z1)/2,(x0+x1)/2+.3,h+14,(z0+z1)/2+.3,T.plain(0x666666,{metalness:.7}));mesh(new THREE.SphereGeometry(.4,8,6),K.T.glow(0xff2a2a,3),(x0+x1)/2+.15,h+14.3,(z0+z1)/2+.15,{cast:false});}}
  if(rnd()<.25)leaves.push([(x0+x1)/2,h+1.4,(z0+z1)/2]);if(rnd()<.2)drops.push([x0+2,h+1.2,z0+2]);};
 const tree=(x,z,h=12)=>{const trunk=mesh(new THREE.CylinderGeometry(.45,.8,h,10),A.barkMat,x,h/2,z);box(x-.6,0,z-.6,x+.6,h,z+.6,null);box(x+.6,h-.5,z-2.5,x+5,h,z+2.5,null,{cp:true});
  for(let k=0;k<5;k++){const a=k/5*6.28;const br=mesh(new THREE.CylinderGeometry(.12,.25,4,6),A.barkMat,x+Math.cos(a)*1.4,h-1+k*.3,z+Math.sin(a)*1.4);br.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);}
  for(let k=0;k<40;k++){const a=rnd()*6.28,rr=rnd()*4.5,yy=h-1+rnd()*5;cards.push([x+Math.cos(a)*rr+1,yy,z+Math.sin(a)*rr,1.6+rnd()*1.6]);}};
 const car=(x,z)=>{const g=new THREE.Group();const col=carCols[(rnd()*carCols.length)|0];const body=new THREE.Mesh(new A.RoundedBoxGeometry(13,3,5.4,4,.8),new THREE.MeshPhysicalMaterial({color:col,roughness:.25,metalness:.6,clearcoat:1,clearcoatRoughness:.1}));body.position.y=2.2;g.add(body);body.material.userData.refl=true;
  const cab=new THREE.Mesh(new A.RoundedBoxGeometry(7.2,2.4,5,4,.7),new THREE.MeshStandardMaterial({color:0x0c1016,roughness:.05,metalness:.8}));cab.material.userData.refl=true;cab.position.set(-.6,4.6,0);g.add(cab);
  for(const [wx,wz] of [[-4,2.5],[4,2.5],[-4,-2.5],[4,-2.5]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.9,18),new THREE.MeshStandardMaterial({color:0x111111,roughness:.8}));w.rotation.x=Math.PI/2;w.position.set(wx,1.2,wz);g.add(w);}
  for(const s of[-1,1]){const hl=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,1.2),K.T.glow(0xfff0d0,.6));hl.position.set(6.5,2.6,s*1.8);g.add(hl);const tl=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,1.2),K.T.glow(0xff2020,.8));tl.position.set(-6.5,2.6,s*1.8);g.add(tl);}
  g.position.set(x,0,z);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});A.WG.add(g);box(x-6.5,.8,z-2.7,x+6.5,3.7,z+2.7,null,{cp:true});box(x-4.2,3.7,z-2.5,x+3,5.8,z+2.5,null,{cp:true});};
 const poleM=new THREE.MeshStandardMaterial({color:0x2a2c30,metalness:.7,roughness:.4});
 const lamp=(x,z,dir)=>{mesh(new THREE.CylinderGeometry(.18,.28,16,8),poleM,x,8,z);const arm=mesh(new THREE.CylinderGeometry(.1,.12,3.2,6),poleM,x,15.8,z+dir*1.5);arm.rotation.x=Math.PI/2;const hd=mesh(new THREE.BoxGeometry(.9,.35,1.8),poleM,x,15.7,z+dir*3);mesh(new THREE.BoxGeometry(.7,.08,1.4),K.T.glow(0xffd090,3),x,15.5,z+dir*3,{cast:false});
  const l=new THREE.PointLight(0xffc27a,130,48,1.6);l.position.set(x,14.8,z+dir*3);A.WG.add(l);box(x-.25,0,z-.25,x+.25,16,z+.25,null);};
 const blocks=[];for(let i=0;i<XR.length-1;i++)for(let k=0;k<ZR.length-1;k++)blocks.push([XR[i]+12,ZR[k]+12,XR[i+1]-12,ZR[k+1]-12]);
 for(const [x0,z0,x1,z1] of blocks){
  const res=reserved.some(r=>r[0]===x0&&r[1]===z0);
  for(let x=x0+10;x<x1-5;x+=36){lamp(x,z0+1,-1);lamp(x,z1-1,1);}
  deco(x0,0,z0-.4,x1,.35,z0,curbM,{cast:false});deco(x0,0,z1,x1,.35,z1+.4,curbM,{cast:false});deco(x0-.4,0,z0,x0,.35,z1,curbM,{cast:false});deco(x1,0,z0,x1+.4,.35,z1,curbM,{cast:false});
  if(res)continue;
  deco(x0,0,z0,x1,.02,z1,pav,{cast:false});
  for(let j=0;j<3;j++){const x=x0+20+rnd()*(x1-x0-40);car(x,z0-3.2);}
  const nx=3,nz=2,gap=7,bw=(x1-x0-8-(nx-1)*gap)/nx,bd=(z1-z0-8-(nz-1)*gap)/nz;
  for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const bx0=x0+4+a*(bw+gap),bz0=z0+4+b*(bd+gap);const r=rnd();
   if(r<.14){tree(bx0+bw/2-6,bz0+bd/2,10+rnd()*6);tree(bx0+bw/2+10,bz0+bd/2-8,9+rnd()*5);box(bx0+6,0,bz0+6,bx0+14,2,bz0+8,T.planks('#6a4a2a',3),{cp:true});drops.push([bx0+bw/2,.4,bz0+bd/2+6]);continue;}
   const h=r<.3?10+rnd()*8:r<.75?24+rnd()*50:60+rnd()*80;const ins=rnd()*4;building(bx0+ins,bz0+ins,bx0+bw-ins,bz0+bd-ins,h,b===0?-1:1);}
  for(let x=x0+14;x<x1-10;x+=30)tree(x,z0+2,8+rnd()*3);
 }
 {const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),leafM,cards.length*2);const o=new THREE.Object3D();let i=0;for(const [x,y,z,s] of cards)for(let k=0;k<2;k++){o.position.set(x,y,z);o.rotation.set(rnd()*.6,rnd()*6.28,rnd()*.6);o.scale.setScalar(s*2.2);o.updateMatrix();im.setMatrixAt(i++,o.matrix);}im.castShadow=true;im.receiveShadow=true;A.WG.add(im);}
 // distant skyline so the horizon is never empty
 {const sc=A.cv(128,256),sg=sc.getContext('2d');sg.fillStyle='#000';sg.fillRect(0,0,128,256);for(let y=4;y<256;y+=8)for(let x=3;x<128;x+=8)if(rnd()<.35){sg.fillStyle=rnd()<.5?'#ffd8a0':'#d8e8ff';sg.globalAlpha=.4+rnd()*.6;sg.fillRect(x,y,4,4);}sg.globalAlpha=1;const stx=new THREE.CanvasTexture(sc);stx.colorSpace=THREE.SRGBColorSpace;stx.wrapS=stx.wrapT=THREE.RepeatWrapping;stx.repeat.set(2,4);const wm=[new THREE.MeshStandardMaterial({color:0x0c0e16,roughness:.9,emissive:0xffffff,emissiveMap:stx,emissiveIntensity:.9})];for(let i=0;i<120;i++){const a=rnd()*6.28,rr=700+rnd()*250,w=20+rnd()*40,h=60+rnd()*260;const m=new THREE.Mesh(A.unit,wm[0]);m.scale.set(w,h,w);m.position.set(Math.cos(a)*rr,h/2-20,Math.sin(a)*rr);A.WG.add(m);}}
 const carMesh=(col)=>{const g=new THREE.Group();const b=new THREE.Mesh(new A.RoundedBoxGeometry(13,3,5.4,4,.8),new THREE.MeshPhysicalMaterial({color:col,roughness:.25,metalness:.6,clearcoat:1,clearcoatRoughness:.1}));b.material.userData.refl=true;b.position.y=2.2;g.add(b);const c=new THREE.Mesh(new A.RoundedBoxGeometry(7.2,2.4,5,4,.7),new THREE.MeshStandardMaterial({color:0x0c1016,roughness:.05,metalness:.8}));c.material.userData.refl=true;c.position.set(-.6,4.6,0);g.add(c);
  for(const [wx,wz] of [[-4,2.5],[4,2.5],[-4,-2.5],[4,-2.5]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.9,14),new THREE.MeshStandardMaterial({color:0x111111}));w.rotation.x=Math.PI/2;w.position.set(wx,1.2,wz);g.add(w);}
  for(const s of[-1,1]){const hl=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,1.2),K.T.glow(0xfff4d0,3));hl.position.set(6.5,2.6,s*1.8);g.add(hl);const tl=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,1.2),K.T.glow(0xff2020,2));tl.position.set(-6.5,2.6,s*1.8);g.add(tl);}
  const beam=new THREE.Mesh(new THREE.PlaneGeometry(18,7),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending}));beam.rotation.x=-Math.PI/2;beam.position.set(15.5,.05,0);g.add(beam);
  g.traverse(o=>{if(o.isMesh&&o!==beam)o.castShadow=true;});return g;};
 let ci=0;
 for(const z of ZR)for(const dir of[1,-1])for(let j=0;j<3;j++){const m=carMesh(carCols[ci++%carCols.length]);const len=X1-X0,ph=rnd()*len,sp=14+rnd()*8,zz=z+dir*3.8;if(dir<0)m.rotation.y=Math.PI;
  A.sweep({model:m,size:[14,6,5.5],pos:t=>{const d=((t*sp+ph)%len);return new V(dir>0?X0+d:X1-d,0,zz);},msg:'차에 치일 뻔했어요! 도로는 조심해서 건너세요',push:new V(0,0,dir*6)});}
 for(const x of XR)for(const dir of[1,-1])for(let j=0;j<2;j++){const m=carMesh(carCols[ci++%carCols.length]);m.rotation.y=dir>0?-Math.PI/2:Math.PI/2;const len=Z1-Z0,ph=rnd()*len,sp=14+rnd()*8,xx=x-dir*3.8;
  A.sweep({model:m,size:[5.5,6,14],pos:t=>{const d=((t*sp+ph)%len);return new V(xx,0,dir>0?Z0+d:Z1-d);},msg:'차에 치일 뻔했어요! 도로는 조심해서 건너세요',push:new V(dir*6,0,0)});}
 for(let i=0;i<8;i++){const b=blocks[(i*7+3)%blocks.length];if(reserved.some(r=>r[0]===b[0]&&r[1]===b[1]))continue;A.patrol({model:C.feet(),pts:[[b[0]+4,0,b[1]+1.5],[b[2]-4,0,b[1]+1.5]],speed:8,r:1.9,yMax:4,pingpong:true,phase:i*3,msg:'사람 발에 밟힐 뻔했어요!'});}
 for(let i=0;i<5;i++){const b=blocks[(i*5+1)%blocks.length];if(reserved.some(r=>r[0]===b[0]&&r[1]===b[1]))continue;A.patrol({model:C.cat(i%2?0x2a2624:0xc08a4a,0x3a2a20),pts:[[b[0]+2,0,b[3]-3],[b[2]-2,0,b[3]-3]],speed:3.2,r:2.3,yMax:2.2,pingpong:true,phase:i*5,msg:'길고양이에게 잡혔어요!'});}
 return {name:'도시',floor,leaves,drops,map,bounds:[X0,Z0,X1,ZQ]};
}
