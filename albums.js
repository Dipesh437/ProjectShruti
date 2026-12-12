const albums=[
 {title:'Rayan with Grand Pa & Grand Ma',color:'#7a2530',symbol:'M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 10-10 13Z',photos:[]},
 {title:'Rayan Photo',color:'#123666',symbol:'M2 6l5 5 5-8 5 8 5-5-3 12H5zM6 21h12',photos:[]},
 {title:'School Photos',color:'#145445',symbol:'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7',photos:[]}
]
function photoRoom(){
 box.classList.add('reading')
 a.className=''
 a.innerHTML='<div id="study"></div><h2>Photo Room</h2><button class="wood" aria-label="Look closer at the table" onclick="takeSeat(false)"></button><button id="chair" onclick="takeSeat(true)"><span>Sit down</span></button><div id="collection">'+albums.map((book,i)=>'<div class="stand"><button class="cover" style="--leather:'+book.color+'" onclick="readAlbum('+i+')">'+icon(book.symbol)+'<span>'+book.title+'</span></button></div>').join('')+'</div><div id="actionsPhoto">'+btn('Explore the table','takeSeat(false)')+btn('Return to hall','box.close()')+'</div>'
}
function takeSeat(sit){
 a.className=sit?'near seated':'near'
 $('#actionsPhoto').innerHTML=btn(sit?'Stand up':'Step back','photoRoom()')+btn('Return to hall','box.close()')
 a.querySelector('h2').textContent=sit?'Choose an album':'Photo albums'
}
function readAlbum(i,page=0){
 if(i<3)return familyBook(i)
 const book=albums[i],photos=book.photos
 const pages=matchMedia('(max-aspect-ratio:1/1)').matches?1:2
 page=Math.max(0,Math.min(page,Math.max(0,photos.length-1)))
 $('#spread')?.remove()
 const spread=document.createElement('div')
 spread.id='spread';spread.style.setProperty('--leather',book.color)
 const leaf=j=>'<div class="leaf">'+(photos[j]?'<img alt="Album photo '+(j+1)+'" src="'+photos[j]+'">':icon(book.symbol)+(j===0?book.title:'A page for your memories'))+'<small>'+(j+1)+'</small></div>'
 spread.innerHTML='<h2>'+book.title+'</h2><div id="book">'+leaf(page)+leaf(page+1)+'</div><footer><button aria-label="Previous page" '+(page===0?'disabled':'')+'>←</button><label>Preview photos<input type="file" accept="image/*" multiple hidden></label><button>Close album</button><button aria-label="Next page" '+(page+pages>=photos.length?'disabled':'')+'>→</button></footer><p>Preview photos stay on this device until you reload.</p>'
 a.append(spread)
 const controls=spread.querySelectorAll('button')
 controls[0].onclick=()=>readAlbum(i,page-pages)
 controls[1].onclick=()=>{spread.remove();a.querySelectorAll('.cover')[i].focus()}
 controls[2].onclick=()=>readAlbum(i,page+pages)
 spread.querySelector('input').onchange=e=>{
  const first=photos.length
  for(const file of e.target.files)if(file.type.startsWith('image/'))photos.push(URL.createObjectURL(file))
  readAlbum(i,first-first%pages)
 }
 swipe($('#book'),d=>controls[d>0?2:0].click())
 controls[1].focus()
}
box.addEventListener('cancel',e=>{if($('#spread')){e.preventDefault();$('#spread').querySelectorAll('button')[1].click()}})
box.addEventListener('close',()=>a.className='')
function familyBook(index){
 const descriptions=index===2?['Rayan on a wooden slide','Rayan at the chessboard','A kiss on the cheek beside the marigolds']:index===1?['Rayan wrapped in yellow with his family','A kiss for newborn Rayan','Rayan in blue beside three hearts','Rayan turns one','Kneeling on a green chair','In blue and gold beside a camera','Rayan holding his bottle','A smile beside the BOY blocks','Little Krishna under the moon','A handful of butter','Smiling with a flute','A peacock feather crown','Two smiles among marigolds','A kiss on the cheek','Rayan wearing marigolds during a family video call','Rayan by the lake with two adults','Rayan sitting with two older boys wearing colorful tika','Rayan sitting between two women on a sofa']:['Grand Ma holding Rayan on a village street','Rayan wearing a crown with Grand Pa and Grand Ma','Rayan and Grand Pa on an airplane','Grand Pa holding Rayan above the valley','Rayan and his grandparents on a sunny hill','Rayan reaching toward Grand Pa’s sunglasses']
 let page=0
 const spread=document.createElement('div')
 spread.id='spread'
 spread.className='family'
 spread.style.setProperty('--leather',albums[index].color)
 spread.innerHTML='<h2>'+albums[index].title+'</h2><div id="book"><div class="leaf"><img draggable="false"><small aria-live="polite"></small></div></div><footer><button aria-label="Previous page">←</button><button>Close album</button><button aria-label="Next page">→</button></footer>'
 a.append(spread)
 const [prev,close,next]=spread.querySelectorAll('button'),leaf=spread.querySelector('.leaf'),photo=leaf.querySelector('img')
 function turn(d){
  if(page+d<0||page+d>=descriptions.length)return
  page+=d
  photo.alt=descriptions[page]
  photo.src=['family','rayan','school'][index]+(page+1)+'.webp'
  leaf.querySelector('small').textContent=(page+1)+' / '+descriptions.length
  prev.disabled=page===0;next.disabled=page===descriptions.length-1
  if(d&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   leaf.getAnimations().forEach(x=>x.cancel())
   leaf.animate([{transform:'perspective(1400px) rotateY('+d*65+'deg)',opacity:.35},{transform:'perspective(1400px) rotateY(0deg)',opacity:1}],{duration:420,easing:'ease-out'})
  }
 }
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1)
 close.onclick=()=>{spread.remove();a.querySelectorAll('.cover')[index].focus()}
 swipe(leaf,turn)
 turn(0);close.focus()
}
box.addEventListener('keydown',e=>{
 const buttons=box.querySelectorAll('.family footer button')
 if(buttons.length&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();buttons[e.key==='ArrowLeft'?0:2].click()}
})
