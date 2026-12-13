const tau=Math.PI*2
const tex=new Image();tex.src='earth.webp'
function sphere(el,interactive){
 el.innerHTML='<canvas width="540" height="540"></canvas>'
 const cv=el.firstChild,ctx=cv.getContext('2d'),size=540,r=size/2
 let theta=0,lastX,drag=false,dirty=true,prev=0
 if(interactive){
 el.onpointerdown=e=>{if(e.target.closest('button'))return;drag=true;lastX=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!drag)return;theta+=(e.clientX-lastX)*4/el.offsetWidth;lastX=e.clientX;dirty=true;el.redraw?.();el.redraw=null}
 el.onlostpointercapture=()=>drag=false
 el.resetView=()=>{theta=0;dirty=true;el.redraw?.();el.redraw=null}
 }
 tex.decode().then(()=>{
 if(!el.isConnected||el.inert)return
 const buf=document.createElement('canvas'),w=buf.width=tex.width,h=buf.height=tex.height,c=buf.getContext('2d')
 c.drawImage(tex,0,0)
 const pixels=new Uint32Array(c.getImageData(0,0,w,h).data.buffer),frame=ctx.createImageData(size,size),out=new Uint32Array(frame.data.buffer),lookup=new Uint32Array(out.length),mask=w-1
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
 let a=(x-r)/r,b=(y-r)/r,z=1-a*a-b*b
 if(z<0)continue
 lookup[y*size+x]=Math.floor((.5+Math.asin(b)/Math.PI)*(h-1))*w+Math.floor((.5+Math.atan2(a,Math.sqrt(z))/tau)*w)
 }
 function render(now){
 if(!el.isConnected||el.inert)return
 if(interactive&&!dirty){el.redraw=()=>requestAnimationFrame(render);return}
 if(!interactive)theta=now*.00035
 if((dirty||!interactive)&&now-prev>30){
 dirty=false;prev=now
 const shift=Math.round(-theta*w/tau)
 for(let i=0;i<out.length;i++){let p=lookup[i];if(p)out[i]=pixels[p-p%w+((p+shift)%w+w)%w]}
 ctx.putImageData(frame,0,0)
 }
 requestAnimationFrame(render)
 }requestAnimationFrame(render)
 })
}
function land(){
 run++;stage.innerHTML='<div id="orb"></div><div class="planetUI">Drag to spin the planet<br>'+btn('Back to walkway','approach()')+btn('Replay flight','launchPad()')+'</div>'
 const orb=$('#orb')
 sphere(orb,true)
 stage.insertAdjacentHTML('beforeend',ship)
 $('#craft').className='orbitShip'

}
const rooms=['Photo Room','Papa’s Letter','Rayan Library','Birthday Party']
function enterRoom(i){
 if([0,1,2,3,5].includes(i)){openPage([7,2,11,5,0,3][i]);return}
 stage.innerHTML='<div class="emptyRoom" style="--h:'+i*36+'deg"><h2>'+rooms[i]+'</h2>'+prince+btn('Return to the hall','hall()',true)+'</div>'
}
function hall(initial=0){
 names[7]='Ryan’s Photo Room';names[2]='Papa’s Letter'
 const mod=n=>(n%4+4)%4
 const walls=rooms.slice(0,4).map((name,i)=>'<div class="parlor" style="--angle:'+(-90*i)+'deg;background-image:url(wing'+i+'.webp)"><button class="stairs" data-index="'+i+'"><span>'+name+'</span></button>'+'</div>').join('')
 stage.innerHTML='<div id="salon"><div id="panels"><div class="marble"></div><div class="dome"></div>'+walls+'</div><div id="little">'+prince+'</div><div class="tip"></div><button id="outside" onclick="land()">Planet</button><div class="salonNav"><button aria-label="Look left">←</button><button>Other rooms</button><button aria-label="Look right">→</button></div><div class="extras" hidden>'+rooms.map((name,id)=>'<button type="button" data-index="'+id+'">'+name+'</button>').join('')+'</div></div>'
 const salon=$('#salon'),panels=$('#panels'),kid=$('#little'),nav=salon.querySelectorAll('.salonNav button')
 let pos=initial,goal=initial,start=null,dragged=false,busy=false,previous=performance.now(),speed=0
 let focal=0,swipe=1
 function layout(){
  const h=salon.clientHeight
  swipe=Math.min(440,salon.clientWidth*.48)
  focal=Math.max(salon.clientWidth*.53,h*.55)
  panels.style.setProperty('--radius',focal+'px')
  panels.style.setProperty('--height',h+'px')
  panels.style.setProperty('--ground',h*.26+'px')
  panels.style.setProperty('--roof',-h*.495+'px')
  show()
 }
 function show(){
  panels.style.transform='perspective('+focal+'px) translateZ('+focal+'px) rotateY('+(pos*90)+'deg)'
  const tip=salon.querySelector('.tip')
  if(!busy)tip.textContent=(mod(pos)*90+.5|0)%360+'° · Drag to look around'
 }
 function tick(now){
  if(!salon.isConnected||busy){observer.disconnect();return}
  const dt=Math.max(.001,Math.min(.064,(now-previous)/1000));previous=now
  if(!start&&!box.open){
   if(Math.abs(speed)>.001){
    const decay=Math.exp(-6*dt)
    goal+=speed*(1-decay)/6;speed*=decay
   }
   if(Math.abs(goal-pos)>.00001){
    pos+=(goal-pos)*(1-Math.exp(-dt*17))
    show()
   }
  }
  requestAnimationFrame(tick)
 }
 const observer=new ResizeObserver(layout)
 observer.observe(salon);layout();requestAnimationFrame(tick)
 function turn(dir){speed=0;goal=dir>0?Math.floor(goal+.001)+1:Math.ceil(goal-.001)-1;salon.querySelector('.extras').hidden=true}
 salon.onpointerdown=e=>{
  dragged=false
  if(e.target.closest('.salonNav,#outside,.extras')||busy)return
  speed=0;goal=pos
  start={x:e.clientX,time:e.timeStamp}
 }
 salon.onpointermove=e=>{
  if(!start)return
  const delta=start.x-e.clientX
  if(!dragged&&Math.abs(delta)<4)return
  if(!dragged){salon.setPointerCapture(e.pointerId);dragged=true}
  const step=delta/swipe
  const dt=Math.max(8,e.timeStamp-start.time)
  speed=.55*speed+.45*Math.max(-4,Math.min(4,step*1000/dt))
  pos+=step;goal=pos;start.x=e.clientX;start.time=e.timeStamp
  show()
 }
 salon.onpointerup=salon.onpointercancel=salon.onlostpointercapture=e=>{
  if(!start)return
  if(!dragged||e.timeStamp-start.time>65)speed=0
  start=null
 }
 salon.addEventListener('click',e=>{if(dragged&&e.detail){dragged=false;e.stopPropagation()}},true)
 salon.onwheel=e=>{
  e.preventDefault()
  if(busy||start)return
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  speed=0;goal+=Math.max(-.6,Math.min(.6,delta*(e.deltaMode===1?16:e.deltaMode===2?500:1)/240))
 }
 nav[0].onclick=()=>turn(-1)
 nav[2].onclick=()=>turn(1)
 nav[1].onclick=()=>{const menu=salon.querySelector('.extras');menu.hidden=!menu.hidden}
 for(const el of salon.querySelectorAll('.stairs,.extras button'))el.onclick=()=>climb(Number(el.dataset.index))
 function keyboard(e){
  if(!salon.isConnected||busy){removeEventListener('keydown',keyboard);return}
  if(box.open||$('#keyNote')||e.repeat)return
  if(e.key==='ArrowLeft')turn(-1)
  if(e.key==='ArrowRight')turn(1)
  if(e.key==='ArrowUp')climb(mod(Math.round(pos)))
 }
 addEventListener('keydown',keyboard)
 async function climb(index,unlocked=false){
 if(index===1&&!busy&&!unlocked){speed=0;goal=pos;salon.querySelector('.extras').hidden=true;showKeyMessage(()=>climb(1,true));return}
 if(busy)return
 busy=true;salon.classList.add('busy');salon.querySelector('.extras').hidden=true;$('.tip').textContent=rooms[index]
 const startPos=pos,target=index+4*Math.round((pos-index)/4)
 const beginning=performance.now(),panTime=Math.min(900,Math.abs(startPos-target)*1150)
 $('#turn').setAttribute('transform','')
 await new Promise(resolve=>{
 function step(now){
 const elapsed=now-beginning
 if(elapsed<panTime){pos=startPos+(target-startPos)*(.5-.5*Math.cos(Math.PI*elapsed/panTime));show();requestAnimationFrame(step);return}
 const t=Math.min(1,(elapsed-panTime)/3400),walk=Math.min(1,t/.55),rise=Math.max(0,(t-.55)/.45),s=Math.sin(20*Math.PI*t)
 pos=target;show()
 kid.style.left='50%'
 kid.style.top=(89-26*walk-22*rise)+'%'
 kid.style.transform='scale('+(1-.39*walk-.27*rise)+')'
 $('#torso').setAttribute('transform','translate(0 '+(-5*Math.abs(s))+')')
 for(const [id,x,k] of [['front',64,1],['rear',46,-1]]){
 let leg=$('#'+id);leg.setAttribute('transform','translate('+x+' 117) rotate('+(s*k*32)+')')
 leg.lastElementChild.setAttribute('transform','translate(0 17) rotate('+(Math.max(0,k*Math.cos(t*20*Math.PI))*40)+')')
 }
 for(const [id,x,k] of [['armL',36,-1],['armR',73,1]])$('#'+id).setAttribute('transform','rotate('+(s*k*36)+' '+x+' 87)')
 if(t<1)requestAnimationFrame(step);else resolve()
 }requestAnimationFrame(step)})
 salon.style.transformOrigin=kid.style.left+' 41%'
 await animate(salon,[{transform:'scale(1)'},{transform:'scale(2.4)',opacity:0}],650)
 removeEventListener('keydown',keyboard)
 if(index===1&&unlocked)openPage(2,'',true)
 else enterRoom(index)
 box.addEventListener('close',()=>{hall(index);animate($('#salon'),[{opacity:0},{opacity:1}],350)},{once:true})
 }
}

function showKeyMessage(onUnlock){
 if($('#keyNote'))return
 const note=document.createElement('dialog')
 note.id='keyNote'
 note.setAttribute('aria-labelledby','keyText')
 note.innerHTML='<p id="keyText">Sorry, the keys of this room is with my Mom</p><input autofocus aria-label="Room key" placeholder="Type the key" autocomplete="off" autocapitalize="off" spellcheck="false" style="background:white;color:#42251c;border:1px solid #d59a45;text-align:center;margin:0 auto 12px;font-size:17px"><button>Close</button>'
 const key=note.querySelector('input')
 key.oninput=()=>{
  if(!note.open||key.value.trim().toLowerCase()!=='mom')return
  note.close()
  note.remove()
  onUnlock()
 }
 note.onkeydown=e=>{
  if(e.target!==key&&/^[mo]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   e.preventDefault()
   key.focus()
   key.value+=e.key
   key.oninput()
  }
 }
 document.body.append(note)
 note.querySelector('button').onclick=()=>note.close()
 note.onclick=e=>{if(e.target===note)note.close()}
 note.onclose=()=>note.remove()
 note.showModal()
}
