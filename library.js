names[11]='Rayan Library'
const abc='apple🍎 ball⚽ cat🐱 dog🐶 elephant🐘 fish🐟 grapes🍇 hat🎩 ice-cream🍦 jellyfish🪼 kite🪁 lion🦁 moon🌙 nest🪺 orange🍊 penguin🐧 queen👸 rabbit🐰 sun☀️ turtle🐢 umbrella☂️ violin🎻 whale🐳 xylophone🎶 yo-yo🪀 zebra🦓'.split(' ').map(item=>{
 const [,word,pic]=item.match(/^([a-z-]+)(.+)$/u),letter=word[0].toUpperCase()
 return [letter+' '+word[0],pic,letter+' is for '+word.replace('ice-cream','ice cream')+'.']
})
const numbers=['One apple','Two ducks','Three cars','Four fish','Five stars','Six bees','Seven flowers','Eight balls','Nine hearts','Ten butterflies'].map((word,i)=>[String(i+1),['🍎','🦆','🚗','🐟','⭐','🐝','🌼','⚽','❤️','🦋'][i],word+'!',i+1])
const tales=[
 ['My ABCs','🔤','#41438c',abc],
 ['Count to 10','🔢','#a83c36',numbers],
 ['Colors','🌈','#146386',[
 ['Red','🍓','A red strawberry. Yum!'],['Orange','🥕','Crunch! An orange carrot.'],['Yellow','🍋','A yellow lemon. So sour!'],['Green','🐸','A green frog. Hop, hop!'],['Blue','🫐','Little blue berries.'],['Purple','🍇','A bunch of purple grapes.'],['Pink','🌷','A pink tulip. Sniff, sniff!']]],
 ['Shapes','🔶','#914514',[
 ['Circle','🔵','Round and round. Trace a circle.'],['Square','🟩','Four equal sides. Can you count them?'],['Triangle','🔺','One, two, three corners!'],['Star','⭐','Twinkle, little star!'],['Heart','❤️','A heart for you, Rayan.']]],
 ['Animal Sounds','🐮','#533173',[
 ['Cow','🐮','Moo, moo! Can you moo?'],['Duck','🦆','Quack, quack! Waddle with me.'],['Cat','🐱','Meow! Stretch your paws.'],['Dog','🐶','Woof, woof! Wag your tail.'],['Sheep','🐑','Baa, baa! So soft and fluffy.'],['Lion','🦁','Roar! Now try a tiny roar.'],['Owl','🦉','Hoot, hoot! Who’s awake?']]],
 ['Move with Me','🦕','#126454',[
 ['Stomp','🦕','Stomp like a dinosaur. Boom, boom!'],['Flap','🐦','Flap your arms like wings.'],['Wiggle','🐛','Wiggle like a caterpillar.'],['Reach','🦒','Reach up tall like a giraffe.'],['Clap','👏','Clap twice. One, two!'],['Rest','🐨','Hug yourself and take a rest.']]],
 ['On the Go','🚀','#263b84',[
 ['Bicycle','🚲','Ring, ring! Here comes Rayan.'],['Bus','🚌','Beep, beep! The doors open wide.'],['Train','🚂','Choo choo! Through the tunnel we go.'],['Boat','⛵','Rock gently on the waves.'],['Plane','✈️','Zoom up through the clouds!'],['Rocket','🚀','Three, two, one… blast off!']]],
 ['Goodnight, Rayan','🌙','#92284c',[
 ['One little star','⭐','Rayan sees a star outside.'],['A tiny sound','🐻','“Achoo!” Who’s under the blanket?'],['Peekaboo!','🧸','It’s Teddy with a chilly nose.'],['Cozy toes','🛏️','Rayan tucks Teddy in, right up to his nose.'],['One more hug','🤗','A hug for Teddy. A hug for Rayan.'],['Sleep tight','🌙','The star blinks softly. Goodnight, Rayan.']]]
]
function openLibrary(){
 box.classList.add('reading')
 const covers=tales.map(([title,icon,color],i)=>'<button class="tale" style="--ink:'+color+'" onclick="readTale('+i+')"><span aria-hidden="true">'+icon+'</span>'+title+'</button>')
 a.innerHTML='<div id="library"><h2>Rayan Library</h2><div class="shelf">'+covers.slice(0,5).join('')+'</div><div class="desk">'+covers.slice(5).join('')+'</div><div class="libfoot">Choose a book to open it<br>'+btn('Return to hall','box.close()')+'</div></div>'
 $('#library button').focus({preventScroll:true})
}
function preferredReader(voices){
 const english=voices.filter(v=>/^en([-_]|$)/i.test(v.lang))
 for(const pattern of [/\b(jenny|aria|sonia|ava|emma|samantha|moira|karen|serena|tessa|susan|zira|hazel|joanna|veena|allison|salli|fiona|victoria|sara|natasha|neerja|libby|michelle|ananya|sangeeta)\b/i,/\bfemale\b/i,/^Google US English$/i]){
  const match=english.find(v=>pattern.test(v.name))
  if(match)return match
 }
}
window.speechSynthesis?.getVoices()
function quietBook(){window.speechSynthesis?.cancel()}
box.addEventListener('close',()=>{if($('#storybook')||box.dataset.narrating)quietBook();delete box.dataset.narrating})
function readTale(i){
 const [title,icon,color,pages]=tales[i],room=$('#library')
 const panel=document.createElement('div')
 panel.id='storybook'
 room.inert=true
 a.append(panel)
 panel.innerHTML='<header></header><div class="paper" aria-live="polite"><div><h3></h3><div class="pictures" aria-hidden="true"></div></div><div><p></p><button id="say">Read aloud</button></div></div><div class="turns"><button id="before">← Back</button><button id="shutBook">Close book</button><button id="after">Next →</button></div>'
 const paper=$('.paper'),pictures=$('.pictures'),prev=$('#before'),next=$('#after'),say=$('#say'),close=$('#shutBook')
 paper.style.setProperty('--ink',color)
 let page=0
 function stop(){if(box.dataset.narrating)quietBook();delete box.dataset.narrating}
 function turn(d){
  if(page+d<0||page+d>=pages.length)return
  stop()
  page+=d
  const [label,pic,line,n=1]=pages[page]
  panel.querySelector('header').textContent=title+'  ·  '+(page+1)+' / '+pages.length
  paper.querySelector('h3').textContent=label
  paper.querySelector('p').textContent=line
  pictures.innerHTML=('<span>'+pic+'</span>').repeat(n)
  pictures.style.setProperty('--cols',n>6?Math.ceil(n/2):Math.min(n,3))
  prev.disabled=!page
  next.disabled=page===pages.length-1
  if(document.activeElement?.disabled)(next.disabled?prev:next).focus()
  if(d&&!matchMedia('(prefers-reduced-motion: reduce)').matches)paper.animate([{transform:'perspective(900px) rotateY('+d*12+'deg)',opacity:.6},{transform:'none',opacity:1}],{duration:270})
 }
 say.hidden=!(window.speechSynthesis&&window.SpeechSynthesisUtterance)
 say.onclick=()=>{
  stop()
  const [label,,line]=pages[page]
  const voice=new SpeechSynthesisUtterance((i<2?'':label+'. ')+line)
  const voices=speechSynthesis.getVoices()
  let reader=say.reader||preferredReader(voices)
  try{reader=voices.find(v=>v.voiceURI===localStorage.getItem('rayanReader'))||reader}catch{}
  if(!reader&&!voices.length){say.textContent="Voices loading · Try again";return}
  say.textContent="Read aloud"
  if(!reader){
   const menu=document.createElement('select')
   menu.setAttribute('aria-label','Choose a narrator')
   menu.add(new Option('Choose a voice…',''))
   for(const v of voices.filter(v=>/^en/i.test(v.lang)))menu.add(new Option(v.name,v.voiceURI))
   if(menu.length===1){say.textContent='English voice unavailable';return}
   menu.onchange=()=>{
    if(!menu.value)return
    try{localStorage.setItem('rayanReader',menu.value)}catch{}
    say.reader=voices.find(v=>v.voiceURI===menu.value)
    menu.remove();say.hidden=false;say.click()
   }
   say.hidden=true;say.after(menu);menu.focus();return
  }
  if(reader)voice.voice=reader
  voice.lang=reader?.lang||'en-US'
  voice.rate=.86
  voice.pitch=1.09
  box.dataset.narrating='yes'
  voice.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))say.hidden=true}
  speechSynthesis.speak(voice)
 }
 close.onclick=()=>{stop();panel.remove();room.inert=false;room.querySelectorAll('.tale')[i].focus()}
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1)
 panel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}}
 for(const side of paper.children)swipe(side,turn)
 say.onpointerdown=e=>e.stopPropagation()
 turn(0);next.focus()
}
box.addEventListener('cancel',e=>{if($('#storybook')){e.preventDefault();$('#shutBook').click()}})
