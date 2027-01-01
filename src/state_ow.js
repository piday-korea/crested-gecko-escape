/* ---------- open world engine ---------- */
let playing=false,won=false,T=0,clock=0,jumpQ=false,elapsed=0;
const OFF=new V();let curReg=null;
const hazards=[],regions=[];let leaves=[],drops=[],foods=[];
const L={floor:null,fallMsg:null};
const seen={};
function hint(k,msg){if(seen[k])return;seen[k]=1;toast(msg,4.5);}
let toastT=null;
function toast(msg,sec=3.2){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),sec*1000);}
function fail(msg){if(G.dead)return;G.dead=true;toast(msg,3.6);$('flash').style.opacity=.85;setTimeout(()=>{respawn();$('flash').style.opacity=0;G.dead=false;},700);}
function respawn(){G.pos.copy(cp);G.vel.set(0,0,0);G.mode='ground';G.grounded=false;G.support=null;G.stamina=100;G.airPeak=cp.y;G.flip=false;G.jumped=false;}
let droppedTail=null;
function dropTail(){G.hasTail=false;droppedTail={g:gk.cutTail(scene),t:0};$('tail').textContent='꼬리 없음 (다시 자라지 않아요)';}
function hit(msg,kn,resetTo){if(G.inv>0||G.dead)return;if(G.hasTail){dropTail();G.inv=2;const k=(kn||new V()).clone();k.y=4;if(G.mode==='wall')detach(k);else{G.vel.copy(k);G.grounded=false;G.jumped=true;}toast('꼬리를 잘라 위기를 피했어요! 크레스티드 게코의 꼬리는 다시 자라지 않아요',4.5);}else{if(resetTo)cp.copy(resetTo);fail(msg);}}
/* hazards keep the offset of the region they were made in */
function patrol({model,pts,speed=3,r=1.2,yMin=-1e9,yMax=1e9,msg,pingpong=false,phase=0}){
 WG.add(model);const off=OFF.clone(),reg=curReg;const P=pts.map(p=>new V(...p));if(!pingpong)P.push(P[0]);const segL=[];let tot=0;for(let i=0;i<P.length-1;i++){const l=P[i].distanceTo(P[i+1]);segL.push(l);tot+=l;}
 const h={model,msg,reg,off,t:phase,dir:new V(),update(dt){h.t+=dt;let d=h.t*speed;let back=false;if(pingpong){d%=tot*2;if(d>tot){d=tot*2-d;back=true;}}else d%=tot;let i=0;while(i<segL.length-1&&d>segL[i]){d-=segL[i];i++;}const a=P[i],b=P[i+1];model.position.lerpVectors(a,b,segL[i]?d/segL[i]:0);h.dir.subVectors(b,a).normalize();if(back)h.dir.negate();model.rotation.y=Math.atan2(h.dir.x,h.dir.z);},
  check(){const dx=G.pos.x-off.x-model.position.x,dz=G.pos.z-off.z-model.position.z,y=G.pos.y-off.y;return dx*dx+dz*dz<r*r&&y>model.position.y+yMin&&y<model.position.y+yMax;},
  kn(){return new V(G.pos.x-off.x-model.position.x,0,G.pos.z-off.z-model.position.z).normalize().multiplyScalar(6);},
  wx(){return model.position.x+off.x;},wz(){return model.position.z+off.z;},
  anim(dt){model.userData.anim?.(dt,speed);}};
 h.update(0);hazards.push(h);return h;}
function sweep({model,size,pos,msg,push}){
 if(model)WG.add(model);const off=OFF.clone(),reg=curReg;const hs=new V(...size).multiplyScalar(.5);
 const h={model,msg,reg,off,on:false,c:new V(),update(dt,T){const p=pos(T);h.on=!!p;if(p){h.c.copy(p);if(model){model.visible=true;model.position.copy(p);}}else if(model)model.visible=false;},
  check(){if(!h.on)return false;const dx=Math.max(0,Math.abs(G.pos.x-off.x-h.c.x)-hs.x),dy=Math.max(0,Math.abs(G.pos.y-off.y-h.c.y)-hs.y),dz=Math.max(0,Math.abs(G.pos.z-off.z-h.c.z)-hs.z);return dx*dx+dy*dy+dz*dz<R*R;},
  kn(){return push?push.clone():new V();},wx(){return h.c.x+off.x;},wz(){return h.c.z+off.z;},anim(dt){model?.userData.anim?.(dt);}};
 hazards.push(h);return h;}
