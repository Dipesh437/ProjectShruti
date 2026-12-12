$('section').remove();$('nav').remove()
$('main').insertAdjacentHTML('beforeend','<div id="stage"></div>')
const stage=$('#stage'),ship='<div id="craft"><img src="prince.webp" alt="Ryan in his spacecraft"></div>'
let run=0
function launchPad(){
 run++
 stage.innerHTML='<div id="opening"><div><small>✦ &nbsp; A second birthday adventure</small><h1>Ryan’s <br><i>Planet</i></h1><p>Papa&apos;s gift to young prince</p>'+btn('Launch spacecraft →','fly()',true)+'</div>'+ship+'</div>'
}
const animate=(el,frames,duration)=>el.animate(frames,{duration,easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{})
async function fly(){
 let token=++run
 const rect=$('#craft').getBoundingClientRect()
 stage.innerHTML='<div id="orb"></div>'+ship+'<button id="skip" onclick="approach()">Skip flight →</button>'
 const c=$('#craft'),m=$('#orb');sphere(m,false)
 c.className='orbitShip'
 tone(330)
 // One uninterrupted flight, with a shared tangent through the centre of the globe.
 const start=[rect.left+rect.width/2,rect.top+rect.height/2,rect.width,0]
 const W=innerWidth,H=innerHeight,base=Math.min(.17*H,.23*W)
 const at=(x,y,w,angle)=>[x*W,y*H,w,angle]
 const centre=at(.5,.47,base,-6),split=4300/11200
 const tangent=at(-.048,.025,-base*.12,-2)
 const path=[start,start.map((v,i)=>v+.32*(centre[i]-v)),centre.map((v,i)=>v-tangent[i]),centre,
 centre.map((v,i)=>v+tangent[i]*(1-split)/split),at(.29,.64,Math.min(.23*H,.31*W),0),at(.29,.8,Math.min(.23*H,.31*W),0)]
 const frames=Array.from({length:161},(_,i)=>{
  const t=i/160,k=t<split?0:3,u=k?(t-split)/(1-split):t/split,v=1-u
  const [x,y,w,a]=path[k].map((n,j)=>v**3*n+3*v*v*u*path[k+1][j]+3*v*u*u*path[k+2][j]+u**3*path[k+3][j])
  return {transform:'translate3d('+(x-W*.47)+'px,'+(y-H*.78)+'px,0) rotate('+a+'deg) scale('+w/base+')'}
 })
 const flight=c.animate(frames,{duration:11200,fill:'both'})
 m.style.transformOrigin='50% 45%'
 m.animate(Array.from({length:101},(_,i)=>{
  const t=i/100*6700/4300
  return {transform:'scale('+(.001+.55*t+.449*t*t+39*Math.max(0,t-1)**3)+')',opacity:Math.min(1,t*3)}
 }),{duration:6700,fill:'both'})
 await new Promise(resolve=>setTimeout(resolve,4300))
 if(token===run)descend(false,flight)

}
function approach(continueWalk=false){
 run++;stage.innerHTML='<div id="map"><div class="tower"><b>1</b></div><button class="tower" id="two" aria-label="Walk to Castle 2" onclick="walkIn()"><b>2</b><span id="gate"></span></button><div class="tower"><b>3</b></div><div id="walker">'+prince+'</div></div><div id="hint">Tap the glowing castle for Ryan’s 2nd birthday</div><button id="return" onclick="land()" style="bottom:auto;top:12%;font-size:12px">Planet</button>'
 $('#map').insertAdjacentHTML('beforeend','<div class="parked"></div>')
 if(continueWalk)walkIn()
}
async function walkIn(){
 const tower=$('#two'),walker=$('#walker'),map=$('#map')
 tower.disabled=true;tower.style.animation='none';tower.querySelector('b').remove();$('#hint').remove();$('#return').remove()
 const start=performance.now(),points=[48,47,50,53,49,44,52,55,49,50]
 await new Promise(resolve=>{
 function step(now){
 const t=Math.min(1,(now-start)/3900),j=Math.min(8,Math.floor(t*9)),x=points[j]+(points[j+1]-points[j])*(9*t-j),s=Math.sin(t*Math.PI*18)
 walker.style.left=x+'%';walker.style.top=(89-38*t)+'%';walker.style.transform='scale('+(1-.72*t)+')'
 $('#turn').setAttribute('transform',points[j+1]<points[j]?'translate(110 0) scale(-1 1)':'')
 $('#torso').setAttribute('transform','translate(0 '+(-4*Math.abs(s))+')')
 for(const [id,u,k] of [['front',64,1],['rear',46,-1]]){
 let el=$('#'+id);el.setAttribute('transform','translate('+u+' 117) rotate('+(32*s*k)+')');el.lastElementChild.setAttribute('transform','translate(0 17) rotate('+(30*Math.max(0,k*Math.cos(t*18*Math.PI)))+')')}
 for(const [id,u,v,k] of [['armL',36,87,-35],['armR',73,87,35],['cape',43,84,8]])$('#'+id).setAttribute('transform','rotate('+(s*k)+' '+u+' '+v+')')
 if(t<1)requestAnimationFrame(step);else resolve()
 }requestAnimationFrame(step)})
 const z=Math.min(8,innerWidth/tower.offsetWidth*1.3)
 await animate(map,[{transform:'scale(1)'},{transform:'scale('+z+')'}],1500)
 tone(659)
 await animate($('#gate'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],900)
 await animate(walker,[{opacity:1},{transform:'translateY(-4vh) scale(.08)',opacity:0}],600)
 await animate(map,[{opacity:1},{opacity:0}],400);hall()
}
function oldHall(){
 stage.innerHTML='<div id="foyer"><h2>Castle 2 · Living Room</h2><div id="rooms">'+['Photo Room','Papa’s Letter','Rayan Library','Birthday Party','Back outside'].map((t,i)=>btn(t,i===4?'land()':'openPage('+[7,2,11,5][i]+')')).join('')+'</div></div>'
 names[7]='Ryan’s Photo Room';names[2]='Papa’s Letter'
}
launchPad()
async function descend(continueWalk,flight){
 const globe=$('#orb'),craft=$('#craft')
 if(!globe||globe.inert)return
 globe.inert=true
 $('#skip')?.remove()
 const token=++run
 const ground='<div id="map" aria-hidden="true"><div class="tower"></div><div class="tower" id="two"></div><div class="tower"></div><div id="groundShadow"></div></div>'
 stage.insertAdjacentHTML('beforeend',ground+'<div id="air"></div><div id="mist"></div><button id="skip">Skip flight →</button>')
 const map=$('#map'),air=$('#air'),mist=$('#mist'),shadow=$('#groundShadow')
 map.style.pointerEvents='none'
 $('#skip').onclick=()=>approach(continueWalk)
 animate(air,[{opacity:0},{opacity:0,offset:.12},{opacity:1,offset:.36},{opacity:1,offset:.59},{opacity:0,offset:.86},{opacity:0}],6200)
 animate(map,[{opacity:0,transform:'scale(1.7) translateY(28%)'},{opacity:0,offset:.37},{opacity:1,offset:.53,transform:'scale(1.45) translateY(17%)'},{opacity:1,transform:'scale(1)'}],6400)
 for(let i=0;i<32;i++){
 const w=document.createElement('i'),side=i%2?1:-1,y=Math.sin(i*2.39)*42
 mist.append(w)
 w.animate([{transform:'translate(0,0) scale(.08)',opacity:0},{opacity:.97,offset:.4},{transform:'translate('+side*76+'vw,'+y+'vh) scale(1.8)',opacity:0}],{delay:800+i*111,duration:1850,easing:'ease-in',fill:'both'})
 }
 for(const castle of map.querySelectorAll('.tower')){
  castle.animate([{opacity:0},{opacity:0,offset:.81},{opacity:1}],{duration:5400,fill:'both'})
 }
 animate(shadow,[{opacity:0,transform:'scale(.3)'},{opacity:0,offset:.7},{opacity:1,transform:'scale(1)'}],6800)
 tone(440)
 await flight.finished
 if(token!==run)return
 tone(262)
 $('#skip').remove()
 craft.style.clipPath='inset(0 0 16%)'
 animate(craft.firstChild,[{opacity:1},{opacity:0}],300)
 map.insertAdjacentHTML('beforeend','<div id="walker">'+prince+'</div>')
 const kid=$('#walker')
 await animate(kid,[{left:'29%',top:'85%',transform:'scale(.25)',opacity:0},{left:'37%',top:'84%',transform:'scale(.75)',opacity:1},{left:'48%',top:'89%',transform:'scale(1)',opacity:1}],850)
 if(token===run)approach(continueWalk)
}
