function begin(){document.body.classList.remove('menu');$('start').classList.add('hide');$('win').classList.add('hide');playing=true;hint('start','유리벽 쪽으로 걸어가면 달라붙어요. 뚜껑은 집사가 먹이를 줄 때만 열려요. 어디든 자유롭게 탐방해 보세요');}
$('go').addEventListener('click',begin);
$('again').addEventListener('click',()=>{story=0;W.ended=false;cp.copy(START);respawn();elapsed=0;T=0;leaves.forEach(l=>{l.got=false;l.m.visible=true;});$('leaves').innerHTML=`고향의 기억 <b>0</b>/${leaves.length}`;renderObj();begin();});
$('next').addEventListener('click',()=>{won=false;begin();});
