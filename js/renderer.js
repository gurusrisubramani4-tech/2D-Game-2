// Canvas scene renderer. Draws the room, furniture, collectible memories and player.
window.Renderer = {
 roundRect(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
 },
 draw(){
  const g=G0634,ctx=g.ctx,L=LEVELS[g.currentLevel],W=g.width,H=g.height;
  const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,L.palette.top);bg.addColorStop(1,L.palette.bottom);
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#b5d9c00c';ctx.lineWidth=1;
  for(let x=35;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,25);ctx.lineTo(x,H-25);ctx.stroke()}
  for(let y=35;y<H;y+=48){ctx.beginPath();ctx.moveTo(25,y);ctx.lineTo(W-25,y);ctx.stroke()}
  this.roundRect(ctx,18,18,W-36,H-36,16,null,'#9cc8a044');
  for(let i=0;i<5;i++)this.roundRect(ctx,70+i*170,28,105,8,4,'#9ed4b32a');
  Collision.obstacles().forEach((b,i)=>{
   this.roundRect(ctx,b.x+5,b.y+8,b.w,b.h,9,'#08141166');
   this.roundRect(ctx,b.x,b.y,b.w,b.h,8,g.currentLevel===0?'#536d5b':'#526d73','#a6c7ae66');
   ctx.fillStyle='#d5e2c51c';ctx.fillRect(b.x+10,b.y+8,b.w-20,5);
   ctx.fillStyle='#d7e6d0';ctx.font='10px DM Mono';ctx.fillText(i===0?(g.currentLevel===0?'POTTING TABLE':'MOVING SHELF'):'',b.x+15,b.y+42);
  });
  if(g.currentLevel===1){ctx.fillStyle='#8bd2d51c';for(let i=0;i<7;i++)ctx.fillRect(28,100+i*62,904,2);ctx.fillStyle='#b2d9df22';ctx.fillRect(28,500,904,55)}
  g.fragments.forEach(f=>{
   if(f.found)return;f.pulse+=.035;const pulse=1+Math.sin(f.pulse)*.12;
   ctx.save();ctx.translate(f.x,f.y);ctx.scale(pulse,pulse);
   ctx.fillStyle='#b8f1d022';ctx.beginPath();ctx.arc(0,0,29,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle='#b8f1d0aa';ctx.beginPath();ctx.arc(0,0,20+Math.sin(f.pulse)*3,0,Math.PI*2);ctx.stroke();
   ctx.fillStyle=L.palette.object;ctx.shadowColor=L.palette.object;ctx.shadowBlur=18;
   ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
   ctx.fillStyle='#10211b';ctx.font='bold 11px DM Mono';ctx.textAlign='center';ctx.fillText('?',0,4);ctx.restore();
  });
  const p=g.player;ctx.save();ctx.translate(p.x,p.y);
  ctx.fillStyle='#07110f77';ctx.beginPath();ctx.ellipse(0,12,15,6,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#d5f0d9';ctx.shadowColor='#9ee7bd';ctx.shadowBlur=15;
  ctx.beginPath();ctx.arc(0,0,p.radius,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#28483d';ctx.beginPath();ctx.arc(3,-2,3,0,Math.PI*2);ctx.fill();ctx.restore();
  g.nearbyFragment=g.fragments.find(f=>!f.found&&Math.hypot(f.x-p.x,f.y-p.y)<58)||null;
  if(g.nearbyFragment){this.roundRect(ctx,p.x-52,p.y-43,104,22,6,'#071310dd','#a8d9bd66');ctx.fillStyle='#e5f3e7';ctx.font='10px DM Mono';ctx.textAlign='center';ctx.fillText('E / INSPECT',p.x,p.y-28)}
  ctx.textAlign='left';ctx.fillStyle='#d7ead733';ctx.font='10px DM Mono';
  ctx.fillText(L.name+' · MEMORY ROOM',34,H-27);
 }
};
