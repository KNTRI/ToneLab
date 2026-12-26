'use strict';
(()=>{
 const byId=id=>document.getElementById(id);
 const play=byId('play'),clip=byId('clip'),poster=clip.getAttribute('src');
 let animTimer=0;
 const stop=()=>{
  clearTimeout(animTimer);animTimer=0;clip.src=poster;play.innerHTML='<span aria-hidden="true">▶</span>操作を見る（5秒）';
 };
 play.hidden=false;
 play.addEventListener('click',()=>{
  if(animTimer){stop();return}
  play.innerHTML='<span aria-hidden="true">■</span>停止';
  clip.src='./assets/drag.gif';
  animTimer=setTimeout(stop,5200);
 });
 if(typeof ToneSample==='undefined')return;
 const canvas=byId('cat'),ctx=canvas.getContext('2d'),stage=byId('stage');
 if(!ctx)return;
 const light=byId('light'),tone=byId('tone'),group=document.querySelector('.pins');
 const swatches=[...document.querySelectorAll('[data-ink]')];
 const frame=ctx.createImageData(489,522),pixels=frame.data;
 for(let i=0;i<pixels.length;i+=4){
  pixels[i]=7;pixels[i+1]=41;pixels[i+2]=36;
 }
 let state={...ToneSample.initial}, drag=null, pending=false;
 const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
 const pos=pin=>pin===light?[state.lx,state.ly]:[62+state.dx*100/489,56+state.dy*100/522];
 function update(){
  pending=false;
  const {art}=ToneSample.draw(state);
  for(let j=0;j<art.length;j++)pixels[4*j+3]=art[j];
  ctx.putImageData(frame,0,0);
  for(const pin of [light,tone]){
   const [x,y]=pos(pin);pin.style.left=x+'%';pin.style.top=y+'%';
   const left=x<=50;
   pin.classList.toggle('left',left);pin.classList.toggle('right',!left);
  }
  const [x,y]=pos(tone);group.classList.toggle('near',Math.hypot(x-state.lx,y-state.ly)<23);
  for(const item of swatches)item.setAttribute('aria-pressed',String(state.row===Number(item.dataset.ink)));
 }
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
 function move(pin,x,y){
  const other=pos(pin===light?tone:light);
  const size=stage.getBoundingClientRect();
  const edge=clamp(2240/size.width,5,10);
  x=clamp(x,edge,100-edge);y=clamp(y,edge,100-edge);
  if(Math.hypot((x-other[0])*size.width/100,(y-other[1])*size.height/100)<45)return;
  if(pin===light){state.lx=Math.round(x);state.ly=Math.round(y)}
  else{state.dx=Math.round((x-62)*4.89);state.dy=Math.round((y-56)*5.22)}
  schedule();
 }
 const announce=pin=>{const [x,y]=pos(pin);byId('pos').textContent=(pin===light?'光':'トーン')+' 横'+Math.round(x)+'%、縦'+Math.round(y)+'%';};
 function release(cancel){
  if(!drag)return;
  const {pin,id,prev}=drag;drag=null;
  if(cancel){state=prev;schedule()}
  pin.classList.remove('held');
  if(pin.hasPointerCapture(id))pin.releasePointerCapture(id);
  announce(pin);
 }
 for(const pin of [light,tone]){
  pin.addEventListener('pointerdown',event=>{
   if(drag||event.button!==0||event.isPrimary===false)return;
   event.preventDefault();
   pin.setPointerCapture(event.pointerId);
   drag={pin,id:event.pointerId,rect:stage.getBoundingClientRect(),start:pos(pin),x:event.clientX,y:event.clientY,prev:{...state}};
   pin.classList.add('held');
  });
  const follow=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   move(pin,drag.start[0]+100*(e.clientX-drag.x)/drag.rect.width,drag.start[1]+100*(e.clientY-drag.y)/drag.rect.height);
  };
  pin.addEventListener('pointermove',follow);
  pin.addEventListener('pointerup',e=>{if(drag&&e.pointerId===drag.id){follow(e);release(false)}});
  for(const type of ['pointercancel','lostpointercapture'])pin.addEventListener(type,e=>{if(drag&&drag.id===e.pointerId)release(true)});
  pin.addEventListener('keydown',e=>{
   const vector={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(!vector||drag)return;
   e.preventDefault();const [x,y]=pos(pin),step=e.shiftKey?10:2;
   move(pin,x+vector[0]*step,y+vector[1]*step);announce(pin);
  });
 }
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(drag)release(true);if(animTimer)stop()}});
 byId('reset').addEventListener('click',()=>{release(false);state={...ToneSample.initial};update();byId('pos').textContent='最初の状態に戻しました。'});
 for(const item of swatches)item.addEventListener('click',()=>{release(false);state.row=Number(item.dataset.ink);update()});
 update();
 byId('still').hidden=true;
 for(const el of [canvas,group,byId('reset'),document.querySelector('.try')])el.hidden=false;
})();
