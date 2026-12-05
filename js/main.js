// App entry point.
window.addEventListener('DOMContentLoaded',()=>{
 G0634.canvas=document.getElementById('game-canvas');
 G0634.ctx=G0634.canvas.getContext('2d');
 Input.init();
 UI.el('restart-button').addEventListener('click',()=>Game.restart());
 UI.showOverlay('ENVIRONMENTAL<br><em>STORY</em>','The world keeps its memories in the things people leave behind. Look closely, listen, and piece the story together.','Begin exploring',()=>Game.start(0));
 requestAnimationFrame(t=>Game.loop(t));
});
