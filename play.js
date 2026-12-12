function playRoom(){
 box.classList.add('reading')
 const toys=[
 ['Birthday cake',50,31,18,26],
 ['Hug Teddy',28,44,21,32,'♥','A big bear hug for Rayan!'],
 ['Rock the horse',75,45,23,29,'♫','Clip-clop, clip-clop!'],
 ['Open the present',50,57,15,17,'🎁','A surprise for Rayan!'],
 ['Squish the star cushion',11,58,18,21,'⭐','Twinkle, twinkle!'],
 ['Squish the cloud cushion',90,59,19,19,'☁️','Soft as a cloud!'],
 ['Pop balloons',7,16,13,26,'🎈','Pop, pop, pop!'],
 ['Red race car',20,79,20,14,'car','Vroom! Number two!'],
 ['Yellow school bus',50,79,20,15,'bus','Beep, beep! All aboard!'],
 ['Teal monster truck',80,79,20,17,'truck','Bumpity bump!']
 ]
 a.innerHTML='<div id="playPan"><div id="nursery">'+toys.map(([name,x,y,w,h,art],i)=>'<button aria-label="'+name+'" class="'+(i>=7?'motor':'spot')+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%">'+(i>=7?'<i style="background-image:url('+art+'.webp)"></i>':'<b>✦</b>')+'</button>').join('')+'</div></div><div id="playTitle">Rayan’s Birthday Party</div><div id="playBar"><button aria-label="Look left">‹</button><output aria-live="polite">Tap a toy or the cake</output><button aria-label="Look right">›</button></div>'
 const pan=$('#playPan'),room=$('#nursery'),out=$('#playBar output'),arrows=a.querySelectorAll('#playBar button')
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let tid
 const giftButton=room.querySelectorAll('button')[3]
 function unwrap(replay){
  giftButton.setAttribute('aria-label','Hug the puppy')
  giftButton.classList.add('unwrapped')
  giftButton.innerHTML='<i class="boxLid"></i><i class="boxInside"></i><i class="pup"></i><i class="boxFront"></i>'
  const pup=giftButton.querySelector('.pup')
  if(!calm&&replay){
   giftButton.querySelector('.boxLid').animate([{transform:'perspective(500px) rotateX(-85deg)'},{transform:'perspective(500px) rotateX(12deg)'},{transform:'perspective(500px) rotateX(0deg)'}],{duration:680,easing:'ease-out'})
   pup.animate(['translateY(12%) scale(.02)','translateY(-13%) scale(1.38) rotate(-7deg)','translateY(1%) scale(.96) rotate(4deg)','translateY(-3%) scale(1.05) rotate(-2deg)','none'].map((transform,k)=>({transform,offset:[0,.46,.73,.89,1][k],easing:'ease-in-out'})),{duration:1450,delay:180,fill:'backwards'})
  }
 }
 if(box.dataset.unwrapped)unwrap(false)
 function center(){
  const extra=pan.scrollWidth-pan.clientWidth
  pan.scrollLeft=extra/2
  arrows.forEach(b=>b.hidden=extra<3)
 }
 center()
 const observer=new ResizeObserver(()=>{if(!pan.isConnected)observer.disconnect();else center()})
 observer.observe(pan)
 arrows.forEach((b,j)=>b.onclick=()=>pan.scrollBy({left:(j?1:-1)*pan.clientWidth*.65,behavior:calm?'instant':'smooth'}))
 room.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{
  if(i===0){
   observer.disconnect()
   cakeRoom();return
  }
  const [name,x,y,w,h,art,msg]=toys[i]
  clearTimeout(tid);out.textContent=msg
  tid=setTimeout(()=>out.textContent='Tap a toy or the cake',3000)
  tone([0,440,330,784,880,523,990,220,392,165][i])
  if(i>=7){
   const car=el.querySelector('i')
   if(calm||car.getAnimations().length)return
   const paths=[
    ['none','translateX(-14%) rotateY(18deg) scale(.91)','translateX(19%) rotateY(-16deg) scale(1.06)','translateX(-4%) rotateY(5deg)','none'],
    ['none','translateX(16%) rotateY(-24deg) scale(.94)','translateX(15%) rotateY(-20deg) rotateZ(2deg)','translateX(-17%) rotateY(18deg)','none'],
    ['none','translateX(-10%) rotate(-9deg)','translateY(-27%) rotate(-5deg) scale(1.07)','translateX(10%) scaleY(.88)','translateY(-6%)','none']]
   car.animate(paths[i-7].map(transform=>({transform,easing:'cubic-bezier(.42,0,.35,1)'})),{duration:[1600,2300,1450][i-7]})
   return
  }
  let symbol=art
  if(i===3){
   if(!box.dataset.unwrapped){
    box.dataset.unwrapped='yes';unwrap(true);out.textContent='Meet Sunny the puppy!'
    if(!calm)burst()
    return
   }
   symbol='♥';out.textContent='A cuddle for Sunny!'
   const pup=giftButton.querySelector('.pup')
   if(!calm&&!pup.getAnimations().length)pup.animate(['none','rotate(-9deg) scale(1.1)','rotate(7deg) scale(1.04)','none'].map(transform=>({transform,easing:'ease-in-out'})),{duration:950})
  }
  if(i===6)burst()
  if(!calm&&[1,2,4,5].includes(i)){
   if(el.playing)return;el.playing=true
   const layer=document.createElement('div')
   layer.className='bounceToy'
   layer.style.setProperty('--mask',w*.51+'% '+h*.52+'%');layer.style.setProperty('--origin',x+'% '+y+'%')
   layer.style.clipPath='ellipse('+w*.51+'% '+h*.52+'% at '+x+'% '+y+'%)'
   layer.style.transformOrigin=x+'% '+(y+h*.45)+'%'
   room.append(layer)
   const poses=i===2?['none','rotate(-5deg) rotateY(5deg)','rotate(4deg) rotateY(-5deg)','rotate(-2deg)','none']:['none','rotateX(8deg) scale(1.045,.95)','rotateY(-7deg) scale(1.04,1.055)','scale(1.01)','none']
   layer.animate(poses.map((transform,k)=>({transform,opacity:k===0||k===poses.length-1?0:1,easing:'ease-in-out'})),{duration:i===2?1750:1100}).onfinish=()=>{el.playing=false;layer.remove()}
  }
  for(let k=0;k<(calm||i===3?1:5);k++){
   const spark=document.createElement('span')
   spark.className='playSpark';spark.textContent=symbol
   spark.style.left=x+'%';spark.style.top=y+'%'
   if(i===3)spark.style.fontSize='12svh'
   room.append(spark)
   spark.animate([{opacity:1,transform:'scale(.6)'},{opacity:1,transform:calm?'none':'translate('+(i===3?0:(k-2)*3)+'svh,-12svh)'},{opacity:0,transform:calm?'none':'translateY(-17svh)'}],{duration:i===3?2200:1250,delay:k*65,fill:'backwards'}).onfinish=()=>spark.remove()
  }
 })
}

