(()=>{
const paths={folders:'M2 9h7l2 2h11v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM5 6V4h6l2 2h7v2',folder:'M2.5 6q0-2 2-2h5l2.5 3h7.5q2 0 2 2v9q0 2-2 2h-15q-2 0-2-2Z',pen:'M12 4H6Q3 4 3 7v11q0 3 3 3h11q3 0 3-3v-6M10 14l1-4 8-8 3 3-8 8Z',panel:'M5 3h14q3 0 3 3v12q0 3-3 3H5q-3 0-3-3V6q0-3 3-3M9 3v18',plus:'M5 12h14M12 5v14',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',more:'M5 12h.1M12 12h.1M19 12h.1',up:'M12 20V4M5 11l7-7 7 7',move:'M3 18V6q0-2 2-2h5l2 3h7q2 0 2 2v9q0 2-2 2h-5M2 14h11m-4-4 4 4-4 4',moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6 6 18',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',chat:'M3 6q0-3 3-3h12q3 0 3 3v9q0 3-3 3H9l-6 4Z',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z',top:'M3 5h18M12 21V9M7 14l5-5 5 5'}
const i=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" '+(k==='more'?'style="stroke-width:3"':'')+'><path d="'+paths[k]+'"/></svg>'
const css=`*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f5f3;color:#1c1d1c;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif}
button,input{font:inherit;color:inherit}button{border:0;cursor:pointer;background:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:8px;padding:6px 9px;line-height:1.5}button:hover{background:var(--hover,#eaeae8)}button:disabled{opacity:.35;cursor:default}button:focus-visible,a:focus-visible{outline:2px solid #41836b;outline-offset:1px}a{color:inherit;text-underline-offset:4px}svg{width:18px;height:18px;flex-shrink:0;vertical-align:middle;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;fill:none}
#demo{--paper:#fff;--side:#f9f9f9;--ink:#191919;--sub:#727272;--hover:#efefef;--sel:#e8e8e8;--edge:#e4e4e4;--lift:0 4px 18px #0001;--drop:#dcece5;--green:#26785a;color:var(--ink);font:normal 14px/1.5 system-ui;}#demo.dark{color-scheme:dark;--paper:#212121;--side:#171717;--ink:#eee;--sub:#adadad;--hover:#303030;--sel:#393939;--edge:#404040;--lift:0 4px 18px #0004;--green:#a0d4bb;--drop:#29463b}.ic{width:29px;height:29px;padding:0;flex-shrink:0}.ic svg{width:16px;height:16px}.bar .ic svg,.top .ic svg{width:19px;height:19px}
#pane{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--edge) transparent;flex:1}.row{border-radius:9px;padding:0 6px 0 10px;display:flex;align-items:center;gap:2px;min-height:36px;position:relative}.row:hover,.row:focus-within,.row.open{background:var(--hover)}.row.current{background:var(--sel)}.row button.main{padding:6px 0;flex:1;min-width:0;justify-content:flex-start;gap:9px;background:none;text-align:left}.main span,.ell{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .op{display:none}.row:hover .op,.row:focus-within .op,.row.open .op,.row .op:focus{display:inline-flex}.row .ic:hover{background:var(--edge)}.row .op svg{width:16px}.row small,.cap{color:var(--sub);font-size:12px}.row small{padding:1px 5px;border:1px solid var(--edge);border-radius:5px;white-space:nowrap;font-size:11px}
.cap{margin-top:14px;min-height:30px;gap:3px;padding:0 6px 0 10px;font-weight:500;font-size:13px}.cap>button:first-child{justify-content:flex-start;padding:4px 0;gap:4px;background:none}.cap>button:first-child svg{width:13px}.cap .ic{width:25px;height:25px}.folder .main svg{width:17px}.folder .main .chev{width:12px;margin-right:-4px;color:var(--sub)}.row.drop,.cap.drop{background:var(--drop);color:var(--green)}.row.before:before,.row.after:after{content:"";position:absolute;left:8px;right:8px;height:2px;background:var(--green)}.row.before:before{top:0}.row.after:after{bottom:0}
#menu,.box{background:var(--paper);border:1px solid var(--edge);box-shadow:0 6px 30px #0002;border-radius:15px;padding:6px;overflow:auto;max-height:92%}#menu{position:absolute;z-index:6;width:209px}#menu button,.choice{display:flex;width:100%;justify-content:flex-start;gap:10px;padding:9px 10px}#menu svg,.choice svg{width:16px}.danger{color:#d34a3e}#menu hr{border:0;border-top:1px solid var(--edge);margin:4px}.shade{position:absolute;inset:0;display:grid;place-items:center;background:#0004;z-index:5}.box{width:min(392px,92%);padding:16px 18px}.box h3{font-size:17px;margin:0;font-weight:550}.box p{color:var(--sub);margin:9px 0;overflow-wrap:anywhere}.box input{margin:11px 0 6px;width:100%;background:none;border:1px solid var(--edge);outline:0;padding:9px 12px;border-radius:10px}.box input:focus{border-color:var(--sub)}.actions{justify-content:flex-end;margin-top:14px}.actions button{padding:7px 15px;border:1px solid var(--edge);border-radius:20px}.actions .yes{background:var(--ink);color:var(--paper)}.list{overflow:auto;max-height:285px}.choice span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.choice.active{background:var(--sel)}#toast{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--paper);border-radius:15px;box-shadow:var(--lift);padding:10px 16px;z-index:7;max-width:95%;width:max-content;overflow-wrap:anywhere}#toast button{text-decoration:underline;padding:1px 6px;background:none}.error{color:#c84c42;font-size:12px}

[hidden]{display:none!important}#menu,.shade,#toast{position:fixed;z-index:2147483600}
#menu{max-height:75vh}#toast{z-index:2147483610}#demo{padding:0 6px}
.row .op{display:inline-flex;position:absolute;opacity:0;right:6px;pointer-events:none}
.row .add{right:36px}
.row:hover .op,.row:focus-within .op{opacity:1;pointer-events:auto;background:var(--hover)}
.row:hover .main,.row:focus-within .main{padding-right:30px}
.folder:hover .main,.folder:focus-within .main{padding-right:60px}
.row:hover small,.row:focus-within small{visibility:hidden}
.cap{margin:8px 0 2px}.cap button{min-width:0}
.line button{flex-shrink:0}
.choice{overflow:hidden;text-overflow:ellipsis}
`
const host=document.createElement('div')
let floating=false, manual=null, manualContext=''
host.style.cssText='min-width:0;flex-shrink:0;width:100%;display:block'
const panel=document.createElement('div')
panel.style.cssText='position:fixed;top:64px;left:16px;width:min(290px,92vw);max-height:78vh;overflow:auto;border-radius:15px;background:var(--main-surface-primary,Canvas);color:CanvasText;box-shadow:0 4px 26px #0003;padding:8px;z-index:2147483500;color-scheme:inherit'
const panelClose=document.createElement('button')
panelClose.textContent='关闭面板 ×'
panelClose.style.cssText='display:block;margin-left:auto;padding:4px 10px;font-size:13px'
panelClose.onclick=()=>{floating=false;panel.remove();scan()}
panel.append(panelClose)
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(!msg?.foldersUI)return
  if(msg.foldersUI==='open'){floating=true;scan()}
  reply({message:!identity?'未识别账号。打开会话夹后可选择本地分区。':
    !state?'数据未载入，请刷新 ChatGPT 页面。':floating?'独立面板已打开。':
    host.getClientRects().length?'已连接当前页面。可打开独立面板。':'未检测到展开的侧栏，可使用独立面板。'})
})
host.id='cg-folders'
const root=host.attachShadow({mode:'closed'})
root.innerHTML='<style>'+css+'</style><div id="demo"><div id="tree"></div><div id="menu" hidden></div><div class="shade" hidden></div><div id="toast" role="status" hidden></div></div>'
const $=q=>root.querySelector(q), tree=$('#tree'), menu=$('#menu'), modal=$('.shade'), toast=$('#toast')
const text=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(a,k,label,cl='')=>'<button type="button" class="'+cl+'" data-act="'+a+'" title="'+text(label)+'" aria-label="'+text(label)+'">'+i(k)+(cl.includes('ic')?'':'<span>'+text(label)+'</span>')+'</button>'
let state, key, identity, nav, pending, once, switching, drag, hover, hoverTime, lastPath, timer, active, links=new Map()
const dir=id=>state.dirs.find(d=>d.id===id)
const children=id=>state.dirs.filter(d=>d.parent===id)
const path=d=>d.parent?path(dir(d.parent))+' / '+d.name:d.name
const editor=()=>document.querySelector('#prompt-textarea')
const ordinary=()=>location.pathname==='/'&&!new URLSearchParams(location.search).has('temporary-chat')&&
 !document.querySelector('[data-testid*="temporary"][aria-pressed="true"],[data-testid*="temporary"][data-state="on"]')
