// Exercise the same renderer across every declaration, including entries reached only by following other names.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')
const load=(file,prefix)=>JSON.parse(read('dist/'+file).split(prefix)[1].split(';\n')[0])
const passages=load('margin.js','const extracts=')
const items=load('margin.js','const folios=')
const annotations=load('lean-annotations.js','document.currentScript.readings=')
const index=load('source-index.js','document.currentScript.definitions=')
const {symbols,locations,signatures,spellings}=index
function node(tag=''){
 return {tag,dataset:{},addEventListener(){},setAttribute(){},classList:{add(){}}}
}
const document={getElementById:node,createTextNode:t=>({textContent:t}),createElement:node,addEventListener(){}}
const window=node()
// Capture the same per-token preview records that the hover handler reads.
const previews=new WeakMap()
class PreviewMap extends WeakMap{
 set(el,record){previews.set(el,record);return super.set(el,record)}
}
const context=vm.createContext({document,window,declarations:index,WeakMap:PreviewMap})
const make=vm.runInContext(read('lean_reader/browse.js')+'\n;declarationReader',context)
let current
const reader=make({reader:node(),frame:node(),currentPassage:()=>current})
Object.assign(reader.sources,locations)
Object.assign(reader.scope,index.bindings)
Object.assign(reader.signatures,signatures)
Object.assign(reader.spellings,spellings)
const inert=new Set(),counts={}
function verify(url,body,record,breaks=[],collect=true){
 current={url,body}
 const nodes=[],box={append:n=>nodes.push(typeof n==='string'?{textContent:n}:n)}
 const draw=reader.drawPassage(body,record?.tokens)
 let start=0
 for(const end of [...breaks,body.length]){
  draw(body.slice(start,end),box,start)
  start=end
 }
 assert.equal(nodes.map(x=>x.textContent).join(''),body)
 for(const n of nodes){
  if(n.tag==='a'||n.tag==='span'){
   const data=previews.get(n)?.data
   assert(data&&(data.signature||data.code||data.hint)?.trim(),'Empty preview for '+n.textContent+' in '+url)
   assert(!/^Declared on line/.test(data.signature||''),'Missing binder excerpt for '+n.textContent)
  }
  if(n.tag!=='a'){
   if(collect&&/^(?=.*[\p{L}])[.\p{L}_][\p{L}\p{M}\p{N}_'.]*$/u.test(n.textContent)){inert.add(n.textContent)}
   continue
  }
  const dest=n.dataset.destination||'inline'
  if(collect)counts[dest]=(counts[dest]||0)+1
  assert.equal(n.target,'_blank')
  assert(['definition','binder','inline'].includes(dest),'Unknown kind of link for '+n.textContent)
  assert.match(n.href,/^https:\/\/github\.com\/.+\/blob\/(?:[a-f0-9]{40}|v[\d.]+)\/.+\.lean#L\d+(-L\d+)?$/)
  if(n.dataset.symbol)assert.equal(n.href,symbols[n.dataset.symbol].source)
  if(dest==='binder')assert.equal(n.href.split('#')[0],url.split('#')[0])
 }
 return nodes
}
for(const [url,text] of Object.entries(passages))verify(url,text,annotations[url])
for(const {source,code} of Object.values(symbols))verify(source,code,annotations[source])
for(const entry of Object.values(items)){
 for(const [i,[label,url]] of entry.sections.entries()){
  const text=passages[url]
  const cuts=[...(entry.gloss||[]).filter(([, ,at=0])=>i===at).map(([t])=>t),...(i===0&&entry.focus?[entry.focus]:[])]
  const breaks=[...new Set(cuts.flatMap(t=>[text.indexOf(t),text.indexOf(t)+t.length]))].sort((a,b)=>a-b)
  const nodes=verify(url,text,annotations[url],breaks,false)
  if(label==='Four classes'){
   for(const name of ['Fin','alternatingGroup','Multiplicative','ZMod','CFSGIndex','ValidLieTypeIndex.Group','SporadicName.Group']){
    assert(nodes.some(n=>n.dataset?.symbol===name),'Missing '+name+' after highlighting')
   }
  }
 }
}
const plain=items.statement.sections[1][1]
const branch=verify(plain,passages[plain],null,[],false)
for(const [text,definition] of [['Fin','Fin'],['index.Group','ValidLieTypeIndex.Group'],['name.Group','SporadicName.Group']]){
 assert.equal(branch.find(n=>n.textContent===text).href,symbols[definition].source)
}
const cyclic=items.cyclic.sections[0][1]
const changed=passages[cyclic].replace('[Fact p.Prime]','[NeZero p]')
assert(verify(cyclic,changed,annotations.nonzero,[],false).some(n=>n.href===locations.NeZero))
const rewrite=verify(cyclic,passages[cyclic],annotations[cyclic],[],false).find(n=>n.textContent==='rw')
assert.equal(rewrite.href,locations['Lean.Parser.Tactic.rwSeq'])
assert.equal(locations['Lean.Parser.Tactic.rwSeq'].split('/').at(-1),'Tactics.lean#L632')
assert.match(symbols.Fin.source,/Prelude\.lean#L2456-/)
for(const [name,token,target] of [['Finite','intro','Finite.intro'],['Nontrivial','exists_pair_ne','Nontrivial.exists_pair_ne'],['Subgroup','carrier','Subsemigroup.carrier']]){
 const {source,code}=symbols[name]
 const link=verify(source,code,annotations[source],[],false).find(n=>n.textContent===token)
 assert.equal(link?.href,locations[target],name+' field '+token)
}
console.log(Object.keys(passages).length,'passages,',Object.keys(symbols).length,'definitions',counts)
assert.equal(inert.size,0,'Names without navigation: '+[...inert].join(', '))
