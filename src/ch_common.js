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
