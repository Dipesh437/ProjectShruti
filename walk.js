const trailStyle=document.createElement('style')
trailStyle.textContent=`
#trail{position:relative;overflow:hidden;height:clamp(245px,40svh,360px);border-radius:18px;margin:12px auto;touch-action:pan-y;background:#081133}
#vista{position:absolute;inset:0;background:url(world.webp) 0% 40%/auto 145% no-repeat;min-width:100%;background-size:cover}
#road{position:absolute;inset:0 auto 0 0;width:400%;background:linear-gradient(transparent 62%,#25245988 74%,#53507b 75%,#c99762 76%,#ffe4a0 78%,#ab7159 81%,#252044 82%,#101630 96%)}
#road:after{content:'';position:absolute;inset:83% 0 0;background:radial-gradient(ellipse at 30% 55%,#6b75a4 2%,transparent 4%) 0 0/47px 26px,radial-gradient(ellipse at 40% 40%,#ffc871 2%,transparent 6%) 0 0/79px 38px}
.stop{position:absolute;top:2%;color:#ffe49e;transform:translateX(-50%);font:16px Georgia;text-shadow:0 2px 6px black;background:#080e29cf;border-radius:20px;padding:5px 12px}
#boy{position:absolute;bottom:20%;height:55%;width:auto;overflow:visible;transform:translateX(-50%);stroke:none;filter:drop-shadow(0 5px 5px #090a32aa)}
#trailTitle{position:absolute;bottom:3%;z-index:2;width:100%;font:21px Georgia;color:#ffefcf}
#body .steps{display:flex;justify-content:center;align-items:center;flex-wrap:wrap}
.steps button{padding:10px 14px}
#memory:empty{display:none}
`
document.head.append(trailStyle)
const limb=(id,x,color)=>`<g id="${id}" transform="translate(${x} 117)"><rect x="-7" y="-2" width="14" height="23" rx="6" fill="${color}"/><g transform="translate(0 17)"><rect x="-7" width="14" height="19" rx="4" fill="#613329"/><path fill="#42201d" d="M-7 11H7Q19 11 17 21H-7Z"/><path stroke="#ffce6d" stroke-width="3" d="M-7 3H7"/></g></g>`
const prince=`<svg id="boy" role="img" aria-label="Prince Ryan" viewBox="0 0 110 156"><defs><linearGradient id="silk"><stop stop-color="#081e50"/><stop offset=".55" stop-color="#3665ac"/><stop offset="1" stop-color="#07193a"/></linearGradient><linearGradient id="velvet"><stop stop-color="#a61126"/><stop offset=".45" stop-color="#f23942"/><stop offset="1" stop-color="#780d21"/></linearGradient></defs>
<ellipse cx="55" cy="155" rx="33" ry="3" fill="#32213d80"/>
<g id="turn"><g id="torso"><path id="cape" fill="url(#velvet)" stroke="#f75344" stroke-width="2" d="M42 80Q24 108 2 126Q25 124 44 138L62 91Z"/>
${limb('rear',46,'#142d5c')}${limb('front',64,'#294684')}
<g id="armR"><rect x="65" y="85" width="15" height="32" fill="url(#silk)" rx="7"/><circle cx="73" cy="116" r="8" fill="#e99c69"/></g>
<path fill="url(#silk)" stroke="#ffcb68" stroke-width="3" d="M39 79H70L79 120H32Z"/><path stroke="#ffd476" stroke-width="4" d="M55 90V118M34 110H76"/>
<path fill="#e73a39" d="M30 85Q55 98 77 84L70 76H40Z"/><circle cx="55" cy="90" r="5" fill="#ffe279"/>
<g id="armL"><rect x="29" y="85" width="15" height="32" rx="7" fill="url(#silk)"/><circle cx="36" cy="116" r="8" fill="#ffbe86"/><path stroke="#ffd56e" stroke-width="4" d="M29 109H44"/></g>
<g id="face"><image href="prince.webp" x="5" y="-7" width="100" height="100"/></g></g></g></svg>`
function story(n,auto=false){
 reset()
 const b=$('#body')
 b.innerHTML='<small>Walk through Ryan’s story</small><div id="trail"><div id="vista"></div><div id="road">'+years.map((y,i)=>'<span class="stop" style="left:'+(5+30*i)+'%">'+y+'</span>').join('')+'</div>'+prince+'<div id="trailTitle"></div></div><div class="steps">'+years.map((y,i)=>btn(y,'travel('+i+')')).join('')+'</div><p id="caption" aria-live="polite"></p><div id="actions"></div><div id="memory"></div>'
 const trail=$('#trail'),boy=trail.querySelector('#boy'),road=$('#road'),vista=$('#vista')
 const local=s=>trail.querySelector(s);let pos=n,goal=n,raf,last,phase=0,dir=1
 const rotate=(id,x,y,r)=>local('#'+id).setAttribute('transform','rotate('+r+' '+x+' '+y+')')
 function render(walking){
 const stride=walking?Math.sin(phase):0
 road.style.transform='translateX('+(-25*pos)+'%)'
 boy.style.left=(20+20*pos)+'%'
 vista.style.backgroundPosition=(pos*100/3)+'% center'
 vista.style.backgroundSize='auto '+Math.max(145,trail.clientWidth*80/trail.clientHeight)+'%'
 vista.style.filter='hue-rotate('+((pos-2)*18)+'deg)'
 local('#turn').setAttribute('transform',dir===1?'':'translate(110 0) scale(-1 1)')
 local('#torso').setAttribute('transform','translate(0 '+(-3*Math.abs(stride))+')')
 for(const [id,x,s] of [['rear',46,-1],['front',64,1]]){
 let leg=local('#'+id);leg.setAttribute('transform','translate('+x+' 117) rotate('+(stride*s*31)+')')
 leg.lastElementChild.setAttribute('transform','translate(0 17) rotate('+(walking?Math.max(0,s*Math.cos(phase))*34:0)+')')}
 rotate('armL',36,87,-stride*35);rotate('armR',73,87,stride*35);rotate('cape',43,84,7*Math.abs(stride));rotate('face',55,76,stride*3)
 }
 function arrive(){
 render(false);tone(392+goal*100)
 $('#trailTitle').textContent=chapters[goal]
 $('#caption').textContent=['The year we met our little miracle.','One candle, and a whole year of firsts.','Two candles for our little explorer.','Where will your next adventure take you?'][goal]
 $('#actions').innerHTML=(goal?btn('← Back','travel('+(goal-1)+')'):'')+btn(goal===3?'Walk again ↻':'Walk to '+years[goal+1]+' →','travel('+((goal+1)%4)+')',true)+go(7)+go(10)
 $('#memory').innerHTML=media(files.filter(f=>f.type.startsWith('video'))[goal])
 }
 function frame(now){
 if(!trail.isConnected)return
 const dt=Math.max(0,now-last);last=now;phase+=Math.min(90,dt)*.012
 if(Math.abs(goal-pos)<=dt/1750){pos=goal;raf=null;arrive();return}
 dir=Math.sign(goal-pos);pos+=dir*dt/1750;render(true);raf=requestAnimationFrame(frame)
 }
 window.travel=i=>{
 if(!trail.isConnected)return
 goal=Math.max(0,Math.min(3,i))
 b.querySelectorAll('.steps button').forEach((el,j)=>el.classList.toggle('gold',j===goal))
 $('#memory').innerHTML='';$('#trailTitle').textContent='On the way to '+years[goal]+'…'
 $('#caption').textContent='Swipe or use the arrow keys to change direction.'
 if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}
 }
 swipe(trail,d=>travel(goal+d))
 document.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();travel(goal+(e.key==='ArrowRight'?1:-1))}}
 render(false);arrive();travel(auto?1:n)
}
