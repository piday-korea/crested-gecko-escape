import re,sys,os
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'..','index.html')
src=open(HERE+'/index_v2.html').read()
lines=src.split('\n')
def L(a,b): return '\n'.join(lines[a-1:b])   # 1-indexed inclusive
js_start=[i for i,l in enumerate(lines,1) if l.startswith('import * as THREE')][0]
head=L(1,js_start-1)
# ---------- HTML edits ----------
head=head.replace('<title>크레의 대탈출 챕터 1</title>','<title>크레의 대탈출</title>')
head=head.replace('content="실사풍 크레스티드 게코가 유리 사육장을 탈출해','content="실사풍 크레스티드 게코가 10개 챕터에 걸쳐 사육장, 거실, 아파트 외벽, 밤 골목, 지하철역, 비 오는 공원, 컨테이너 항구, 화물선, 폭풍 갑판을 지나 고향 뉴칼레도니아 숲까지 가는 3D 탈출 게임. 유리 사육장을 탈출해')
start_old=head[head.index('<div class="cine" id="start">'):head.index('<div id="loading">')]
start_new='''<div class="cine" id="start">
<h1>크레의 대탈출</h1>
<div class="sub" id="ssub">챕터 1 · 사육장 탈출</div>
<p id="sdesc"></p>
<div class="chips"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>이동, 벽에 붙기</span><span><kbd>Space</kbd>점프</span><span>마우스 드래그·<kbd>Q</kbd><kbd>E</kbd>카메라</span><span><kbd>R</kbd>체크포인트</span></div>
<div class="chsel" id="chsel"></div>
<button id="go">탈출 시작</button>
</div>
<div class="cine hide" id="win">
<h1 id="wtitle">탈출 성공</h1>
<div class="sub" id="wsub">크레가 방을 빠져나왔어요</div>
<div class="res" id="res"></div>
<p id="wnext"></p>
<div class="btns"><button id="next">다음 챕터</button><button id="again" class="ghost">다시 하기</button></div>
</div>
'''
head=head.replace(start_old,start_new)
head=head.replace('<div class="hud" id="mission"><small>챕터 1</small><h2>사육장 탈출</h2>','<div class="hud" id="mission"><small id="mch">챕터 1</small><h2 id="mtitle">사육장 탈출</h2>')
head=head.replace('body.menu .hud:not(#toast){display:none}','''body.menu .hud:not(#toast){display:none}
.chsel{display:grid;grid-template-columns:repeat(5,minmax(0,92px));gap:8px;margin:0 0 20px;max-width:520px}
.chsel button{font:700 13px/1.2 "Noto Sans KR",sans-serif;padding:8px 6px;min-height:44px;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;box-shadow:none;border:1px solid rgba(255,255,255,.2);align-self:stretch;text-align:left}
.chsel button b{display:block;font:400 15px "Black Han Sans",sans-serif;color:#ffd9a0}
.chsel button[aria-pressed=true]{background:#ffb25a;color:#241000;border-color:#ffb25a}
.chsel button[aria-pressed=true] b{color:#241000}
.btns{display:flex;gap:12px;flex-wrap:wrap}
button.ghost{background:rgba(255,255,255,.14);color:#fff;box-shadow:none}
button.ghost:hover{background:rgba(255,255,255,.24)}
@media(max-width:640px){.chsel{grid-template-columns:repeat(5,minmax(0,1fr))}.chsel button{font-size:0;padding:6px}.chsel button b{font-size:15px}}''')
head=head.replace("import { makeGecko } from './gecko.js';","import { makeGecko } from './gecko.js';\nimport { kit, ch4, ch6, ch7, ch8, ch9, ch10 } from './chapters.js';\nimport { home, facade, city, XR, ZR } from './world.js';")
# JS sections by marker line numbers
def ln(marker):
    return [i for i,l in enumerate(lines,1) if marker in l][0]
