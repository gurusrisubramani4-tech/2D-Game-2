// Main game loop, player movement, interactions, scoring and level progression.
window.Game = {
 start(levelIndex=0){
  const g=G0634,L=LEVELS[levelIndex];g.currentLevel=levelIndex;
  g.player={x:480,y:300,radius:13,speed:210};
  g.fragments=L.memories.map((m,index)=>({...m,index,found:false,pulse:index}));
  g.score=0;g.timeLeft=L.time;g.geometryTime=0;g.running=true;g.ended=false;
  document.getElementById('level-label').textContent=`LEVEL 0${levelIndex+1} / 02`;
  document.getElementById('level-hint').textContent=L.hint;
  document.getElementById('timer-label').textContent=levelIndex===0?'TIME':'COUNTDOWN';
  UI.resetJournal();UI.updateHUD();UI.hideOverlay();
  UI.setToast(levelIndex===0?'Explore the room. Press E near glowing objects.':'The archive is unstable. Search quickly!');
 },
 restart(){this.start(G0634.currentLevel)},
 move(dt){
  const k=G0634.keys,p=G0634.player;
  let dx=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0);
  let dy=(k.ArrowDown||k.s?1:0)-(k.ArrowUp||k.w?1:0);
  const length=Math.hypot(dx,dy)||1;dx=dx/length*p.speed*dt;dy=dy/length*p.speed*dt;
  if(!Collision.blocked(p.x+dx,p.y))p.x+=dx;
  if(!Collision.blocked(p.x,p.y+dy))p.y+=dy;
 },
 inspect(){
  const g=G0634;if(!g.running||g.ended)return;
  const f=g.nearbyFragment;
  if(!f){UI.setToast('Move closer to a glowing object to inspect it.');return}
  f.found=true;g.score+=250+(g.currentLevel===1?Math.ceil(g.timeLeft)*5:0);
  UI.addMemory(f);UI.updateHUD();UI.setToast('Memory recovered: '+f.title);
  if(g.fragments.every(item=>item.found))this.completeLevel();
 },
 completeLevel(){
  const g=G0634;g.running=false;g.ended=true;
  if(g.currentLevel===0)UI.showOverlay('FIRST MEMORIES<br><em>FOUND</em>','The conservatory gives up its secrets. Beyond the door, the archive is waiting.','Enter the archive',()=>this.start(1));
  else UI.showOverlay('THE STORY IS<br><em>COMPLETE</em>','You gathered every fragment. The scattered memories now form a story worth keeping.','Play again',()=>this.start(0));
 },
 lose(){
  const g=G0634;g.running=false;g.ended=true;
  UI.showOverlay('TIME HAS<br><em>RUN OUT</em>','The archive has shifted shut. Try the level again and recover every memory.','Retry level',()=>this.start(g.currentLevel));
 },
 update(dt){
  const g=G0634;if(!g.running)return;
  this.move(dt);
  if(g.currentLevel===1){g.timeLeft-=dt;g.geometryTime+=dt;if(g.timeLeft<=0){g.timeLeft=0;this.lose()}}
  if(g.toastTime>0){g.toastTime-=dt;if(g.toastTime<=0)UI.el('interaction-hint').style.opacity='0'}
  UI.updateHUD();
 },
 loop(timestamp){
  const g=G0634,dt=Math.min((timestamp-g.lastFrame)/1000||0,.04);g.lastFrame=timestamp;
  this.update(dt);Renderer.draw();requestAnimationFrame(t=>this.loop(t));
 }
};
