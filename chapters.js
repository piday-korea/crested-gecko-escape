// Chapters 2-10 for 크레의 대탈출. Each builder gets an api object (A) from index.html and returns a level.
export const TITLES=['거실 대작전','아파트 외벽','밤 골목','지하철역','비 오는 공원','컨테이너 항구','화물선 선창','폭풍의 갑판','뉴칼레도니아'];

export function kit(A){
 const {THREE,V,cv,rnd,WG}=A;
 const T={};
 const mk=(w,h,fn,s=8,o={})=>{const c=cv(w,h),g=c.getContext('2d');fn(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,roughness:.85,...o});m.userData.s=s;return m;};
 const speck=(g,w,h,n,cols,a0,a1,r0,r1)=>{for(let i=0;i<n;i++){g.globalAlpha=a0+rnd()*(a1-a0);g.fillStyle=cols[(rnd()*cols.length)|0];g.beginPath();g.arc(rnd()*w,rnd()*h,r0+rnd()*(r1-r0),0,7);g.fill();}g.globalAlpha=1;};
 T.concrete=(base='#8a8780',s=10)=>mk(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);speck(g,w,h,2500,['#000','#fff'],.03,.09,.5,2.5);g.filter='blur(6px)';speck(g,w,h,30,['#000','#fff'],.04,.08,10,40);g.filter='none';},s);
 T.asphalt=()=>mk(256,256,(g,w,h)=>{g.fillStyle='#2a2a2d';g.fillRect(0,0,w,h);speck(g,w,h,5000,['#000','#777','#555'],.15,.4,.4,1.6);},12,{roughness:.95});
 T.brick=(c1='#7a3b2a',c2='#3a2520',s=10)=>mk(256,256,(g,w,h)=>{g.fillStyle=c2;g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let k=-1;k<9;k++){const x=k*32+(r%2)*16,y=r*16;g.fillStyle=c1;g.globalAlpha=.75+rnd()*.25;g.fillRect(x+1,y+1,30,14);}g.globalAlpha=1;speck(g,w,h,1500,['#000','#fff'],.03,.1,.5,1.5);},s);
 T.tile=(c1='#e8e6e0',c2='#9a9890',n=8,s=6)=>mk(256,256,(g,w,h)=>{g.fillStyle=c2;g.fillRect(0,0,w,h);const q=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=c1;g.globalAlpha=.85+rnd()*.15;g.fillRect(i*q+1.5,j*q+1.5,q-3,q-3);}g.globalAlpha=1;},s,{roughness:.35});
 T.ribbed=(col='#b5452f',s=10)=>mk(256,256,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const gr=g.createLinearGradient(x,0,x+16,0);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(.5,'rgba(255,255,255,.15)');gr.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gr;g.fillRect(x,0,16,h);}speck(g,w,h,400,['#5a2a10','#332'],.1,.4,1,4);},s,{roughness:.6,metalness:.35});
 T.planks=(c='#8a6a44',s=8)=>mk(256,256,(g,w,h)=>{for(let y=0;y<h;y+=32){g.fillStyle=c;g.globalAlpha=1;g.fillRect(0,y,w,32);g.fillStyle=`rgba(0,0,0,${.1+rnd()*.2})`;g.fillRect(0,y,w,32);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,y,w,2);for(let k=0;k<10;k++){g.strokeStyle=`rgba(40,20,5,${.1+rnd()*.2})`;g.beginPath();const yy=y+rnd()*32;g.moveTo(0,yy);g.bezierCurveTo(w*.3,yy+4,w*.6,yy-4,w,yy);g.stroke();}}},s);
 T.grass=(c='#3b5a26',s=10)=>mk(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);speck(g,w,h,6000,['#2a4219','#5f8a36','#1c2e12','#7a9a40'],.2,.6,.5,2);},s,{roughness:1});
 T.foliage=(c='#2f5a22',s=6)=>mk(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.filter='blur(2px)';speck(g,w,h,900,['#1a3512','#4f8a30','#6aa83a','#15280e'],.4,.9,3,10);g.filter='none';},s,{roughness:.9});
 T.metal=(col='#5a5e64',s=8)=>mk(128,128,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);speck(g,w,h,600,['#000','#fff','#6b3a1a'],.03,.12,.5,2);},s,{roughness:.45,metalness:.6});
 T.sand=()=>mk(256,256,(g,w,h)=>{g.fillStyle='#d9c79a';g.fillRect(0,0,w,h);speck(g,w,h,6000,['#b8a070','#f2e6c4','#9a8660'],.2,.5,.4,1.4);},10,{roughness:1});
 T.rock=(c='#5a564e')=>mk(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.filter='blur(3px)';speck(g,w,h,300,['#000','#fff','#3a4a2a'],.05,.2,4,20);g.filter='none';speck(g,w,h,2000,['#000','#fff'],.05,.15,.5,1.5);},8,{roughness:.95});
 T.glow=(col,int=2)=>{const m=new THREE.MeshBasicMaterial({color:col,toneMapped:false});m.color.multiplyScalar(int);return m;};
 T.plain=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.7,...o});
 const wgeo=(w,h,d,cx,cy,cz,s)=>{const g=new THREE.BoxGeometry(w,h,d);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,y=p.getY(i)+cy,z=p.getZ(i)+cz,ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i));if(ax>.5)u.setXY(i,z/s,y/s);else if(ay>.5)u.setXY(i,x/s,z/s);else u.setXY(i,x/s,y/s);}return g;};
 const box=(x0,y0,z0,x1,y1,z1,mat,o={})=>{const b=o.collide===false?null:A.addBox(x0,y0,z0,x1,y1,z1,null,o);if(mat){const w=x1-x0,h=y1-y0,d=z1-z0,cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(z0+z1)/2;const m=new THREE.Mesh(wgeo(w,h,d,cx,cy,cz,mat.userData.s||8),mat);m.position.set(cx,cy,cz);m.castShadow=o.cast!==false;m.receiveShadow=true;WG.add(m);if(b)b.mesh=m;else if(o.ret)return m;}return b;};
 const deco=(x0,y0,z0,x1,y1,z1,mat,o={})=>box(x0,y0,z0,x1,y1,z1,mat,{...o,collide:false});
 const mesh=(geo,mat,x,y,z,o={})=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=o.cast!==false;m.receiveShadow=true;(o.parent||WG).add(m);return m;};
 const sun=(col,int,pos,tgt,ext=40,far=200)=>{if(A.open)return new THREE.DirectionalLight();const l=new THREE.DirectionalLight(col,int);l.position.set(...pos);l.target.position.set(...tgt);l.castShadow=true;const c=l.shadow.camera;c.left=c.bottom=-ext;c.right=c.top=ext;c.near=1;c.far=far;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0005;l.shadow.normalBias=.02;WG.add(l,l.target);return l;};
 const pt=(col,int,x,y,z,dist=0)=>{const l=new THREE.PointLight(col,int,dist,2);l.position.set(x,y,z);WG.add(l);return l;};
 const hemi=(a,b,i)=>{if(A.open)return new THREE.HemisphereLight();const l=new THREE.HemisphereLight(a,b,i);WG.add(l);return l;};
 const skyGrad=(stops,r=600)=>{if(A.open)return new THREE.Group();const c=cv(8,512),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);stops.forEach(([p,col])=>gr.addColorStop(p,col));g.fillStyle=gr;g.fillRect(0,0,8,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false}));WG.add(m);return m;};
 const label=(text,color,w,x,y,z,ry=0)=>{const s=A.neonSign(text,color,w);s.position.set(x,y,z);s.rotation.y=ry;WG.add(s);return s;};
 const rain=(n,area,h,y0=0)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(n*6);for(let i=0;i<n;i++){const x=area[0]+rnd()*(area[2]-area[0]),z=area[1]+rnd()*(area[3]-area[1]),y=y0+rnd()*h;p.set([x,y,z,x-.05,y-.9,z],i*6);}g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaabbdd,transparent:true,opacity:.35}));m.frustumCulled=false;WG.add(m);return{m,tick(dt){const a=g.attributes.position.array;for(let i=0;i<n;i++){let y=a[i*6+1]-dt*38;if(y<y0){y+=h;}a[i*6+1]=y;a[i*6+4]=y-.9;}g.attributes.position.needsUpdate=true;}};};
 return {T,box,deco,mesh,sun,pt,hemi,skyGrad,label,rain,wgeo};
}

