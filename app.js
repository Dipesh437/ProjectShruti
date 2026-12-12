const $=s=>document.querySelector(s),box=$('dialog'),a=$('article'),names=['My Journey','My Kingdom','Daddy’s Letter','Future Vault',null,'Birthday Party','Ryan’s Universe','Memory Museum','Seven Golden Stars','Secret Cards','18 Chapters']
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
$('nav').innerHTML=['M9 15l-3-3C10 5 15 2 22 2c0 7-3 12-10 16zM7 10H3l-2 4h5m8 3v4l-4 2v-5M6 17l-4 5m12-14a2 2 0 1 0 4 0 2 2 0 1 0-4 0','M2 6l5 5 5-8 5 8 5-5-3 12H5zM6 21h12','M2 5h20v14H2zM2 6l10 8L22 6','M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3m-5 5v2','M12 22V10m-4 1 4 4 4-4M9 18H6a5 5 0 0 1-1-10 7 7 0 0 1 14 0 5 5 0 0 1-1 10h-3M8 22h8','M3 21V10h18v11zM3 14q3 4 6 0 3 4 6 0 3 4 6 0M9 10V6m6 4V6M9 3V2m6 1V2'].map((d,i)=>i===4?'':'<button onclick="openPage('+i+')">'+icon(d)+names[i]+'</button>').join('')
for(let i=0;i<80;i++)$('main').insertAdjacentHTML('beforeend','<span class=dust style="left:'+Math.random()*99+'%;top:'+Math.random()*99+'%;animation-delay:-'+Math.random()*5+'s"></span>')
let audio,loop,timer,idx=0,files=[],revealed=new Set(),move,recording
let soundBus
function tone(f){
 if(!loop)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=f;o.connect(g).connect(soundBus)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.017,t+.025)
 g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.start(t);o.stop(t+1.12)
}
function fluteLoop(){
 const ctx=audio,bus=ctx.createGain(),now=ctx.currentTime
 soundBus=bus;bus.connect(ctx.destination)
 bus.gain.setValueAtTime(0,now);bus.gain.linearRampToValueAtTime(1,now+.65)
 const wave=ctx.createPeriodicWave(new Float32Array(6),new Float32Array([0,1,.118,.053,.015,.006]))
 const air=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),samples=air.getChannelData(0)
 for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1
 const echo=ctx.createDelay(),wet=ctx.createGain()
 echo.delayTime.value=.31;wet.gain.value=.13;echo.connect(wet).connect(bus)
 const melody=[
 [67,2],[69,1],[71,2],[74,1],[71,3],[69,2],[0,1],
 [67,2],[64,1],[62,2],[64,1],[67,4],[0,2],
 [69,2],[71,1],[74,2],[76,1],[74,3],[71,2],[0,1],
 [69,2],[67,1],[64,2],[62,1],[64,4],[0,2],
 [64,2],[67,1],[69,3],[71,2],[69,1],[67,2],[0,1],
 [62,2],[64,1],[67,2],[71,1],[69,4],[0,2],
 [74,3],[71,2],[69,1],[67,2],[64,1],[62,2],[0,1],
 [64,2],[69,1],[67,5],[0,4]]
 let index=0,at=now+.04
 function schedule(){
  at=Math.max(at,ctx.currentTime+.015)
  while(at<ctx.currentTime+.6){
   const [key,beats]=melody[index++%melody.length],t=at,d=beats*.42
   at+=d
   if(!key)continue
   const f=440*2**((key-69)/12),o=ctx.createOscillator(),g=ctx.createGain()
   o.setPeriodicWave(wave);o.frequency.value=f
   o.detune.setValueAtTime(-13,t);o.detune.linearRampToValueAtTime(0,t+.09)
   const vib=ctx.createOscillator(),depth=ctx.createGain()
   vib.frequency.value=4.8;depth.gain.setValueAtTime(0,t);depth.gain.linearRampToValueAtTime(6,t+.45)
   vib.connect(depth).connect(o.detune)
   const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),breath=ctx.createGain()
   noise.buffer=air;noise.loop=true;filter.type='bandpass';filter.frequency.value=f*3;filter.Q.value=1.6
   breath.gain.value=.14;noise.connect(filter).connect(breath).connect(g)
   o.connect(g);g.connect(bus);g.connect(echo)
   const level=.019*(key>71?.78:1)
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.105)
   g.gain.linearRampToValueAtTime(level*.77,t+d-.13);g.gain.linearRampToValueAtTime(0,t+d+.055)
   for(const node of [vib,noise,o]){node.start(t);node.stop(t+d+.08)}
  }
 }
 schedule()
 return setInterval(schedule,130)
}
function music(){
 if(loop){
  clearInterval(loop);loop=null
  const old=soundBus,t=audio.currentTime
  old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(0,t,.035)
  setTimeout(()=>old.disconnect(),250)
 }else{
  audio??=new AudioContext();audio.resume();loop=fluteLoop()
 }
 sound.setAttribute('aria-pressed',String(!!loop))
 sound.innerHTML=icon('M10 18V5l10-2v13M10 18a4 3 0 1 1-4-3h4m10 1a4 3 0 1 1-4-3h4')+(loop?'Sound on':'Sound off')
}
sound.insertAdjacentHTML('afterbegin',icon('M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5'))
function reset(){clearTimeout(timer);move=null;document.onkeydown=null;if(recording?.state==='recording')recording.stop()}
box.onclose=()=>{box.classList.remove('reading');reset();a.innerHTML=''}
const btn=(t,f,g=false)=>'<button '+(g?'class=gold ':'')+'onclick="'+f+'">'+t+'</button>',go=i=>btn(names[i],'openPage('+i+')'),scene=t=>'<div class=scene><strong>'+t+'</strong></div>'
function openPage(i,html=''){if(i===2)return showKeyMessage();reset();if(!box.open)box.showModal();a.innerHTML='<small>∞ &nbsp; PROJECT SHRUTI</small><h2>'+names[i]+'</h2><div id=body></div>';box.scrollTop=0;let b=$('#body')
if(html){b.innerHTML=html;return}
switch(i){
case 0:story(0,true);break
case 1:b.innerHTML=scene('Explore my little planet')+'<p>Drag the planet to visit each place.</p><div id=places></div>';planet(0);break
case 2:b.innerHTML='<div class=letter>Dear Ryan,<p>Today you’re two. I wish I could put my arms around you all the way from Finland to Nepal and hear you laugh as we blow out those two little candles.</p><p>One day you’ll be old enough to explore this world I made for you. When you do, I hope you know how often I thought about you while I was building it.</p><p>Wherever you go, whatever you grow up to be, you can always come to me.</p>Happy birthday, my little prince.<br><i>Love, Daddy</i></div>';break
case 3:let y=new Date().getFullYear();b.innerHTML=scene(y<2042?'Locked until 2042':'For Ryan at eighteen')+'<p>'+(y<2042?'A letter for the year you turn eighteen. '+(2042-y)+' calendar years to go.':'Ryan, you were two when I built this little kingdom. Now the next adventure is yours. Call me and tell me what you dream of. Love, Daddy.')+'</p>'+go(10);break
case 5:playRoom();break
case 6:intro(0);break
case 7:photoRoom();break
case 11:openLibrary();break
case 8:game();break
case 9:cards();break
case 10:b.innerHTML='<p>Choose an age to visit its chapter.</p>'+Array.from({length:18},(_,j)=>btn(j+1+' · '+(2025+j),j<2?'openPage(0);story('+(j+1)+')':'future('+(j+1)+')')).join('')+'<p id=futureText></p>'
}}
function future(n){$('#futureText').textContent='Age '+n+' · '+(2024+n)+' — This chapter is waiting for Ryan to write it.'}
function intro(n){let b=$('#body');if(n===3){b.innerHTML=scene('Welcome to my little world')+[0,1,7,8,9,2,3,5,10].map(go).join('')+'<p>'+btn('↻ Replay intro','intro(0)')+'</p>';return}
b.innerHTML=scene(['∞','Once upon a little planet…','Ryan turned two!'][n])+btn('Skip intro →','clearTimeout(timer);intro(3)');let el=$('.scene strong');el.style.fontSize=n?'32px':'90px';el.style.color='#ffdf90';el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],1200);tone(392+n*130);timer=setTimeout(()=>intro(n+1),1800)}
function swipe(el,cb){let x;el.onpointerdown=e=>{x=e.clientX;el.setPointerCapture(e.pointerId)};el.onpointerup=e=>{if(Math.abs(x-e.clientX)>22)cb(Math.sign(x-e.clientX))};el.ondragstart=()=>false}
function planet(n){let s=$('.scene'),places=['Castle','Home','Forest','Mountain','Lake','Rayan Library','Golden portal'],dest=[0,7,8,10,9,11,3];n=(n+7)%7;s.querySelector('strong').textContent=places[n];s.style.backgroundSize='180% auto';s.style.backgroundPosition=[90,70,100,60,78,94,50][n]+'% '+[10,40,65,20,95,55,0][n]+'%';s.animate([{transform:'perspective(500px) rotateY(22deg)'},{transform:'none'}],450);$('#places').innerHTML=btn('←','planet('+ (n-1)+')')+go(dest[n])+btn('→','planet('+(n+1)+')');swipe(s,d=>planet(n+d))}
const chapters=['The Beginning','A Year of Wonder','The Little Explorer','An Unwritten Adventure'],years=[2024,2025,2026,'Future']
function media(f){if(!f)return '';let tag=f.type.startsWith('video')?'video':f.type.startsWith('audio')?'audio':'img';return '<'+tag+' controls playsinline alt="Family memory" src="'+f.url+'"></'+tag+'>'}
function gallery(n){let count=files.length||4;n=(n+count)%count;idx=n;$('#body').innerHTML='<div id=slide>'+(media(files[n])||scene(['The castle','The little prince','Beyond the stars','The waterfalls'][n]))+'</div>'+btn('←','gallery(idx-1)')+' '+(n+1)+' / '+count+' '+btn('→','gallery(idx+1)')+'<p>Choose photos, videos or voice notes for this visit. The first four videos also play in My Journey. Media stays on this device until you reload.</p><label>Add memories<input hidden multiple type=file accept="image/*,video/*,audio/*" onchange="add(this.files)"></label>'+btn('Record greeting','record(this)')+go(9);if($('.scene')){let s=$('.scene');s.style.backgroundSize='210% auto';s.style.backgroundPosition=['90% 15%','94% 60%','55% 0%','83% 100%'][n]}if(!$('video'))swipe($('#slide'),d=>gallery(idx+d));$('#slide').animate([{transform:'perspective(600px) rotateY(-30deg)',opacity:.2},{transform:'none',opacity:1}],400)}
function add(list){let start=files.length;for(let f of list)files.push({type:f.type,url:URL.createObjectURL(f)});gallery(start)}
async function record(el){if(recording?.state==='recording'){recording.stop();return}let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!el.isConnected){stream.getTracks().forEach(t=>t.stop());return}let rec=recording=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size&&el.isConnected)add([e.data])};rec.onstop=()=>stream.getTracks().forEach(t=>t.stop());rec.start();el.textContent='Stop recording';setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000)}catch{stream?.getTracks().forEach(t=>t.stop());el.textContent='Microphone unavailable'}}
function cards(){let texts=['You are loved.','Dream big, Ryan.','Two candles today!','A hug from Daddy','Stay curious.','My little prince'];$('#body').innerHTML='<div class=cards>'+texts.map((t,i)=>btn(revealed.has(i)?t:'✦ '+(i+1),'reveal('+i+')')).join('')+'</div><p>'+revealed.size+' of 6 secrets revealed</p>'+go(7)}
function reveal(i){revealed.add(i);cards();$('.cards').children[i].animate([{transform:'rotateY(90deg)'},{transform:'none'}],360);tone(520+i*55)}
function game(){let x=50,y=50,stars=[[10,20,'Love'],[40,14,'Courage'],[80,20,'Wisdom'],[90,65,'Happiness'],[60,86,'Kindness'],[29,75,'Health'],[12,50,'Dreams']]
$('#body').innerHTML='<p>Tap or drag to move the prince, or use the arrow keys.</p><div id=field></div><p id=score></p>';let f=$('#field')
function draw(){f.innerHTML=stars.map(([u,v])=>'<span style="left:'+u+'%;top:'+v+'%">★</span>').join('')+'<span style="left:'+x+'%;top:'+y+'%;width:52px;height:52px;background:url(prince.webp) center/contain no-repeat;filter:drop-shadow(0 1px 3px #000)" aria-label="Ryan"></span>';$('#score').textContent=(7-stars.length)+' / 7 stars · '+(stars.length?stars.map(s=>s[2]).join(' · '):'Treasure unlocked!')}
move=(u,v)=>{x=Math.max(3,Math.min(97,u));y=Math.max(4,Math.min(96,v));stars=stars.filter(([h,k])=>{if(Math.hypot((h-x)*f.clientWidth/100,(k-y)*f.clientHeight/100)<31){tone(880);return false}return true});draw();if(!stars.length){openPage(8,scene('Seven stars for Ryan!')+(media(files.find(f=>f.type.startsWith('video')))||'')+go(5)+btn('Play again','game()'));burst()}}
function pointer(e){let r=f.getBoundingClientRect();move?.(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height)}
f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);pointer(e)};f.onpointermove=e=>{if(e.buttons)pointer(e)}
document.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(x+5*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y+5*((e.key==='ArrowDown')-(e.key==='ArrowUp')))}};draw()}
function burst(){tone(784);for(let j=0;j<90;j++){let s=document.createElement('span');box.append(s);s.style.cssText='pointer-events:none;position:absolute;left:50%;top:48%;color:hsl('+j*43+' 100% 75%)';s.textContent='✦';s.animate([{transform:'none'},{transform:'translate('+Math.cos(j)*300+'px,'+Math.sin(j)*260+'px) rotate(270deg)',opacity:0}],900+Math.random()*800).onfinish=()=>s.remove()}}
