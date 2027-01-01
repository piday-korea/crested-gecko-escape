/* ---------- HUD ---------- */
const mctx=$('map').getContext('2d');
let pillState='';
const mapRects=[];for(const r of regions)for(const [x0,z0,x1,z1,col] of (r.L.map||[]))mapRects.push([x0+r.off.x,z0+r.off.z,x1+r.off.x,z1+r.off.z,col]);
const roadRects=[...XR.map(x=>[x-12,ZR[0]-12,x+12,ZR[ZR.length-1]+12]),...ZR.map(z=>[XR[0]-12,z-12,XR[XR.length-1]+12,z+12])];
function drawHud(){
 $('ring').style.strokeDashoffset=546.6*(1-G.stamina/100);$('ring').style.stroke=G.stamina<25?'#ff5a4a':'#ffb25a';
 const pill=$('pill');const pv=playing&&here&&here.L.pill?here.L.pill(T):null;
 if(pv){const st=pv[0]+pv[1];if(st!==pillState){pillState=st;$('pillt').textContent=pv[0];pill.className='hud show '+pv[1];}}
 else if(pill.classList.contains('show')){pill.className='hud';pillState='';}
 const tg=STORY[Math.min(story,STORY.length-1)][1]();const od=$('odist');if(od)od.textContent=` · ${Math.round(G.pos.distanceTo(tg)*.136)}m`;
 const W2=320,c=mctx,span=here&&(here.name==='사육장 방'||here.name==='거실'||here.far)?28:46,sc=W2/span,px=G.pos.x,pz=G.pos.z,rr=span;
 c.clearRect(0,0,W2,W2);c.save();c.beginPath();c.arc(W2/2,W2/2,W2/2,0,7);c.clip();
 c.fillStyle='rgba(38,36,52,.92)';c.fillRect(0,0,W2,W2);
 c.translate(W2/2,W2/2);c.rotate(cam.yaw);c.scale(sc,sc);c.translate(-px,-pz);
 c.fillStyle='rgba(20,20,26,.95)';for(const [x0,z0,x1,z1] of roadRects){if(x1<px-rr||x0>px+rr||z1<pz-rr||z0>pz+rr)continue;c.fillRect(x0,z0,x1-x0,z1-z0);}
 for(const [x0,z0,x1,z1,col] of mapRects){if(x1<px-rr||x0>px+rr||z1<pz-rr||z0>pz+rr)continue;c.fillStyle=col;c.fillRect(x0,z0,x1-x0,z1-z0);}
 for(const h of hazards){if(!h.model||h.model.visible===false||(h.reg&&!h.reg.vis))continue;const x=h.wx(),z=h.wz();if(Math.abs(x-px)>rr||Math.abs(z-pz)>rr)continue;c.fillStyle='#ff4a4a';c.beginPath();c.arc(x,z,.8,0,7);c.fill();}
 for(const l of leaves)if(!l.got&&Math.abs(l.wp.x-px)<rr&&Math.abs(l.wp.z-pz)<rr){c.fillStyle='#6dff7a';c.beginPath();c.arc(l.wp.x,l.wp.z,.6,0,7);c.fill();}
 c.restore();
 // guide arrow on the rim toward the next story spot
 {const dx=tg.x-px,dz=tg.z-pz,ang=Math.atan2(dx,-dz)+cam.yaw,rd=Math.hypot(dx,dz)*sc;const rad=Math.min(W2/2-14,rd);c.save();c.translate(W2/2+Math.sin(ang)*rad,W2/2-Math.cos(ang)*rad);c.fillStyle='#ffc85a';c.beginPath();c.arc(0,0,7+Math.sin(clock*4)*2,0,7);c.fill();c.restore();}
 const f=G.mode==='wall'?wallN().negate():G.facing,ang=Math.atan2(f.x,-f.z)+cam.yaw;
 c.save();c.translate(W2/2,W2/2);c.rotate(ang);c.fillStyle='#ffb25a';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(0,-15);c.lineTo(11,11);c.lineTo(0,5);c.lineTo(-11,11);c.closePath();c.fill();c.stroke();c.restore();
 c.fillStyle='rgba(255,255,255,.85)';c.font='700 20px "Noto Sans KR",sans-serif';c.textAlign='center';
 c.fillText('N',W2/2-Math.sin(cam.yaw)*(W2/2-20),W2/2-Math.cos(cam.yaw)*(W2/2-20)+7);
}
