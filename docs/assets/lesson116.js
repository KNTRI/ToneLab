'use strict';
(()=>{
 const root=document.getElementById('lesson-view');
 if(!root)return;
 const title=root.querySelector('figcaption span'), image=root.querySelector('img');
 const links=root.querySelectorAll('a'), nav=document.querySelector('.switcher');
 const topics=[...nav.querySelectorAll('[data-shot]')];
 const buttons=topics.map((link,i)=>{
   const b=document.createElement('button');
   b.type='button';
   b.append(...link.childNodes);
   b.setAttribute('aria-controls',root.id);
   if(!i)b.setAttribute('aria-current','step');
   b.addEventListener('click',()=>{
     const src='./assets/'+link.dataset.shot+'116.png'+(link.dataset.shot==='bg'?'?v=1161':'');
     const help=b.querySelector('small').textContent;
     for(const other of buttons)other.removeAttribute('aria-current');
     b.setAttribute('aria-current','step');
     image.src=src;
     image.alt=link.dataset.shot==='bg'?'星見ねこに海辺と夕立の帰り道を重ねた作業前後の比較と、夜景・海辺・窓辺の見本':b.querySelector('b').textContent+'の画面。'+help;
     for(const a of links)a.href=src;
     title.textContent=b.querySelector('span').textContent+'　'+b.querySelector('b').textContent;
     title.dataset.help=help;
   });
   b.addEventListener('keydown',e=>{
     if(e.ctrlKey||e.altKey||e.metaKey)return;
     const next=({ArrowRight:(i+1)%buttons.length,ArrowLeft:(i+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1})[e.key];
     if(next===undefined)return;
     e.preventDefault();buttons[next].focus({preventScroll:true});buttons[next].click()
   });
   return b
 });
 nav.replaceChildren(...buttons);
 title.dataset.help=buttons[0].querySelector('small').textContent
})();