/* ---------- critters (simple, readable silhouettes) ---------- */
export function critters(A){
 const {THREE,V}=A;const std=o=>new THREE.MeshStandardMaterial({roughness:.8,...o});
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 const TX=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(...rep);t.anisotropy=4;return t;};
 const R=Math.random;
 const cast=g=>{g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return g;};
 const C=A._crit||(A._crit={});
 // tapered tube along a curve: radius function f(t)
 const taper=(pts,f,seg=24,rs=10)=>{const cur=new THREE.CatmullRomCurve3(pts);const g=new THREE.TubeGeometry(cur,seg,1,rs);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<=seg;i++){const t=i/seg,c=cur.getPointAt(t),r=f(t);for(let j=0;j<=rs;j++){const k=i*(rs+1)+j;const v=new V().fromBufferAttribute(p,k).sub(c).multiplyScalar(r).add(c);p.setXYZ(k,v.x,v.y,v.z);}}g.computeVertexNormals();return g;};
 // lathe along +z: profile [[z,r],...]
 const latheZ=(prof,seg=20)=>{const g=new THREE.LatheGeometry(prof.map(([z,r])=>new THREE.Vector2(Math.max(r,.001),z)),seg);g.rotateX(Math.PI/2);return g;};
 const eyeTex=(iris,slit)=>{const k=iris+'_'+slit;if(C[k])return C[k];const c=cv(128,128),g=c.getContext('2d');const gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,iris);gr.addColorStop(.85,iris);gr.addColorStop(1,'#1a1408');g.fillStyle=gr;g.fillRect(0,0,128,128);for(let i=0;i<60;i++){g.strokeStyle=`rgba(0,0,0,${R()*.25})`;const a=R()*6.28;g.beginPath();g.moveTo(64+Math.cos(a)*12,64+Math.sin(a)*12);g.lineTo(64+Math.cos(a)*60,64+Math.sin(a)*60);g.stroke();}g.fillStyle='#050505';if(slit){g.beginPath();g.ellipse(64,64,slit,54,0,0,7);g.fill();}else{g.beginPath();g.arc(64,64,26,0,7);g.fill();}g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(48,44,9,0,7);g.fill();const t=TX(c);return C[k]=t;};
 const eyeMat=(iris,slit)=>new THREE.MeshPhysicalMaterial({map:eyeTex(iris,slit),roughness:.05,clearcoat:1,clearcoatRoughness:.02});
 /* ---------------- CAT ---------------- */
 function furTex(base,stripe,belly,tabby){const c=cv(512,256),g=c.getContext('2d');
  // u = around body (0..1), v = along body. belly at u~.75 after rotation
  const gr=g.createLinearGradient(0,0,512,0);gr.addColorStop(0,base);gr.addColorStop(.55,base);gr.addColorStop(.75,belly);gr.addColorStop(.95,base);g.fillStyle=gr;g.fillRect(0,0,512,256);
  if(tabby){g.strokeStyle=stripe;g.lineCap='round';for(let v=8;v<256;v+=14+R()*8){g.lineWidth=4+R()*5;g.globalAlpha=.75;g.beginPath();let x=0,y=v;g.moveTo(-10,y);for(;x<=520;x+=16){y=v+Math.sin(x*.03+v)*6+(R()-.5)*4;const fade=Math.abs(x/512-.75)<.14;if(fade){g.stroke();g.beginPath();g.moveTo(x,y);}else g.lineTo(x,y);}g.stroke();}g.globalAlpha=1;}
  for(let i=0;i<9000;i++){g.fillStyle=R()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.1)';const x=R()*512,y=R()*256;g.fillRect(x,y,1,3+R()*4);}
  return TX(c);}
 function cat(color=0x8a7a6a,stripe=0x3a3028){
  const col=new THREE.Color(color),dark=col.getHSL({}).l<.2;const base='#'+col.getHexString(),st='#'+new THREE.Color(stripe).getHexString();
  const bel='#'+col.clone().lerp(new THREE.Color(0xf0e8dc),dark?.08:.55).getHexString();
  const ft=furTex(base,st,bel,!dark);const fur=new THREE.MeshStandardMaterial({map:ft,roughness:.95,sheen:1});
  const furPlain=new THREE.MeshStandardMaterial({color:col.clone().lerp(new THREE.Color(stripe),.2),roughness:.95});
  const g=new THREE.Group();
  // body: lathe along z, tail end at -z
  const body=new THREE.Mesh(latheZ([[-2.6,0],[-2.5,.7],[-2.1,1.05],[-1.2,1.18],[0,1.08],[1.1,1.0],[1.9,.95],[2.5,.7],[2.8,.0]],22),fur);body.rotation.z=Math.PI*.5;body.position.set(0,3.5,0);body.scale.set(1,.92,1);g.add(body);
  // neck + head group
  const hg=new THREE.Group();hg.position.set(0,4.2,2.6);g.add(hg);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.62,.8,1.4,12),furPlain);neck.rotation.x=.9;neck.position.set(0,-.1,-.3);hg.add(neck);
  const head=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),fur);head.scale.set(1.0,.84,.9);head.position.set(0,.5,.35);hg.add(head);
  const muzM=std({color:col.clone().lerp(new THREE.Color(0xf4ece2),dark?.05:.6),roughness:.95});
  for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),muzM);m.scale.set(1,.8,.9);m.position.set(s*.22,.14,1.12);hg.add(m);}
  const chin=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),muzM);chin.position.set(0,-.12,1.0);hg.add(chin);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),std({color:dark?0x221a1a:0xc88080,roughness:.4}));nose.scale.set(1.3,.8,.8);nose.position.set(0,.36,1.36);hg.add(nose);
  const earIn=std({color:0xd8a0a0,roughness:.9,side:THREE.DoubleSide});
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(.42,.95,4),furPlain);e.position.set(s*.52,1.28,.18);e.rotation.set(-.15,s*.5,-s*.28);e.scale.z=.55;hg.add(e);
   const ei=new THREE.Mesh(new THREE.ConeGeometry(.3,.7,4),earIn);ei.position.set(s*.52,1.2,.3);ei.rotation.copy(e.rotation);ei.scale.z=.35;hg.add(ei);
   const eye=new THREE.Mesh(new THREE.SphereGeometry(.23,16,12),eyeMat(dark?'#d8c030':'#a8c848',9));eye.rotation.y=Math.PI/2+s*.3;eye.scale.set(1.1,.8,.6);eye.position.set(s*.37,.62,1.1);hg.add(eye);
}
  const wpts=[];for(const s of[-1,1])for(let k=0;k<4;k++){const y=.12+k*.07-.08;wpts.push(s*.4,y,1.2, s*(1.6+R()*.3),y+(k-1.5)*.18+.1,1.0+R()*.3);}
  const wh=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(wpts,3)),new THREE.LineBasicMaterial({color:0xf0f0f0,transparent:true,opacity:.7}));hg.add(wh);
  // legs: upper + lower with paw
  const legs=[];for(const [x,z,fr] of [[-.62,1.75,1],[.62,1.75,1],[-.62,-1.75,0],[.62,-1.75,0]]){const hip=new THREE.Group();hip.position.set(x,3.5,z);g.add(hip);
   const up=new THREE.Mesh(taper([new V(0,0,0),new V(0,-.8,fr?0:-.15),new V(0,-1.5,fr?.05:.1)],t=>fr?.42-.12*t:.6-.3*t,8,10),fur);hip.add(up);
   const knee=new THREE.Group();knee.position.set(0,-1.5,fr?.05:.1);hip.add(knee);
   const lo=new THREE.Mesh(taper([new V(0,0,0),new V(0,-.8,fr?0:-.2),new V(0,-1.65,fr?0:-.05)],t=>.27-.06*t,8,8),fur);knee.add(lo);
   const paw=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8),furPlain);paw.scale.set(1,.55,1.3);paw.position.set(0,-1.75,.12);knee.add(paw);
   legs.push({hip,knee,fr});}
  const tailG=new THREE.Mesh(taper([new V(0,3.9,-2.4),new V(0,4.5,-3.6),new V(0,5.8,-4.2),new V(0,7.0,-3.9),new V(0,7.6,-3.2)],t=>.3-.12*t,28,10),fur);g.add(tailG);
  let ph=R()*6,tt=R()*9;g.userData.anim=(dt,sp)=>{ph+=dt*6.5*Math.max(.4,sp/3.2);tt+=dt;
   legs.forEach((l,i)=>{const off=[0,Math.PI,Math.PI*.5,Math.PI*1.5][i];const s=Math.sin(ph+off);l.hip.rotation.x=-s*.42;l.knee.rotation.x=(l.fr?-1:1)*Math.max(0,Math.cos(ph+off))*.55;});
   body.position.y=3.5+Math.abs(Math.sin(ph))*.08;hg.rotation.x=Math.sin(ph*2)*.03;hg.rotation.y=Math.sin(tt*.7)*.25;
   tailG.rotation.z=Math.sin(tt*1.8)*.18;tailG.rotation.x=Math.sin(tt*1.1)*.06;};
  return cast(g);}
 /* ---------------- RAT ---------------- */
 function rat(color=0x5a4a3e){
  const g=new THREE.Group(),fur=new THREE.MeshStandardMaterial({map:furTex('#'+new THREE.Color(color).getHexString(),'#000','#8a7a6a',false),roughness:.95});
  const body=new THREE.Mesh(latheZ([[-1.1,0],[-1,.45],[-.4,.66],[.3,.6],[.9,.42],[1.5,.2],[1.75,0]],16),fur);body.position.y=.62;g.add(body);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),std({color:0xd88a8a}));nose.position.set(0,.58,1.76);g.add(nose);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.26,12,8),std({color:0xc89a90,roughness:.6,side:THREE.DoubleSide}));e.scale.set(1,1,.25);e.position.set(s*.32,1.05,.85);e.rotation.y=s*.6;g.add(e);const ey=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshPhysicalMaterial({color:0x080808,roughness:0,clearcoat:1}));ey.position.set(s*.22,.8,1.28);g.add(ey);}
  const tail=new THREE.Mesh(taper([new V(0,.5,-1),new V(.3,.3,-1.9),new V(-.2,.15,-2.9),new V(.2,.08,-3.7)],t=>.08-.055*t,16,6),std({color:0xc79a8a,roughness:.6}));g.add(tail);
  const legs=[];for(const [x,z] of [[-.35,.6],[.35,.6],[-.38,-.55],[.38,-.55]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.4,6),fur);l.geometry.translate(0,-.2,0);l.position.set(x,.4,z);g.add(l);legs.push(l);}
  let ph=0;g.userData.anim=(dt,sp)=>{ph+=dt*16;legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*.8);tail.rotation.y=Math.sin(ph*.3)*.3;body.position.y=.62+Math.abs(Math.sin(ph))*.04;};return cast(g);}
 /* ---------------- BIRDS ---------------- */
 function featherTex(kind){if(C['ft'+kind])return C['ft'+kind];const c=cv(256,512),g=c.getContext('2d');
  // u around body, v along body (0 = tail end, 1 = beak end)
  const P=kind==='pigeon'?{back:'#8c94a2',belly:'#a4abb6',head:'#6e7686',neck:'#5a6a6a'}:kind==='crow'?{back:'#141416',belly:'#1a1a1e',head:'#101012',neck:'#141418'}:{back:'#e8eaec',belly:'#f4f4f4',head:'#f4f4f4',neck:'#f0f0f0'};
  const gr=g.createLinearGradient(0,512,0,0);gr.addColorStop(0,P.back);gr.addColorStop(.55,P.back);gr.addColorStop(.72,P.neck);gr.addColorStop(.85,P.head);gr.addColorStop(1,P.head);g.fillStyle=gr;g.fillRect(0,0,256,512);
  const gb=g.createLinearGradient(0,0,256,0);gb.addColorStop(.6,'rgba(255,255,255,0)');gb.addColorStop(.75,'rgba(255,255,255,.18)');gb.addColorStop(.9,'rgba(255,255,255,0)');g.fillStyle=gb;g.fillRect(0,0,256,512);
  for(let y=0;y<512;y+=7)for(let x=(y/7%2)*6;x<256;x+=12){g.strokeStyle='rgba(0,0,0,.08)';g.beginPath();g.arc(x,y,6,0,Math.PI);g.stroke();}
  return C['ft'+kind]=TX(c);}
 function wingTex(kind){if(C['wt'+kind])return C['wt'+kind];const c=cv(256,256),g=c.getContext('2d');
  const base=kind==='pigeon'?'#a2aab6':kind==='crow'?'#18181c':'#b8c0c8',tip=kind==='pigeon'?'#3a3e46':kind==='crow'?'#0a0a0c':'#101010';
  g.fillStyle=base;g.fillRect(0,0,256,256);const gt=g.createLinearGradient(0,0,256,0);gt.addColorStop(.62,'rgba(0,0,0,0)');gt.addColorStop(.8,tip);g.fillStyle=gt;g.fillRect(0,0,256,256);
  if(kind==='pigeon'){g.fillStyle='#1e2026';g.fillRect(70,60,120,16);g.fillRect(80,110,110,16);}
  if(kind==='gull'){g.fillStyle='#fff';for(let i=0;i<6;i++){g.beginPath();g.arc(215+i*0,40+i*36,5,0,7);g.fill();}}
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;for(let x=10;x<256;x+=14){g.beginPath();g.moveTo(x,256);g.lineTo(x+20,0);g.stroke();}
  const t=TX(c);return C['wt'+kind]=t;}
 function wingGeo(){if(C.wg)return C.wg;const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.6,.55,1.6,.5);s.lineTo(2.4,.35);
  for(let i=0;i<5;i++){const x=2.4-i*.18,y=.35-i*.2;s.lineTo(x+.35,y-.18);s.lineTo(x,y-.2);}s.quadraticCurveTo(.9,-.9,0,-.55);s.lineTo(0,0);
  const g=new THREE.ShapeGeometry(s,8);g.rotateX(-Math.PI/2);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){uv.setXY(i,p.getX(i)/2.8,(p.getZ(i)+1)/1.6);p.setY(i,-Math.pow(p.getX(i)/2.4,2)*.15);}g.computeVertexNormals();return C.wg=g;}
 function bird(color=0x7a8088,big=1,fly=false){
  const l=new THREE.Color(color).getHSL({}).l,kind=l<.15?'crow':l>.75?'gull':'pigeon';
  const g=new THREE.Group(),inner=new THREE.Group();inner.scale.setScalar(big*(kind==='pigeon'?.95:1.05));g.add(inner);
  const fm=new THREE.MeshStandardMaterial({map:featherTex(kind),roughness:kind==='crow'?.35:.85,metalness:kind==='crow'?.15:0});
  // body lathe: z from tail(-) to chest(+)
  const body=new THREE.Mesh(latheZ([[-1.05,0],[-1,.28],[-.6,.55],[0,.72],[.45,.72],[.8,.6],[1.0,.35],[1.08,0]],18),fm);body.position.y=1.25;body.rotation.x=-.18;inner.add(body);
  if(kind==='pigeon'){const nk=new THREE.Mesh(new THREE.SphereGeometry(.46,16,12),new THREE.MeshPhysicalMaterial({color:0x6a7c7a,roughness:.4,iridescence:1,iridescenceIOR:1.7,iridescenceThicknessRange:[300,700]}));nk.scale.set(.95,1.05,.9);nk.position.set(0,1.72,.72);inner.add(nk);}
  const hg=new THREE.Group();hg.position.set(0,1.95,.9);inner.add(hg);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.36,16,12),fm);head.scale.set(.9,.95,1.1);hg.add(head);
  const bm=std({color:kind==='crow'?0x1a1a1a:kind==='gull'?0xe8c030:0x2a2a2e,roughness:.35});
  const beak=new THREE.Mesh(new THREE.ConeGeometry(kind==='crow'?.14:.085,kind==='crow'?.62:kind==='gull'?.55:.36,10),bm);beak.rotation.x=Math.PI/2;beak.position.set(0,-.04,.52+(kind==='crow'?.1:0));hg.add(beak);
  if(kind==='pigeon'){const cere=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),std({color:0xe8e4dc,roughness:.9}));cere.scale.set(1.2,.7,1.4);cere.position.set(0,.04,.38);hg.add(cere);}
  if(kind==='gull'){const sp=new THREE.Mesh(new THREE.SphereGeometry(.04,6,6),std({color:0xd02020}));sp.position.set(0,-.1,.62);hg.add(sp);}
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.085,12,10),eyeMat(kind==='pigeon'?'#e86a18':kind==='gull'?'#f0e060':'#1a1a1a',0));e.position.set(s*.25,.08,.16);e.rotation.y=s*1.2;hg.add(e);}
  const wm=new THREE.MeshStandardMaterial({map:wingTex(kind),side:THREE.DoubleSide,roughness:kind==='crow'?.4:.85,metalness:kind==='crow'?.15:0});
  const wings=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*.42,1.55,.15);const w=new THREE.Mesh(wingGeo(),wm);if(fly)w.scale.set(s*1.2,1,1);else{w.scale.setScalar(.82);w.rotation.x=s>0?1.3:1.84;p.rotation.set(-.12,Math.PI/2,0);p.position.set(s*.6,1.72,.55);}p.add(w);inner.add(p);wings.push(p);}
  const tail=new THREE.Mesh(new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();s.moveTo(-.18,0);s.lineTo(-.38,-1.0);s.quadraticCurveTo(0,-1.12,.38,-1.0);s.lineTo(.18,0);return s;})()),wm);tail.rotation.x=Math.PI/2-.25;tail.position.set(0,1.18,-.9);inner.add(tail);
  const legs=[];if(!fly){const lm=std({color:kind==='crow'?0x1a1a1a:kind==='gull'?0xd8b0a0:0xc8605a,roughness:.6});for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*.2,.75,.05);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,.7,6),lm);sh.position.y=-.35;p.add(sh);for(const a of[-.45,0,.45]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.025,.02,.32,5),lm);t.rotation.x=Math.PI/2;t.rotation.y=a;t.position.set(Math.sin(a)*.14,-.72,Math.cos(a)*.14);p.add(t);}const bt=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.2,5),lm);bt.rotation.x=-Math.PI/2;bt.position.set(0,-.72,-.1);p.add(bt);inner.add(p);legs.push(p);}}
  let ph=R()*6,peck=0;g.userData.anim=(dt,sp)=>{if(fly){ph+=dt*9;const f=Math.sin(ph);wings.forEach((w,i)=>{w.rotation.z=(i?-1:1)*f*.75;w.rotation.x=Math.cos(ph)*.12;});inner.position.y=-f*.12;tail.rotation.x=Math.PI/2-.25+Math.cos(ph)*.05;return;}
   ph+=dt*7;const k=Math.sin(ph);legs.forEach((l,i)=>l.rotation.x=(i?-1:1)*k*.45);
   // pigeon head bob: thrust forward then hold
   const b=((ph/(Math.PI*2))%1);hg.position.z=.9+(b<.35?b/.35*.35:.35-(b-.35)/.65*.35);
   peck-=dt;if(peck<-3-R()*4)peck=.5;hg.rotation.x=peck>0?Math.sin(peck/.5*Math.PI)*1.1:0;hg.position.y=1.95-(peck>0?Math.sin(peck/.5*Math.PI)*.5:0);
   inner.rotation.z=k*.04;};
  return cast(g);}
 /* ---------------- PEOPLE ---------------- */
 function clothTex(kind,col){const k='ct'+kind+col;if(C[k])return C[k];const c=cv(256,256),g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,256,256);
  if(kind==='denim'){for(let i=0;i<256;i+=2){g.strokeStyle=`rgba(255,255,255,${.04+R()*.05})`;g.beginPath();g.moveTo(i,0);g.lineTo(i+256,256);g.stroke();}for(let i=0;i<4000;i++){g.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},.06)`;g.fillRect(R()*256,R()*256,2,1);}g.strokeStyle='rgba(230,180,90,.55)';g.setLineDash([4,3]);g.lineWidth=1.5;g.beginPath();g.moveTo(64,0);g.lineTo(64,256);g.stroke();g.beginPath();g.moveTo(192,0);g.lineTo(192,256);g.stroke();}
  else if(kind==='knit'){for(let y=0;y<256;y+=6)for(let x=0;x<256;x+=6){g.fillStyle=`rgba(0,0,0,${.05+R()*.08})`;g.fillRect(x,y,3,5);}}
  else{for(let i=0;i<6000;i++){g.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},.05)`;g.fillRect(R()*256,R()*256,1,1);}}
  return C[k]=TX(c);}
 function shoeGeo(){if(C.sg)return C.sg;const s=new THREE.Shape();s.moveTo(-.2,0);s.lineTo(2.7,0);s.quadraticCurveTo(3.25,0,3.2,.55);s.quadraticCurveTo(3,1.0,2,1.05);s.lineTo(.7,1.55);s.lineTo(-.15,1.6);s.quadraticCurveTo(-.45,.8,-.2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});g.translate(0,0,-.6);g.rotateY(-Math.PI/2);return C.sg=g;}
 function feet(shoe=0x1c1c22,pants=0x2a3550){
  const g=new THREE.Group(),root=new THREE.Group();g.add(root);
  const skins=[0xe0b896,0xc89878,0xf0d0b4,0x9a6a48],tops=['#2a2a2e','#8a1c22','#2c4a6a','#c8c0b0','#3a4a30','#d8d8d8','#5a3a5a'],hairs=[0x16110e,0x2a1c12,0x4a3420,0x0e0e10];
  const skin=std({color:skins[(R()*4)|0],roughness:.6});const isJeans=R()<.6;
  const pm=new THREE.MeshStandardMaterial({map:clothTex(isJeans?'denim':'cloth',isJeans?'#2e4a72':'#'+new THREE.Color(pants).getHexString()),roughness:.9});
  const tm=new THREE.MeshStandardMaterial({map:clothTex(R()<.5?'knit':'cloth',tops[(R()*tops.length)|0]),roughness:.9});
  const sm=new THREE.MeshStandardMaterial({color:shoe,roughness:.45}),sole=std({color:0xe8e6e0,roughness:.7});
  const L1=7.6,L2=7.4,HIP=16.2;
  const pelvis=new THREE.Mesh(new THREE.SphereGeometry(2.1,18,12),pm);pelvis.scale.set(1.15,.75,.8);pelvis.position.y=HIP+.6;root.add(pelvis);
  const torso=new THREE.Mesh(latheZ([[0,1.9],[1.5,2.05],[3.5,2.2],[5.2,2.35],[6.4,2.3],[7.2,1.6],[7.5,.7],[7.6,0]],18),tm);torso.rotation.x=-Math.PI/2;torso.scale.set(1.18,1,.72);torso.position.y=HIP+.8;root.add(torso);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.6,.7,1.4,12),skin);neck.position.y=HIP+8.6;root.add(neck);
  const head=new THREE.Mesh(new THREE.SphereGeometry(1.45,20,16),skin);head.scale.set(.9,1.12,1);head.position.y=HIP+10.3;root.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(1.55,20,14,0,Math.PI*2,0,Math.PI*(R()<.4?.62:.5)),std({color:hairs[(R()*4)|0],roughness:.7}));hair.scale.set(.93,1.15,1.03);hair.position.set(0,HIP+10.45,-.1);hair.rotation.x=-.25;root.add(hair);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.3,8,8),skin);e.scale.set(.4,1,.7);e.position.set(s*1.3,HIP+10.2,0);root.add(e);}
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.2,.5,8),skin);nose.rotation.x=Math.PI/2+.3;nose.position.set(0,HIP+10.1,1.45);root.add(nose);
  const legs=[];for(const s of[-1,1]){const hip=new THREE.Group();hip.position.set(s*1.15,HIP,0);root.add(hip);
   hip.add(new THREE.Mesh(taper([new V(0,0,0),new V(0,-L1*.5,.05),new V(0,-L1,0)],t=>1.05-.35*t,8,14),pm));
   const knee=new THREE.Group();knee.position.y=-L1;hip.add(knee);knee.add(new THREE.Mesh(taper([new V(0,.2,0),new V(0,-L2*.5,-.05),new V(0,-L2,0)],t=>.74-.2*t,8,12),pm));
   const ank=new THREE.Group();ank.position.y=-L2;knee.add(ank);
   const sh=new THREE.Mesh(shoeGeo(),sm);sh.position.set(0,-1.2,-.5);sh.scale.set(1,1,1);ank.add(sh);const so=new THREE.Mesh(new THREE.BoxGeometry(1.5,.28,3.6),sole);so.position.set(0,-1.15,.95);ank.add(so);
   legs.push({hip,knee,ank});}
  const arms=[];for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*2.55,HIP+7,0);root.add(sh);
   sh.add(new THREE.Mesh(taper([new V(0,.3,0),new V(s*.15,-2.5,0),new V(s*.2,-5,0)],t=>.72-.15*t,8,10),tm));
   const el=new THREE.Group();el.position.set(s*.2,-5,0);sh.add(el);el.add(new THREE.Mesh(taper([new V(0,0,0),new V(0,-2.2,0),new V(0,-4.3,0)],t=>.55-.15*t,8,10),R()<.5?skin:tm));
   const hand=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),skin);hand.scale.set(.6,1.1,.9);hand.position.y=-4.8;el.add(hand);arms.push({sh,el,s});}
  if(R()<.4){const bag=new THREE.Mesh(new A.RoundedBoxGeometry(3.2,3.8,1.4,2,.3),std({color:[0x1a1a1a,0x6a4a2a,0x2a3a5a][(R()*3)|0],roughness:.6}));bag.position.set(0,HIP+4.5,-1.9);root.add(bag);}
  const ank=new V();let ph=R()*6;g.userData.anim=(dt,sp)=>{ph+=dt*sp*.5;
   let low=1e9;legs.forEach((l,i)=>{const p=ph+i*Math.PI,s=Math.sin(p),c=Math.cos(p);const th=-s*.42;const kn=Math.max(0,c)*1.0+.06;l.hip.rotation.x=th;l.knee.rotation.x=kn;l.ank.rotation.x=-(th+kn)+(s>.6?(s-.6)*.6:0);
    const y=HIP-L1*Math.cos(th)-L2*Math.cos(th+kn);if(y<low)low=y;});
   root.position.y=1.2-low;
   arms.forEach((a,i)=>{const s=Math.sin(ph+(i?0:Math.PI));a.sh.rotation.x=-s*.35;a.el.rotation.x=-.25-Math.max(0,-s)*.35;a.sh.rotation.z=a.s*.06;});
   torso.rotation.y=Math.sin(ph)*.06;};
  g.userData.anim(0,0);return cast(g);}
 function vacuum(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,.7,32),std({color:0x1e1f22,roughness:.3,metalness:.3}));b.position.y=.45;g.add(b);const top=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.1,32),std({color:0x3a3c40,roughness:.2}));top.position.y=.82;g.add(top);const led=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,6,24),new THREE.MeshBasicMaterial({color:0x44d0ff,toneMapped:false}));led.rotation.x=Math.PI/2;led.position.y=.9;g.add(led);const br=new THREE.Mesh(new THREE.BoxGeometry(.9,.05,.9),std({color:0x666666}));br.position.set(1.2,.12,1.2);g.add(br);g.userData.anim=dt=>{br.rotation.y+=dt*12;};return cast(g);}
 function forklift(){const g=new THREE.Group(),y=std({color:0xe8a51c,roughness:.5,metalness:.2}),k=std({color:0x222222,roughness:.6});
  const b=new THREE.Mesh(new A.RoundedBoxGeometry(5,3.5,7,3,.4),y);b.position.set(0,2.8,0);g.add(b);const cab=new THREE.Mesh(new THREE.BoxGeometry(4.6,.3,4.5),k);cab.position.set(0,8.2,-.5);g.add(cab);
  for(const [x,z] of [[-2.1,1.7],[2.1,1.7],[-2.1,-2.8],[2.1,-2.8]]){const p=new THREE.Mesh(new THREE.BoxGeometry(.25,4,.25),k);p.position.set(x,6.2,z*.55-.5);g.add(p);}
  const mast=new THREE.Mesh(new THREE.BoxGeometry(3.6,10,.5),k);mast.position.set(0,5.5,3.8);g.add(mast);
  for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(.4,.25,4),std({color:0x888888,metalness:.8,roughness:.3}));f.position.set(s*1,.6,5.9);g.add(f);}
  for(const [x,z] of [[-2.6,2],[2.6,2],[-2.6,-2.2],[2.6,-2.2]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,.9,16),k);w.rotation.z=Math.PI/2;w.position.set(x,1.1,z);g.add(w);}
  const bl=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xffa020,toneMapped:false}));bl.position.set(0,8.6,-.5);g.add(bl);
  g.userData.anim=()=>{bl.material.color.setRGB(2,1.2*(Math.sin(performance.now()*.012)>0?1:.1),.2);};return cast(g);}
 return {cat,rat,bird,feet,vacuum,forklift};
}

