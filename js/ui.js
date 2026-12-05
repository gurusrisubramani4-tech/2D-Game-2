// HUD, journal and overlay helpers.
window.UI = {
 el(id){return document.getElementById(id)},
 updateHUD(){
  const g=G0634, total=g.fragments.length;
  this.el('fragment-count').textContent=`${g.fragments.filter(f=>f.found).length} / ${total}`;
  this.el('score-value').textContent=String(g.score).padStart(4,'0');
  this.el('timer-value').textContent=g.currentLevel===0?'∞':`${Math.ceil(g.timeLeft)}s`;
 },
 setToast(message){
  this.el('interaction-hint').textContent=message;
  this.el('interaction-hint').style.opacity='1';G0634.toastTime=2.7;
 },
 addMemory(memory){
  const list=this.el('story-list');
  const empty=list.querySelector('.empty-note');if(empty)empty.remove();
  const card=document.createElement('article');card.className='memory-card';
  const title=document.createElement('b');title.textContent=memory.title;
  const text=document.createElement('p');text.textContent=memory.text;
  card.append(title,text);list.append(card);
 },
 showOverlay(title,description,buttonText,callback){
  this.el('overlay-title').innerHTML=title;
  this.el('overlay-description').textContent=description;
  const button=this.el('overlay-button');button.textContent=buttonText+' →';button.onclick=callback;
  this.el('screen-overlay').classList.remove('hidden');
 },
 hideOverlay(){this.el('screen-overlay').classList.add('hidden')},
 resetJournal(){this.el('story-list').innerHTML='<p class="empty-note">Your discoveries will appear here.</p>'}
};
