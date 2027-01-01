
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