A0=js_start; Asky=ln('/* ---------- sky & city'); Alights=ln('/* ---------- lights'); Aworld=ln('/* ---------- world boxes')
Agecko=ln('/* ---------- gecko ----------'); Ahand=ln('/* ---------- keeper hand'); Apick=ln('/* ---------- pickups'); Aphys=ln('/* ---------- physics'); Astate=ln('/* ---------- game state')
Ainput=ln('/* ---------- input'); Acam=ln('/* ---------- camera & animation'); Ahud=ln('/* ---------- HUD'); Akeep=ln('/* ---------- state keep'); Aloop=ln('/* ---------- loop')
partA=L(A0,Asky-1).replace("import { makeGecko } from './gecko.js';","import { makeGecko } from './gecko.js';\nimport { kit, ch4, ch6, ch7, ch8, ch9, ch10 } from './chapters.js';\nimport { home, facade, city, XR, ZR } from './world.js';")
partA=partA.replace("scene.fog=new THREE.FogExp2(0x1a1430,.0018);","scene.fog=new THREE.FogExp2(0x1a1430,.0018);\nconst S=scene;")
partA=partA.replace("new THREE.PerspectiveCamera(55,1,0.05,1200)","new THREE.PerspectiveCamera(55,1,0.02,1200)")
ch1=L(Asky,Agecko-1).split('\n')
keep=[];moved=[]
for l in ch1:
    if l.startswith('const unit=') or l.startswith('const boxes=[]') or l.startswith('function addBox') or l.startswith('const deco=') or l.startswith('const plane=') or l.startswith('const leafShape') or l.startswith('const leafGeo') or l.startswith('const leafMats') or l.startswith('const stemMat') or l.startswith('function neonSign'):
        moved.append(l)
    else: keep.append(l)
ch1='\n'.join(keep)
glob='\n'.join(moved).replace('scene.add(','WG.add(')
glob=glob.replace('const boxes=[];','')
glob='let WG=new THREE.Group();scene.add(WG);\nconst boxes=[];\n'+glob
hand=L(Ahand,Apick-1)
pick=L(Apick,Aphys-1)
pick_keep='\n'.join(l for l in pick.split('\n') if l.startswith('const glowLeafMat') or l.startswith('const dropM'))
gecko_sec="/* ---------- gecko ---------- */\nconst SC=1/3;\nconst gk=makeGecko(THREE,{scale:SC});scene.add(gk.root);gk.root.traverse(o=>{const m=o.material;if(m&&m.isMeshPhysicalMaterial){m.envMap=envTex;m.envMapIntensity=.18;}});"
phys=L(Aphys,Astate-1)
def rp(s,a,b,cnt=1):
    assert a in s,(a[:80]); return s.replace(a,b,cnt)
