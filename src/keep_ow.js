/* ---------- state keep ---------- */
window.claude?.hot?.snapshot?.(()=>({p:G.pos.toArray(),cp:cp.toArray(),story,tail:G.hasTail,lv:leaves.map(l=>l.got),T,el:elapsed,pl:playing,won}));
function boot(d){
 cp.copy(START);respawn();renderObj();$('leaves').innerHTML=`고향의 기억 <b>0</b>/${leaves.length}`;
 cam.yaw=.55;camera.position.set(-72,66,-49);
 if(d&&d.p&&d.pl){G.pos.fromArray(d.p);cp.fromArray(d.cp);story=d.story||0;if(d.tail===false){G.hasTail=false;gk.cutTail(new THREE.Group());$('tail').textContent='꼬리 없음 (다시 자라지 않아요)';}(d.lv||[]).forEach((g,i)=>{if(g&&leaves[i]){leaves[i].got=true;leaves[i].m.visible=false;}});$('leaves').innerHTML=`고향의 기억 <b>${leaves.filter(x=>x.got).length}</b>/${leaves.length}`;T=d.T||0;elapsed=d.el||0;playing=true;document.body.classList.remove('menu');$('start').classList.add('hide');renderObj();}
 gridBuild();for(const r of regions){r.vis=true;r.g.visible=true;}feedPool();try{renderer.compile(scene,camera);composer.render();}catch(e){}
 try{const rt=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType});const cc=new THREE.CubeCamera(1,1500,rt);cc.position.set(-21,30,60);scene.add(cc);const fb=scene.fog;scene.fog=null;skyG.position.copy(cc.position);gk.root.visible=false;cc.update(renderer,scene);gk.root.visible=true;scene.fog=fb;const env=pmrem.fromCubemap(rt.texture).texture;scene.traverse(o=>{const m=o.material;if(m&&m.userData&&m.userData.refl){m.envMap=env;m.envMapIntensity=m.metalness>.3?.9:.55;m.needsUpdate=true;}});}catch(e){console.warn(e);}updateRegions();
}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