function close(){menu.hidden=modal.hidden=true;modal.replaceChildren()}
function notify(msg,undo){
  clearTimeout(timer)
  toast.textContent=msg
  if(undo){
    const b=document.createElement('button')
    b.textContent='撤销'
    b.onclick=()=>{toast.hidden=true;undo()}
    toast.append(b)
  }
  toast.hidden=false
  timer=setTimeout(()=>toast.hidden=true,5000)
}
function update(next){
  if(state && next.rev<=state.rev)return
  state=next
  if(once && !dir(once)){once='';notify('目标已删除，本次不归类')}
  render()
}
async function write(op,undo=false,rev=state?.rev){
  const scope=key, old=state
  try{
    const r=await chrome.runtime.sendMessage({key:scope,op,rev})
    if(scope!==key)return
    if(r.error) throw Error(r.error)
    update(r.state)
    if(undo&&old&&r.state.rev===rev+1)
      notify('已更新会话夹',()=>write({type:'restore',data:old},false,r.state.rev))
    else if(op?.auto) notify('已归入会话夹')
  }catch(e){if(scope===key)notify(e.message)}
}
chrome.storage.onChanged.addListener((changes,area)=>{
  if(area==='local'&&key&&changes[key]?.newValue)update(changes[key].newValue)
})
function rows(parent,n){
  const dirs=children(parent).map(d=>
    '<div draggable="true" class="row folder" data-dir="'+d.id+'" style="padding-left:'+(8+16*n)+'px">'+
    '<button class="main" data-act="toggle" aria-expanded="'+d.open+'" title="'+text(path(d))+'">'+
    i(d.open?'down':'right').replace('<svg','<svg class="chev"')+i('folder')+'<span>'+text(d.name)+'</span></button>'+
    (d.id===state.def?'<small>默认</small>':'')+btn('new','plus','在此新建聊天','ic op add')+
    btn('options','more','文件夹操作','ic op')+'</div>'+(d.open?rows(d.id,n+1):'')).join('')
  return dirs+state.chats.filter(c=>c.parent===parent).map(c=>
    '<div draggable="true" class="row '+(folders.chatID(location.pathname)===c.id?'current':'')+'" data-chat="'+c.id+'" style="padding-left:'+(22+n*16)+'px">'+
    '<button class="main" data-act="open" title="'+text(c.title)+'"><span>'+text(c.title)+'</span></button>'+
    btn('file','more','移至会话夹','ic op')+'</div>').join('')
}
function render(){
  if(!state)return
  const target=dir(once??state.def)
  tree.innerHTML=(manual?btn('lock','x','退出本地分区','choice'):'')+'<div class="cap" data-root>'+btn('fold',state.fold?'right':'down','会话夹','grow')+
    btn('create','plus','新建会话夹','ic')+btn('settings','more','备份与恢复','ic')+'</div>'+
    (ordinary()&&state.dirs.length?btn('route','folder','本次 · '+(target?target.name:'不归类'),'choice'):'')+
    (state.fold?'':state.dirs.length?rows(null,0):btn('create','plus','新建第一个会话夹'))
}
function dialog(title,body){
  close()
  modal.innerHTML='<div class="box" role="dialog" aria-modal="true"><div class="line"><h3 class="grow">'+text(title)+'</h3>'+btn('close','x','关闭','ic')+'</div>'+body+'</div>'
  modal.hidden=false
  modal.querySelector('input,button:not(.ic)')?.focus()
}
function choose(item){
  const folder=item.kind==='dir', route=item.kind==='route'
  dialog(route?'本次新聊天':folder?'移动文件夹':'移至会话夹','<input placeholder="搜索文件夹路径"><div class="list"></div>')
  const input=$('.box input'), list=$('.list')
  function filter(){
    list.replaceChildren()
    for(const d of [null,...state.dirs]){
      const title=d?path(d):route?'本次不归类':folder?'顶层':'移出会话夹'
      if(!title.toLowerCase().includes(input.value.toLowerCase()))continue
      const parent=d?.id||null
      const b=document.createElement('button')
      b.className='choice'
      b.textContent=title
      const op={type:folder?'move':'file',id:item.id,title:item.title,parent}
      if(folder)try{folders.apply(state,op)}catch{b.disabled=true}
      b.onclick=()=>{
        close()
        if(route){once=parent||'';render()}
        else write(op,true)
      }
      list.append(b)
    }
  }
  input.oninput=filter
  filter()
}
function popup(b,id){
  active=id
  menu.innerHTML=id?btn('new','pen','在此新建聊天')+btn('create','plus','新建子文件夹')+
    btn('default','star',state.def===id?'取消默认':'设为默认')+btn('rename','pen','重命名')+
    btn('move','move','移动文件夹')+btn('delete','trash','删除文件夹','danger'):
    btn('export','folder','导出备份')+btn('import','move','恢复备份')
  menu.hidden=false
  const r=b.getBoundingClientRect()
  menu.style.left=Math.max(4,Math.min(r.right,innerWidth-menu.offsetWidth-8))+'px'
  menu.style.top=Math.max(4,Math.min(r.top,innerHeight-menu.offsetHeight-8))+'px'
  menu.querySelector('button').focus()
}
function backup(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({key,state})],{type:'application/json'}))
  a.download='chatgpt-folders.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function restore(){
  const input=document.createElement('input'), scope=key, rev=state.rev
  input.type='file';input.accept='.json'
  input.onchange=async()=>{
    try{
      const file=input.files[0]
      if(file.size>10000000)throw Error('文件过大')
      const data=JSON.parse(await file.text())
      if(scope!==key||data.key!==key)throw Error('账号或工作区不匹配')
      const s=folders.validate(data.state)
      if(confirm('将用 '+s.dirs.length+' 个目录和 '+s.chats.length+' 条关联覆盖当前分类，继续？'))
        write({type:'restore',data:s},true,rev)
    }catch(e){notify(e.message)}
  }
  input.click()
}
function start(id){
  const trigger=(nav||document).querySelector('[data-testid="create-new-chat-button"],a[href="/"]')
  if(!ordinary()&&!trigger)return notify('请先打开普通新聊天')
  if(!ordinary()){
    if(editor()?.querySelector('p:not(:empty):not(:has(>br:only-child))')&&!confirm('切换可能丢失当前草稿，继续？'))return
    switching=Date.now()+8000
    trigger.click()
  }
  pending=null
  once=id
  render()
  editor()?.focus()
}
root.addEventListener('click',e=>{
  if(e.target===modal)return close()
  const b=e.target.closest('[data-act]')
  if(b?.dataset.act==='unlock')return unlock()
  if(b?.dataset.act==='lock'){manual=null;scan();return}
  if(!b||!state||!sameIdentity())return
  const id=menu.contains(b)?active:b.closest('[data-dir]')?.dataset.dir
  const chat=b.closest('[data-chat]')?.dataset.chat
  const d=dir(id), a=b.dataset.act
  if(id&&!d){close();return notify('目录已变更，请重试')}
  close()
  switch(a){
    case 'settings':case 'options':return popup(b,id)
    case 'create':case 'rename':{
      const name=prompt(a==='create'?'新建文件夹':'重命名',a==='create'?'':d.name)
      if(name===null)return
      return write(a==='create'?{type:a,id:crypto.randomUUID(),parent:id||null,name,
        default:!state.dirs.length&&confirm('设为默认会话夹？')}:{type:a,id,name})
    }
    case 'delete':
      if(confirm('删除「'+d.name+'」？'+children(id).length+' 个子目录将上移，'+state.chats.filter(c=>c.parent===id).length+' 条会话解除归类。原聊天保留。'))
        write({type:a,id},true)
      return
    case 'toggle':case 'fold':return write({type:a,id})
    case 'default':return write({type:a,id:state.def===id?null:id})
    case 'move':return choose({kind:'dir',id})
    case 'route':return choose({kind:'route'})
    case 'file':return choose({kind:'chat',id:chat})
    case 'new':return start(id)
    case 'open':{
      const link=links.get(chat)
      if(link) link.click()
      else location.assign('/c/'+chat)
      return
    }
    case 'export':return backup()
    case 'import':return restore()
  }
})
// Only claim drops inside the extension. Leave native project drag targets alone.
function clearDrag(){
  tree.querySelectorAll('.before,.after,.drop').forEach(r=>r.classList.remove('before','after','drop'))
  clearTimeout(hoverTime)
  hover=null
}
function stop(){
  clearDrag()
  drag=null
  if(tree.querySelector('[data-preview]'))render()
}
tree.ondragstart=e=>{
  const row=e.target.closest('[draggable]')
  if(!row)return
  drag=row.dataset.dir?{kind:'dir',id:row.dataset.dir}:{kind:'chat',id:row.dataset.chat}
  e.dataTransfer.setData('text/plain',row.innerText)
  e.dataTransfer.effectAllowed='move'
}
document.addEventListener('dragstart',e=>{
  const a=e.target.closest?.('a')
  if(!a||!state)return
  for(const [id,link] of links)if(link===a)drag={kind:'chat',id,title:titleOf(a)}
},true)
document.addEventListener('dragend',stop,true)
tree.ondragover=tree.ondrop=e=>{
  if(!drag)return
  e.preventDefault()
  e.stopPropagation()
  const row=e.target.closest('[data-dir],[data-root]')
  const folder=drag.kind==='dir'
  if(!row||(!folder&&!row.dataset.dir))return clearDrag()
  const id=row.dataset.dir, r=row.getBoundingClientRect()
  const y=(e.clientY-r.top)/r.height
  const side=folder&&id?(y<.23?'before':y>.77?'after':'drop'):'drop'
  const parent=side==='drop'?id||null:dir(id).parent
  const op={type:folder?'move':'file',id:drag.id,title:drag.title,parent,
    relative:side==='drop'?null:id,after:side==='after'}
  if(e.type==='drop'){stop();return write(op,true)}
  if(hover!==row){
    clearDrag()
    hover=row
    if(id&&!dir(id).open&&side==='drop')hoverTime=setTimeout(()=>{
      // Insert children without replacing the node that originated the drag.
      if(!drag||!row.isConnected||dir(id).open||row.dataset.preview)return
      row.insertAdjacentHTML('afterend',rows(id,path(dir(id)).split(' / ').length))
      row.querySelector('.chev path').setAttribute('d',paths.down)
      row.querySelector('.main').setAttribute('aria-expanded','true')
      row.dataset.preview='true'
    },500)
  }
  row.classList.remove('before','after','drop')
  row.classList.add(side)
  for(let p=host.parentElement;p;p=p.parentElement){
    if(p.scrollHeight<=p.clientHeight||!/(auto|scroll)/.test(getComputedStyle(p).overflowY))continue
    const box=p.getBoundingClientRect()
    if(e.clientY<box.top+30)p.scrollTop-=8
    if(e.clientY>box.bottom-30)p.scrollTop+=8
    break
  }
}
tree.ondragleave=e=>{if(!tree.contains(e.relatedTarget))clearDrag()}
document.addEventListener('pointerdown',e=>{
  if(e.target!==host)close()
  if(e.target.closest?.('a[href]')){pending=null;once=undefined;switching=null}
},true)
function arm(){
  if(!state||!ordinary()||!editor()||!sameIdentity())return
  const parent=once??state.def
  pending=parent?{parent,until:Date.now()+90000,old:new Set(links.keys())}:null
}
document.addEventListener('click',e=>{
  if(e.target.closest?.('[data-testid="send-button"],#composer-submit-button,button[type="submit"]:not([disabled])')&&
    !e.target.closest('[data-testid="stop-button"]'))arm()
  if(e.target.closest?.('a[href]')&&!switching){pending=null;once=undefined;render()}
},true)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){close();stop()}
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&editor()?.contains(e.target))arm()
  if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==='o'){pending=null;once=undefined;render()}
},true)
window.addEventListener('popstate',()=>{pending=null;once=undefined})
const profileSelector='[data-testid="accounts-profile-button"],[data-testid="profile-button"],button[aria-label="Open profile menu"],button[aria-label="打开个人资料菜单"]'
function automaticIdentity(){
  const profile=document.querySelector(profileSelector)
  if(!profile)return ''
  const img=profile.querySelector('img')
  const user=profile.dataset.userId||profile.dataset.accountId||profile.querySelector('[data-user-id]')?.dataset.userId||
    (img?.src?.startsWith('https:')?img.src.split('?')[0]:'')
  const workspace=document.querySelector('[data-testid="workspace-switcher"],[data-workspace-id]')
  if(!user||/\/(default|placeholder)([-_]?avatar)?[.]/i.test(user))return ''
  return JSON.stringify([user,workspace?.dataset.workspaceId||workspace?.innerText?.trim()||profile.innerText.trim()])
}
// Never silently mix unidentified users in one shared bucket.
function contextLabel(){
  const profile=document.querySelector(profileSelector)
  const workspace=document.querySelector('[data-testid="workspace-switcher"],[data-workspace-id]')
  return JSON.stringify([profile?.innerText,workspace?.dataset.workspaceId,workspace?.innerText])
}
function fingerprint(){
  const token=automaticIdentity()
  if(manual && (contextLabel()!==manualContext || token))manual=null
  return token||manual||''
}
function unlock(){
  const name=prompt('网页未提供稳定账号标识。请输入本机分区名称（每个账号及工作区使用不同名称）。刷新后需再次输入相同名称。分区名不是密码。')
  if(!name?.trim())return
  manualContext=contextLabel()
  manual='manual:'+name.trim()
  scan()
}
function sameIdentity(){return identity&&identity===fingerprint()}
function titleOf(a){
  return (a.querySelector('[dir="auto"],.truncate')?.textContent||a.textContent||'新聊天').trim().slice(0,500)
}
function clear(){
  host.remove()
  document.querySelectorAll('.cg-file').forEach(b=>b.remove())
  tree.replaceChildren()
  state=key=pending=lastPath=switching=null
  links.clear()
  once=undefined
  close()
  toast.hidden=true
  stop()
}
async function load(token){
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))
  if(identity!==token)return
  key='folders:'+Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
  await write()
  scan()
}
function decorate(a,id){
  if(a.querySelector('.cg-file'))return
  const b=document.createElement('button')
  b.className='cg-file'
  b.type='button'
  b.title='移至会话夹'
  b.setAttribute('aria-label',b.title)
  b.innerHTML=i('move').replace('<svg','<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"')
  b.onclick=e=>{
    e.preventDefault()
    e.stopPropagation()
    if(sameIdentity())choose({kind:'chat',id:folders.chatID(a.pathname),title:titleOf(a)})
  }
  a.append(b)
}
function findSidebar(){
  const visible=el=>el.getClientRects().length&&el.getBoundingClientRect().width>140
  const roots=Array.from(document.querySelectorAll(
    '#stage-slideover-sidebar, #sidebar, [data-testid="sidebar"], [data-testid="history-sidebar"], aside, nav, [role="navigation"], #history'))
    .filter(el=>visible(el)&&!el.closest('main,article'))
  return roots.find(el=>el.querySelector('a[href^="/c/"]'))||
    roots.find(el=>el.matches('#stage-slideover-sidebar,#sidebar,#history,[data-testid="sidebar"],[data-testid="history-sidebar"]')||
      el.querySelector('a[href="/"],[data-testid="create-new-chat-button"]'))||
    roots.find(el=>el.matches('aside,nav[aria-label*="Chat"],nav[aria-label*="聊天"]'))
}
function place(){
  if(floating){
    if(!panel.isConnected)document.body.append(panel)
    if(host.parentElement!==panel)panel.append(host)
    return
  }
  if(!nav){host.remove();return}
  const first=links.values().next().value
  const heading=Array.from(nav.querySelectorAll('h2,h3,[role="heading"],[data-testid="history-title"]'))
    .find(h=>/^(最近对话|最近聊天|你的聊天|聊天记录|最近|Recents|Your chats|Chats)$/i.test(h.textContent.trim()))
  const anchor=heading?.closest('button,[role="button"]')||heading||
    first?.closest('ol,ul')||first?.closest('li')||first?.closest('[data-testid^="history-item"]')||first
  if(anchor&&nav.contains(anchor)&&anchor!==nav){
    if(host.nextElementSibling!==anchor)anchor.before(host)
  }else if(!nav.contains(host)){
    const target=nav.querySelector('nav,[role="navigation"]')||nav
    target.prepend(host)
  }
}
function scan(){
  const token=fingerprint()
  if(token!==identity){
    clear()
    identity=token
    if(token)load(token)
  }
  nav=findSidebar()
  links=new Map()
  for(const a of nav?.querySelectorAll('a[href]')||[]){
    const id=folders.chatID(a.pathname)
    if(!id||a.origin!==location.origin)continue
    links.set(id,a)
    if(state)decorate(a,id)
  }
  place()
  $('#demo').classList.toggle('dark',document.documentElement.classList.contains('dark')||getComputedStyle(document.documentElement).colorScheme==='dark')
  if(!state){
    if(!token)tree.innerHTML='<div class="cap">会话夹</div>'+btn('unlock','folder','选择本地分区','choice')
    else tree.textContent='正在加载会话夹…'
    return
  }
  const current=location.pathname+location.search
  if(current!==lastPath){
    if(ordinary()){switching=null;pending=null}
    else if(!switching){once=undefined}
    lastPath=current
    const id=folders.chatID(location.pathname)
    if(id&&state.chats.some(c=>c.id===id))write({type:'visit',id})
    if(!id&&!ordinary())pending=null
    render()
  }
  if(switching&&Date.now()>switching){switching=null;once=undefined;render()}
  if(pending){
    const id=folders.chatID(location.pathname)
    if(Date.now()>pending.until||pending.old.has(id)||location.search.includes('temporary-chat'))pending=null
    else if(id&&links.has(id)){
      const op=folders.candidate(pending,location.pathname,new Map([[id,titleOf(links.get(id))]]),Date.now())
      pending=null
      if(op)write(op)
    }
  }
  const values=Object.create(null)
  for(const c of state.chats){
    const a=links.get(c.id)
    if(a&&titleOf(a)&&titleOf(a)!==c.title)values[c.id]=titleOf(a)
  }
  if(Object.keys(values).length)write({type:'titles',values})
}
let scheduled
function schedule(){
  if(!scheduled)scheduled=setTimeout(()=>{scheduled=null;scan()},120)
}
const observer=new MutationObserver(schedule)
observer.observe(document.body,{subtree:true,childList:true,characterData:true})
const poll=setInterval(()=>{
  if(!chrome.runtime?.id){panel.remove();observer.disconnect();clearInterval(poll);clear();return}
  if(location.pathname+location.search!==lastPath||!host.isConnected||identity!==fingerprint()||(!floating&&!host.getClientRects().length))schedule()
},1000)
scan()
})()
