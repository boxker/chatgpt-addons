const {test}=require('node:test')
const assert=require('node:assert/strict')
const {empty,apply,validate,candidate,chatID}=require('../extension/model.js')
const folder=(id,parent=null)=>({id,parent,type:'create',name:id})
const base=()=>[folder('A'),folder('B'),folder('C','A'),{type:'default',id:'C'}].reduce(apply,empty())
const file=(id,parent)=>({type:'file',id,parent,title:id})
test('default follows subtree',()=>{
 const s=apply(base(),{type:'move',id:'A',parent:'B'})
 assert.equal(s.def,'C')
 assert.equal(s.dirs[0].id,'B')
 assert.equal(s.dirs.find(d=>d.id==='C').parent,'A')
})
test('reject cycles, duplicate names and deep subtrees',()=>{
 assert.throws(()=>apply(base(),{type:'move',id:'A',parent:'C'}))
 assert.throws(()=>apply(base(),{type:'rename',id:'A',name:'B'}))
 assert.throws(()=>apply(apply(base(),folder('D','C')),{type:'move',id:'A',parent:'B'}))
})
test('no duplicate or automatic reassignment',()=>{
 let s=apply(apply(base(),file('old','B')),file('old','C'))
 assert.equal(s.chats.length,1)
 assert.equal(apply(s,{...file('old','A'),auto:true}).chats[0].parent,'C')
 assert.equal(apply(s,file('old',null)).chats.length,0)
})
test('delete promotes children and unfiles only direct chats',()=>{
 let s=apply(apply(base(),file('1','A')),file('2','C'))
 const t=apply(s,{type:'delete',id:'A'})
 assert.equal(t.chats.length,1)
 assert.equal(t.chats[0].id,'2')
 assert.equal(t.dirs.find(d=>d.id==='C').parent,null)
 assert.equal(apply(t,{type:'delete',id:'C'}).def,null)
 assert.deepEqual(apply(t,{type:'restore',data:s}).dirs,s.dirs)
})
test('reject malformed backups',()=>{
 for(const id of ['../','" onclick="','a/b',null])assert.throws(()=>validate({...base(),chats:[{id,parent:'A',title:'x'}]}))
 assert.throws(()=>validate({...base(),version:2}))
})
test('new link must match pending tab, path and deadline',()=>{
 const p={until:20,parent:'B',old:new Set(['old'])}
 const links=new Map([['new','new'],['old','old']])
 for(const path of ['/','/c/old','/c/hidden','/g/x/c/new','/share/new'])assert.equal(candidate(p,path,links,1),null)
 assert.equal(candidate(p,'/c/new',links,21),null)
 assert.equal(candidate(p,'/c/new',links,1).parent,'B')
 assert.equal(chatID('/c/123-abc'),'123-abc')
})
test('background serializes concurrent sends, isolates scopes, rejects stale undo',async()=>{
 let onMessage
 const db={}
 const chrome={runtime:{id:'test',onMessage:{addListener:fn=>onMessage=fn}},
 storage:{local:{get:async()=>db,set:async obj=>Object.assign(db,obj)}}}
 require('node:vm').runInNewContext(require('node:fs').readFileSync('extension/worker.js','utf8'),
 {chrome,folders:require('../extension/model.js'),importScripts(){}})
 const key='folders:'+'a'.repeat(64)
 const send=(op,rev=0,k=key)=>new Promise(resolve=>onMessage({op,rev,key:k},{id:'test'},resolve))
 await send({type:'restore',data:base()})
 await Promise.all([send({...file('x','A'),auto:true},1),send({...file('y','B'),auto:true},1)])
 assert.equal((await send()).state.chats.length,2)
 assert.ok((await send({type:'restore',data:empty()},1)).error)
 assert.equal((await send(null,0,'folders:'+'b'.repeat(64))).state.chats.length,0)
})