/* ===== 2. 거실 ===== */
function ch2(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x05060c);S.fog=new THREE.Fog(0x0a0c18,40,120);A.renderer.toneMappingExposure=1.25;
 hemi(0x6a78b0,0x1a120a,.35);
 const floor=A.addBox(-25,-1,-20,25,0,20,null);A.plane(50,40,A.floorMat,[0,0,0],[-Math.PI/2,0,0]);
 const wall=T.concrete('#6a7184',12);
 box(-26,0,-21,26,20,-20,wall,{cast:false});box(-26,0,20,26,20,21,wall,{cast:false});box(-26,0,-20,-25,20,20,wall,{cast:false});
 box(25,0,-20,26,20,-9,wall,{cast:false});box(25,0,1,26,20,20,wall,{cast:false});box(25,0,-9,26,9,1,wall,{cast:false});box(25,17,-9,26,20,1,wall,{cast:false});
 box(-25,20,-20,25,21,20,T.plain(0x2a2c36),{cast:false});
 const glass=new THREE.MeshPhysicalMaterial({color:0xbfd8ff,transparent:true,opacity:.12,roughness:.05,envMap:A.envTex,envMapIntensity:.3});
 box(25.2,9,-9,25.4,17,-3.5,glass,{noClimb:true,cast:false});box(25.6,9,-1.5,25.8,17,1,glass,{noClimb:true,cast:false});
 deco(25.1,9,-9.2,25.9,9.3,1.2,T.plain(0xdedad2));deco(24.6,8.7,-9.2,25.1,9,1.2,T.plain(0xdedad2));
 // night city behind window
 for(let i=0;i<30;i++){const h=20+A.rnd()*60;const m=new THREE.Mesh(A.unit,A.winMats[i%4]);m.scale.set(8+A.rnd()*10,h,8);m.position.set(60+A.rnd()*60,h/2-20,-60+A.rnd()*120);A.WG.add(m);}
 deco(-25.2,0,-4,-24.9,14,4,T.plain(0xcfc6b6));  // door we came through
 // sofa
 const fab=T.plain(0x3f5a62,{map:A.fabricMap});
 box(-12,0,10,4,2.6,17,fab);box(-12,2.6,10,4,3.6,16,fab,{cp:true,round:.3});box(-12,2.6,16,4,8,18,fab,{cp:true});box(-13.2,0,10,-12,5,18,fab,{cp:true});box(4,0,10,5.2,5,18,fab,{cp:true});
 deco(-10,3.6,14.6,-5,5.6,16,T.plain(0xd9a441,{map:A.fabricMap}));
 // rug + coffee table
 {const r=new THREE.Mesh(new THREE.PlaneGeometry(26,18),A.rugMat);r.rotation.x=-Math.PI/2;r.position.set(-3,.02,2);r.receiveShadow=true;A.WG.add(r);}
 box(-6,3.2,-1,2,3.6,4,A.walnut,{cp:true});for(const [x,z] of [[-6,-1],[1.5,-1],[-6,3.5],[1.5,3.5]])box(x,0,z,x+.5,3.2,z+.5,A.walnutDark);
 // TV
 box(-9,0,-19.5,9,4,-15,A.walnutDark,{cp:true});box(-1,4,-18.5,1,4.6,-17,T.plain(0x111111));box(-7,4.6,-18.2,7,12,-17.6,T.plain(0x0a0a0c,{roughness:.3}),{cp:true});
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(13.6,7.1),new THREE.MeshBasicMaterial({color:0x4a7cff,toneMapped:false}));scr.position.set(0,8.3,-17.58);A.WG.add(scr);
 const tvL=pt(0x5a8cff,90,0,8,-14);
 // bookshelf + sideboard + lamp
 box(17,0,-19.5,24,17,-15,A.walnut,{cp:true});const bc=[0x7d2633,0x274d6e,0xb38a2e,0x3f6a45,0xd9d2c2];for(let s=0;s<4;s++){deco(17.2,4+s*4,-19.4,23.8,4.3+s*4,-15.2,A.walnutDark);let x=17.4;while(x<23.2){const w=.4+A.rnd()*.5,h=2+A.rnd()*1.4;deco(x,4.3+s*4,-19,x+w,4.3+s*4+h,-15.6,T.plain(bc[(A.rnd()*5)|0]));x+=w+.05;}}
 box(18,0,-9,25,7,1,A.walnut,{cp:true});deco(18.5,7,-8,20.5,10,-6,T.plain(0x8aa07a));
 box(-22,0,12,-20,.4,14,T.plain(0x222222,{metalness:.6,roughness:.3}));box(-21.15,.4,12.85,-20.85,14,13.15,T.plain(0x333333,{metalness:.7}));
 {const sh=mesh(new THREE.CylinderGeometry(1.2,1.8,2.2,20,1,true),new THREE.MeshStandardMaterial({color:0xf0e0c0,side:THREE.DoubleSide,emissive:0x664422}),-21,14.6,13);}
 const lampL=pt(0xffb870,70,-21,13.5,13);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.bias=-.002;
 const moon=K.sun(0x8aa0ff,.5,[60,40,-6],[0,0,-4],30);
 pt(0x8090c8,40,0,18,0);
 // pot plant
 box(-23,0,-19,-19,4,-15,T.plain(0xb8693e),{cp:true});for(let i=0;i<8;i++){const l=new THREE.Mesh(A.leafGeo,A.leafMats[i%3]);l.scale.setScalar(3+A.rnd());const a=i/8*6.28;l.position.set(-21+Math.cos(a)*.8,4+A.rnd()*3,-17+Math.sin(a)*.8);l.rotation.set(-.9-A.rnd()*.4,a+Math.PI/2,0,'YXZ');l.castShadow=true;A.WG.add(l);}
 // hazards
 A.patrol({model:C.cat(0x9a8a78,0x4a3c30),pts:[[-16,0,-10],[12,0,-10],[12,0,6],[-16,0,6]],speed:3.4,r:2.3,yMax:2.2,msg:'고양이에게 잡혔어요! 바닥에서는 고양이를 조심하세요'});
 A.patrol({model:C.vacuum(),pts:[[-20,0,-13],[14,0,-13]],speed:2,r:1.9,yMax:1.2,pingpong:true,msg:'로봇청소기에 빨려 들어갔어요!'});
 const obj={reach:false};
 return {title:'거실 대작전',desc:'방을 빠져나오니 거실이에요. 바닥을 순찰하는 고양이와 로봇청소기를 피해 가구 위로 이동하고, 살짝 열린 베란다 창문 틈으로 나가세요.',winSub:'크레가 베란다로 나왔어요',
  start:new V(-23,R+.01,0),yaw:-Math.PI/2,cam:[-24.6,.3,-19.6,24.6,19.6,19.6],floor,
  leaves:[[-4,8.5,17],[0,12.5,-17.9],[20.5,17.5,-17]],drops:[[-2,3.9,1.5],[21,7.4,-4]],foods:[{p:[-8,3.9,12],msg:'집사가 흘린 과일 조각! 기력이 가득 찼어요'}],
  OBJ:[['reach','고양이를 피해 창가 수납장까지 가기'],['goal','창문 틈으로 베란다에 나가기']],obj,
  hintStart:'고양이 근처의 바닥은 위험해요. 소파와 가구 위는 안전해요',bounds:[-25,-20,25,20],mapBg:'rgba(80,64,50,.9)',
  map:[[-13.2,10,5.2,18,'#3f5a62'],[-6,-1,2,4,'#7a5238'],[-9,-19.5,9,-15,'#4a3428'],[17,-19.5,24,-15,'#7a5238'],[18,-9,25,1,'#7a5238'],[25,-3.5,26,-1.5,'#ffc85a']],
  goal(){return this.obj.reach?[25.5,-2.5]:[21,-4];},reset(){},
  anim(dt,t){tvL.intensity=70+Math.sin(t*7)*15+Math.sin(t*13)*10;scr.material.color.setHSL(.6+Math.sin(t*.7)*.05,.6,.35+Math.sin(t*5)*.05).multiplyScalar(1.6);},
  check(){if(!obj.reach&&G_on(A,18,-9,25,1,6)){obj.reach=true;A.toast('수납장 도착! 벽을 타고 창틀로 올라가 열린 틈으로 나가세요',4);renderObjX(A);}
   const p=A.G.pos;return p.x>25.45&&p.y>8.8&&p.z>-3.5&&p.z<-1.5;}};
}
const G_on=(A,x0,z0,x1,z1,ymin)=>{const p=A.G.pos;return p.x>x0&&p.x<x1&&p.z>z0&&p.z<z1&&p.y>ymin;};
const renderObjX=A=>A.renderObj?.();

