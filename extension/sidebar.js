(()=>{
const paths={folders:'M2 9h7l2 2h11v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM5 6V4h6l2 2h7v2',folder:'M2.5 6q0-2 2-2h5l2.5 3h7.5q2 0 2 2v9q0 2-2 2h-15q-2 0-2-2Z',pen:'M12 4H6Q3 4 3 7v11q0 3 3 3h11q3 0 3-3v-6M10 14l1-4 8-8 3 3-8 8Z',panel:'M5 3h14q3 0 3 3v12q0 3-3 3H5q-3 0-3-3V6q0-3 3-3M9 3v18',plus:'M5 12h14M12 5v14',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',more:'M5 12h.1M12 12h.1M19 12h.1',up:'M12 20V4M5 11l7-7 7 7',move:'M3 18V6q0-2 2-2h5l2 3h7q2 0 2 2v9q0 2-2 2h-5M2 14h11m-4-4 4 4-4 4',moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6 6 18',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',chat:'M3 6q0-3 3-3h12q3 0 3 3v9q0 3-3 3H9l-6 4Z',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z',top:'M3 5h18M12 21V9M7 14l5-5 5 5'}
const i=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" '+(k==='more'?'style="stroke-width:3"':'')+'><path d="'+paths[k]+'"/></svg>'
const css=`
  :host {
    all:initial;
    display:block;
    position:fixed;
    z-index:1000;
    inset:0 0 0 auto;
    width:clamp(260px,20vw,300px);
    direction:ltr;
    text-align:left;
    font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  }
  :host([data-layout="drawer"]){width:min(290px,92vw)}
  :host([data-layout="closed"]){inset:72px 0 auto auto;width:38px;height:38px}
  *{box-sizing:border-box}
  [hidden]{display:none!important}
  #ui{
    --paper:#fff;--side:#f9f9f9;--ink:#191919;--sub:#656565;--hover:#eee;--sel:#e7e7e7;
    --edge:#e3e3e3;--green:#176648;--drop:#def2e9;
    --lift:0 5px 22px #0002;
    color-scheme:light;color:var(--ink);height:100%;
  }
  #ui.dark{
    --paper:#242424;--side:#171717;--ink:#eee;--sub:#b4b4b4;--hover:#2a2a2a;--sel:#343434;
    --edge:#393939;--green:#b1e4ca;--drop:#234438;
    --lift:0 6px 26px #0005;color-scheme:dark;
  }
  button,input{font:inherit;color:inherit;min-width:0}
  button{
    display:inline-flex;align-items:center;justify-content:center;gap:8px;
    cursor:pointer;border:0;background:none;border-radius:9px;padding:7px 10px;
  }
  button:hover{background:var(--hover)}
  button:disabled{opacity:.38;cursor:default}
  button:focus-visible,input:focus-visible{outline:2px solid var(--green);outline-offset:-2px}
  button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  svg{display:block;width:18px;height:18px;flex:none;stroke:currentColor;stroke-width:1.7;
    stroke-linecap:round;stroke-linejoin:round;fill:none}
  .ic{width:30px;height:30px;padding:0;flex:none}
  #launch{
    width:38px;height:38px;border:1px solid var(--edge);border-right:0;
    border-radius:11px 0 0 11px;background:var(--paper);box-shadow:0 2px 9px #0001;
  }
  #launch:hover,#quick:hover{background:var(--sel)}
  #tree{
    height:100%;overflow:auto;overflow-wrap:anywhere;scrollbar-width:thin;overscroll-behavior:contain;
    scrollbar-color:var(--edge) transparent;background:var(--side);border-left:1px solid var(--edge);
    padding:0 9px 16px;
  }
  :host([data-layout="drawer"]) #tree{box-shadow:var(--lift)}
  .cap,.line,.row{display:flex;align-items:center;gap:3px;min-width:0}
  .cap{
    position:sticky;top:0;z-index:2;min-height:56px;background:var(--side);
    padding:8px 0 8px 9px;margin-bottom:4px;
  }
  .cap .ic{color:var(--sub)}
  .cap .ic:hover{color:var(--ink)}
  .cap .ic:last-child svg{transform:scaleX(-1)}
  .cap strong{font-size:16px;font-weight:600;white-space:nowrap}
  .grow{flex:1;min-width:0}
  .row{height:36px;position:relative;border-radius:9px;padding-right:5px}
  .row:hover,.row:focus-within{background:var(--hover)}
  .row.current{background:var(--sel)}
  .row .main{
    flex:1;min-width:0;justify-content:flex-start;padding:6px 0;gap:9px;
    height:100%;background:none;text-align:left;
  }
  .row small{
    color:var(--sub);font-size:11px;line-height:18px;white-space:nowrap;flex:none;
    padding:0 5px;border:1px solid var(--edge);border-radius:5px;margin-right:3px;
  }
  .row .chev{width:12px;height:12px;margin-right:-4px;color:var(--sub);stroke-width:2}
  .row .op{position:absolute;opacity:0;pointer-events:none;right:4px}
  .row .add{right:34px}
  .row .op svg{width:16px;height:16px}
  .row:is(:hover,:focus-within) .op{opacity:1;pointer-events:auto}
  .row:is(:hover,:focus-within) .main{padding-right:30px}
  .folder:is(:hover,:focus-within) .main{padding-right:60px}
  .row:is(:hover,:focus-within) small{display:none}
  .row .ic:hover{background:var(--edge)}
  .row.drop,.cap.drop{color:var(--green);background:var(--drop)}
  .row.before:before,.row.after:after{content:"";position:absolute;left:8px;right:8px;height:2px;background:var(--green)}
  .row.before:before{top:0}.row.after:after{bottom:0}
  .choice,#menu button{width:100%;justify-content:flex-start;text-align:left;gap:10px;padding:8px 10px}
  .choice svg,#menu svg{width:17px;height:17px}
  .choice[data-act="route"]{color:var(--sub);font-size:13px;margin-bottom:7px}
  .choice[data-act="lock"]{margin-top:16px;color:var(--sub);font-size:13px}
  .empty{padding:10px 8px;color:var(--sub);font-size:13px;line-height:1.65;margin:0}
  #quick{position:fixed;width:27px;height:27px;background:var(--side);border:1px solid var(--edge);border-radius:7px}
  #quick svg{width:16px;height:16px}
  #menu,.box{background:var(--paper);border:1px solid var(--edge);box-shadow:var(--lift);border-radius:15px;overflow:auto}
  #menu{position:fixed;z-index:3;width:min(205px,94vw);max-height:75vh;padding:5px}
  #menu hr{border:0;border-top:1px solid var(--edge);margin:4px}
  .danger{color:light-dark(#b6322b,#ff9186)}
  .shade{position:fixed;inset:0;background:#0004;display:grid;place-items:center;z-index:4}
  .box{width:min(392px,92vw);max-height:88vh;padding:16px}
  .box h3{font-size:16px;font-weight:550;margin:0}
  .box input{margin:12px 0 7px;width:100%;background:none;border:1px solid var(--edge);padding:9px 12px;border-radius:10px}
  .list{max-height:285px;overflow:auto}
  .list button{overflow-wrap:anywhere}
  #toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:92vw;width:max-content;
    background:var(--ink);color:var(--paper);border-radius:14px;padding:10px 16px;box-shadow:var(--lift);z-index:5;overflow-wrap:anywhere}
  #toast button{text-decoration:underline;padding:1px 6px;background:none}
`
const host=document.createElement('div')
host.id='cg-folders'
const root=host.attachShadow({mode:'closed'})
const sheet=new CSSStyleSheet()
sheet.replaceSync(css)
root.adoptedStyleSheets=[sheet]
root.innerHTML='<div id="ui">'+
  '<button id="launch" class="ic" data-act="expand" title="展开会话夹" aria-label="展开会话夹" hidden>'+i('folder')+'</button>'+
  '<section id="tree" aria-label="会话夹"></section>'+
  '<button id="quick" class="ic" title="移至会话夹" aria-label="移至会话夹" hidden>'+i('move')+'</button>'+
  '<div id="menu" hidden></div><div class="shade" hidden></div><div id="toast" role="status" hidden></div></div>'
const $=q=>root.querySelector(q), tree=$('#tree'), menu=$('#menu'), modal=$('.shade'), toast=$('#toast')
const compact=matchMedia('(max-width: 1179px)')
let collapsed=false, drawer=false, manual=null, manualContext=''
function layout(){
  const mode=compact.matches?(drawer?'drawer':'closed'):(collapsed?'closed':'dock')
  if(host.dataset.layout!==mode)host.dataset.layout=mode
  tree.hidden=mode==='closed'
  $('#launch').hidden=!tree.hidden
  if(host.parentNode!==document.body)document.body.append(host)
}
function setOpen(open){
  close()
  if(compact.matches)drawer=open
  else collapsed=!open
  layout()
}
compact.addEventListener('change',()=>{
  drawer=false
  close()
  layout()
})
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(!msg?.foldersUI)return
  if(msg.foldersUI==='open')setOpen(true)
  reply({message:!identity?'未识别账号。请在右侧会话夹选择本地分区。':
    !state?'数据未载入，请刷新 ChatGPT 页面。':
    tree.hidden?'右侧会话夹已收起。':'已连接，右侧会话夹已展开。'})
})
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
function header(ready){
  return '<div class="cap" data-root><strong class="grow">会话夹</strong>'+
    (ready?btn('create','plus','新建会话夹','ic')+btn('settings','more','备份与恢复','ic'):'')+
    btn('collapse','panel','收起会话夹','ic')+'</div>'
}
function render(){
  if(!state){
    tree.innerHTML=header(false)+(identity?'<p class="empty">正在加载会话夹…</p>':
      btn('unlock','folder','选择本地分区','choice')+
      '<p class="empty">无法自动识别账号。选择本地分区后，即可创建文件夹或整理聊天。</p>')
    return
  }
  const target=dir(once??state.def)
  tree.innerHTML=header(true)+
    (ordinary()&&state.dirs.length?btn('route','folder','本次 · '+(target?target.name:'不归类'),'choice'):'')+
    (state.dirs.length?rows(null,0):btn('create','plus','新建第一个会话夹','choice')+
      '<p class="empty">从左侧拖入聊天，或设置默认会话夹自动整理新聊天。</p>')+
    (manual?btn('lock','x','退出本地分区','choice'):'')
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
  menu.style.left=Math.max(4,Math.min(r.left-menu.offsetWidth-4,innerWidth-menu.offsetWidth-8))+'px'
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
  if(compact.matches)setOpen(false)
  editor()?.focus()
}
root.addEventListener('click',e=>{
  if(e.target===modal)return close()
  const b=e.target.closest('[data-act]')
  if(b?.dataset.act==='expand')return setOpen(true)
  if(b?.dataset.act==='collapse')return setOpen(false)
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
    case 'toggle':return write({type:a,id})
    case 'default':return write({type:a,id:state.def===id?null:id})
    case 'move':return choose({kind:'dir',id})
    case 'route':return choose({kind:'route'})
    case 'file':return choose({kind:'chat',id:chat})
    case 'new':return start(id)
    case 'open':{
      if(compact.matches)setOpen(false)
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
  hideQuick()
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
  const box=tree.getBoundingClientRect()
  if(e.clientY<box.top+68)tree.scrollTop-=10
  else if(e.clientY>box.bottom-36)tree.scrollTop+=10
}
$('#launch').ondragover=e=>{
  if(!drag)return
  e.preventDefault()
  setOpen(true)
}
tree.ondragleave=e=>{if(!tree.contains(e.relatedTarget))clearDrag()}
document.addEventListener('pointerdown',e=>{
  if(e.target!==host){
    if(drawer&&modal.hidden&&menu.hidden)setOpen(false)
    else close()
  }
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
  if(e.key==='Escape'){
    if(drawer&&modal.hidden&&menu.hidden&&!drag)setOpen(false)
    else close()
    stop()
  }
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
  hideQuick()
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
// Keep the original links intact. Render a single hover shortcut in our shadow
// tree rather than placing a button inside ChatGPT's pinned/recent rows.
const quick=$('#quick')
let hovered
function hideQuick(){
  quick.hidden=true
  hovered=null
}
function showQuick(e){
  if(e.target===host)return
  hideQuick()
  if(!state||drag||!nav||!menu.hidden||!modal.hidden)return
  const a=e.target.closest?.('a[href]')
  if(!a||!nav.contains(a)||a.origin!==location.origin||!folders.chatID(a.pathname))return
  const r=a.getBoundingClientRect()
  if(r.width<115||r.height<27)return
  hovered=a
  quick.style.left=(r.right-65)+'px'
  quick.style.top=(r.top+(r.height-27)/2)+'px'
  quick.hidden=false
}
document.addEventListener('pointerover',showQuick,true)
document.addEventListener('focusin',showQuick,true)
document.addEventListener('scroll',hideQuick,true)
window.addEventListener('resize',hideQuick)
root.addEventListener('pointerover',e=>{
  if(!quick.contains(e.target))hideQuick()
})
quick.onclick=()=>{
  const a=hovered
  hideQuick()
  if(!a?.isConnected||!sameIdentity())return
  const id=folders.chatID(a.pathname)
  if(id)choose({kind:'chat',id,title:titleOf(a)})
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
function syncTheme(){
  $('#ui').classList.toggle('dark',document.documentElement.classList.contains('dark')||
    getComputedStyle(document.documentElement).colorScheme==='dark')
}
function scan(){
  const token=fingerprint()
  if(token!==identity){
    clear()
    identity=token
    render()
    if(token)load(token)
  }
  nav=findSidebar()
  links=new Map()
  for(const a of nav?.querySelectorAll('a[href]')||[]){
    const id=folders.chatID(a.pathname)
    if(!id||a.origin!==location.origin)continue
    links.set(id,a)
  }
  layout()
  syncTheme()
  if(hovered&&!hovered.isConnected)hideQuick()
  if(!state)return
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
  if(!chrome.runtime?.id)return
  if(!scheduled)scheduled=setTimeout(()=>{scheduled=null;scan()},120)
}
const observer=new MutationObserver(schedule)
observer.observe(document.documentElement,{attributes:true,attributeFilter:['class','style','data-theme']})
observer.observe(document.body,{subtree:true,childList:true,characterData:true})
const poll=setInterval(()=>{
  if(!chrome.runtime?.id){observer.disconnect();clearTimeout(scheduled);clearInterval(poll);clear();host.remove();return}
  if((state&&location.pathname+location.search!==lastPath)||!host.isConnected||identity!==fingerprint())schedule()
},1000)
scan()
})()
