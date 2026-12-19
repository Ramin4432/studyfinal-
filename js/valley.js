// The map and collisions share world coordinates. Paint static terrain once.
window.Valley=(()=>{
 const W=900,H=640;
 const places=[
  ['Library','learn',246,248,'Reading room'],['School','progress',439,145,'Report book'],
  ['Bank','deck',692,221,'Subject vault'],['Post Office','calendar',130,443,'Mail desk'],
  ['Clock Tower','focus',391,514,'Timekeeper'],['Workshop','ai',739,497,'Inventor’s bench']
 ].map(([name,path,x,y,title],id)=>({name,path,x,y,title,id}));
 const land=document.createElement('canvas');land.width=W;land.height=H;
  let c=land.getContext('2d'), seed=169;
  const rand=n=>Math.floor(((seed=seed*16807%2147483647)/2147483647)*n);
  const ink='#29233c', cream='#fff2c1', gold='#ffca54', wood='#884532';
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
  function box(x,y,w,h,color,b=ink,d=1){rect(x,y,w,h,b);rect(x+d,y+d,w-d*2,h-d*2,color)}
  function oval(x,y,w,h,color){
    for(let i=-h;i<=h;i++){
      let r=Math.round(w*Math.sqrt(1-i*i/(h*h)));
      rect(x-r,y+i,2*r+1,1,color)
    }
  }
  function tree(x,y,s=1){
    oval(x,y,13,4,'#539753'); box(x-4,y-16,9,17,wood); rect(x-2,y-7,2,6,'#de9351');
    const palette=s?['#19494a','#20705a','#3c9950','#75bc4f','#aed953']:['#204054','#255958','#248269','#50a765','#80c759'];
    for(let [a,b,w,h] of [[0,-16,15,11],[-7,-23,9,9],[6,-25,9,9],[0,-32,10,8]]){
      palette.forEach((v,i)=>oval(x+a-Math.floor(i/2),y+b-i,w-i,h-i,v));
      for(let i=0;i<7;i++)rect(x+a+rand(12)-6,y+b-rand(8),3,2,palette[2+rand(3)])
    }
  }
  function flower(x,y,color){
    rect(x,y,1,4,'#378449');rect(x-1,y+2,1,1,'#378449');
    rect(x-1,y,3,1,color);rect(x,y-1,1,3,color);rect(x,y,1,1,'#e69236')
  }
 // Cache transparent scenery sprites at their ground contact point. The
 // static map and live foreground must use the same back-to-front order.
 const scenery=[];
 function layer(x,y,w,h,foot,paint){
   const sprite=document.createElement('canvas');
   sprite.width=w;sprite.height=h;
   const old=c;c=sprite.getContext('2d');c.translate(-x,-y);
   paint();c=old;
   scenery.push({x,y,w,h,foot,sprite});
 }
 const blocks=[],trees=[],waves=[],river=y=>555+Math.round(29*Math.sin(y/75)+11*Math.cos(y/34)),bridges=[156,307,532];
 const block=(x,y,w,h)=>blocks.push([x,y,w,h]);
 function free(x,y){
   if(x<36||x>864||y<50||y>605)return false;
   if(Math.abs(x-river(y))<31&&!bridges.some(b=>Math.abs(b-y)<12))return false;
   return !blocks.some(([a,b,w,h])=>Math.abs(x-a)<w&&Math.abs(y-b)<h)
 }
 rect(0,0,W,H,'#99ce58');
 for(let i=0;i<2500;i++)oval(rand(W),rand(H),rand(23)+4,rand(10)+2,['#91c653','#a6d65c','#88c257','#a2d358'][rand(4)]);
 for(let i=0;i<15300;i++){
   const x=rand(W),y=rand(H);
   rect(x,y,2,1,i%2?'#71b44b':'#c1df6d');
   if(i%3===0){rect(x+2,y-2,1,2,'#75b94b');rect(x-1,y-1,1,1,'#75b94b')}
 }
 for(let j=0;j<180;j++){
   let a=rand(W),b=rand(H),color=[cream,'#ff9282','#f8d755','#fdf6e4','#ae83de'][rand(5)];
   for(let i=0;i<8;i++)flower(a+rand(24),b+rand(14),color)
 }
 const paths=[
 [[246,249],[246,277],[284,291],[320,294],[357,316],[394,331],[435,322],[474,304],[516,307],[617,307],[654,285],[692,253],[692,220]],
 [[130,440],[130,469],[178,461],[215,423],[230,367],[270,320],[292,292]],
 [[394,332],[406,376],[449,411],[451,468],[428,516],[392,536],[391,514]],
 [[397,315],[373,285],[369,233],[388,195],[439,167],[439,145]],
 [[438,168],[480,156],[627,156],[656,167],[656,205]],
 [[391,536],[305,552],[253,531],[217,492],[180,459]],
 [[391,536],[479,531],[645,532],[696,551],[740,524],[739,496]],
 [[629,305],[675,345],[742,365],[794,405],[789,485],[739,524]],
 [[129,467],[81,432],[75,349],[111,292],[177,270],[246,277]],
 [[246,271],[185,241],[170,180],[226,123],[312,108],[370,133],[438,168]]
 ];
 for(const [width,color] of [[25,'#83b64b'],[22,'#bd8d4e'],[20,'#edb967'],[15,'#f3c878']]){
   c.lineWidth=width;c.lineJoin=c.lineCap='round';c.strokeStyle=color;
   for(const pts of paths){c.beginPath();c.moveTo(...pts[0]);for(let j=1;j<pts.length-1;j++){
       let [x,y]=pts[j],[u,v]=pts[j+1];c.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2)
     }c.lineTo(...pts.at(-1));c.stroke()}
 }
 oval(396,330,57,37,'#c78d4c');oval(396,330,55,36,'#f4c879');
 const pixels=c.getImageData(0,0,W,H).data;
 for(let i=0;i<30000;i++){
   const x=rand(W),y=rand(H);
   if(pixels[(y*W+x)*4]>230)rect(x,y,rand(4)+1,1,i%2?'#ffde94':'#e6ab5d')
 }
 for(let y=0;y<H;y++){
   const x=river(y);
   for(const [w,col] of [[33,'#6cb457'],[31,'#694638'],[30,'#b57743'],[28,'#df9f50'],[26,'#356986'],[24,'#48a5b6'],[20,'#59c3c3'],[14,'#60cecb']])rect(x-w,y,2*w,1,col);
   if(y%4===0)waves.push([x-21+rand(37),y]);
   if(rand(9)===0){const a=x+(rand(2)?1:-1)*rand(24);rect(a,y,5,1,'#a4ece0')}
   if(rand(12)===0){
     const a=x+(rand(2)?28:-28);for(let i=0;i<5;i++){rect(a+i,y-rand(7),1,7,'#438548');if(i%2)rect(a+i,y-5,1,3,wood)}
   }
 }
 for(let y of bridges){
   const x=river(y);
   rect(x-43,y-13,86,32,'#513a3980');
   for(let j=-42;j<42;j+=6){
     box(x+j,y-13,7,27,'#cc8046','#794532');rect(x+j+1,y-12,2,25,'#f2ac5d');rect(x+j+4,y+rand(9),1,4,wood)
   }
   for(let b of [-16,10])layer(x-47,y+b-7,95,16,y+b+5,()=>{
     box(x-44,y+b,88,5,wood);rect(x-43,y+b+1,86,1,'#ffcc76');
     for(let a of [-42,-20,0,20,42]){box(x+a-3,y+b-4,7,11,wood);box(x+a-4,y+b-6,9,5,'#ffa655');rect(x+a-2,y+b-5,4,1,cream)}
   });
 }
 function fence(x,y,n){
   block(x+n*6,y-2,n*6+4,4);
   layer(x-3,y-13,n*12+7,16,y,()=>{
   for(let j=0;j<n;j++){const a=x+12*j;for(let b of [-9,-4])box(a,y+b,14,4,'#e8a158',wood)}
   for(let j=0;j<=n;j++){let a=x+12*j;box(a-2,y-12,5,14,'#e6a156',wood);rect(a-1,y-11,2,9,'#ffd27e')}
   });
 }
 function farm(x,y,n,m){
   block(x+6*n,y+5*m,6*n+3,5*m+3);
   layer(x-3,y-5,n*12+7,m*10+9,y+m*10,()=>{
   box(x-2,y-2,n*12+4,m*10+4,'#9b5639','#753c33',2);
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
     const a=x+i*12+5,b=y+j*10+6;
     oval(a,b,6,4,'#c17a41');oval(a,b,5,2,'#73422c');
     for(let k=-1;k<=1;k++){oval(a+3*k,b-3+Math.abs(k),2,3,'#317642');rect(a+3*k-1,b-5,2,3,'#8dce43')}
     if((i+j)%4){oval(a,b-1,3,2,j%2?'#dc4b36':'#f68a24');rect(a-1,b-2,2,1,gold)}
   }
   });
   fence(x,y+m*10+8,n)
 }
 farm(270,400,7,5);farm(62,150,6,6);farm(668,82,8,4);farm(785,244,5,6);farm(178,542,5,4);
 for(const [x,y,n] of [[169,251,3],[281,254,4],[345,146,4],[480,146,3],[633,239,3],[715,236,4],[49,444,3],[339,513,2],[770,504,3],[607,401,6],[76,519,5],[295,186,4]])fence(x,y,n);
 // Stone spring and a copper spout in the square
 const spring={x:396,y:330};
 block(spring.x,spring.y,23,13);
 // Sage Wren, the AI helper, stands by the spring
 const sage={x:358,y:347,name:'Sage Wren',title:'AI helper'};
 block(sage.x,sage.y-2,7,4);
 layer(371,299,51,46,341,()=>{
   c.save();c.translate(spring.x,spring.y);
   for(const [y,w,h,col] of [[3,22,11,'#976241'],[1,22,11,'#665969'],[0,21,10,'#b7977a'],[-2,21,10,'#ffe1a1'],[-2,18,8,'#77686a'],[-1,17,7,'#48b3c5'],[-1,14,5,'#7be1da']])oval(0,y,w,h,col);
   for(let x of [-17,-10,0,10,17])rect(x,Math.round(Math.sqrt(1-x*x/441)*10)-2,1,4,'#916a58');
   oval(0,-2,7,3,'#267f90');box(-4,-18,9,18,'#ae7653');rect(-3,-16,2,14,'#ffe38e');
   oval(0,-16,11,5,'#775362');oval(0,-18,11,4,'#ffda88');oval(0,-18,9,3,'#52c1bc');
   box(-2,-25,5,8,wood);oval(0,-25,3,3,'#944d34');oval(0,-26,2,2,gold);
   c.restore()
 });
 function lamp(x,y){
   block(x,y,5,4);layer(x-6,y-27,13,31,y,()=>{oval(x,y,5,2,'#55473555');box(x-2,y-15,5,16,wood);box(x-4,y-21,9,10,gold);rect(x-2,y-19,4,6,cream);box(x-5,y-23,11,4,'#535574');box(x-2,y-26,5,4,gold)})
 }
 for(let [x,y] of [[319,272],[456,342],[338,332],[472,409],[199,395],[637,282],[486,182],[775,361],[129,297],[754,551],[294,536],[353,209]])lamp(x,y);
 function pine(x,y){
   oval(x,y,16,5,'#446b4277');box(x-4,y-22,9,23,wood);rect(x-2,y-10,2,9,'#e5a35b');
   for(let k=0;k<3;k++){
     const h=27-k*4;
     for(let j=0;j<h;j++){
       let r=Math.floor(j*.65),b=y-9-k*12-h+j;
       rect(x-r,b,2*r+1,1,'#225447');
       if(r>1)rect(x-r+1,b,Math.floor(r*1.6),1,j>h-5?'#216551':'#288558');
       if(r>3)rect(x-r+2,b,Math.floor(r*.6)+rand(3),1,j>h-6?'#34884e':'#68b34e')
     }
   }
 }
 for(let i=0;i<1000;i++){
   let x=rand(W),y=rand(H+16);
   let edge=x<29||x>871||y<45||y>613;
   if(!edge&&(pixels[(y*W+x)*4]>184||!free(x,y)||paths.some(p=>p.some(([a,b])=>Math.hypot(a-x,b-y)<42))))continue;
   if(Math.abs(x-river(y))<41||places.some(d=>Math.abs(d.x-x)<70&&Math.abs(d.y-y)<93))continue;
   if(!edge&&(Math.hypot(x-401,y-334)<95||trees.some(([a,b])=>Math.hypot(a-x,b-y)<32)))continue;
   if(!edge&& ![-17,0,17].every(u=>[-19,0,19].every(v=>free(x+u,y+v)&&pixels[((y+v)*W+x+u)*4]<186)))continue;
   trees.push([x,y]);block(x,y-7,11,11)
 }
 trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y])=>layer(x-18,y-56,37,63,y,()=>{
   if(rand(3)===0)pine(x,y);
   else {tree(x,y,rand(3));if(rand(4)===0)for(let i=0;i<7;i++){const a=x+rand(23)-11,b=y-rand(18)-14;oval(a,b,2,2,'#cc3937');rect(a-1,b-1,2,1,'#ffa369')}}
 }));
  const roofs=[['#802f48','#c44248','#f06c51','#ffa162'],['#293672','#3657ac','#478be0','#83c5fa'],['#155053','#19746b','#32a383','#77d8a1'],['#922e43','#de4544','#fa7350','#ffb55e'],['#57407e','#7752aa','#a474d8','#db9aff'],['#734029','#bb5f32','#e68d3d','#ffca60']];
  function building(x,y,i){
    const [dark,mid,light,shine]=roofs[i],w=[36,39,35,33,17,34][i];
    c.save();c.translate(x,y);
    oval(2,0,w+7,5,'#568f49');
    function roof(cx,b,width,h){
      for(let j=0;j<h;j++){
        const a=width-Math.floor(j*.6);
        rect(cx-a,b-j,2*a+1,1,ink);rect(cx-a+2,b-j,2*a-3,1,[dark,mid,light,light,mid][j%5]);
        if(j%5===2)for(let k=-a+4;k<a-4;k+=8)rect(cx+k,b-j,3,1,shine);
        rect(cx-a+2,b-j,2,1,shine)
      }
      box(cx-width+h*.6-2,b-h-2,2*(width-Math.floor(h*.6))+5,4,shine);
      box(cx-width-1,b,2*width+3,5,dark);rect(cx-width,b+1,width*2+1,1,light)
    }
    function windowPane(a,b){
      box(a-6,b-14,13,15,wood);box(a-5,b-13,11,13,'#40658a');
      rect(a-4,b-8,9,7,gold);rect(a-4,b-7,9,4,cream);
      rect(a,b-12,1,12,wood);rect(a-4,b-8,9,1,wood);box(a-7,b,15,3,cream,wood)
    }
    if(i===5){
      for(let a of [12,25]){box(a,-61,10,43,'#af5950',ink,2);box(a-2,-63,14,5,'#536077');for(let b=-56;b<-27;b+=5)rect(a+2,b,6,1,'#e08759')}
    }
    box(-w,-37,w*2+1,38,i===1?'#df8b62':i===2?'#ddd1ad':'#ffda90',ink,2);
    for(let k=0;k<55;k++)rect(-w+2+rand(2*w-7),-30+rand(27),4,1,i===1?'#be6246':'#dca86e');
    for(let a of [-w+2,w-4])rect(a,-33,3,32,wood);
    box(-w-1,-5,w*2+3,6,'#857281');rect(-w,-4,w*2+1,1,cream);
    if(i!==4)for(let side of [-1,1])windowPane(side*23,-10);
    roof(0,-35,w+4,i===5?14:19);
    if(i===0||i===1||i===2){
      const size=i===2?39:20;
      for(let j=0;j<=size;j++){
        let h=Math.floor(j*.6);
        rect(-j,-35-Math.floor(size*.6)+h,2*j+1,2,ink);
        if(j>3)rect(-j+3,-34-Math.floor(size*.6)+h,2*j-5,2,cream)
      }
      box(-size,-36,2*size+1,5,cream);
      if(i===2){
        for(let a of [-31,-15,15,31]){
          box(a-4,-32,9,29,cream,'#614554');rect(a+1,-30,2,25,'#c1a187');
          for(let b of [-32,-8])box(a-6,b,13,5,cream,'#614554')
        }
        oval(0,-44,7,7,wood);oval(0,-44,6,6,gold);rect(-2,-48,3,7,cream)
      }
      if(i===0){
        box(-11,-48,23,14,mid);for(let a of [-9,1]){rect(a,-47,9,10,cream);for(let b of [-44,-41])rect(a+1,b,6,1,'#bd8057')}
      }
      if(i===1){
        rect(-1,-67,2,15,ink);box(0,-67,15,8,'#fa5351');rect(1,-66,12,1,gold);
        oval(0,-41,5,5,ink);oval(0,-41,4,4,gold);rect(-5,-39,11,2,wood)
      }
    }
    if(i===3){
      box(-12,-49,25,15,cream,ink,2);
      for(let j=0;j<10;j++)for(let d of [-1,1])rect(d*(9-j),-46+Math.floor(j*.7),1,2,mid);
      for(let j=-6;j<=6;j++)box(j*6-3,-32,7,7,j%2?cream:light,wood);
      box(38,-9,4,10,wood);box(34,-17,13,10,mid);rect(36,-14,8,2,ink)
    }
    if(i===4){
      box(-15,-60,31,34,'#bb795f',ink,2);roof(0,-61,20,14);
      oval(0,-45,15,15,ink);oval(0,-45,13,13,gold);oval(0,-45,11,11,cream);
      for(let k=0;k<12;k++)rect(9*Math.cos(k*Math.PI/6),-45+9*Math.sin(k*Math.PI/6),1,1,wood);
      rect(-1,-52,2,8,ink);rect(0,-46,7,2,ink);
      for(let a of [-28,28])tree(a,-2,1)
    }
    if(i===5){
      box(-13,-48,27,21,'#455371',ink,2);
      for(let k=0;k<8;k++)rect(8*Math.cos(k*Math.PI/4)-2,-39+8*Math.sin(k*Math.PI/4),4,4,gold);
      oval(0,-37,7,7,gold);oval(0,-37,4,4,ink);oval(0,-37,2,2,'#93eeef')
    }
    box(-10,-23,21,24,wood,ink,2);box(-7,-20,15,21,dark);
    rect(-5,-18,11,17,mid);box(-4,-17,9,7,gold);rect(0,-16,1,5,wood);rect(3,-7,2,2,cream);
    for(let b=0;b<3;b++)box(-10-b*2,b*2,21+b*4,3,'#ecd3a0','#785356');
    if(i!==2&&i!==4)for(let a of [-23,23]){
      box(a-8,-7,17,6,wood);for(let j=-6;j<=6;j+=3)flower(a+j,-9+rand(2),j%2?cream:'#ff6c73')
    }
    c.restore()
  }
 for(let d of places){
   let {x,y,id}=d;
   block(x,y-29,43,32);
   block(x,y-5,55,8);
   layer(x-58,y-86,117,98,y,()=>{
   for(let s of [-1,1]){
     for(let j=0;j<5;j++){
       let a=x+s*(37+j*3);oval(a,y-4,6,6,'#307345');oval(a,y-6,5,5,'#579c41');flower(a,y-10+rand(5),j%2?cream:gold)
     }
   }
   building(x,y,id);
   for(let a of [-15,15]){box(x+a-2,y-20,5,7,wood);rect(x+a-1,y-18,3,4,gold);rect(x+a-1,y-17,2,2,cream)}
   });
 }
 // Water lilies and the village orchard
 for(const y of [72,204,245,376,423,482,585]){
   const x=river(y)+(y%2?-13:9);
   for(let j=0;j<3;j++){oval(x+j*4,y+j*4,4,2,'#338768');oval(x+j*4,y+j*4-1,4,2,'#88ba4a')}
   flower(x,y-4,'#fff5d3')
 }
 for(const [x,y] of [[423,224],[463,241],[481,217],[311,245],[199,350],[357,394],[95,385],[762,190],[611,473],[796,135]]){
   if(!free(x,y)||pixels[(y*W+x)*4]>180)continue;
   block(x,y-7,11,12);layer(x-18,y-56,37,63,y,()=>{tree(x,y);
   for(let j=0;j<6;j++){const a=x+rand(20)-10,b=y-rand(15)-16;oval(a,b,2,2,'#be3233');rect(a-1,b-1,2,1,'#ff8f4e')}
   });
 }
 scenery.sort((a,b)=>a.foot-b.foot);
 for(const o of scenery)c.drawImage(o.sprite,o.x,o.y);
 // Prefer lanes to grass. Precompute solid tiles for quick path searches.
 const mask=new Uint8Array(W*H);
 for(let y=50;y<=605;y++)for(let x=36;x<=864;x++){
   if(Math.abs(x-river(y))<31&&!bridges.some(b=>Math.abs(b-y)<12))continue;
   mask[y*W+x]=pixels[(y*W+x)*4]>196?1:2
 }
 for(const [a,b,w,h] of blocks)for(let y=Math.max(0,b-h+1);y<Math.min(H,b+h);y++){
   mask.fill(0,y*W+Math.max(0,a-w+1),y*W+Math.min(W,a+w))
 }
 function pathTo(pos,x,y){
   const start=Math.round(pos.y)*W+Math.round(pos.x);
   const que=[],parent=new Int32Array(W*H),cost=new Int32Array(W*H);
   let best=start,dist=Infinity;
   function put(k,f){
     let n=que.length;
     while(n>0&&que[(n-1)>>1].f>f){que[n]=que[(n-1)>>1];n=(n-1)>>1}
     que[n]={k,f,g:cost[k]}
   }
   function pop(){
     const head=que[0],end=que.pop();
     if(que.length){
       let n=0;
       while(n*2+1<que.length){
         let j=2*n+1;if(j+1<que.length&&que[j+1].f<que[j].f)j++;
         if(que[j].f>=end.f)break;
         que[n]=que[j];n=j
       }
       que[n]=end
     }
     return head
   }
   cost[start]=1;put(start,0);
   while(que.length){
     const {k,g}=pop();if(cost[k]!==g)continue;
     const r=Math.hypot(k%W-x,Math.floor(k/W)-y);
     if(r<dist){dist=r;best=k;if(r<=2.2)break}
     for(let a of [-3,0,3])for(let b of [-3,0,3]){
       const j=k+a+W*b;
       if(!mask[j]||(!a&&!b)||(a&&b&&(!mask[k+a]||!mask[k+W*b])))continue;
       const next=g+(a&&b?14:10)*mask[j];
       if(cost[j]&&cost[j]<=next)continue;
       parent[j]=k;cost[j]=next;put(j,next+3.3*Math.hypot(j%W-x,Math.floor(j/W)-y))
     }
   }
   const steps=[];
   for(let k=best;k!==start;k=parent[k])steps.push([k%W,Math.floor(k/W)]);
   return steps
 }
 const outfits=['#397866','#b54738','#4365a4','#884885','#b97833','#465338'];
 const skins=['#ffd4a4','#df9860','#a85e3c','#704031'];
 const hair=['#462735','#9c4324','#e7aa52','#29253c','#e6dfc4'];
 const presets=[[0,1,0,0],[1,0,1,1],[2,3,3,2],[3,2,4,3]];
 function actor(ctx,x,y,t,dir,walk,look,marker=false){
   c=ctx;c.save();c.translate(Math.round(x),Math.round(y));
   const [coat,tone,locks,hat]=look,shirt=outfits[coat],skin=skins[tone],h=hair[locks];
   const step=walk?Math.floor(t/105)%2:0;
   oval(0,0,8,3,'#44333560');
   if(dir==='left')c.scale(-1,1);
   for(let a of [-5,1])box(a,-6,5,7-(walk&&step===(a<0?1:0)?2:0),wood);
   c.translate(0,-step);
   box(-7,-13,15,10,shirt);rect(-5,-5,11,1,'#ffffff55');
   for(let a of [-8,6])box(a,-9,3,5,skin);
   rect(-5,-12,11,2,gold);rect(-3,-10,2,3,gold);
   box(-8,-22,17,12,h,ink,2);box(-6,-24,13,5,h);rect(-6,-21,13,4,h);
   if(dir!=='up'){
     let s=dir==='down'?0:2;
     rect(-5+s,-18,11,7,skin);rect(-5+s,-18,3,2,h);rect(-1+s,-18,2,1,h);
     for(let a of [-3,3])rect(a+s*1.5,-16,2,t%3400<100?1:3,ink);
     rect(-5+s,-13,2,1,'#dc765c')
   }else{box(-5,-11,11,8,wood);rect(-4,-10,9,3,'#cf8446');rect(-1,-8,3,2,gold)}
   if(hat===0){box(-6,-26,13,6,'#ecac46');rect(-5,-22,11,2,shirt);box(-10,-21,21,3,'#ffd472');rect(-4,-25,7,1,cream)}
   if(hat===1){box(-5,-26,11,5,shirt);box(-8,-23,17,4,shirt);box(-2,-29,5,4,cream);rect(-6,-22,12,1,'#ffd48a')}
   if(hat===2){for(let a of [-7,7]){oval(a,-22,4,4,ink);oval(a,-22,3,3,h)}rect(4,-21,4,3,gold);rect(5,-22,2,5,cream)}
   if(hat===3){box(-8,-24,17,5,shirt);for(let j=0;j<9;j++)rect(-6+j,-24-j,13-j,1,shirt);box(-10,-21,21,3,shirt);rect(-5,-23,3,2,gold)}
   if(marker)pointer(t);
   c.restore()
 }
 function pointer(t){for(let j=0;j<5;j++){let b=-40+j+Math.round(Math.sin(t/225));rect(j-5,b,11-2*j,2,ink);if(j<4)rect(j-4,b,9-2*j,1,gold)}
 }
 // Sage Wren: an old owl-keeper in a starry robe with a lantern staff
 function sageSprite(ctx,t,talk){
   c=ctx;c.save();c.translate(sage.x,sage.y);
   const bob=Math.round(Math.sin(t/520));
   oval(0,0,9,3,'#44333560');
   box(-7,-14+bob,15,14-bob,'#3b3f8f');rect(-5,-12+bob,11,11-bob,'#4f58b8');
   for(const [a,b] of [[-3,-9],[3,-6],[-1,-4],[4,-11]])rect(a,b+bob,1,1,gold);
   box(-6,-22+bob,13,10,'#f2d3a6');                                   // face
   rect(-4,-18+bob,2,2,ink);rect(3,-18+bob,2,2,ink);
   box(-6,-15+bob,13,7,cream,'#c9b48f');rect(-1,-9+bob,3,3,cream);    // beard
   for(let j=0;j<10;j++)rect(-8+Math.floor(j*.8),-23-j+bob,17-Math.floor(j*1.6),1,j>7?gold:'#3b3f8f'); // hat
   rect(-10,-23+bob,21,2,'#2a2d6b');rect(4,-31+bob,2,2,gold);
   rect(-12,-26,2,26,wood);box(-14,-32,7,6,gold);rect(-12,-30,3,2,cream);  // lantern staff
   rect(-10,-12+bob,3,3,'#f2d3a6');                                    // hand
   if(talk){const y=-44+Math.round(Math.sin(t/300)*1.5);box(-7,y,15,11,cream);rect(-2,y+10,3,2,cream);rect(-4,y+4,2,2,ink);rect(0,y+4,2,2,ink);rect(4,y+4,2,2,ink)}
   c.restore()
 }
 function draw(ctx,view,pos,look,time,dir,moving,enter,talk){
   c=ctx;c.save();c.translate(-view.x,-view.y);c.drawImage(land,0,0);
   for(let [x,y] of waves)if(!bridges.some(b=>Math.abs(b-y)<22))rect(x+Math.round(3*Math.sin(time/820+y)),y,4+y%4,1,'#b3f1df');
   for(let j=0;j<3;j++){
     const y=257+j*9+Math.round(Math.sin(time/1250)*7),x=river(y)+Math.round(Math.cos(time/1100+j)*6);
     oval(x,y,7,2,'#ace7d9');oval(x,y-2,5,3,j?gold:cream);oval(x-3,y-5,3,3,j?gold:cream);rect(x-5,y-6,1,1,ink);rect(x-8,y-4,3,1,'#e97734')
   }
   for(let j=0;j<5;j++){oval(755+j*2,432-((j*6+Math.floor(time/160))%30),2+j,2+j,'#fff9daa0')}
   for(let s of [-1,1])for(let j=0;j<17;j++)rect(spring.x+s*(9+Math.sin(j/5)*4),spring.y-17+j,1,1,(j-Math.floor(time/100))%4?'#dff7db':'#65cbd5');
   for(let j=0;j<22;j++){
     let x=65+j*37+Math.sin(time/850+j)*12,y=74+(j*167)%500+Math.cos(time/600+j)*6;
     rect(x,y,1,3,wood);for(let s of [-1,1])rect(x+s*2,y-1,Math.floor(time/130)%2?1:2,3,j%2?'#fff4d9':'#ff8f42')
   }
   for(let [a,b] of [[313,358],[320,367],[160,500],[652,448],[446,252]]){
     const x=a+Math.sin(time/1600+b)*6,y=b+Math.floor(time/370)%2;
     oval(x,y,6,2,'#53622f66');rect(x-2,y-2,1,3,wood);rect(x+2,y-2,1,3,wood);
     oval(x,y-5,5,4,'#a86836');oval(x,y-6,5,3,cream);box(x+1,y-11,5,7,cream,wood);rect(x+2,y-12,3,2,'#d74736');rect(x+4,y-9,1,1,ink);rect(x+6,y-8,2,2,gold)
   }
   if(pos.y>=sage.y)sageSprite(c,time,talk);
   if(enter){
     let {d,p}=enter;
     rect(d.x-8,d.y-22,17,23,'#35202a');rect(d.x-7,d.y-20,15,20,'#f8b044');
     rect(d.x-6,d.y-19,13,19,'#fff1b4');
     rect(d.x-8,d.y-21,Math.max(1,Math.round(17*(1-4*p))),22,wood);
     c.save();c.globalAlpha=Math.min(1,Math.max(0,(.85-p)*4));
     actor(c,pos.x,pos.y,time,'up',true,look);c.restore()
   }else{
     actor(c,pos.x,pos.y,time,dir,moving,look,false);
     // Only redraw the fragment that overlaps the player's silhouette.
     const x=Math.round(pos.x),y=Math.round(pos.y);
     c.save();c.beginPath();c.rect(x-12,y-35,25,40);c.clip();
     for(const o of scenery){
       if(o.foot>y&&o.x<x+13&&o.x+o.w>x-12&&o.y<y+5&&o.y+o.h>y-35)
         c.drawImage(o.sprite,o.x,o.y)
     }
     if(y<341&&Math.abs(x-spring.x)<28)for(let s of [-1,1])for(let j=0;j<17;j++)rect(spring.x+s*(9+Math.sin(j/5)*4),spring.y-17+j,1,1,(j-Math.floor(time/100))%4?'#dff7db':'#65cbd5');
     c.restore();
     c.save();c.translate(x,y);pointer(time);c.restore()
   }
   if(pos.y<sage.y)sageSprite(c,time,talk);
   c.restore()
 }
 return {W,H,land,places,sage,free,pathTo,draw,actor,presets,outfits,skins,hair}
})();