/* ===== 3. 아파트 외벽 ===== */
function ch3(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x0b0d1c);S.fog=new THREE.FogExp2(0x1b1a34,.006);A.renderer.toneMappingExposure=1.35;
 K.skyGrad([[0,'#05060f'],[.4,'#1a1840'],[.5,'#6a3a70'],[.53,'#d0706a'],[.56,'#2a1a30'],[1,'#05050a']]);
 hemi(0x7a88c0,0x2a1e14,.45);
 const moon=K.sun(0x9ab0ff,1.1,[-40,90,60],[0,25,0],60,260);
 const facade=T.concrete('#b3aca0',10),rail=T.plain(0xdedbd2),acm=T.plain(0xe8e6e0,{roughness:.5});
 box(-40,0,-20,40,72,0,facade,{cast:false});
 for(let y=4;y<70;y+=20)for(let x=-34;x<40;x+=14){if(Math.abs(x)<14&&y>40)continue;deco(x,y,-.1,x+6,y+7,.05,new THREE.MeshStandardMaterial({color:0x0a0c14,emissive:A.rnd()<.4?0xffc27a:0x000000,emissiveIntensity:.6,roughness:.2}),{cast:false});}
 // upper balcony (start)
 box(-10,47,0,10,48,6,facade,{cp:true});box(-10,44,5.6,10,51,6,rail);box(-10,48,0,-9.6,51,6,rail);box(9.6,48,0,10,51,6,rail);
 deco(-6,48,-.2,6,61,.05,new THREE.MeshStandardMaterial({color:0x1a2030,emissive:0xffb46a,emissiveIntensity:.5}));
 pt(0xffb46a,40,0,54,3);
 // AC units
 const ac=(x0,y0,x1,y1,z1)=>{const b=box(x0,y0,0,x1,y1,z1,acm,{cp:true,round:.2});const gr=new THREE.Mesh(new THREE.CircleGeometry((y1-y0)*.38,24),T.plain(0x333333));gr.position.set((x0+x1)/2-2,(y0+y1)/2,z1+.01);A.WG.add(gr);const gr2=gr.clone();gr2.position.x+=5;A.WG.add(gr2);deco(x0+1,y0-1,1,x0+1.4,y0,z1-1,T.plain(0x666666,{metalness:.6}));deco(x1-1.4,y0-1,1,x1-1,y0,z1-1,T.plain(0x666666,{metalness:.6}));return b;};
 ac(-9,33,9,38,8);ac(-9,9,9,14,12);
 // lower balcony
 box(-10,23,0,10,24,10,facade,{cp:true});box(-10,20,9.6,10,27,10,rail);box(-10,24,0,-9.6,27,10,rail);box(9.6,24,0,10,27,10,rail);
 deco(-8,24,.2,-4,26,3,T.plain(0x7a5a3a));deco(4,24,.5,8,28,2,T.plain(0x556677));pt(0xffd8a0,30,0,30,5);
 // drain pipe (alternative route)
 box(12,0,0,13,70,1,T.plain(0x8a8f96,{metalness:.5,roughness:.4}));for(let y=6;y<70;y+=10)deco(11.8,y,0,13.2,y+.4,1.2,T.plain(0x555a60,{metalness:.6}));
 // street
 const floor=box(-80,-1,-20,80,0,80,T.concrete('#6a6862',8));deco(-80,-.9,26,80,.01,60,T.asphalt(),{cast:false});
 for(let x=-70;x<80;x+=12)deco(x,.02,42.6,x+6,.04,43.4,T.glow(0xdddddd,.6),{cast:false});
 box(-30,0,16,-14,1.2,22,T.concrete('#5a5852',6));
 const grate=deco(-24,1.2,17,-18,1.25,21,T.plain(0x1a1a1a,{metalness:.6}),{cast:false});
 for(let i=0;i<6;i++){const l=new THREE.Mesh(A.leafGeo,A.leafMats[i%3]);l.scale.setScalar(2.5);l.position.set(-29+i*2.2,1.2,19+A.rnd()*2);l.rotation.set(-1.1,A.rnd()*6,0,'YXZ');A.WG.add(l);}
 // street lamps + far city
 for(const x of[-40,0,40]){box(x,0,24,x+.6,30,24.6,T.plain(0x333333,{metalness:.6}),{collide:false});mesh(new THREE.SphereGeometry(.8,12,8),T.glow(0xffc070,3),x+.3,30,26,{cast:false});pt(0xffb060,260,x+.3,29,26);}
 for(let i=0;i<60;i++){const w=10+A.rnd()*20,h=30+A.rnd()*120,m=new THREE.Mesh(A.unit,A.winMats[i%4]);m.scale.set(w,h,12+A.rnd()*12);m.position.set(-200+A.rnd()*400,h/2,90+A.rnd()*150);A.WG.add(m);}
 label('약국','#7dff8a',14,-50,14,70,Math.PI);label('편의점','#38e0ff',16,30,10,75,Math.PI);
 A.patrol({model:C.bird(0x8a909a),pts:[[-7,24,6],[7,24,6]],speed:1.8,r:1.5,yMax:2,pingpong:true,msg:'비둘기한테 쪼였어요!'});
 A.patrol({model:C.bird(0x6a7078),pts:[[-34,0,12],[-4,0,12]],speed:2.2,r:1.5,yMax:2,pingpong:true,phase:4,msg:'비둘기한테 쪼였어요!'});
 let gust=false;const obj={down:false};
 return {title:'아파트 외벽',desc:'베란다 밖은 아파트 20층 높이예요. 실외기와 아랫집 베란다를 발판 삼아 벽을 타고 내려가세요. 주기적으로 부는 돌풍은 벽에 매달린 기력을 빠르게 깎아요.',winSub:'크레가 땅에 내려와 거리로 나왔어요',
  start:new V(-6,48+R+.01,3),yaw:Math.PI,cam:[-70,.3,.4,70,80,70],floor,fallMsg:'너무 높은 곳에서 떨어졌어요! 실외기나 아랫집 베란다를 거쳐 내려가세요',
  leaves:[[7,38.5,6],[-8,24.5,2],[-6,14.5,10]],drops:[[0,48.4,3],[4,24.4,3],[-5,38.4,4]],
  OBJ:[['down','실외기와 아랫집 베란다를 거쳐 땅까지 내려가기'],['goal','화단 옆 빗물받이로 숨기']],obj,
  hintStart:'난간을 넘어 바깥쪽 벽을 타고 내려가요. 실외기 위에서는 기력이 회복돼요',bounds:[-40,0,40,40],mapBg:'rgba(70,70,76,.9)',
  map:[[-10,0,10,6,'#a8a090'],[-9,0,9,8,'#dedede'],[-10,0,10,10,'rgba(200,190,170,.5)'],[12,0,13,1,'#8a8f96'],[-30,16,-14,22,'#4a6a3a'],[-24,17,-18,21,'#222']],
  goal(){return this.obj.down?[-21,19]:[0,10];},reset(){},
  pill(t){const c=t%11;if(c>=8.5)return['돌풍! 벽에서 기력이 빠르게 줄어요','warn'];return[`다음 돌풍까지 ${Math.ceil(8.5-c)}초`,''];},
  update(dt,t){const c=t%11;gust=c>=8.5;const G=A.G;if(gust){if(G.mode==='wall')G.stamina-=16*dt;else if(!G.grounded||G.pos.y>3)G.vel.x-=10*dt;}},
  check(){const G=A.G;if(!obj.down&&G.grounded&&G.pos.y<1.5){obj.down=true;A.toast('땅에 도착! 화단 옆 빗물받이 구멍으로 숨으세요',4);renderObjX(A);}
   const p=G.pos;return p.x>-25&&p.x<-17&&p.z>16.5&&p.z<21.5&&p.y<2.4;}};
}

