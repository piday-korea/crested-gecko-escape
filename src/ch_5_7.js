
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