box.addEventListener('close',()=>{delete box.dataset.unwrapped})
function cakeRoom(){
 a.innerHTML='<div id="wishRoom"><h2>Rayan’s Birthday</h2><div id="dessert" role="img" aria-label="Blue and gold birthday cake with two glowing candles"><i class="wick"></i><i class="wick"></i><div class="revealed"></div><div class="saucer"></div><div class="edge"></div><div class="server"></div><div class="piece"></div></div><div id="cakeMenu"><output aria-live="polite">Make a wish for Rayan!</output><button class="gold">Blow out a candle</button><div>'+btn('Back to toys','playRoom()')+btn('Rayan’s Photo Room','openPage(7)')+'</div></div></div>'
 const cake=$('#dessert'),action=$('#cakeMenu .gold'),message=$('#cakeMenu output'),wicks=cake.querySelectorAll('.wick')
 let lights=2
 action.onclick=()=>{
  if(lights<0){cakeRoom();return}
  if(lights){
   wicks[--lights].classList.add('out')
   cake.setAttribute('aria-label',lights?'One candle still glowing':'Both candles blown out')
   message.textContent=lights?'One more little puff!':'Happy second birthday, Rayan!'
   if(!lights)action.textContent='Cut the cake'
   tone(lights?523:659)
   return
  }
  lights=-1
  action.disabled=true
  action.textContent='Serving…'
  cake.classList.add('serving')
  message.textContent='A slice for Rayan…'
  cake.querySelector('.piece').addEventListener('animationend',()=>{
   if(!cake.isConnected)return
   cake.setAttribute('aria-label','A slice of strawberry and cream cake served on a gold-rimmed plate')
   action.textContent='Light candles again'
   action.disabled=false
   message.textContent='Happy birthday, little prince!'
   tone(784)
  },{once:true})
 }
 action.focus({preventScroll:true})
}