/* ===== 4. 밤 골목 ===== */
function ch4(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x07060d);S.fog=new THREE.FogExp2(0x140f22,.01);A.renderer.toneMappingExposure=1.7;
 hemi(0x6a70a8,0x30201a,.75);pt(0x9aa0d0,160,-15,30,0);pt(0x9aa0d0,160,15,30,0);
 const floor=box(-40,-1,-10,40,0,10,T.asphalt());
 const brick=T.brick(),brick2=T.brick('#5a4a44','#2a2220');
 box(-40,0,-10,36,40,-8,brick,{cast:false});box(-40,0,8,36,40,10,brick2,{cast:false});if(!A.open)box(-41,0,-10,-40,40,10,brick,{cast:false});
 // store front at the east end
 box(35,0,-10,36,40,10,T.concrete('#d8d8d8',8),{cast:false});
 const glassGlow=new THREE.MeshBasicMaterial({color:0xdff6ff,toneMapped:false});glassGlow.color.multiplyScalar(1.5);
 deco(34.9,1,-6,35,14,6,glassGlow,{cast:false});label('편의점','#38e0ff',14,34.8,18,0,-Math.PI/2);
 pt(0xcdeeff,220,30,8,0);
 // pipes, AC boxes, signs on walls
 for(const x of[-30,-6,18])box(x,0,-8,x+.8,40,-7.4,T.plain(0x6a6e74,{metalness:.5}));
 box(-26,10,-8,-20,14,-5,T.plain(0xdedede),{cp:true});box(4,12,8-3,10,16,8,T.plain(0xdedede),{cp:true});
 label('노래방','#ff3d9a',10,-12,16,7.9,Math.PI);label('치킨','#ffd24d',8,14,20,-7.9,0);label('PC방','#b98aff',8,-30,20,7.9,Math.PI);
 pt(0xff3d9a,90,-12,14,6);pt(0xffd24d,60,14,18,-6);
 // obstacles
 box(-20,0,-7.9,-13,8,-2.5,T.plain(0x2f5a3a,{roughness:.5,metalness:.3}),{cp:true});deco(-20.2,8,-8,-12.8,8.4,-2.3,T.plain(0x244a2e,{metalness:.3}));
 const crate=T.planks('#8a6a44',4);box(-8,0,3,-3,4,7.9,crate,{cp:true});box(-7.5,4,4,-4,7.5,7.5,crate,{cp:true});
 box(1,1.4,-5,8,4,-3,T.plain(0xc0302a,{roughness:.35,metalness:.3}),{cp:true});box(6.4,4,-4.6,7.8,6,-3.4,T.plain(0x222222),{cp:true});
 for(const x of[1.8,7.2]){const w=mesh(new THREE.TorusGeometry(1,.35,10,20),T.plain(0x111111),x,1.3,-4);w.rotation.y=Math.PI/2;}
 const bag=T.plain(0x15151a,{roughness:.3});box(10,0,3,14,3,7.5,bag,{cp:true,round:.8});box(11,3,4,13.5,4.6,7,bag,{cp:true,round:.6});
 box(24,0,3,28,3,7.5,crate,{cp:true});
 const banana=new THREE.Group();for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.5,.13,8,16,2.2),T.plain(0xf2d13a,{roughness:.4}));b.rotation.set(Math.PI/2,0,i*.3);b.position.set(0,0,i*.2);banana.add(b);}banana.position.set(26,3.3,5);
 // truck
 const trk=T.plain(0xe8e8e8,{roughness:.4}),dk=T.plain(0x222222);
 box(16,0,-7.6,30,6,-1,T.plain(0x6a6e74,{metalness:.4}));box(16,6,-7.6,30,14,-7.3,trk);box(16,6,-1.3,30,14,-1,trk);box(29.7,6,-7.6,30,14,-1,trk);box(16,14,-7.6,30,14.4,-1,trk);
 for(const x of[18.5,27.5])for(const z of[-7.7,-1.2]){const w=mesh(new THREE.CylinderGeometry(1.6,1.6,.8,18),dk,x,1.6,z);w.rotation.x=Math.PI/2;}
 const tl=pt(0xffa050,40,22,10,-4);
 // street lamp
 box(-2,0,6.8,-1.4,26,7.4,T.plain(0x333333,{metalness:.6}),{collide:false});mesh(new THREE.SphereGeometry(.8,12,8),T.glow(0xffc070,3),-1.7,25.5,6,{cast:false});const sl=new THREE.SpotLight(0xffb060,900,0,.9,.6,2);sl.position.set(-1.7,25,6);sl.target.position.set(-3,0,0);sl.castShadow=true;sl.shadow.mapSize.set(2048,2048);sl.shadow.bias=-.0008;A.WG.add(sl,sl.target);
 const moon=K.sun(0x8a9ad0,.35,[-20,60,20],[0,0,0],45);
 A.patrol({model:C.cat(0x2a2624,0x111111),pts:[[-24,0,0],[12,0,0]],speed:3.6,r:2.3,yMax:2.2,pingpong:true,msg:'길고양이에게 잡혔어요!'});
 A.patrol({model:C.feet(),pts:[[-30,0,5.3],[22,0,5.3]],speed:2.4,r:1.9,yMax:4,pingpong:true,phase:8,msg:'사람 발에 밟힐 뻔했어요!'});
 A.patrol({model:C.feet(0x5a3a22,0x3a3a3a),pts:[[20,0,-5],[-34,0,-5]],speed:2,r:1.9,yMax:4,pingpong:true,phase:3,msg:'사람 발에 밟힐 뻔했어요!'});
 const obj={food:false};
 return {title:'밤 골목',desc:'빗물받이를 빠져나오니 네온이 번쩍이는 밤 골목이에요. 길고양이와 행인의 발을 피해 편의점 앞 바나나를 먹고, 항구 쪽으로 가는 배송 트럭 짐칸에 올라타세요.',winSub:'크레가 배송 트럭에 몰래 올라탔어요',
  start:new V(-37,R+.01,0),yaw:-Math.PI/2,cam:[-39.5,.3,-7.6,34.5,39,7.6],floor,
  leaves:[[-16,8.9,-5],[-5.7,8,5.7],[-23,14.5,-6.5]],drops:[[-10,.5,-5],[14,.5,-4]],foods:[{mesh:banana,msg:'편의점 앞에서 바나나를 먹었어요! 기력이 가득 찼어요',key:'food'}],
  OBJ:[['food','편의점 앞 바나나 먹기'],['goal','배송 트럭 짐칸에 올라타기']],obj,
  hintStart:'쓰레기통, 상자, 스쿠터 위로 다니면 고양이를 피할 수 있어요',bounds:[-40,-8,35,8],mapBg:'rgba(50,50,56,.9)',mapSpan:30,
  map:[[-20,-7.9,-13,-2.5,'#2f5a3a'],[-8,3,-3,7.9,'#8a6a44'],[1,-5,8,-3,'#c0302a'],[10,3,14,7.5,'#333'],[24,3,28,7.5,'#8a6a44'],[16,-7.6,30,-1,'#cfcfcf'],[34.9,-6,35.5,6,'#bfefff']],
  goal(){return this.obj.food?[17,-4.3]:[26,5];},reset(){},
  anim(dt,t){banana.rotation.y+=dt;},
  check(){const p=A.G.pos;const inT=p.x>16.2&&p.x<29.6&&p.z>-7.2&&p.z<-1.4&&p.y>5.9&&p.y<13.8;if(inT&&!obj.food){A.hint('food4','먼저 편의점 앞 바나나를 먹고 와요. 긴 여행이 될 거예요');return false;}return inT;}};
}