phys=rp(phys,"const R=.5,GRAV=30,FALL_MAX=11;","const R=.5*SC,GRAV=30,FALL_MAX=11,RUN=4.3,CLIMB=2.9,JUMP=8.6;")
phys=rp(phys,"G.vel.x+=(wish.x*5.2-G.vel.x)*k;G.vel.z+=(wish.z*5.2-G.vel.z)*k;","G.vel.x+=(wish.x*RUN-G.vel.x)*k;G.vel.z+=(wish.z*RUN-G.vel.z)*k;")
phys=rp(phys,"G.vel.y=9.6;","G.vel.y=JUMP;")
phys=rp(phys,"fail('너무 높은 곳에서 떨어졌어요! 책상 다리나 의자를 이용해 보세요')","fail(L.fallMsg||'너무 높은 곳에서 떨어졌어요! 타고 내려갈 곳을 찾아보세요')")
phys=rp(phys,"prevSup!==floor","prevSup!==L.floor&&!groundBelow(G.pos,2.2,prevSup)")
phys=phys.replace("function findCont(","function groundBelow(p,d,sup){for(const b of boxes){if(b===sup||(sup&&b.max.y>=sup.min.y-.05&&b.max.x>sup.min.x+.01&&b.min.x<sup.max.x-.01&&b.max.z>sup.min.z+.01&&b.min.z<sup.max.z-.01)||b.max.y>p.y-R-.3||b.max.y<p.y-R-d)continue;if(p.x<b.min.x-R*.5||p.x>b.max.x+R*.5||p.z<b.min.z-R*.5||p.z>b.max.z+R*.5)continue;return true;}return false;}\nfunction findCont(",1)
phys=rp(phys,"const moving=mv.lengthSq()>.01;G.spd=moving?3.4:0;","const moving=mv.lengthSq()>.01;G.spd=moving?CLIMB:0;")
phys=rp(phys,"G.pos.clone().addScaledVector(mv,3.4*dt)","G.pos.clone().addScaledVector(mv,CLIMB*dt)")
phys=rp(phys,"const START=new V(-6.3,BASE+R+.01,-20.2);\n","")
phys=rp(phys,"const G={pos:START.clone(),","const G={pos:new V(),")
phys=rp(phys,"airPeak:START.y,","airPeak:0,")
phys=rp(phys,"let cp=START.clone();","let cp=new V();")
phys=rp(phys,"const cam={yaw:.55,pitch:.3,dist:5.2,lastUser:-10};","const cam={yaw:.55,pitch:.3,dist:2.3,lastUser:-10};")
phys=rp(phys,"G.pos.addScaledVector(n,.04);","G.pos.addScaledVector(n,.02);")
# ch1 builder
ch1_logic=open(HERE+'/ch1_logic_ow.js').read()
ch1_fn="function buildCh1(scene){\nS.background=new THREE.Color(0x06050b);S.fog=new THREE.FogExp2(0x1a1430,.0018);renderer.toneMappingExposure=1.3;\n"+ch1+"\n"+hand+"\n"+ch1_logic+"\n}"
state=open(HERE+'/state_ow.js').read()+'\n'+open(HERE+'/world_setup.js').read()
inp=L(Ainput,Acam-1)
inp=rp(inp,"canvas.addEventListener('wheel',e=>{e.preventDefault();cam.dist=clamp(cam.dist*(1+Math.sign(e.deltaY)*.1),2.4,16);},{passive:false});","canvas.addEventListener('wheel',e=>{e.preventDefault();cam.dist=clamp(cam.dist*(1+Math.sign(e.deltaY)*.1),1,12);},{passive:false});")
i0=inp.index("$('go').addEventListener"); inp=inp[:i0]+open(HERE+'/buttons_ow.js').read()
camsec=L(Acam,Ahud-1)
camsec=rp(camsec,"tgt.copy(G.pos);tgt.y+=.45;","tgt.copy(G.pos);tgt.y+=.16;")
camsec=rp(camsec,"const d=playing?cam.dist:3.6,","const d=playing?cam.dist:1.9,")
camsec=rp(camsec,"camPos.x=clamp(camPos.x,-29.4,29.4);camPos.z=clamp(camPos.z,-29.4,29.4);camPos.y=clamp(camPos.y,.4,47);","const cb=L.cam;if(cb){camPos.x=clamp(camPos.x,cb[0],cb[3]);camPos.y=clamp(camPos.y,cb[1],cb[4]);camPos.z=clamp(camPos.z,cb[2],cb[5]);}")
camsec=rp(camsec,"gk.update(dt,G.spd/3.4);","gk.update(dt,G.spd/CLIMB);\n for(const h of hazards)if(h.anim)h.anim(dt);\n if(L.anim)L.anim(dt,T);")
camsec=rp(camsec,"camera.position.lerp(camPos,1-Math.exp(-10*dt));camera.lookAt(tgt);","camera.position.lerp(camPos,1-Math.exp(-10*dt));camera.lookAt(tgt);if(scene.userData.roll)camera.rotateZ(scene.userData.roll);")
hud=open(HERE+'/hud_ow.js').read()
keepsec=open(HERE+'/keep_ow.js').read()
loop=L(Aloop,len(lines))
loop=rp(loop,"window.__gk={G,step,keys,cam,start:()=>$('go').click(),setT:t=>{T=t;},obj,render};","window.__gk={G,step,keys,cam,start:()=>$('go').click(),setT:t=>{T=t;},get obj(){return L.obj;},get L(){return L;},render,load:n=>{loadChapter(n);},boxes,hazards,get cp(){return cp;},respawn};")
loop=rp(loop,"gk.root.position.copy(G.pos);camera.position.set(-3,18,-15);","gk.root.position.copy(G.pos);")

