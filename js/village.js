window.Village=(()=>{
 const V=Valley,{places:doors,W,H}=V, $doc=s=>document.querySelector(s);
 let pos={x:430,y:359},stop=()=>{},zoom=1.62;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const names=['Harvester','Scout','Florist','Mage'];
 const calm=()=>document.documentElement.classList.contains('a11y-calm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function mount(features,user){
   stop();
   const root=$doc('#village'),ctrl=new AbortController(),listen=(o,e,f)=>o.addEventListener(e,f,{signal:ctrl.signal});
   const items=doors.map(d=>features.find(f=>f.href==='#'+d.path));
   let frame;
   stop=()=>{ctrl.abort();cancelAnimationFrame(frame)};
   const storage='brookvale.look.'+(window.townDemo?'demo':user.nickname);
   let look=V.presets[0].slice(),draft;
   try{const r=JSON.parse(localStorage.getItem(storage));if(Array.isArray(r)&&r.length===4&&r.every((n,i)=>Number.isInteger(n)&&n>=0&&n<[6,4,5,4][i]))look=r}catch{}
   root.innerHTML=`
    <div class="world">
      <canvas aria-label="Brookvale. Walk with WASD or the arrow keys, or tap any destination." tabindex="0"></canvas>
      ${doors.map((d,i)=>`<button class="destination" data-walk="${i}" aria-label="Walk to ${d.name} for ${items[i].title}"><span>${d.name}</span></button>`).join('')}
      <button class="destination npc" data-sage aria-label="Walk to ${V.sage.name}, the AI helper"><span>${V.sage.name}</span></button>
      <div class="ask plank" role="group" aria-label="Enter building" hidden><div><strong aria-live="polite"></strong><small></small></div><button id="enter-door">Yes</button><button id="skip-door">No</button></div>
      <div class="iris"></div>
    </div>
    <div class="toolbelt plank">
      <button id="open-map"><b class="ico mapicon"></b>Map</button>
      <button id="open-book"><b class="ico bookicon"></b>Journal</button>
      <button id="open-look"><canvas width="28" height="36"></canvas>Character</button>
      <button id="zoom"><b class="ico lens"></b>Zoom</button>
      <button id="help"><b class="ico info">?</b>Help</button>
    </div>
    <dialog class="atlas sheet"><header>Brookvale map<button class="close">Close</button></header>
      <div class="mini-map"><canvas width="${W}" height="${H}"></canvas><i></i>
       ${doors.map(d=>`<button data-walk="${d.id}" style="left:${d.x/W*100}%;top:${(d.y-24)/H*100}%">${d.id+1}</button>`).join('')}
      </div>
      <p>The red marker shows your position. Pick a stop to walk there.</p>
      <nav>${doors.map((d,i)=>`<button data-walk="${i}">${i+1}. ${d.name}<small>${items[i].title}</small></button>`).join('')}<button data-sage>${V.sage.name}<small>AI helper, by the spring</small></button></nav>
    </dialog>
    <dialog class="wardrobe sheet"><header>Character<button class="close">Cancel</button></header>
      <div class="portraits">${names.map((n,i)=>`<button data-outfit="${i}"><canvas width="38" height="43"></canvas>${n}</button>`).join('')}</div>
      <div class="fitting"><canvas width="46" height="52"></canvas><div class="paints"></div></div>
      <button id="save-look">Save character</button>
    </dialog>
    <dialog class="instructions sheet"><header>Welcome to Brookvale<button class="close">Close</button></header>
      <p>Walk with <b>WASD</b> or the <b>arrow keys</b>. Tap the ground or a building to walk there automatically.</p>
      <p>At a door, press <b>Y</b> to enter or <b>N</b> to stay outside. A gold arrow marks your character.</p>
      <p>${V.sage.name} stands by the spring in the square. Walk up to the sage and press <b>Y</b> to ask the AI helper anything.</p>
      <p>Press <b>M</b> for the map, <b>J</b> for your study journal or <b>C</b> to change your look. Press <b>Esc</b> to close a menu.</p>
      <button data-tour>Find a building</button>
    </dialog>`;
   const $=s=>root.querySelector(s),canvas=$('.world canvas'),ctx=canvas.getContext('2d'),map=$('.atlas'),ward=$('.wardrobe'),ask=$('.ask'),book=$doc('.journal');
   const buttons=[...root.querySelectorAll('.destination:not(.npc)')],sageBtn=$('.destination.npc'),view={x:0,y:0},S=V.sage;
   const keys=new Set(),moves={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]};
   let route=[],near=-1,ignored=-1,last=0,dir='down',target=-1,enter=null,atSage=false,skipSage=false;
   const chatOpen=()=>!!(StudyApp.aiChat&&StudyApp.aiChat.isOpen&&StudyApp.aiChat.isOpen());
   function fit(){
     const ratio=Math.max(.12,canvas.clientWidth/Math.max(1,canvas.clientHeight));
     const w=Math.min(W,H*ratio,Math.max(304,ratio*390)*(ratio<.8?(zoom>1?1.62:zoom*.82):zoom));
     canvas.width=Math.round(w);canvas.height=Math.round(w/ratio);
     root.style.setProperty('--unit',canvas.clientWidth/canvas.width+'px')
   }
   fit();listen(window,'resize',fit);
   const observer=new ResizeObserver(()=>{fit();paint()});observer.observe(canvas);
   ctrl.signal.addEventListener('abort',()=>observer.disconnect());
   function paint(){
     view.x=clamp(Math.round(pos.x-canvas.width/2),0,W-canvas.width);
     view.y=clamp(Math.round(pos.y-canvas.height*(zoom>1?.59:.52)),0,H-canvas.height);
     buttons.forEach((b,i)=>{
       const d=doors[i];b.style.left=(d.x-view.x)*100/canvas.width+'%';b.style.top=(d.y-view.y)*100/canvas.height+'%';
       b.hidden=d.x<view.x||d.x>view.x+canvas.width||d.y<view.y||d.y>view.y+canvas.height+45
     });
     sageBtn.style.left=(S.x-view.x)*100/canvas.width+'%';sageBtn.style.top=(S.y-view.y)*100/canvas.height+'%';
     sageBtn.hidden=S.x<view.x||S.x>view.x+canvas.width||S.y<view.y||S.y>view.y+canvas.height+45;
     V.draw(ctx,view,pos,look,calm()?170:last,dir,!calm()&&!!(route.length||keys.size),enter,atSage&&!skipSage)
   }
   function portrait(el,outfit){
     let c=el.getContext('2d');c.clearRect(0,0,el.width,el.height);
     V.actor(c,el.width/2,el.height/2+14,210,'down',false,outfit)
   }
   portrait($('#open-look canvas'),look);
   function dress(){
     portrait($('.fitting canvas'),draft);
     root.querySelectorAll('[data-outfit]').forEach((el,i)=>{
       portrait(el.querySelector('canvas'),V.presets[i]);
       el.setAttribute('aria-pressed',draft[3]===i)
     });
     $('.paints').innerHTML=[V.outfits,V.skins,V.hair].map((colors,i)=>`<div><b>${['Coat','Skin','Hair'][i]}</b>${colors.map((color,j)=>`<button style="background:${color}" data-paint="${i},${j}" aria-label="${['Coat','Skin','Hair'][i]} ${j+1}" aria-pressed="${j===draft[i]}"></button>`).join('')}</div>`).join('')
   }
   function popup(el){keys.clear();book.hidden=true;el.showModal()}
   function showMap(){
     $('.mini-map canvas').getContext('2d').drawImage(V.land,0,0);
     $('.mini-map i').style.cssText='left:'+pos.x/W*100+'%;top:'+pos.y/H*100+'%';popup(map)
   }
   function journal(){keys.clear();book.hidden=!book.hidden;if(!book.hidden)book.querySelector('button').focus();else canvas.focus()}
   listen($doc('#close-book'),'click',journal);
   listen(book,'click',e=>{if(e.target===book)journal()});
   listen($('#open-book'),'click',journal);
   listen($('#open-map'),'click',showMap);
   listen($('#open-look'),'click',()=>{draft=look.slice();dress();popup(ward)});
   listen($('#help'),'click',()=>popup($('.instructions')));
   listen($('#zoom'),'click',()=>{zoom=zoom===1?.7:zoom===.7?1.62:1;fit();paint()});
   listen($('#save-look'),'click',()=>{
     look=draft.slice();try{localStorage.setItem(storage,JSON.stringify(look))}catch{StudyApp.ui.toast('Character changed for this visit. Storage is unavailable.')}
     portrait($('#open-look canvas'),look);ward.close();paint()
   });
   // Search in three-pixel steps. Unreachable destinations snap to the nearest walkable tile.
   function walk(x,y,i=-1){
     if(enter)return;
     if(map.open)map.close();keys.clear();ignored=-1;target=i;route=[];
     route=V.pathTo(pos,x,y);
     canvas.focus({preventScroll:true})
   }
   function talk(){
     ask.hidden=true;keys.clear();route=[];skipSage=true;
     if(!StudyApp.aiChat){location.hash='ai';return}
     StudyApp.aiChat.open();
     const h=document.getElementById('ai-title');
     if(h){h.textContent=S.name+', AI helper';
       const back=()=>{h.textContent='AI Helper';removeEventListener('hashchange',back)};addEventListener('hashchange',back)}
   }
   function yes(){
     if(atSage&&near<0&&!ask.hidden)return talk();
     if(near<0||enter||ask.hidden)return;
     enter={d:doors[near],start:performance.now(),x:pos.x,y:pos.y,p:0};
     root.classList.add('entering');ask.hidden=true;keys.clear();route=[]
   }
   function no(){if(atSage&&near<0)skipSage=true;else ignored=near;route=[];target=-1;ask.hidden=true;canvas.focus({preventScroll:true})}
   listen($('#enter-door'),'click',yes);listen($('#skip-door'),'click',no);
   listen(root,'click',e=>{
     const btn=e.target.closest('button');
     if(btn?.classList.contains('close'))btn.closest('dialog').close();
     if(btn?.hasAttribute('data-tour')){btn.closest('dialog').close();showMap()}
     if(btn?.dataset.outfit){draft=V.presets[+btn.dataset.outfit].slice();dress()}
     if(btn?.dataset.paint){const [a,b]=btn.dataset.paint.split(',').map(Number);draft[a]=b;dress();$('.paints [data-paint="'+a+','+b+'"]').focus()}
     if(btn?.dataset.walk){const d=doors[+btn.dataset.walk];walk(d.x,d.y+11,d.id)}
     if(btn?.hasAttribute('data-sage')){skipSage=false;walk(S.x+21,S.y+3)}
     if(e.target===canvas){
       const r=canvas.getBoundingClientRect(),x=view.x+(e.clientX-r.left)*canvas.width/r.width,y=view.y+(e.clientY-r.top)*canvas.height/r.height;
       if(Math.abs(x-S.x)<14&&y>S.y-36&&y<S.y+6){skipSage=false;walk(S.x+21,S.y+3)}else walk(x,y)
     }
   });
   listen(window,'blur',()=>keys.clear());
   listen(window,'keyup',e=>keys.delete(e.key.toLowerCase()));
   listen(window,'keydown',e=>{
     if($doc('.ledger.expanded')||enter||document.body.matches('.has-study,.has-big')||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||e.target.closest('input,textarea,select,[contenteditable],[role="dialog"]'))return;
     const k=e.key.toLowerCase();
     if(!book.hidden){if(k==='escape'||k==='j')journal();return}
     if(map.open){if(k==='m')map.close();return}
     if(document.querySelector('dialog[open]')||!root.isConnected)return;
     if(!e.repeat&&['m','j','c'].includes(k))return $({'m':'#open-map','j':'#open-book','c':'#open-look'}[k]).click();
     if(Object.hasOwn(moves,k)){e.preventDefault();keys.add(k);route=[];target=-1}
     if(e.repeat||ask.hidden)return;
     if(k==='y'||(k==='enter'&&!e.target.closest('button,a'))){e.preventDefault();yes()}
     if(k==='n'||k==='escape')no()
   });
   function tick(t){
     if(!root.isConnected){stop();return}
     frame=requestAnimationFrame(tick);
     if(t-last<15)return;
     if(!route.length&&!keys.size&&!enter&&t-last<32)return;   // standing still: 30 frames a second is plenty
     let step=Math.min(.08,(t-last)/1000)*(route.length?162:105);last=t;
     if(root.querySelector('dialog[open]')||$doc('.ledger.expanded')||!book.hidden||document.body.matches('.has-study,.has-big')){keys.clear();return}
     if(enter){
       const {x,y,d,start}=enter,p=enter.p=calm()?1:Math.min(1,(t-start)/860),v=clamp((p-.1)/.69,0,1);
       pos.x=x+(d.x-x)*Math.min(1,v*2);pos.y=y+(d.y-7-y)*v;
       $('.iris').style.opacity=clamp((p-.6)*2.6,0,1);paint();
       if(p===1){pos={x:d.x,y:d.y+23};cancelAnimationFrame(frame);location.hash=items[d.id].href}
       return
     }
     let dx=0,dy=0;
     for(let k of keys){dx+=moves[k][0];dy+=moves[k][1]}
     if(route.length){
       while(step>0&&route.length){
         let [x,y]=route.at(-1);dx=x-pos.x;dy=y-pos.y;
         let len=Math.hypot(dx,dy);
         if(len<=step){pos.x=x;pos.y=y;route.pop();step-=len}
         else{pos.x+=dx*step/len;pos.y+=dy*step/len;step=0}
       }
     }else if(dx||dy){
       step/=Math.hypot(dx,dy);
       while(step>0){const u=Math.min(2,step);step-=u;
         if(V.free(pos.x+dx*u,pos.y))pos.x+=dx*u;
         if(V.free(pos.x,pos.y+dy*u))pos.y+=dy*u
       }
     }
     if(dx||dy)dir=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up';
     near=doors.findIndex(d=>Math.abs(pos.x-d.x)<=13&&pos.y>=d.y&&pos.y<=d.y+18);
     if(near!==ignored)ignored=-1;
     if(!route.length)target=-1;
     const was=atSage;atSage=near<0&&Math.hypot(pos.x-S.x,pos.y-S.y)<26;
     if(!atSage)skipSage=false;
     if(atSage&&!was&&!route.length)dir=pos.x>S.x?'left':'right';
     const visible=(near>=0&&near!==ignored||atSage&&!skipSage&&!chatOpen())&&!route.length;
     ask.hidden=!visible;
     if(visible){
       const msg=near>=0?'Enter the '+doors[near].name+'?':'Talk to '+S.name+'?';
       if($('.ask strong').textContent!==msg){$('.ask strong').textContent=msg;$('.ask small').textContent=near>=0?items[near].title:'Ask the AI helper anything'}
       $('#enter-door').textContent=near>=0?'Yes':'Talk'
     }
     paint()
   }
   paint();frame=requestAnimationFrame(tick)
 }
 const memory={};
 function room(path){
   stop();
   const main=$doc('#app main');
   if(!main)return;
   if(path==='login'||path==='register'){
     const scene=document.createElement('a');scene.href='Play.html';scene.className='tour';
     scene.innerHTML='<canvas width="410" height="277"></canvas><strong>Brookvale</strong><span>Explore with a sample deck</span>';
     main.prepend(scene);V.draw(scene.firstChild.getContext('2d'),{x:166,y:120},{x:433,y:352},V.presets[0],1250,'down',false);return
   }
   const d=doors.find(b=>b.path===path);if(!d)return;
   const content=document.createElement('div');content.className='desk';
   while(main.firstChild)content.append(main.firstChild);
   main.classList.add('interior');main.classList.remove('enter');
   main.innerHTML=`<aside class="room plank"><a href="#home">← Town</a><canvas width="140" height="89"></canvas><strong>${d.name}</strong><small>${d.title}</small><nav aria-label="${d.name} menu"></nav></aside>`;
   main.append(content);
   const nav=main.querySelector('.room nav'),scene=main.querySelector('canvas');
   scene.getContext('2d').drawImage(V.land,d.x-70,d.y-78,140,89,0,0,140,89);
   const find=s=>content.querySelector(s),all=s=>[...content.querySelectorAll(s)];
   const title=find('.deck-head h1');
   const tag=main.querySelector('.room small');
   if(title)tag.replaceWith(title);
   const head=find('.deck-head');
   if(head){
     const description=head.querySelector('.lede');
     if(description){
       const guide=document.createElement('details');guide.className='room-guide';
       guide.innerHTML='<summary>Help</summary>';guide.append(description);head.prepend(guide)
     }
     head.querySelectorAll('a[href="#home"]').forEach(link=>link.remove());
     if(path==='deck')head.querySelector('a[href="#learn"]').textContent='Visit library'
   }
   function button(name,fn){
     const b=document.createElement('button');b.textContent=name;b.onclick=fn;nav.append(b);return b
   }
   function select(options,pick){
     const bs=options.map((n,i)=>button(n,()=>activate(i)));
     function activate(i){
       memory[path]=i;
       bs.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));pick(i)
     }
     activate(memory[path]<options.length?memory[path]:0);return activate
   }
   function jump(label,selector){
     if(find(selector)){
       const b=button(label,()=>{
         nav.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
         find(selector)?.scrollIntoView({block:'start',behavior:calm()?'instant':'smooth'})
       });
       b.setAttribute('aria-pressed',String(nav.childElementCount===1))
     }
   }
   if(path==='learn'){
     const shelves=all('.learn-panel');
     const set=select(['All books',...shelves.map(s=>s.querySelector('h2').textContent)],i=>{
       shelves.forEach((el,j)=>el.classList.toggle('stowed',!!i&&i!==j+1));
       content.classList.toggle('one-book',!!i);
       const q=find('#learn-q');if(q.value){q.value='';q.dispatchEvent(new Event('input'))}
     });
     find('#learn-q').addEventListener('input',e=>{
       if(e.target.value&&memory.learn){let q=e.target.value; e.target.value='';set(0);e.target.value=q}
     });
     find('.chips').remove()
   }
   if(path==='progress'){
     nav.append(find('.prog-tabs'));
     button('Exam planner',()=>location.hash='plan')
   }
   if(path==='deck'){
     const slots=all('.vault');
     select(['All subjects',...slots.map(s=>s.querySelector('.card-name').textContent)],i=>{
       slots.forEach((el,j)=>{el.classList.toggle('stowed',!!i&&i!==j+1);el.open=i===j+1})
     });
     button('Manage subjects',()=>find('[data-action="edit"]').click());
     find('[data-action="edit"]').hidden=true;
   }
   if(path==='calendar'){
     jump('Wall calendar','.calg-panel');jump('Write a task','.task-panel');jump('Inbox & pending','.cal-lists');jump('Completed','.fin-sec')
   }
   if(path==='focus'){
     const areas=[['Study timer','.pod'],['Log time','.log-panel:not([hidden])'],['Music box','.music-card'],['Study board','.board-panel'],['Session log','.recent']].filter(a=>find(a[1]));
     const group=find('.focus-grid');
     memory.focus=0;
     select(areas.map(a=>a[0]),i=>{
       areas.forEach((a,j)=>find(a[1])?.classList.toggle('stowed',i!==j));
       group.classList.toggle('stowed',!group.contains(find(areas[i][1])))
     })
   }
   if(path==='ai'){
     const tools=all(':scope > section.panel');
     select(['Ask the helper','Study tools','Grade forecast','Weak spots','Paper reader'],i=>tools.forEach((el,j)=>el.classList.toggle('stowed',i!==j)));
     const actions=find('.deck-head .actions');
     if(actions)nav.append(actions)
   }
 }
 const background=document.createElement('canvas');background.width=600;background.height=410;
 background.getContext('2d').drawImage(V.land,-120,-95);
 document.documentElement.style.setProperty('--meadow','url('+background.toDataURL()+')');
 return {mount,room}
})();