/* ===== 5. 지하철역 ===== */
function ch5(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x08090c);S.fog=new THREE.Fog(0x0c1014,50,140);A.renderer.toneMappingExposure=1.2;
 hemi(0xcfe0ff,0x302a24,.55);
 const tileW=T.tile('#e4e8ec','#8a9096',8,6),tileF=T.tile('#b9b4aa','#6a665e',4,8),conc=T.concrete('#7a7872',10);
 const platA=box(-36,-8,-12,40,0,-2,tileF,{cp:true}),platB=box(-36,-8,8,40,0,16,tileF,{cp:true});
 deco(-36,-.02,-2.9,40,.03,-2.1,T.glow(0xffd200,1),{cast:false});deco(-36,-.02,8.1,40,.03,8.9,T.glow(0xffd200,1),{cast:false});
 box(-60,-9,-2,60,-8,8,conc);for(const z of[.5,5.5])deco(-60,-8,z,60,-7.5,z+.4,T.plain(0x8a8a90,{metalness:.9,roughness:.3}),{cast:false});
 for(let x=-58;x<60;x+=3)deco(x,-8,-1,x+1.2,-7.8,7,T.plain(0x3a3430),{cast:false});
 box(-36,-8,-13,40,20,-12,tileW,{cast:false});box(-36,-8,16,40,20,17,tileW,{cast:false});
 for(const x of[-37,40]){box(x,-8,-12,x+1,20,-2,tileW,{cast:false});box(x,-8,8,x+1,20,16,tileW,{cast:false});box(x,6,-2,x+1,20,8,tileW,{cast:false});}
 box(-36,20,-13,41,21,17,T.plain(0x20242a),{cast:false});
 // concourse + stairs
 box(-36,0,-12,-16,10,-2,conc,{cp:true});for(let i=0;i<7;i++)box(-16+i*2,0,-12,-14+i*2,10-(i+1)*1.25,-6,tileF);
 box(-16,0,-6,-2,12,-5.6,T.plain(0x9aa0a6,{metalness:.7,roughness:.3}));
 deco(-36,10,-2.2,-16,11.2,-2,T.plain(0x9aa0a6,{metalness:.7}));
 // pillars, benches, vending machine, signs
 for(const x of[-6,10,26]){box(x,0,-5,x+1.6,20,-3.4,tileW);box(x,0,11,x+1.6,20,12.6,tileW);}
 box(-11,0,-11.5,-5,2,-9.5,T.plain(0x2a5a9a,{roughness:.4}),{cp:true});box(14,0,14,20,2,15.8,T.plain(0x2a5a9a,{roughness:.4}),{cp:true});
 box(0,0,13,4,12,16,T.plain(0xc8342c,{roughness:.35}),{cp:true});deco(.4,5,12.95,3.6,11,13,T.glow(0xfff2d0,1.2),{cast:false});
 label('2호선','#5ad05a',10,12,15,-11.9,0);label('외선순환','#ffffff',10,-24,15,15.9,Math.PI);
 for(let x=-30;x<40;x+=10){deco(x,19.4,-9,x+6,19.6,-8.4,T.glow(0xeaf4ff,2.2),{cast:false});deco(x,19.4,12,x+6,19.6,12.6,T.glow(0xeaf4ff,2.2),{cast:false});}
 for(const x of[-25,0,25]){pt(0xdfeaff,160,x,17,-6);pt(0xdfeaff,160,x,17,12);}
 const sp=new THREE.SpotLight(0xffffff,400,0,.8,.6,2);sp.position.set(5,19,3);sp.target.position.set(5,0,3);sp.castShadow=true;sp.shadow.mapSize.set(2048,2048);A.WG.add(sp,sp.target);
 // parcel cart (goal)
 const cartM=T.plain(0x4a6a8a,{metalness:.6,roughness:.4});box(28,0,10,34,3.6,15,cartM,{cp:true});for(const [x,z] of [[28,10],[33.6,10],[28,14.6],[33.6,14.6]])deco(x,3.6,z,x+.4,7,z+.4,cartM);
 deco(28.6,3.6,10.6,33,5.6,14.4,T.planks('#a88050',3));
 // train
 const tr=new THREE.Group();{const body=new THREE.Mesh(new A.RoundedBoxGeometry(60,11,9.4,3,1.2),T.plain(0xc8ccd2,{metalness:.6,roughness:.3}));body.position.y=-2;tr.add(body);const wn=new THREE.Mesh(new THREE.BoxGeometry(56,3,9.6),new THREE.MeshBasicMaterial({color:0xfff4d6,toneMapped:false}));wn.material.color.multiplyScalar(1.4);wn.position.y=0;tr.add(wn);const st=new THREE.Mesh(new THREE.BoxGeometry(60.2,.8,9.6),T.plain(0x2aa04a));st.position.y=-4.5;tr.add(st);for(const s of[-1,1]){const hl=new THREE.Mesh(new THREE.SphereGeometry(.6,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));hl.position.set(30.1,-4,s*3);tr.add(hl);}}
 const CY=15;
 A.sweep({model:tr,size:[60,12,9.6],pos:t=>{const c=t%CY;if(c<10.5||c>13.5)return null;return new V(-110+(c-10.5)/3*220,-2,3);},msg:'열차에 치일 뻔했어요!',push:new V(0,0,-6)});
 A.patrol({model:C.feet(0x222222,0x44444a),pts:[[-12,0,-8],[36,0,-8]],speed:2.6,r:1.9,yMax:4,pingpong:true,msg:'출근길 발걸음에 밟힐 뻔했어요!'});
 A.patrol({model:C.rat(),pts:[[-30,-8,2.5],[30,-8,2.5]],speed:3,r:1.2,yMax:2,pingpong:true,phase:6,msg:'선로의 쥐에게 물릴 뻔했어요!'});
 const obj={cross:false};
 return {title:'지하철역',desc:'트럭에서 내린 곳은 새벽 지하철역이에요. 계단을 내려가 선로를 건너 맞은편 승강장의 택배 카트에 숨어야 해요. 열차가 들어오는 시간을 잘 보고 건너세요.',winSub:'크레가 택배 카트에 숨어 역을 빠져나가요',
  start:new V(-33,10+R+.01,-7),yaw:-Math.PI/2,cam:[-35.5,-7.6,-11.5,39.5,19.5,15.5],floor:platA,killY:-12,fallMsg:'너무 높은 곳에서 떨어졌어요! 계단으로 내려가세요',
  leaves:[[-8,2.6,-10.5],[10,-7.4,6.5],[2,12.6,14.5]],drops:[[0,-7.6,3],[5,.5,12],[-30,10.5,-4]],
  OBJ:[['cross','열차를 피해 선로 건너기'],['goal','맞은편 승강장 택배 카트에 숨기']],obj,
  hintStart:'계단을 내려가요. 선로에는 열차가 15초마다 지나가요',bounds:[-36,-12,40,16],mapBg:'rgba(90,90,96,.9)',mapSpan:32,
  map:[[-36,-2,40,8,'#2a2622'],[-36,-12,-16,-2,'#8a8880'],[28,10,34,15,'#4a6a8a'],[0,13,4,16,'#c8342c']],
  goal(){return this.obj.cross?[31,12.5]:[5,3];},reset(){},
  pill(t){const c=t%CY;if(c<10.5)return[c>8?'열차가 곧 들어와요!':`열차 진입까지 ${Math.ceil(10.5-c)}초`,c>8?'warn':''];if(c<13.5)return['열차 통과 중','warn'];return['지금 건너세요','hot'];},
  check(){const p=A.G.pos;if(!obj.cross&&p.z>8.2&&p.y>-.5){obj.cross=true;A.toast('선로 건너기 성공! 택배 카트로 가요',3.5);renderObjX(A);}
   return p.x>28&&p.x<34&&p.z>10&&p.z<15&&p.y>3.5;}};
}

/* ===== 6. 비 오는 공원 ===== */
function ch6(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x3a4452);S.fog=new THREE.FogExp2(0x46505c,.016);A.renderer.toneMappingExposure=1.15;
 K.skyGrad([[0,'#2a323e'],[.45,'#56606c'],[.55,'#6a727a'],[1,'#20262e']]);
 hemi(0xaab8c8,0x2a3020,.9);const sun=K.sun(0xc8d4e0,.9,[30,60,20],[0,0,0],50);
 const grass=T.grass(),bark=A.barkMat,fol=T.foliage(),water=new THREE.MeshPhysicalMaterial({color:0x3a5a66,roughness:.1,transparent:true,opacity:.85,envMap:A.envTex,envMapIntensity:.4});
 const floor=box(-45,-1,-25,-6,0,25,grass);box(9,-1,-25,50,0,25,grass);box(-6,-4,-25,9,-3,25,T.rock('#3a3a32'));
 const wp=new THREE.Mesh(new THREE.PlaneGeometry(15,50,30,60),water);wp.rotation.x=-Math.PI/2;wp.position.set(1.5,-.5,0);A.WG.add(wp);
 box(-7,0,-1.5,10,.5,1.5,T.planks('#7a5a3a',4));for(const z of[-1.5,1.3])deco(-7,.5,z,10,2,z+.2,T.plain(0x5a4028));
 deco(-45,.01,-2,-6,.05,2,T.concrete('#8a857a',6),{cast:false});deco(9,.01,-2,50,.05,2,T.concrete('#8a857a',6),{cast:false});
 const trees=[-26,-16,-6,4,14,24];
 trees.forEach((x,i)=>{const y0=(x>-7&&x<10)?-3:0;box(x-.8,y0,-.8,x+.8,15.5,.8,bark);box(x+.8,14.9,-3,x+6.8,15.5,3,fol,{cp:true});
  if(i<trees.length-1)box(x+6.8,15,-.3,x+9.2,15.5,.3,bark);
  for(let k=0;k<7;k++){const s=2.5+A.rnd()*2;const b=mesh(new THREE.IcosahedronGeometry(s,1),fol,x+1+A.rnd()*6,17+A.rnd()*3,(A.rnd()-.5)*7);b.scale.y=.6;}
  for(let k=0;k<3;k++){const b=mesh(new THREE.IcosahedronGeometry(2,1),fol,x+2+A.rnd()*4,13.5,(k-1)*3);b.scale.y=.5;}});
 for(const [x,z] of [[-34,10],[-20,-14],[20,14],[34,-12]]){box(x,0,z,x+6,2,z+2,T.planks('#6a4a2a',3),{cp:true});}
 for(const x of[-30,14,36]){box(x,0,4,x+.5,16,4.5,T.plain(0x2a2a2a,{metalness:.6}),{collide:false});mesh(new THREE.SphereGeometry(.7,10,8),T.glow(0xfff0c0,1.5),x+.25,16,4.25,{cast:false});}
 // truck (goal)
 const tk=T.plain(0x2a6a3a,{roughness:.4,metalness:.3});box(31,0,-5,43,6,3,T.plain(0x3a3a3e,{metalness:.5}));box(31,6,-5,43,8,-4.7,tk);box(31,6,2.7,43,8,3,tk);box(42.7,6,-5,43,8,3,tk);box(43,0,-5,49,11,3,tk);
 deco(43.1,7,-4.5,43.2,10.5,2.5,T.plain(0x88aacc,{roughness:.1,metalness:.3}));
 for(const x of[33.5,46])for(const z of[-5.1,2.6]){const w=mesh(new THREE.CylinderGeometry(1.7,1.7,.9,18),T.plain(0x111111),x,1.7,z+.25);w.rotation.x=Math.PI/2;}
 const rn=K.rain(2200,[-40,-22,45,22],40,-1);
 A.patrol({model:C.bird(0x161616,1.6,true),pts:[[-34,1.6,-8],[-14,1.6,8],[4,1.6,-6],[28,1.6,8],[28,1.6,-10]],speed:4.2,r:2.2,yMin:-3,yMax:4.5,msg:'까마귀에게 낚아채일 뻔했어요!'});
 A.patrol({model:C.bird(0x202020,1.5,true),pts:[[-30,17.5,-9],[30,17.5,-9],[30,17.5,9],[-30,17.5,9]],speed:5,r:2.6,yMin:-4,yMax:3,phase:10,msg:'나무 위를 돌던 까마귀에게 낚아채일 뻔했어요!'});
 const obj={};
 return {title:'비 오는 공원',desc:'택배 카트가 멈춘 곳은 비 내리는 공원이에요. 잔디밭과 다리 위에는 까마귀가 낮게 날아다녀요. 나무 꼭대기의 가지 길을 따라 연못을 건너, 항구로 가는 트럭 짐칸에 뛰어내리세요.',winSub:'크레가 항구로 가는 트럭에 탔어요',
  start:new V(-38,R+.01,0),yaw:-Math.PI/2,cam:[-44,.3,-24,49,40,24],floor,
  leaves:[[-13,16,2],[7,16,-2],[0,1.1,0]],drops:[[-22,16,1],[10,16,0],[-34,2.4,11]],
  OBJ:[['goal','연못을 건너 항구행 트럭 짐칸에 타기']],obj,
  hintStart:'나무 기둥을 타고 꼭대기에 오르면 가지 길이 이어져 있어요. 물에 빠지지 않게 조심하세요',bounds:[-45,-25,50,25],mapBg:'rgba(60,90,50,.9)',mapSpan:34,
  map:[[-6,-25,9,25,'#3a5a66'],[-7,-1.5,10,1.5,'#7a5a3a'],...trees.map(x=>[x+.8,-3,x+6.8,3,'#2f5a22']),[31,-5,43,3,'#2a6a3a']],
  goal(){return[37,-1];},reset(){},
  anim(dt){rn.tick(dt);},
  check(){const p=A.G.pos;if(p.x>-6&&p.x<9&&p.y<-.6){A.fail('연못에 빠졌어요! 크레스티드 게코는 수영을 못해요');return false;}
   return p.x>31&&p.x<42.7&&p.z>-4.7&&p.z<2.7&&p.y>5.9&&p.y<9;}};
}