phys=rp(phys," setc(np,a,faceOf(b,a,s)+s*R);\n G.pos.copy(np);\n"," if(vy>.1){const fc0=faceOf(b,a,s),lt=comp(np,la);for(const b2 of near(np.x-1.5,np.z-1.5,np.x+1.5,np.z+1.5)){if(b2===b||b2.noClimb)continue;if(lt<comp(b2.min,la)-.05||lt>comp(b2.max,la)+.05)continue;if(b2.min.y<G.pos.y+R-.08||b2.min.y>np.y+R+.02)continue;const f2=faceOf(b2,a,s),out=(f2-fc0)*s;if(out<.05||out>8)continue;const inner=s>0?comp(b2.min,a):comp(b2.max,a);if((inner-fc0)*s>R+.05)continue;setc(np,a,f2+s*R);np.y=b2.min.y+.06;W.b=b2;G.pos.copy(np);return;}}\n setc(np,a,faceOf(b,a,s)+s*R);\n G.pos.copy(np);\n")

def strip_ch1(t):
    out=[]
    for l in t.split('\n'):
        if l.startswith('scene.add(new THREE.Mesh(new THREE.SphereGeometry(700') or l.startswith('const moonM=') or l.startswith('for(let i=0;i<110;i++)') or l.startswith("for(const [t,c,x,y,z,w] of [['편의점'") or l.startswith('{const b=new THREE.Mesh(unit,winMats[2]);b.scale.set(90,300,30)'):
            continue
        out.append(l)
    t='\n'.join(out)
    t=rp(t,"addBox(44,0,8,45,40,18,wallMat,{cast:false});","")
    return t
