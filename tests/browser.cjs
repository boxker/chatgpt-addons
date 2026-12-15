// An isolated fixture. No requests to the real service.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path').resolve('extension')
async function main(){
 const ctx=await chromium.launchPersistentContext('',{headless:false,args:[
  '--disable-extensions-except='+path,'--load-extension='+path]})
 try{
  await ctx.route('**/*',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:`
  <style>
   *{box-sizing:border-box}
   body{margin:0;font:14px system-ui}
   #app{width:100%;display:flex;height:100vh}
   aside{width:280px;flex:none;background:#fafafa}
   main{flex:1;min-width:0}
   nav{padding:10px}
   nav a{color:#111;display:flex;align-items:center;white-space:nowrap;height:36px;text-decoration:none}
   nav h2{font-size:13px;color:#777}
   .pin{height:36px;overflow:hidden}
   #prompt-textarea{display:block;width:90%;margin:10% auto}
   button,input{font:inherit}
  </style>
  <div id="app"><aside><nav><a href="/">新聊天</a><h2>置顶</h2>
  <div class="pin"><a href="/c/pinned1">总设计方案</a></div>
  <div class="pin"><a href="/c/pinned2">整理行程表</a></div>
  <h2>最近</h2>
  <a style="display:block" href="/c/old">旧聊天</a></nav></aside><main>
  <button data-testid="accounts-profile-button" data-user-id="user">Personal</button>
  <textarea id="prompt-textarea"></textarea>
  <button data-testid="send-button" onclick="history.pushState({},'', '/c/new');document.querySelector('nav').insertAdjacentHTML('beforeend','<a href=/c/new>新会话</a>')">发送</button></main></div>`}))
  const p=await ctx.newPage()
  p.setDefaultTimeout(6000)
  await p.setViewportSize({width:2048,height:1170})
  await p.goto('https://chatgpt.com/')
  const host=p.locator('#cg-folders')
  await host.waitFor()
  const worker=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker')
  const data=()=>worker.evaluate(async()=>Object.values(await chrome.storage.local.get(null))[0])
  async function wait(fn){
    for(let n=0;n<60;n++){
      if(fn(await data()))return
      await new Promise(r=>setTimeout(r,100))
    }
    throw Error('State check failed: '+fn)
  }
  const cdp=await ctx.newCDPSession(p)
  // Inspect the real rendered boxes, including the extension's closed shadow root.
  async function rect(selector,attribute='aria-label',parent){
    const {root}=await cdp.send('DOM.getDocument',{depth:-1,pierce:true})
    function find(node,key,val){
      const attrs=node.attributes||[]
      for(let i=0;i<attrs.length;i+=2)if(attrs[i]===key&&attrs[i+1]===val)return node
      for(const n of [...node.children||[],...node.shadowRoots||[]]){
        const match=find(n,key,val)
        if(match)return match
      }
    }
    const app=find(root,'id','cg-folders')
    const node=app&&find(parent?find(app,'data-dir',parent)||{}:app,attribute,selector)
    if(!node)return null
    const {model}=await cdp.send('DOM.getBoxModel',{nodeId:node.nodeId}).catch(()=>({}))
    if(!model)return null
    const [x,y,,,right,bottom]=model.border
    return {x,y,right,bottom,cx:(x+right)/2,cy:(y+bottom)/2}
  }
  async function box(...args){
    for(let n=0;n<45;n++){
      const r=await rect(...args)
      if(r)return r
      await p.waitForTimeout(80)
    }
    throw Error('Missing control '+args.join('/'))
  }
  async function point(...args){
    const r=await box(...args)
    return [r.cx,r.cy]
  }
  const click=async (...args)=>p.mouse.click(...await point(...args))
  const layout=mode=>p.locator('#cg-folders[data-layout="'+mode+'"]').waitFor()
  async function checkDock(){
    await layout('dock')
    const width=p.viewportSize().width
    const right=await host.boundingBox()
    const main=await p.locator('main').boundingBox()
    assert.equal(right.x+right.width,width)
    assert.equal(right.y,0)
    assert.equal(right.height,p.viewportSize().height)
    assert.ok(right.width>=260&&right.width<=300)
    assert.ok(Math.abs(main.x+main.width-right.x)<1)
    assert.equal(await p.locator('aside #cg-folders,aside .cg-file').count(),0)
    const pins=await p.locator('.pin a').evaluateAll(as=>as.map(a=>[a.offsetTop,a.offsetHeight,a.childElementCount]))
    assert.equal(pins[1][0]-pins[0][0],36)
    assert.ok(pins.every(([,h,n])=>h===36&&n===0))
  }
  await checkDock()
  const add=await box('新建会话夹'), more=await box('备份与恢复'), hide=await box('收起会话夹')
  assert.equal(add.cy,more.cy)
  assert.equal(more.cy,hide.cy)
  assert.ok(add.right<=more.x&&more.right<=hide.x)
  await click('收起会话夹')
  await layout('closed')
  assert.equal((await p.locator('#app').boundingBox()).width,2048)
  await click('展开会话夹')
  await checkDock()
  console.log('Wide pinned-list layout, header controls and collapse OK')
  const names=['Inbox','Work','Local','Private']
  p.on('dialog',d=>d.accept(d.type()==='prompt'?names.shift():undefined))
  await click('新建第一个会话夹')
  await wait(s=>s?.def)
  await p.getByText('发送').click()
  await wait(s=>s?.chats[0]?.id==='new')
  assert.equal((await data()).chats[0].title,'新会话')
  const a=await p.locator('a[href="/c/old"]').boundingBox()
  await p.mouse.move(a.x+3,a.y+5)
  await p.mouse.down()
  const [x,y]=await point('Inbox','title')
  await p.mouse.move(x,y,{steps:15})
  await p.mouse.move(x+1,y)
  await p.mouse.up()
  await wait(s=>s?.chats.length===2)
  await p.reload()
  await host.waitFor()
  assert.equal(await host.count(),1)
  assert.equal((await data()).chats.length,2)
  await click('新建会话夹')
  await wait(s=>s?.dirs.length===2)
  const work=(await data()).dirs[1].id
  const goHome=async()=>{
    await p.evaluate(()=>{history.pushState({},'', '/');document.querySelector('textarea').focus()})
    await p.waitForTimeout(1200)
  }
  const send=async id=>{
    await p.evaluate(id=>{
      document.querySelector('[data-testid=send-button]').onclick=()=>{
        history.pushState({},'', '/c/'+id)
        const link=document.createElement('a')
        link.href='/c/'+id
        link.textContent=id
        document.querySelector('nav').append(link)
      }
    },id)
    await p.getByText('发送').click()
    await wait(s=>s?.chats.some(c=>c.id===id))
  }
  await goHome()
  const [wx,wy]=await point('Work','title')
  await p.mouse.move(wx,wy)
  await click('在此新建聊天','aria-label',work)
  await send('once')
  assert.equal((await data()).chats[0].parent,work)
  await goHome()
  await send('normal')
  assert.equal((await data()).chats[0].parent,(await data()).def)
  await p.setViewportSize({width:1280,height:800})
  await checkDock()
  await p.evaluate(()=>document.documentElement.classList.add('dark'))
  await p.waitForTimeout(300)
  assert.ok(await rect('ui','id'))
  await click('文件夹操作','aria-label',work)
  const menu=await box('menu','id')
  assert.ok(menu.right<1280&&menu.bottom<=800&&menu.x>=0)
  await p.keyboard.press('Escape')
  await p.setViewportSize({width:860,height:700})
  await layout('closed')
  await click('展开会话夹')
  await layout('drawer')
  const drawer=await host.boundingBox()
  assert.equal(drawer.x+drawer.width,860)
  assert.equal((await p.locator('#app').boundingBox()).width,860)
  await p.keyboard.press('Escape')
  await layout('closed')
  await p.setViewportSize({width:1440,height:800})
  await checkDock()
  console.log('Medium and narrow layouts, context menu and Escape OK')
  await p.evaluate(()=>{document.querySelector('[data-user-id]').dataset.userId='other'})
  await p.waitForTimeout(1500)
  assert.equal(await host.count(),1)
  await point('新建第一个会话夹')
  // Initials-only profile, different sidebar layout, no nav tag.
  await p.evaluate(()=>{
    document.querySelector('[data-user-id]').remove()
    document.querySelector('aside').outerHTML='<div id="stage-slideover-sidebar"><a href="/c/old">聊天</a></div>'
  })
  await p.locator('body > #cg-folders').waitFor()
  assert.equal(await p.locator('#stage-slideover-sidebar #cg-folders').count(),0)
  await click('选择本地分区')
  await p.waitForTimeout(350)
  await click('新建第一个会话夹')
  await p.waitForTimeout(350)
  await point('Private','title')
  await click('退出本地分区')
  await point('选择本地分区')
  await p.evaluate(()=>document.querySelector('#stage-slideover-sidebar').remove())
  await p.waitForTimeout(300)
  await checkDockAfterRemoval()
  async function checkDockAfterRemoval(){
    assert.equal(await p.locator('body > #cg-folders').count(),1)
    await layout('dock')
    await click('收起会话夹')
    await layout('closed')
  }
  const result=await worker.evaluate(async()=>{
    const [t]=await chrome.tabs.query({active:true,currentWindow:true})
    return chrome.tabs.sendMessage(t.id,{foldersUI:'open'})
  })
  assert.ok(result.message)
  await layout('dock')
  await point('选择本地分区')
  console.log('Fallback profile, non-nav sidebar, manual partition and toolbar panel OK')
  console.log('One-shot, default reset, account isolation OK')
  console.log('MV3 load, create, first send, drag, persistence OK')
 }finally{await ctx.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
