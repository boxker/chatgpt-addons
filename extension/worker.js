importScripts('model.js')
// Serialize read-modify-write across tabs. A stale manual change must not undo a newer edit.
let queue=Promise.resolve()
async function transact({key,rev,op}) {
  if(!/^folders:[0-9a-f]{64}$/.test(key)) throw Error('无效工作区')
  const state=(await chrome.storage.local.get(key))[key] || folders.empty()
  if(!op) return state
  if(rev!==state.rev && !op.auto && !['visit','titles'].includes(op.type))
    throw Error('数据已更新，请重试')
  const next=folders.apply(state,op)
  if(next!==state) await chrome.storage.local.set({[key]:next})
  return next
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
  if(sender.id!==chrome.runtime.id) return
  queue=queue.then(()=>transact(message)).then(state=>reply({state}),e=>reply({error:e.message}))
  return true
})
