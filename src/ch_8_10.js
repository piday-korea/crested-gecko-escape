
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
