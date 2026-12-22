(()=>{
const input=document.getElementById('searchproof')
const rows=Array.from(document.querySelectorAll('#librarylist li'))
const count=document.getElementById('filecount')
function filter(){
 const parts=input.value.toLowerCase().split(/[\s_-]+/).filter(Boolean)
 let visible=0
 rows.forEach(row=>{
   row.hidden=!parts.every(q=>row.textContent.toLowerCase().includes(q))
   if(!row.hidden)++visible
 })
 count.textContent=visible?visible+' of '+rows.length+' files':'No filename matches. Try a surname or a shorter term.'
}
input.addEventListener('input',filter)
filter()
})()
