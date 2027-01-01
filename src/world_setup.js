/* ---------- build the open world ---------- */
const hemiG=new THREE.HemisphereLight(0x8090d0,0x2a2018,.9);scene.add(hemiG);
const moonG=new THREE.DirectionalLight(0x9bb0ff,.9);moonG.castShadow=true;{const c=moonG.shadow.camera;c.left=c.bottom=-34;c.right=c.top=34;c.near=1;c.far=260;moonG.shadow.mapSize.set(2048,2048);moonG.shadow.bias=-.0005;moonG.shadow.normalBias=.02;}scene.add(moonG,moonG.target);
const gLight=new THREE.PointLight(0xffd6a0,140,90,1.2);scene.add(gLight);initPool();
const cityAtmo={bg:new THREE.Color(0x0b0d1c),fog:new THREE.FogExp2(0x2a2848,.0032),exp:1.5};
const skyG=(()=>{const c=cv(8,512),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);[[0,'#05060f'],[.4,'#1a1840'],[.5,'#6a3a70'],[.53,'#d0706a'],[.56,'#2a1a30'],[1,'#05050a']].forEach(([p,col])=>gr.addColorStop(p,col));g.fillStyle=gr;g.fillRect(0,0,8,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.SphereGeometry(1000,24,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-1;scene.add(m);return m;})();
{const mm=new THREE.Mesh(new THREE.SphereGeometry(22,24,16),new THREE.MeshBasicMaterial({color:0xfff0d0,fog:false}));mm.position.set(-300,320,-800);skyG.add(mm);}
const V0=new V();
const OFFS={room:new V(-69,48,-34),home:new V(0,48,-21),alley:new V(-30,0,107),park:new V(146,0,107),port:new V(57,0,380),hold:new V(3000,0,0),deck:new V(3200,0,400),isle:new V(6000,0,0)};
const W={door:OFFS.room.clone().add(new V(31,.2,13)),balcony:new V(0,48.2,3),yard:new V(-21,1.4,19),cont:OFFS.port.clone().add(new V(32,8.2,4)),ladder:OFFS.hold.clone().add(new V(28.5,22,0)),bow:OFFS.deck.clone().add(new V(38,1,0)),tree:OFFS.isle.clone().add(new V(0,46.2,0)),
 holdStart:OFFS.hold.clone().add(new V(-26,4+R+.01,0)),deckStart:OFFS.deck.clone().add(new V(-35,2.8+R+.01,0)),isleStart:OFFS.isle.clone().add(new V(-44,R+.01,0)),ended:false,
 checkStory(){const p=G.pos;if(story===1&&p.z>.3&&p.y>46&&Math.abs(p.x)<10)advance(2,'베란다에 나왔어요! 난간 너머 외벽과 실외기를 타고 땅으로 내려가 보세요');
  if(story<=2&&story>=1&&p.y<2&&p.z>.5&&p.x>-115&&p.x<50)advance(3,'땅에 내려왔어요! 이제 도시는 자유예요. 고향으로 가려면 남쪽 항구를 찾아보세요');}};
const RES=[[-110,-76],[-110,54],[69,54]];
const rRoom=region('사육장 방',OFFS.room,()=>buildCh1(WG),{box:[-100,46,-65,-24,98,-3],visR:25,onGoal:()=>advance(1,'방을 빠져나왔어요! 거실을 지나 베란다로 가 보세요')});
const START=rRoom.L.start.clone();
region('거실',OFFS.home,A=>home(A),{box:[-26,46,-42,26,70,0],visR:45});
region('크레 아파트',V0,A=>facade(A),{box:[-112,-1,-78,47,140,30],visR:420});
region('도시',V0,A=>city(A,RES),{box:[-492,-5,-360,427,420,425],visR:1e9});
region('도시 골목',V0,A=>fill(A),{box:[-110,-1,54,45,120,160],visR:1e9});
region('밤 골목',OFFS.alley,A=>ch4(A),{box:[-70,-1,97,6,40,117],visR:220});
region('비 오는 공원',OFFS.park,A=>ch6(A),{box:[101,-4,82,196,40,132],visR:240,useAtmo:true});
region('항구',OFFS.port,A=>ch7(A),{box:[-13,-1,335,127,60,425],visR:320,useAtmo:true,onGoal:()=>{advance(4);teleport(W.holdStart,'누메아행 컨테이너에 숨었어요. 화물선이 출항합니다…');}});
region('화물선 선창',OFFS.hold,A=>ch8(A),{box:[2968,-2,-14,3032,26,14],visR:120,far:true,useAtmo:true,onGoal:()=>{advance(5);teleport(W.deckStart,'갑판으로 올라왔어요. 폭풍이 몰아쳐요!');}});
region('폭풍의 갑판',OFFS.deck,A=>ch9(A),{box:[3156,-15,386,3244,40,414],visR:300,far:true,useAtmo:true,onGoal:()=>{advance(6);teleport(W.isleStart,'뉴칼레도니아에 도착했어요! 고향 숲을 마음껏 돌아다녀 보세요');}});
region('뉴칼레도니아',OFFS.isle,A=>ch10(A),{box:[5940,-2,-40,6050,80,40],visR:400,far:true,useAtmo:true,onGoal:()=>{if(!W.ended){W.ended=true;advance(7);win();}}});
function fill(A){const K=kit(A),{T,box,deco}=K;const walk=T.concrete('#6a6660',8),grass=T.grass();
 deco(-110,0,0,45,.02,30,walk,{cast:false});deco(-110,0,54,45,.02,97,walk,{cast:false});deco(-110,0,117,45,.02,160,walk,{cast:false});deco(-110,0,97,-70,.02,117,walk,{cast:false});
 deco(69,0,54,224,.005,82,grass,{cast:false});deco(69,0,132,224,.005,160,grass,{cast:false});deco(69,0,82,101,.005,132,grass,{cast:false});deco(196,0,82,224,.005,132,grass,{cast:false});
 const fm=[T.brick('#6a3a2a','#2a1a18',12),T.concrete('#4a4e58',12),T.brick('#5a5048','#2a2420',12)];
 const b=(x0,z0,x1,z1,h,i)=>{box(x0,0,z0,x1,h,z1,fm[i%3]);box(x0,h,z0,x1,h+.8,z1,T.concrete('#4a4a4e',10),{cp:true});for(let y=26;y<h-6;y+=26)box(x0-1.3,y-.7,z0-1.3,x1+1.3,y,z1+1.3,null,{cp:true});};
 b(-104,58,-64,93,34,0);b(-58,58,-18,93,58,1);b(-12,58,40,93,22,2);b(-104,121,-64,156,46,1);b(-58,121,-18,156,26,2);b(-12,121,40,156,70,0);b(12,99,40,115,18,1);
 return {name:'도시',leaves:[[-84,34.6,75],[14,70.6,138]],drops:[[-38,58.6,75]]};}
