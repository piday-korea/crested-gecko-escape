const START=new V(-6.3,BASE+R+.01,-20.2);const LP=new V();const OFF1=new V(-69,48,-34);const STARTW=START.clone().add(OFF1);
let lastCycle=-1,food=null;
function keeper(t0){const t=t0%16;let o=0;if(t>=7&&t<8)o=t-7;else if(t>=8&&t<14)o=1;else if(t>=14&&t<15)o=1-(t-14);let hy=null;if(t>=8&&t<9.5)hy=lerp(RIM+15,RIM-2.6,ease((t-8)/1.5));else if(t>=9.5&&t<10.5)hy=RIM-2.6;else if(t>=10.5&&t<12)hy=lerp(RIM-2.6,RIM+15,ease((t-10.5)/1.5));return{t,off:ease(o)*2.6,hy};}
return {
 title:'사육장 탈출',
 desc:'집사가 먹이를 주러 뚜껑을 여는 순간을 노려 사육장을 빠져나가세요. 책상에서 바닥까지 내려가, 불빛이 새는 방문 아래 틈으로 탈출하면 성공이에요.',
 winSub:'크레가 방을 빠져나왔어요',
 start:STARTW,name:'사육장 방',yaw:.55,camInit:[-3,18,-15],cam:[-29.4,.3,-29.4,29.4,47,29.4],floor,
 leaves:[[-8.2,22.2,-23.2],[5.9,19.8,-21.6],[0,9.6,-10]],
 drops:[[-5.5,19.5,-23.3],[-7,21,-18.3],[-3.3,18.2,-21.5]],
 OBJ:[['esc','뚜껑이 열리는 틈을 노려 사육장 탈출'],['floor','책상에서 바닥까지 안전하게 내려가기'],['goal','방문 아래 틈으로 빠져나가기']],
 obj:{esc:false,floor:false},
 hintStart:'유리벽 쪽으로 걸어가면 달라붙어요. 뚜껑은 집사가 먹이를 줄 때만 열려요',
 bounds:[-30,-30,30,30],
 map:[[-12,-26,12,-14,'#7a5238'],[TX0,TZ0,TX1,TZ1,'#7fd0e6'],[-3,-12.6,3,-6.8,'#4f6a90'],[-29,2,-15,26,'#4a6a9a'],[-29.5,-29.5,-21,-25,'#5a3e2a'],[4,-24,8,-19,'#a84050'],[22,-27,27,-22,'#b8693e'],[-12,-6,12,14,'rgba(150,60,70,.35)'],[29.5,8,32.5,18,'rgba(16,15,26,.9)']],
 goal(){return this.obj.esc?[30.5,13]:[TX1+.8,-20.8];},
 reset(){lastCycle=-1;if(food){scene.remove(food);food=null;}this.obj.esc=this.obj.floor=false;},
 update(dt,T){LP.copy(G.pos).sub(OFF1);
  const kp=keeper(T);
  lid.min.x=TX0-kp.off;lid.max.x=TX1-kp.off;lid.mesh.position.x=(lid.min.x+lid.max.x)/2;
  hand.visible=kp.hy!==null;if(hand.visible)hand.position.set(HX,kp.hy,HZ);hand.userData.mango.visible=kp.t<10;
  const cyc=Math.floor(T/16);if(kp.t>=10&&cyc!==lastCycle){lastCycle=cyc;if(!food){food=new THREE.Mesh(new RoundedBoxGeometry(.7,.6,.7,3,.18),std({color:0xffa726,emissive:0x552200,roughness:.3}));food.position.set(-5.4,BASE+.4,-20.8);food.castShadow=true;scene.add(food);}}
  this._kp=kp;
 },
 check(dt,T){LP.copy(G.pos).sub(OFF1);
  const kp=this._kp,obj=this.obj;
  if(hand.visible){const hy=kp.hy;const dx=LP.x-clamp(LP.x,HX-1.1,HX+1.1),dy=LP.y-clamp(LP.y,hy-1.7,hy+.6),dz=LP.z-clamp(LP.z,HZ-1.4,HZ+1.8);if(dx*dx+dy*dy+dz*dz<R*R){hit('집사 손에 잡혔어요! 사육장 바닥으로 돌아갑니다',new V(-6,0,0),STARTW);if(G.dead)return;}}
  if(food&&LP.distanceTo(food.position)<.8){scene.remove(food);food=null;G.stamina=100;toast('망고 퓨레 냠! 기력이 가득 찼어요');}
  const outside=LP.x<TX0-.05||LP.x>TX1+.05||LP.z<TZ0-.05||LP.z>TZ1+.05;
  if(!obj.esc&&outside&&LP.y<RIM){obj.esc=true;toast('사육장 탈출! 이제 책상에서 바닥까지 안전하게 내려가세요',4.5);renderObj();}
  if(obj.esc&&G.grounded&&G.support===desk&&outside)cp.copy(G.pos);
  if(obj.esc&&!obj.floor&&G.grounded&&G.support===floor){obj.floor=true;cp.copy(G.pos);toast('바닥 도착! 불빛이 새어 나오는 방문 아래 틈으로 가세요',4.5);renderObj();}
  if(obj.floor&&G.grounded&&G.support===floor)cp.copy(G.pos);
  if(obj.esc&&!obj.floor&&G.grounded&&G.support===desk)hint('desk','책상 모서리의 다리를 타고 내려가거나, 의자로 점프해 보세요');
  return LP.x>31.5;
 },
 pill(T){if(this.obj.esc)return null;const t=T%16;if(t<7)return[`집사가 오기까지 ${Math.ceil(7-t)}초`,''];if(t<8)return['뚜껑이 열린다',''];if(t<12)return['집사의 손을 피하세요','warn'];if(t<14)return['지금! 열린 틈으로 탈출','hot'];if(t<15)return['뚜껑이 닫히는 중',''];return['집사가 오기까지 7초',''];}
};