function mkLeaf(p){const g=new THREE.Group();const m=new THREE.Mesh(leafGeo,glowLeafMat);m.position.y=-.3;m.scale.setScalar(.45);g.add(m);g.position.set(...p);WG.add(g);return{m:g,got:false,wp:new V(...p).add(OFF),reg:curReg};}
function mkDrop(p){const m=new THREE.Mesh(new THREE.SphereGeometry(.14,14,10),dropM);m.scale.set(1,1.25,.7);m.position.set(...p);WG.add(m);return{m,t:0,wp:new V(...p).add(OFF)};}
const sunDir=new V(-40,90,-60).normalize();
const gproxy=off=>{const lp=new V();return new Proxy(G,{get(t,k){if(k==='pos')return lp.copy(t.pos).sub(off);return t[k];},set(t,k,v){t[k]=v;return true;}});};
const api=(g,off,open)=>({THREE,V,S:scene,WG:g,renderer,envTex,addBox,deco,plane,std,tex,cv,rnd,unit,R,leafGeo,leafMats,stemMat,floorMat,walnut,walnutDark,wallMat,trimMat,fabricMap,rugMat,barkMat,winMats,skyTex,neonSign,RoundedBoxGeometry,patrol,sweep,hit,toast,hint,fail,G:gproxy(off),get cp(){return cp;},makeGecko,lerp,clamp,ease,renderObj:()=>{},open});
function region(name,off,build,o={}){
 const g=new THREE.Group();g.position.copy(off);scene.add(g);const r={name,g,off:off.clone(),box:o.box,visR:o.visR??220,far:!!o.far,useAtmo:!!o.useAtmo,onGoal:o.onGoal,vis:true};
 const pw=WG;WG=g;OFF.copy(off);curReg=r;scene.background=null;scene.fog=null;renderer.toneMappingExposure=1.3;
 const Lr=build(api(g,off,!o.far));r.L=Lr;r.atmo={bg:scene.background,fog:scene.fog,exp:renderer.toneMappingExposure};
 if(Lr.floor)Lr.floor.isFloor=true;
 takeLights(r);
 g.traverse(ob=>{const m=ob.material;if(!m||!m.isMeshStandardMaterial||m.envMap)return;if(m.metalness>.3){m.envMap=envTex;m.envMapIntensity=.25;}});
 for(const p of (Lr.leaves||[]))leaves.push(mkLeaf(p));for(const p of (Lr.drops||[]))drops.push(mkDrop(p));
 for(const f of (Lr.foods||[])){const m=f.mesh||new THREE.Mesh(new THREE.SphereGeometry(.22,14,10),std({color:0xffd23a,emissive:0x553300,roughness:.35}));if(!f.mesh)m.position.set(...f.p);g.add(m);const wp=m.position.clone().add(off);foods.push({m,got:false,msg:f.msg,wp});}
 WG=pw;OFF.set(0,0,0);curReg=null;regions.push(r);return r;}
/* fixed light budget: region lights become proxies fed into a small pool, so the shader never recompiles */
const lightProxies=[];const POOL=8;const pool=[];
function takeLights(r){r.g.updateMatrixWorld(true);const ls=[];r.g.traverse(o=>{if(o.isLight)ls.push(o);});r.hemi=null;r.sun=null;
 for(const l of ls){if(l.isHemisphereLight){if(!r.hemi)r.hemi={c:l.color.clone(),g:l.groundColor.clone(),i:l.intensity};}
  else if(l.isDirectionalLight){if(!r.sun&&l.intensity>0){const d=new V();l.getWorldPosition(d);const t=new V();l.target.getWorldPosition(t);r.sun={c:l.color.clone(),i:l.intensity,dir:d.sub(t).normalize()};}}
  else{const wp=new V();l.getWorldPosition(wp);lightProxies.push({l,wp,reg:r});}
  l.parent.remove(l);if(l.target&&l.target.parent)l.target.parent.remove(l.target);}}
function initPool(){for(let i=0;i<POOL;i++){const p=new THREE.PointLight(0xffffff,0,60,2);scene.add(p);pool.push(p);}}
const cand=[];
let feedN=0;function feedPool(){if((feedN++)%6)return;cand.length=0;const cp2=camera.position;for(const x of lightProxies){if(!x.reg.vis||x.l.intensity<=0)continue;x.d=x.wp.distanceToSquared(G.pos);cand.push(x);}cand.sort((a,b)=>a.d-b.d);
 for(let i=0;i<POOL;i++){const p=pool[i],x=cand[i];if(!x){p.intensity=0;continue;}p.position.copy(x.wp);p.color.copy(x.l.color);p.intensity=x.l.intensity*(x.l.isSpotLight?.35:1);p.distance=x.l.distance||0;p.decay=x.l.decay??2;}}