/* ===== 7. 컨테이너 항구 ===== */
function ch7(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x2a1a22);S.fog=new THREE.FogExp2(0x5a3a3a,.007);A.renderer.toneMappingExposure=1.25;
 K.skyGrad([[0,'#1a1430'],[.38,'#5a3a5a'],[.47,'#e0805a'],[.5,'#ffc070'],[.53,'#5a3a40'],[1,'#1a1418']]);
 hemi(0xffb890,0x2a2030,.7);const sun=K.sun(0xffa060,1.6,[-80,40,60],[0,0,0],70,300);
 const floor=box(-70,-1,-45,70,0,45,T.asphalt());
 for(let x=-60;x<60;x+=8)deco(x,.02,-6.3,x+4,.04,-5.7,T.glow(0xe0c040,.5),{cast:false});
 const cols=['#b5452f','#2f6fb5','#3a8a4a','#c99a2a','#7a7a80','#8a3a6a'];let ci=0;
 const cont=(x0,y0,z0,x1,z1,o={})=>{const m=T.ribbed(cols[ci++%cols.length],8);return box(x0,y0,z0,x1,y0+8,z1,m,{cp:true,...o});};
 cont(-40,0,-20,-16,-12);cont(-14,0,-20,10,-12);cont(-14,8,-20,10,-12);cont(12,0,-20,36,-12);
 cont(-36,0,0,-12,8);cont(-12,0,0,12,8);cont(-12,8,0,12,8);cont(12,0,0,36,8);
 // open upper container (goal)
 const gm=T.ribbed('#d8d4cc',8);box(20,8,0,44,8.3,8,gm,{cp:true});box(20,8.3,0,44,16,.3,gm);box(20,8.3,7.7,44,16,8,gm);box(43.7,8.3,0,44,16,8,gm);box(20,15.7,0,44,16,8,gm);
 const dr=T.plain(0xbcb8b0,{metalness:.4,roughness:.5});const d1=deco(19.6,8.3,-3.8,19.9,15.7,0,dr);const d2=deco(19.6,8.3,8,19.9,15.7,11.8,dr);
 label('누메아행','#ffd070',10,32,12,8.05,0);pt(0xffc070,40,32,12,4);
 // cranes, ship, poles
 const crM=T.plain(0xd05a2a,{metalness:.5,roughness:.5});
 for(const x of[-44,48]){deco(x,0,-24,x+1.6,34,-22.4,crM);deco(x,0,12,x+1.6,34,13.6,crM);}deco(-44,32,-24,49.6,34,13.6,crM,{cast:false});
 const spr=new THREE.Group();{const b=new THREE.Mesh(new THREE.BoxGeometry(24,1.4,8.6),T.plain(0xe8b02a,{metalness:.5}));spr.add(b);for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,16),T.plain(0x222222));c.position.set(s*8,8.5,0);spr.add(c);}}
 A.sweep({model:spr,size:[24,2,8.6],pos:t=>{const c=t%12;if(c>8)return null;return new V(-40+c/8*56,17.3,4);},msg:'크레인 집게에 휩쓸릴 뻔했어요!',push:new V(0,0,-5)});
 box(-70,0,40,70,20,45,T.plain(0x2a2e3a,{metalness:.4}),{cast:false});deco(-20,20,40,10,34,45,T.plain(0xe8e8e0));for(let x=-18;x<8;x+=3)deco(x,28,39.9,x+2,30,40,T.glow(0xffe0a0,1),{cast:false});
 for(const [x,z] of [[-50,-8],[0,-8],[46,-8]]){deco(x,0,z,x+.8,26,z+.8,T.plain(0x444444,{metalness:.6}));mesh(new THREE.BoxGeometry(3,.6,1.4),T.glow(0xffb050,2),x+.4,26,z+.4,{cast:false});pt(0xffa040,500,x+.4,25,z+.4);}
 box(29,0,-7,31,2,-5,T.plain(0xe8c020),{cp:true});
 A.patrol({model:C.forklift(),pts:[[-50,0,-6],[50,0,-6]],speed:5.5,r:4.2,yMax:10,pingpong:true,msg:'지게차에 치일 뻔했어요!'});
 A.patrol({model:C.rat(0x4a3e36),pts:[[-36,8,4],[-14,8,4]],speed:2.6,r:1.2,yMax:2,pingpong:true,phase:2,msg:'항구 쥐에게 물릴 뻔했어요!'});
 const obj={};
 return {title:'컨테이너 항구',desc:'노을 지는 컨테이너 항구에 도착했어요. 바닥을 누비는 지게차를 피해 컨테이너를 타고 오르고, 크레인 집게를 조심하며 누메아(뉴칼레도니아)행 컨테이너에 숨어드세요.',winSub:'크레가 누메아행 컨테이너에 몸을 숨겼어요',
  start:new V(-55,R+.01,-6),yaw:-Math.PI/2,cam:[-69,.3,-44,69,40,39.5],floor,
  leaves:[[0,16.6,4],[-2,16.6,-16],[30,2.6,-6]],drops:[[-24,8.4,4],[24,8.4,4],[-40,.4,-8]],
  OBJ:[['goal','누메아행 컨테이너 안으로 숨기']],obj,
  hintStart:'지게차가 다니는 바닥은 위험해요. 컨테이너 벽을 타고 올라가세요',bounds:[-70,-45,70,45],mapBg:'rgba(56,56,62,.9)',mapSpan:40,
  map:[[-40,-20,-16,-12,'#b5452f'],[-14,-20,10,-12,'#2f6fb5'],[12,-20,36,-12,'#3a8a4a'],[-36,0,-12,8,'#c99a2a'],[-12,0,12,8,'#7a7a80'],[12,0,36,8,'#8a3a6a'],[20,0,44,8,'#ffd070'],[-70,40,70,45,'#2a2e3a']],
  goal(){return[24,4];},reset(){},
  pill(t){const c=t%12;if(c<=8)return['크레인 집게 이동 중','warn'];return[`크레인 다시 움직이기까지 ${Math.ceil(12-c)}초`,''];},
  check(){const p=A.G.pos;return p.x>20.4&&p.x<43.6&&p.z>.3&&p.z<7.7&&p.y>8&&p.y<15.7;}};
}

/* ===== 8. 화물선 선창 ===== */
function ch8(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x07080a);S.fog=new THREE.Fog(0x0e0c0a,30,90);A.renderer.toneMappingExposure=1.3;
 hemi(0x8a7a6a,0x1a1410,.4);
 const steel=T.ribbed('#4a4e52',6),fl=T.metal('#3a3c3e',6),crate=T.planks('#9a7a4a',4),crate2=T.planks('#6a7a4a',4);
 const floor=box(-30,-1,-12,30,0,12,fl);
 box(-31,0,-13,31,23,-12,steel,{cast:false});box(-31,0,12,31,23,13,steel,{cast:false});box(-31,0,-12,-30,23,12,steel,{cast:false});box(30,0,-12,31,23,12,steel,{cast:false});
 box(-30,22,-12,26,23,12,steel,{cast:false});box(26,22,-12,30,23,-2,steel,{cast:false});box(26,22,2,30,23,12,steel,{cast:false});
 for(let x=-28;x<30;x+=8)deco(x,20,-12,x+.6,22,12,T.plain(0x2a2c2e,{metalness:.6}),{cast:false});
 box(-30,7.5,-12,30,8.5,-11,T.plain(0x6a4a2a,{metalness:.5,roughness:.5}),{cp:true});box(-30,14,11,30,15,12,T.plain(0x2a5a6a,{metalness:.5}),{cp:true});
 // ladder to the hatch
 box(29,0,-1,30,22,1,T.plain(0xc0a020,{metalness:.5}));for(let y=1;y<22;y+=1.2)deco(28.8,y,-1,29,y+.2,1,T.plain(0xd8b830,{metalness:.6}),{cast:false});
 const sky=mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({color:0x6a7a9a}),28,24,0,{cast:false});sky.rotation.x=Math.PI/2;
 pt(0x9ab0d0,60,28,21,0);
 const stacks=[[-28,0,-2,-24,4,2,crate],[-18,0,4,-12,6,10,crate2],[-6,0,-10,0,5,-4,crate],[-6,5,-9,-1,10,-5,crate2],[6,0,3,12,4,9,crate],[16,0,-10,22,7,-5,crate2],[22,0,4,27,6,9,crate]];
 for(const s of stacks)box(...s,{cp:true});
 deco(-24,0,-11,-14,4,-6,T.plain(0x3a3a3a,{metalness:.6}));box(-24,0,-11,-14,4,-6,null);
 const lamps=[];for(const [x,z] of [[-20,0],[0,0],[18,0]]){const g=new THREE.Group();g.position.set(x,22,z);const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,5),T.plain(0x111111));c.position.y=-2.5;g.add(c);const b=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),T.glow(0xffb060,2.5));b.position.y=-5;g.add(b);const l=new THREE.PointLight(0xffa050,140,0,2);l.position.y=-5.5;g.add(l);A.WG.add(g);lamps.push(g);}
 label('비상구','#5aff7a',6,29.9,24.5,4,-Math.PI/2);
 A.patrol({model:C.rat(),pts:[[-20,0,-3],[14,0,-3],[14,0,1],[-20,0,1]],speed:3.4,r:1.3,yMax:2,msg:'선창의 쥐에게 물릴 뻔했어요!'});
 A.patrol({model:C.rat(0x3a2e26),pts:[[20,0,-4],[28,0,-4],[28,0,4],[20,0,4]],speed:2.6,r:1.3,yMax:2,phase:3,msg:'사다리 밑 쥐에게 물릴 뻔했어요!'});
 A.patrol({model:C.rat(0x5a4a40),pts:[[-28,8.5,-11.5],[28,8.5,-11.5]],speed:2,r:1.2,yMax:2,pingpong:true,phase:12,msg:'배관 위 쥐에게 물릴 뻔했어요!'});
 const obj={};
 return {title:'화물선 선창',desc:'컨테이너가 실린 화물선이 바다로 나왔어요. 어두운 선창에는 쥐들이 돌아다니고 배가 계속 흔들려요. 상자와 배관을 타고 이동해 노란 사다리로 갑판 출입구까지 올라가세요.',winSub:'크레가 갑판으로 올라왔어요',
  start:new V(-26,4+R+.01,0),yaw:-Math.PI/2,cam:[-29.5,.3,-11.5,29.5,21.5,11.5],floor,
  leaves:[[0,9,-11.5],[-3.5,10.6,-7],[24.5,6.6,6.5]],drops:[[-10,.4,6],[10,8.9,-11.5],[19,7.4,-7.5]],
  OBJ:[['goal','노란 사다리를 타고 갑판 출입구로 나가기']],obj,
  hintStart:'배가 흔들려서 바닥에 있으면 옆으로 밀려요. 쥐를 조심하세요',bounds:[-30,-12,30,12],mapBg:'rgba(60,60,64,.9)',mapSpan:30,
  map:[...stacks.map(s=>[s[0],s[2],s[3],s[5],'#9a7a4a']),[-30,-12,30,-11,'#6a4a2a'],[29,-1,30,1,'#c0a020']],
  goal(){return[28.5,0];},reset(){},
  update(dt,t){const G=A.G;if(G.mode==='ground'&&G.grounded)G.vel.z+=Math.sin(t*.8)*5*dt;},
  anim(dt,t){lamps.forEach((l,i)=>{l.rotation.x=Math.sin(t*.8+i)*.12;});A.S.userData.roll=Math.sin(t*.8)*.03;},
  check(){const p=A.G.pos;return p.x>26&&p.y>21.5&&p.z>-2&&p.z<2;}};
}

