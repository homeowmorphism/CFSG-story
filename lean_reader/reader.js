// A citation opens beside its passage. The text stays available as the reader follows the code.
;(()=>{
if(!document.getElementById("lean-margin"))return
const $=id=>document.getElementById(id)
const drawer=$('lean-margin'),reader=drawer.querySelector('.margin-body')
const buttons=$('lean-sections'),frame=$('lean-text'),view=frame.querySelector('code')
const link=$('lean-original'),folder=$('lean-folder'),closer=$('close-lean')
const live=$('live-lean'), launch=$('launch-lean')
// A side panel on wide displays, a bottom panel on narrow displays.
const handle=$('lean-handle')
const compact=matchMedia('(max-width:760px)')
const preferredSize={}
function sizePanel(px,manual=true){
 const vertical=!compact.matches
 const span=vertical?innerWidth:innerHeight
 const min=vertical?350:Math.min(300,Math.round(span*.5))
 const max=vertical?span-380:Math.floor(span*.94)
 const value=Math.max(min,Math.min(max,px))
 const orientation=vertical?'vertical':'horizontal'
 if(manual)preferredSize[orientation]=value/span
 handle.setAttribute('aria-orientation',orientation)
 handle.setAttribute('aria-valuemin',min)
 handle.setAttribute('aria-valuemax',max)
 handle.setAttribute('aria-valuenow',Math.round(value))
 handle.setAttribute('aria-valuetext',Math.round(value*100/span)+'%')
 document.body.style.setProperty(vertical?'--lean-width':'--lean-height-mobile',value+'px')
}
function resizePanel(){
 const vertical=!compact.matches
 const preferred=preferredSize[vertical?'vertical':'horizontal']
 const initial=vertical?Math.min(600,innerWidth*.42):innerHeight*.69
 sizePanel(preferred?preferred*(vertical?innerWidth:innerHeight):initial,false)
}
window.addEventListener('resize',resizePanel)
resizePanel()
handle.onpointerdown=e=>{
 if(e.button!==0)return
 handle.setPointerCapture(e.pointerId)
 drawer.classList.add('sizing')
}
handle.onpointermove=e=>{
 if(handle.hasPointerCapture(e.pointerId))sizePanel(compact.matches?innerHeight-e.clientY:innerWidth-e.clientX)
}
handle.onlostpointercapture=()=>drawer.classList.remove('sizing')
handle.onkeydown=e=>{
 const horizontal=compact.matches
 const change=horizontal?{ArrowUp:24,ArrowDown:-24}:{ArrowLeft:24,ArrowRight:-24}
 const current=horizontal?drawer.offsetHeight:drawer.offsetWidth
 if(e.key==='Home')sizePanel(0)
 else if(e.key==='End')sizePanel(Infinity)
 else if(Object.hasOwn(change,e.key))sizePanel(current+change[e.key])
 else return
 e.preventDefault()
}

const more=$('lean-more'),details=$('lean-details')
function disclosure(show){
  more.setAttribute('aria-expanded',String(show))
  details.hidden=!show
  more.textContent=show?'Hide details':$('lean-info').hidden||!$('lean-info').childElementCount?'Source details':'Full statement and sources'
}
more.onclick=()=>disclosure(details.hidden)
function editorOptions(){
 const excerpt=view.textContent
 const context=liveExample(excerpt)
 if(context)return {...context,preview:excerpt}
 const repo=link.href.split('/')[4]
 const dependency=['TauCeti','CFSG','CFSG-applications'].includes(repo)
   ? repo+' isn’t installed on Live Lean.' : 'This excerpt needs its surrounding file.'
 return {code:excerpt,preview:excerpt,note:dependency+' You can edit these lines, but Lean can’t check them in isolation.'}
}
function updateEditor(){
 launch.hidden=typeof live.open!=='function'
 const status=$('lean-availability')
 status.hidden=!!liveExample(view.textContent)
 status.textContent=status.hidden?'':editorOptions().note
}
// The offline source index is only needed when the reader asks for annotations.
let sourcePassage, loadingIndex=false
function loadSourceIndex(){
 if(!indexUrl||loadingIndex||Object.keys(declarations.symbols).length)return
 loadingIndex=true
 const script=document.createElement('script')
 script.src=indexUrl
 script.onload=()=>{
  loadingIndex=false
  if(!script.definitions)return
  Object.assign(declarations.symbols,script.definitions.symbols)
  Object.assign(declarations.aliases,script.definitions.aliases)
  if(active && sourcePassage && $('lean-back').hidden){
   const {item,at,url}=sourcePassage
   paint(extracts[url],item,at)
  }
  script.remove()
 }
 script.onerror=()=>{loadingIndex=false;script.remove()}
 document.head.append(script)
}
function startLive(){
 if(!active||launch.hidden){loadSourceIndex();return}
 if(navigator.onLine===false){
  loadSourceIndex()
  $('lean-availability').textContent='You’re offline. You can still read the original lines.'
  $('lean-availability').hidden=false
  return
 }
 browser.hide()
 live.open(editorOptions())
}
launch.onclick=startLive
live.addEventListener('lean-open',()=>{reader.inert=true;drawer.classList.add('has-editor')})
live.addEventListener('lean-close',()=>{
 reader.inert=false
 if(!active||changing)return
 loadSourceIndex()
 launch.focus({preventScroll:true})
})
let changing=false
function suspendLive(){
 changing=true
 live.close?.()
 changing=false
}
let active=null,word=-1,origin=null,openingScroll=null
const openers=[...document.querySelectorAll('[data-open-lean]')]
function updateOpeners(){
 for(const button of openers){
  const opened=button.bound===active
  button.setAttribute('aria-expanded',String(opened))
  button.querySelector('span').textContent=opened?'Close Lean':'View in Lean'
 }
}
function typeset(code,box){
 for(const token of code.split(/(\b(?:def|theorem|class|abbrev|exact|by|have|let|intro|induction|using|with|apply|obtain|refine|by_cases|rw|rcases|inferInstance|match|open|in|rfl|simpa|show|fun|from)\b|[∀∃≃↔→∧∨⊤⊥])/gu).entries()){
  const [n,part]=token
  if(!part)continue
  if(n%2){
    const el=document.createElement('b')
    el.textContent=part
    box.append(el)
  }else{
   const pieces=part.split(/(?<=[._])(?=[a-zA-Z])/u)
   for(const [i,p] of pieces.entries()){
    if(i)box.append(document.createElement('wbr'))
    box.append(document.createTextNode(p))
   }
  }
 }
}
const browser=declarationReader({drawer,reader,frame,view,link,folder,buttons,typeset,phrase,section,disclosure})
function phrase(item,index){
 word=index
 $('lean-hint').textContent=item.gloss[index][1]
 const spans=[...active.querySelectorAll('[data-word]')]
 for(const e of spans)e.classList.toggle('linked',Number(e.dataset.word)===index||(item.relatedWords?.[index]||[]).includes(Number(e.dataset.word)))
 for(const b of view.querySelectorAll('[data-word]'))b.classList.toggle('matched',Number(b.dataset.word)===index)
}
function paint(code,item,at){
 view.replaceChildren()
 const matches=[]
 for(const [i,[t,,page=0]] of (item.gloss||[]).entries()){
  if(page!==at)continue
  const start=code.indexOf(t)
  if(start!==-1)matches.push({i,t,start})
 }
 if(at===0&&item.focus){
  const start=code.indexOf(item.focus)
  if(start>=0)matches.push({i:-1,t:item.focus,start})
 }
 let pos=0
 for(const {i,t,start} of matches.sort((a,b)=>a.start-b.start)){
  if(start<pos)continue
  browser.render(code.slice(pos,start),view)
  const b=document.createElement(i===-1?'mark':'span')
  browser.render(t,b)
  if(i!==-1){
   b.dataset.word=i
   b.onclick=()=>phrase(item,i)
   if(!b.querySelector('a')){
    b.tabIndex=0
    b.setAttribute('role','button')
    b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();phrase(item,i)}}
   }
  }
  view.append(b)
  pos=start+t.length
 }
 browser.render(code.slice(pos),view)
 $('lean-guide').hidden=!view.querySelector('a')
 if(word>=0&&matches.some(m=>m.i===word))phrase(item,word)
}
function section(item,at){
 suspendLive()
 browser.open(item,at)
 disclosure(false)
 const [label,url]=item.sections[at]
 sourcePassage={item,at,url}
 browser.sourceLink(url,item.related)
 $('lean-hint').textContent=item.notes?.[label]||item.hint||''
 active.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 paint(extracts[url],item,at)
 updateEditor()
 frame.scrollTop=0
 for(const [n,b] of Array.from(buttons.children).entries())b.setAttribute('aria-pressed',String(n===at))
}
function close(returnFocus=true){
 if(!active)return
 suspendLive()
 const src=active, top=src.getBoundingClientRect().top,atTop=window.scrollY<3
 const reset=openingScroll&&Math.abs(window.scrollY-openingScroll.end)<2
 src.setAttribute('aria-expanded','false')
 src.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 active=null
 updateOpeners()
 browser.hide()
 drawer.inert=true
 drawer.hidden=true
 document.body.classList.remove('with-lean')
 if(returnFocus)(origin||src).focus({preventScroll:true})
 origin=null
 if(reset)window.scrollTo({top:openingScroll.start,behavior:'instant'})
 else if(atTop)window.scrollTo({top:0,behavior:'instant'})
 else if(top>=0&&top<innerHeight)window.scrollBy({top:src.getBoundingClientRect().top-top,behavior:'instant'})
}
function display(trigger,index=-1,from=trigger,edit=true){
 if(active===trigger&&index<0){close();return}
 const item=folios[trigger.dataset.lean]
 if(!item)return
 word=index
 const page=item.gloss?.[word]?.[2]??0
 if(active===trigger){
  section(item,page)
  if(edit)startLive()
  else loadSourceIndex()
  reader.scrollTop=0
  return
 }
 const targetY=trigger.getBoundingClientRect().top,atTop=window.scrollY<3
 const start=window.scrollY,wasOpen=Boolean(active)
 active?.setAttribute('aria-expanded','false')
 active?.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 active=trigger
 origin=from
 updateOpeners()
 active.setAttribute('aria-expanded','true')
 drawer.classList.toggle('parallel',Boolean(item.relatedWords))
 $('lean-heading').textContent=item.title
 $('lean-hint').textContent=item.hint
 const scope=$('lean-info')
 scope.replaceChildren()
 if(item.scope){
   const h=document.createElement('h3'),p=document.createElement('p')
   h.textContent='Full statement'
   p.textContent=item.scope
   scope.append(h,p)
 }
 buttons.replaceChildren()
 if(item.sections.length>1)item.sections.forEach(([label],i)=>{
   const b=document.createElement('button')
   b.type='button'
   b.textContent=label
   b.onclick=()=>section(item,i)
   buttons.append(b)
 })
 section(item,page)
 drawer.hidden=false
 drawer.inert=false
 document.body.classList.add('with-lean')
 if(edit)startLive()
 else loadSourceIndex()
 reader.scrollTop=0
 const bounds=drawer.getBoundingClientRect()
 const limit=bounds.left<4?bounds.top:innerHeight
 const pos=trigger.getBoundingClientRect()
 const toggle=openers.find(b=>b.bound===trigger)
 const bottom=bounds.left<4&&toggle?Math.max(pos.bottom,toggle.getBoundingClientRect().bottom):pos.bottom
 const desired=Math.max(12,Math.min(targetY,limit-(bottom-pos.top)-12))
 if(atTop&&pos.bottom<=limit-12&&bounds.left>4)window.scrollTo({top:0,behavior:'instant'})
 else if(window.scrollY>1||bottom>limit-12||pos.top<0)window.scrollBy({top:pos.top-desired,behavior:'instant'})
 openingScroll=wasOpen?null:{start,end:window.scrollY}
 closer.focus({preventScroll:true})
}
function keyPhrase(el){
 return active===el?-1:folios[el.dataset.lean]?.defaultWord??Number(el.querySelector('.ink-link [data-word]')?.dataset.word??-1)
}
for(const b of openers){
 b.bound=(b.closest('[data-lean-scope]')||document).querySelector('[data-lean="'+b.dataset.openLean+'"]')
 if(b.bound)b.onclick=()=>display(b.bound,keyPhrase(b.bound),b)
}
for(const el of document.querySelectorAll('[data-lean]')){
 el.addEventListener('click',e=>{
  if(e.target.closest('a')||window.getSelection()?.type==='Range')return
  display(el,Number(e.target.closest('[data-word]')?.dataset.word??-1))
 })
 el.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();display(el,keyPhrase(el))}
 })
}
// A shared link can open a local, indexed passage. It never launches Live Lean.
const requested=new URLSearchParams(location.search).get('lean')
if(requested)window.addEventListener('load',()=>requestAnimationFrame(()=>{
 const scope=document.getElementById(location.hash.slice(1))||document
 const target=[...scope.querySelectorAll('[data-lean]')].find(el=>el.dataset.lean===requested)
 if(active||!target||!target.getClientRects().length)return
 target.scrollIntoView({block:'center',behavior:'instant'})
 display(target,keyPhrase(target),target,false)
}),{once:true})
window.addEventListener('hashchange',()=>{
 if(active&&(!active.getClientRects().length))close(false)
})
closer.onclick=()=>close()
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&active&&!document.querySelector('dialog[open]')){e.preventDefault();if(live.hasAttribute('open'))live.close();else close()}
})
document.addEventListener('click',e=>{
 if(active&&e.target.closest('a[href^="#"]'))close(false)
})
})()