const inBox=(b,p,m=0)=>b&&p.x>b[0]-m&&p.x<b[3]+m&&p.y>b[1]-m&&p.y<b[4]+m&&p.z>b[2]-m&&p.z<b[5]+m;
const boxDist=(b,p)=>Math.hypot(Math.max(0,b[0]-p.x,p.x-b[3]),Math.max(0,b[1]-p.y,p.y-b[4]),Math.max(0,b[2]-p.z,p.z-b[5]));
let here=null;
function updateRegions(){
 let best=null;for(const r of regions){const d=boxDist(r.box,G.pos);const v=d<r.visR;if(v!==r.vis){r.vis=v;r.g.visible=v;}if(d<=0&&(!best||(r.box[3]-r.box[0])<(best.box[3]-best.box[0])))best=r;}
 if(best!==here){here=best;const a=here&&here.useAtmo?here.atmo:cityAtmo;scene.background=a.bg;scene.fog=a.fog;renderer.toneMappingExposure=a.exp;const z=here&&here.useAtmo?here:null;
  if(z&&z.hemi){hemiG.color.copy(z.hemi.c);hemiG.groundColor.copy(z.hemi.g);hemiG.intensity=z.hemi.i;}else{hemiG.color.set(0x8090d0);hemiG.groundColor.set(0x2a2018);hemiG.intensity=.9;}
  if(z&&z.sun){moonG.color.copy(z.sun.c);moonG.intensity=z.sun.i;sunDir.copy(z.sun.dir);}else{moonG.color.set(0x9bb0ff);moonG.intensity=.9;sunDir.set(-40,90,-60).normalize();}
  $('mch').textContent=here?here.name:'바깥';}
}
/* story: optional guide toward home */
let story=0;
const STORY=[['사육장을 나와 방문 아래 틈으로',()=>W.door],['거실을 지나 베란다로',()=>W.balcony],['아파트 외벽을 타고 땅으로',()=>W.yard],['도시를 가로질러 남쪽 항구의 누메아행 컨테이너로',()=>W.cont],['선창의 노란 사다리로 갑판에 오르기',()=>W.ladder],['폭풍을 뚫고 뱃머리로',()=>W.bow],['고향 숲의 가장 큰 나무 꼭대기로',()=>W.tree],['자유롭게 고향 숲을 탐방하기',()=>W.tree]];
function advance(n,msg){if(n>story){story=n;if(msg)toast(msg,4.5);renderObj();}}
function teleport(p,msg){$('flash').style.opacity=1;G.pos.copy(p);cp.copy(p);G.vel.set(0,0,0);G.mode='ground';G.grounded=false;G.airPeak=p.y;G.stamina=100;updateRegions();camera.position.copy(p).add(new V(2,1.5,2));setTimeout(()=>{$('flash').style.opacity=0;},500);if(msg)toast(msg,5);}
function update(dt){
 const inp=readInput(),jump=jumpQ;jumpQ=false;elapsed+=dt;
 if(keys.KeyQ){cam.yaw+=1.8*dt;cam.lastUser=clock;}if(keys.KeyE){cam.yaw-=1.8*dt;cam.lastUser=clock;}
 G.grabCD-=dt;G.inv-=dt;
 updateRegions();
 for(const r of regions)if(r.vis)r.L.update?.(dt,T);
 for(const h of hazards)if(!h.reg||h.reg.vis)h.update(dt,T);
 if(G.mode==='wall')wallStep(dt,inp,jump);else groundStep(dt,inp,jump);
 if(G.dead)return;
 for(const h of hazards){if(G.dead)break;if((!h.reg||h.reg.vis)&&G.inv<=0&&h.check())hit(h.msg,h.kn(),h.reset);}
 if(G.dead)return;
 for(const l of leaves)if(!l.got&&G.pos.distanceTo(l.wp)<.6){l.got=true;l.m.visible=false;const n=leaves.filter(x=>x.got).length;$('leaves').innerHTML=`고향의 기억 <b>${n}</b>/${leaves.length}`;toast(`고향의 기억 조각을 찾았어요 (${n}/${leaves.length})`);}
 for(const d of drops){if(d.t>0){d.t-=dt;if(d.t<=0)d.m.visible=true;continue;}if(G.pos.distanceTo(d.wp)<.55){d.t=12;d.m.visible=false;G.stamina=Math.min(100,G.stamina+45);toast('물방울을 핥아 기력을 회복했어요');}}
 for(const f of foods){if(f.got)continue;if(G.pos.distanceTo(f.wp)<.7){f.got=true;f.m.visible=false;G.stamina=100;toast(f.msg||'냠! 기력이 가득 찼어요');}}
 if(G.grounded&&G.support&&G.support.cp)cp.copy(G.pos);
 for(const r of regions){if(!r.vis||!r.L.check)continue;if(!inBox(r.box,G.pos,2)&&!r.alwaysCheck)continue;const w=r.L.check(dt,T);if(G.dead)return;if(w&&r.onGoal)r.onGoal();}
 W.checkStory();
 if(G.pos.y<-2.5&&!(here&&here.far))fail('바다에 빠졌어요! 크레스티드 게코는 수영을 못해요');
 if(G.pos.y<-40)fail('어딘가로 떨어졌어요');
}
function win(){playing=false;won=true;const n=leaves.filter(x=>x.got).length,m=Math.floor(elapsed/60),s=Math.floor(elapsed%60);
 $('res').innerHTML=`여행 시간 <b>${m}분 ${String(s).padStart(2,'0')}초</b><br>고향의 기억 <b>${n}/${leaves.length}</b><br>꼬리 <b>${G.hasTail?'지켜냄':'잘라냄'}</b>`;
 document.body.classList.add('menu');clearTimeout(toastT);$('toast').classList.remove('show');$('win').classList.remove('hide');$('pill').classList.remove('show');}
function renderObj(){const s=STORY[Math.min(story,STORY.length-1)];$('obj').innerHTML=`<li class="now">${s[0]}<span id="odist"></span></li>`;}
