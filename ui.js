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
note.addEventListener('click',e=>{
 if(e.target.closest('a')||e.target===note&&!note.matches(':hover'))note.close()
})
document.querySelectorAll('[data-note]').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 const ref=sources[a.dataset.note]
 document.querySelector('#entry').innerHTML='<div class="eyebrow">Source '+ref.n+'</div><h2 id="source-title">'+ref.title+'</h2><p><b>'+ref.author+'</b></p><p>'+ref.info+'</p><div class="actions"><a class="primary" target="_blank" rel="noopener" href="'+ref.url+'">Open source</a><a class="secondary" href="'+a.getAttribute("href")+'">Bibliography</a></div>'
 note.showModal()
})
window.addEventListener('pageshow',()=>{note.close();toggleMenu(false)})
