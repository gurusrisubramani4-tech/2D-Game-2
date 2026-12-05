// Room boundaries and furniture collision.
window.Collision = {
 obstacles(){
  const s=Math.sin(G0634.geometryTime*1.7)*35;
  return G0634.currentLevel===0
   ? [{x:405,y:160,w:150,h:72},{x:100,y:340,w:170,h:45},{x:640,y:335,w:210,h:48}]
   : [{x:405+s,y:150,w:150,h:72},{x:100,y:340-s*.4,w:170,h:45},{x:640,y:335+s*.5,w:210,h:48}];
 },
 blocked(x,y){
  const p=G0634.player;
  if(x<32||x>G0634.width-32||y<42||y>G0634.height-32)return true;
  return this.obstacles().some(b=>x+p.radius>b.x&&x-p.radius<b.x+b.w&&y+p.radius>b.y&&y-p.radius<b.y+b.h);
 }
};