ch1_fn=strip_ch1(ch1_fn)
phys=rp(phys,"prevSup!==L.floor&&","!prevSup.isFloor&&")
grid=r"""
/* spatial grid for the open world */
const GC=16,grid=new Map(),bigB=[];let qid=0;
function gridBuild(){grid.clear();bigB.length=0;for(const b of boxes){const sx=b.max.x-b.min.x,sz=b.max.z-b.min.z;if(sx*sz>GC*GC*40||b.noClimb){bigB.push(b);continue;}for(let i=Math.floor(b.min.x/GC);i<=Math.floor(b.max.x/GC);i++)for(let k=Math.floor(b.min.z/GC);k<=Math.floor(b.max.z/GC);k++){const key=i*100003+k;let c=grid.get(key);if(!c)grid.set(key,c=[]);c.push(b);}}}
const NB=[];
function near(x0,z0,x1,z1){qid++;NB.length=0;for(const b of bigB)NB.push(b);for(let i=Math.floor(x0/GC);i<=Math.floor(x1/GC);i++)for(let k=Math.floor(z0/GC);k<=Math.floor(z1/GC);k++){const c=grid.get(i*100003+k);if(c)for(const b of c)if(b._q!==qid){b._q=qid;NB.push(b);}}return NB;}
"""
phys=phys.replace("function collide(",grid+"function collide(",1)
phys=rp(phys,"function collide(p,r,skip){const out=[];for(const b of boxes){","function collide(p,r,skip){const out=[];for(const b of near(p.x-r-.5,p.z-r-.5,p.x+r+.5,p.z+r+.5)){")
phys=rp(phys,"function blocked(p,skip){const r2=(R*.85)**2;for(const b of boxes){","function blocked(p,skip){const r2=(R*.85)**2;for(const b of near(p.x-1,p.z-1,p.x+1,p.z+1)){")
phys=rp(phys,"function findCont(a,s,fc,lat,y,cur){const la=a===0?2:0;for(const b of boxes){","function findCont(a,s,fc,lat,y,cur){const la=a===0?2:0;const px=a===0?fc:lat,pz=a===0?lat:fc;for(const b of near(px-1,pz-1,px+1,pz+1)){")
phys=rp(phys,"function groundBelow(p,d,sup){for(const b of boxes){","function groundBelow(p,d,sup){for(const b of near(p.x-1,p.z-1,p.x+1,p.z+1)){")
camsec=rp(camsec,"const cb=L.cam;if(cb){camPos.x=clamp(camPos.x,cb[0],cb[3]);camPos.y=clamp(camPos.y,cb[1],cb[4]);camPos.z=clamp(camPos.z,cb[2],cb[5]);}","camCollide(tgt,camPos);")
camsec=camsec.replace("const qT=new THREE.Quaternion()",r"""function inside(p){for(const b of near(p.x-.2,p.z-.2,p.x+.2,p.z+.2)){if(b.noClimb)continue;if(p.x>b.min.x-.12&&p.x<b.max.x+.12&&p.y>b.min.y-.12&&p.y<b.max.y+.12&&p.z>b.min.z-.12&&p.z<b.max.z+.12)return true;}return false;}
const cTmp=new V();function camCollide(a,b){const n=18;for(let i=1;i<=n;i++){cTmp.lerpVectors(a,b,i/n);if(inside(cTmp)){b.lerpVectors(a,b,Math.max(0,(i-1.3)/n));return;}}}
const qT=new THREE.Quaternion()""",1)
camsec=rp(camsec,"if(scene.userData.roll)camera.rotateZ(scene.userData.roll);","if(scene.userData.roll)camera.rotateZ(scene.userData.roll);moonG.position.copy(G.pos).addScaledVector(sunDir,110);moonG.target.position.copy(G.pos);gLight.position.copy(G.pos).add(new V(6,24,8));gLight.intensity=(here&&(here.far||here.name==='사육장 방'||here.name==='거실'))?0:140;feedPool();skyG.position.copy(camera.position);skyG.visible=!(here&&here.far);")
camsec=rp(camsec,"if(!playing&&!won){cam.yaw+=dt*.1;}","if(!playing&&!won){cam.yaw+=dt*.1;}")
loop=rp(loop,"load:n=>{loadChapter(n);},boxes,hazards,get cp(){return cp;},respawn};","boxes,hazards,get cp(){return cp;},respawn,regions,get story(){return story;},teleport,W,updateRegions,renderer,scene,camera};")
# html tweaks
head=head.replace('<div class="chsel" id="chsel"></div>\n','')
head=head.replace('<div class="sub" id="ssub">챕터 1 · 사육장 탈출</div>\n<p id="sdesc"></p>','<div class="sub" id="ssub">오픈월드 · 자유 탐방</div>\n<p id="sdesc">유리 사육장에서 시작해 집, 아파트 외벽, 밤의 도시, 공원과 항구까지 크레가 갈 수 있는 곳이라면 어디든 자유롭게 다녀 보세요. 모든 벽을 탈 수 있고, 옥상과 난간에서 쉬면 그곳이 체크포인트가 돼요. 고향 뉴칼레도니아로 가는 길은 미니맵의 노란 점이 알려줘요.</p>')
head=head.replace('<button id="go">탈출 시작</button>','<button id="go">탐방 시작</button>')
head=head.replace('<h1 id="wtitle">탈출 성공</h1>','<h1 id="wtitle">고향에 도착</h1>')
head=head.replace('<div class="sub" id="wsub">크레가 방을 빠져나왔어요</div>','<div class="sub" id="wsub">크레가 뉴칼레도니아 숲 꼭대기에서 야생 크레들을 만났어요</div>')
head=head.replace('<button id="next">다음 챕터</button><button id="again" class="ghost">다시 하기</button>','<button id="next">계속 탐방</button><button id="again" class="ghost">처음부터</button>')
head=head.replace('<small id="mch">챕터 1</small><h2 id="mtitle">사육장 탈출</h2>','<small id="mch">사육장 방</small><h2 id="mtitle">고향으로 가는 길</h2>')
head=head.replace('<title>크레의 대탈출</title>','<title>크레의 대탈출 오픈월드</title>')

out='\n'.join([head,partA,glob,pick_keep,gecko_sec,phys,ch1_fn,state,inp,camsec,hud,keepsec,loop])
out=out.replace('const b={min:new V(x0,y0,z0),max:new V(x1,y1,z1),...o};','const b={min:new V(x0,y0,z0).add(OFF),max:new V(x1,y1,z1).add(OFF),...o};',1)
open(OUT,'w').write(out)
print(len(out))