/* ===== 9. 폭풍의 갑판 ===== */
function ch9(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 const bg=new THREE.Color(0x0a0e16);S.background=bg;S.fog=new THREE.FogExp2(0x141c28,.012);A.renderer.toneMappingExposure=1.3;
 const sky=K.skyGrad([[0,'#05070c'],[.45,'#1a2230'],[.5,'#2a3444'],[1,'#05070c']]);
 const hm=hemi(0x7a8aa8,0x101418,.6);const sun=K.sun(0x8a9ab8,.7,[20,60,30],[0,0,0],50);
 const deck=T.metal('#5a3a2a',8);const floor=box(-40,-2,-10,40,0,10,deck);
 box(-40,0,-10.5,40,1.5,-10,T.plain(0xdedede,{metalness:.5}));box(-40,0,10,40,1.5,10.5,T.plain(0xdedede,{metalness:.5}));
 box(-40,-14,-10.5,40,-2,10.5,T.plain(0x1a2a3a,{metalness:.4}),{cast:false});
 const cols=['#b5452f','#2f6fb5','#3a8a4a','#c99a2a','#7a7a80'];
 [-28,-16,-4,8,20].forEach((x,i)=>{box(x,0,-4,x+6,2.6,3,T.ribbed(cols[i],6),{cp:true});});
 box(-4,2.6,-3.5,1,5.2,2.5,T.ribbed('#8a3a6a',6),{cp:true});box(20,2.6,-3.5,25,5.2,2.5,T.ribbed('#c99a2a',6),{cp:true});
 box(12,0,5,15,2,8,T.plain(0x3a5a3a,{metalness:.5}),{cp:true});box(-12,0,-8,-9,2,-5,T.plain(0x3a5a3a,{metalness:.5}),{cp:true});
 box(-40,0,-3,-34,2.8,3,T.plain(0x4a4e52,{metalness:.5}),{cp:true});deco(-38.5,2.8,-1.5,-35.5,3.4,1.5,T.plain(0x3a3e42,{metalness:.6}));
 // bow
 box(36,0,-6,40,1.2,6,T.plain(0x6a3a2a,{metalness:.4}),{cp:true});deco(38,1.2,-.3,38.6,14,.3,T.plain(0xdedede,{metalness:.6}));
 // sea
 const sg=new THREE.PlaneGeometry(500,500,80,80);sg.rotateX(-Math.PI/2);const sea=mesh(sg,new THREE.MeshStandardMaterial({color:0x0e2a3a,roughness:.25,metalness:.2,envMap:A.envTex,envMapIntensity:.5}),0,-6,0,{cast:false});sea.receiveShadow=false;
 const base=Float32Array.from(sg.attributes.position.array);
 for(const [x,z,h] of [[320,40,60],[360,-30,90],[300,-80,50]]){const m=mesh(new THREE.ConeGeometry(h*1.4,h,8),T.plain(0x0c1a14),x,h/2-8,z,{cast:false});}
 const rn=K.rain(2600,[-45,-20,45,20],30,-1);
 const wv=new THREE.Mesh(new THREE.BoxGeometry(84,3.6,6),new THREE.MeshStandardMaterial({color:0xcfe4ee,transparent:true,opacity:.55,roughness:.1,envMap:A.envTex}));
 A.sweep({model:wv,size:[84,3.6,6],pos:t=>{const c=t%8;if(c<6.5)return null;return new V(0,.6,14-(c-6.5)/1.5*28);},msg:'파도에 휩쓸렸어요! 파도가 오기 전에 높은 곳으로 올라가세요',push:new V(0,0,-7)});
 A.patrol({model:C.bird(0xe8e8e8,1.2,true),pts:[[-30,8,-6],[30,8,6],[30,8,-6],[-30,8,6]],speed:6,r:1,yMin:-1,yMax:1,msg:''}).noMap=true;
 const obj={};let flash=0;
 return {title:'폭풍의 갑판',desc:'갑판 위는 폭풍우가 몰아쳐요. 8초마다 큰 파도가 갑판을 덮치니, 파도가 오기 전에 컨테이너 위로 올라가세요. 뱃머리까지 가면 수평선 너머로 섬이 보여요.',winSub:'수평선 너머로 뉴칼레도니아가 보여요',
  start:new V(-35,2.8+R+.01,0),yaw:-Math.PI/2,cam:[-44,.3,-18,44,30,18],floor,
  leaves:[[-1.5,5.8,-.5],[22.5,5.8,-.5],[13.5,2.6,6.5]],drops:[[-22,.4,6],[2,2.9,0],[-10.5,2.4,-6.5]],
  OBJ:[['goal','파도를 피해 뱃머리까지 가기']],obj,
  hintStart:'파도 경고가 뜨면 컨테이너 위로 올라가요',bounds:[-40,-10,40,10],mapBg:'rgba(90,58,42,.9)',mapSpan:30,
  map:[...[-28,-16,-4,8,20].map(x=>[x,-4,x+6,3,'#8a8a90']),[36,-6,40,6,'#6a3a2a']],
  goal(){return[38,0];},reset(){},
  pill(t){const c=t%8;if(c<6.5)return[c>4.5?'큰 파도가 와요! 높은 곳으로':`다음 파도까지 ${Math.ceil(6.5-c)}초`,c>4.5?'warn':''];return['파도가 덮치는 중','warn'];},
  anim(dt,t){rn.tick(dt);const p=sg.attributes.position.array;for(let i=0;i<p.length;i+=3){const x=base[i],z=base[i+2];p[i+1]=Math.sin(x*.05+t*1.3)*1.6+Math.cos(z*.07+t*.9)*1.2+Math.sin((x+z)*.11+t*2)*.5;}sg.attributes.position.needsUpdate=true;sg.computeVertexNormals();
   flash-=dt;if(flash<-5-Math.random()*4)flash=.25;const f=flash>0?1:0;hm.intensity=.6+f*3;bg.setRGB(.04+f*.3,.055+f*.3,.09+f*.35);},
  check(){const p=A.G.pos;return p.x>36.2;}};
}

/* ===== 10. 뉴칼레도니아 ===== */
function ch10(A){
 const {THREE,V,S,R}=A;const K=kit(A),C=critters(A),{T,box,deco,mesh,pt,hemi,label}=K;
 S.background=new THREE.Color(0x8ac4e8);S.fog=new THREE.FogExp2(0xa8d0c8,.008);A.renderer.toneMappingExposure=1.05;
 K.skyGrad([[0,'#3a8ad8'],[.45,'#9ad0f0'],[.5,'#e8f4f0'],[1,'#3a5a3a']]);
 hemi(0xcfe8ff,0x3a4a20,1.1);const sun=K.sun(0xfff0d0,3,[40,90,30],[0,20,0],60,260);
 const floor=box(-34,-1,-40,50,0,40,T.grass('#4a6a2a'));box(-60,-1,-40,-34,-.2,40,T.sand());
 const sea=mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({color:0x2a9ab8,roughness:.15,metalness:.1,envMap:A.envTex,envMapIntensity:.5}),-200,-.6,0,{cast:false});sea.rotation.x=-Math.PI/2;
 const bark=A.barkMat,fol=T.foliage('#2f6a26');
 const tiers=[[7,0,10],[4.5,10,22],[3,22,34],[2,34,46]];
 for(const [h,y0,y1] of tiers)box(-h,y0,-h,h,y1,h,bark,{cp:true});
 for(let k=0;k<26;k++){const a=k/26*6.28,r=4+A.rnd()*7,y=48+A.rnd()*8;const b=mesh(new THREE.IcosahedronGeometry(3+A.rnd()*3,1),fol,Math.cos(a)*r,y,Math.sin(a)*r);b.scale.y=.55;}
 for(let k=0;k<10;k++){const c=new THREE.CatmullRomCurve3([new V((A.rnd()-.5)*8,50,(A.rnd()-.5)*8),new V((A.rnd()-.5)*16,30,(A.rnd()-.5)*16),new V((A.rnd()-.5)*18,8+A.rnd()*10,(A.rnd()-.5)*18)]);mesh(new THREE.TubeGeometry(c,20,.12,5),T.plain(0x3a5a22),0,0,0);}
 for(let i=0;i<22;i++){const x=-28+A.rnd()*76,z=(A.rnd()-.5)*76;if(Math.hypot(x,z)<14)continue;const h=20+A.rnd()*25;deco(x-1,0,z-1,x+1,h,z+1,bark);for(let k=0;k<5;k++){const b=mesh(new THREE.IcosahedronGeometry(3+A.rnd()*2,1),fol,x+(A.rnd()-.5)*6,h+A.rnd()*3,z+(A.rnd()-.5)*6);b.scale.y=.6;}}
 for(let i=0;i<160;i++){const l=new THREE.Mesh(A.leafGeo,A.leafMats[i%3]);l.scale.setScalar(1.5+A.rnd()*2);const x=-32+A.rnd()*80,z=(A.rnd()-.5)*78;if(Math.abs(x)<8&&Math.abs(z)<8)continue;l.position.set(x,0,z);l.rotation.set(-1-A.rnd()*.5,A.rnd()*6,0,'YXZ');A.WG.add(l);}
 for(const [x,z,s] of [[-20,12,3],[16,-18,4],[24,14,2.5]]){box(x-s,0,z-s,x+s,s*1.2,z+s,T.rock(),{cp:true,round:s*.5});}
 // wild crested geckos waiting at the top
 const wild=[];for(const [x,z,ry,o] of [[-1,1,2.4,{base:'#9a4a1a',cream:'#e0a050',rust:'#6a2a0a',dark:'#2a1a10'}],[1.2,-.8,-.9,{base:'#8a7a5a',cream:'#e8dcc0',rust:'#a85a20',dark:'#2e2824'}]]){const g=A.makeGecko(THREE,{scale:1/3,...o});g.root.position.set(x,46+R,z);g.root.rotation.y=ry;A.WG.add(g.root);wild.push(g);}
 A.patrol({model:C.rat(0x6a5a4a),pts:[[-11,0,-11],[11,0,-11],[11,0,11],[-11,0,11]],speed:3.6,r:1.3,yMax:2,msg:'외래종 쥐에게 물릴 뻔했어요!'});
 A.patrol({model:C.rat(0x5a4a3a),pts:[[-5.75,10,-5.75],[5.75,10,-5.75],[5.75,10,5.75],[-5.75,10,5.75]],speed:2.2,r:1.2,yMax:2,phase:5,msg:'나무 위의 쥐에게 물릴 뻔했어요!'});
 A.patrol({model:C.rat(0x4a3a2e),pts:[[-3.75,22,-3.75],[3.75,22,-3.75],[3.75,22,3.75],[-3.75,22,3.75]],speed:1.8,r:1.1,yMax:2,phase:2,msg:'나무 위의 쥐에게 물릴 뻔했어요!'});
 const obj={tree:false};
 return {title:'뉴칼레도니아',desc:'드디어 고향 뉴칼레도니아의 해변이에요! 숲 한가운데 가장 큰 나무 꼭대기에서 야생 크레스티드 게코들이 기다리고 있어요. 외래종 쥐를 피해 나무를 끝까지 올라가세요.',winSub:'고향 숲 꼭대기에서 야생 크레들을 만났어요',
  start:new V(-44,R+.01,0),yaw:-Math.PI/2,cam:[-60,.3,-40,50,70,40],floor,
  leaves:[[6,10.6,6],[-4,22.6,-4],[2.5,34.6,2.5]],drops:[[5,10.4,-6],[-3.8,22.4,3.8],[0,34.4,-2.6]],foods:[{p:[4,22.5,0],msg:'잘 익은 무화과를 먹었어요! 기력이 가득 찼어요'}],
  OBJ:[['tree','숲 한가운데 큰 나무에 도착하기'],['goal','나무 꼭대기에서 야생 크레들 만나기']],obj,
  hintStart:'큰 나무는 층층이 굵어요. 층마다 쉬면서 기력을 회복하세요',bounds:[-60,-40,50,40],mapBg:'rgba(74,106,42,.9)',mapSpan:36,
  map:[[-60,-40,-34,40,'#d9c79a'],[-7,-7,7,7,'#6b4a30'],[-4.5,-4.5,4.5,4.5,'#7b5a40'],[-3,-3,3,3,'#8b6a50'],[-2,-2,2,2,'#ffd070']],
  goal(){return this.obj.tree?[0,0]:[-8,0];},reset(){},
  anim(dt){wild.forEach(g=>g.update(dt,0));},
  check(){const p=A.G.pos;if(!obj.tree&&Math.abs(p.x)<7.6&&Math.abs(p.z)<7.6){obj.tree=true;A.toast('큰 나무에 도착! 층층이 올라가 꼭대기로 가세요',3.5);renderObjX(A);}
   return p.y>45.8&&Math.abs(p.x)<2.1&&Math.abs(p.z)<2.1;}};
}
function stub(n){return A=>{const {THREE,V,S,R}=A;const K=kit(A);S.background=new THREE.Color(0x202028);K.hemi(0xffffff,0x444444,1);const floor=K.box(-20,-1,-20,20,0,20,K.T.concrete());return{title:TITLES[n-2],desc:'제작 중',start:new V(0,R+.01,0),floor,OBJ:[['goal','목표 지점']],obj:{},bounds:[-20,-20,20,20],goal(){return[10,0]},reset(){},check(){return A.G.pos.x>10;}};};}
export {ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10};export const CHAPTERS=[ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10];
