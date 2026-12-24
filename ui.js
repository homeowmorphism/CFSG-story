const nav=document.querySelector('nav'),nb=document.querySelector('#navbtn')
function toggleMenu(force){
 const open=nav.classList.toggle('open',force)
 nb.setAttribute('aria-expanded',open)
 nb.lastElementChild.textContent=open?'×':'☰'
}
nb.onclick=()=>toggleMenu()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);nb.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)})
const note=document.getElementById('source-note')
const margin=document.getElementById('lean-margin')
margin.append(note)
document.querySelectorAll('[data-note]').forEach(a=>{
 a.setAttribute('aria-controls',note.id)
 a.setAttribute('aria-expanded','false')
 a.onclick=e=>{
  if(!margin.showReference||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const ref=sources[a.dataset.note]
  note.querySelector('#source-number').textContent='Source '+ref.n
  note.querySelector('#source-title').textContent=ref.title
  note.querySelector('#source-author').textContent=ref.author
  note.querySelector('#source-info').textContent=ref.info
  note.querySelector('#source-original').href=ref.url
  note.querySelector('#source-bibliography').href=document.body.classList.contains('page-references')?a.hash:a.href
  margin.showReference(a,note)
 }
})
window.addEventListener('pageshow',()=>toggleMenu(false))
