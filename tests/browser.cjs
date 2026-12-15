// An isolated fixture. No requests to the real service.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path').resolve('extension')
async function main(){
 const ctx=await chromium.launchPersistentContext('',{headless:false,args:[
  '--disable-extensions-except='+path,'--load-extension='+path]})
 try{
  await ctx.route('**/*',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:`
  <aside style="width:280px"><nav><a href="/">新聊天</a><h2>最近对话</h2>
  <a style="display:block" href="/c/old">旧聊天</a></nav></aside>
  <button data-testid="accounts-profile-button" data-user-id="user">Personal</button>
  <textarea id="prompt-textarea"></textarea>
  <button data-testid="send-button" onclick="history.pushState({},'', '/c/new');document.querySelector('nav').insertAdjacentHTML('beforeend','<a href=/c/new>新会话</a>')">发送</button>`}))
  const p=await ctx.newPage()
  p.setDefaultTimeout(6000)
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
  const point=async selector=>{
    const cdp=await ctx.newCDPSession(p)
    const {root}=await cdp.send('DOM.getDocument',{depth:-1,pierce:true})
    function find(node){
      if(node.nodeName==='BUTTON'&&node.attributes?.includes(selector))return node.nodeId
      for(const n of [...node.children||[],...node.shadowRoots||[]]){
        const match=find(n)
        if(match)return match
      }
    }
    const nodeId=find(root)
    assert.ok(nodeId,selector)
    const {model}=await cdp.send('DOM.getBoxModel',{nodeId})
    await cdp.detach()
    return [(model.border[0]+model.border[4])/2,(model.border[1]+model.border[5])/2]
  }
  const click=async s=>p.mouse.click(...await point(s))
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
  const [x,y]=await point('Inbox')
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
  const [wx,wy]=await point('Work')
  await p.mouse.move(wx,wy)
  await p.mouse.click((await host.boundingBox()).x+280-6-36-14,wy)
  await send('once')
  assert.equal((await data()).chats[0].parent,work)
  await goHome()
  await send('normal')
  assert.equal((await data()).chats[0].parent,(await data()).def)
  await p.evaluate(()=>{document.querySelector('[data-user-id]').dataset.userId='other'})
  await p.waitForTimeout(1500)
  assert.equal(await host.count(),1)
  await point('新建第一个会话夹')
  // Initials-only profile, different sidebar layout, no nav tag.
  await p.evaluate(()=>{
    document.querySelector('[data-user-id]').remove()
    document.querySelector('aside').outerHTML='<div id="stage-slideover-sidebar"><a href="/c/old">聊天</a></div>'
  })
  await p.locator('#stage-slideover-sidebar #cg-folders').waitFor()
  await click('选择本地分区')
  await p.waitForTimeout(350)
  await click('新建第一个会话夹')
  await p.waitForTimeout(350)
  await point('Private')
  await click('退出本地分区')
  await point('选择本地分区')
  await p.evaluate(()=>document.querySelector('#stage-slideover-sidebar').remove())
  await host.waitFor({state:'detached'})
  const result=await worker.evaluate(async()=>{
    const [t]=await chrome.tabs.query({active:true,currentWindow:true})
    return chrome.tabs.sendMessage(t.id,{foldersUI:'open'})
  })
  assert.ok(result.message)
  await host.waitFor()
  await p.getByText('关闭面板 ×').click()
  await host.waitFor({state:'detached'})
  console.log('Fallback profile, non-nav sidebar, manual partition and toolbar panel OK')
  console.log('One-shot, default reset, account isolation OK')
  console.log('MV3 load, create, first send, drag, persistence OK')
 }finally{await ctx.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
