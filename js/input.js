// Keyboard controls.
window.Input = {
 init(){
  window.addEventListener('keydown',e=>{
   const key=e.key.length===1?e.key.toLowerCase():e.key;
   G0634.keys[key]=true;
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
   if(key==='e') Game.inspect();
   if(key==='r' && G0634.running) Game.restart();
  });
  window.addEventListener('keyup',e=>{
   const key=e.key.length===1?e.key.toLowerCase():e.key;
   G0634.keys[key]=false;
  });
 }
};
