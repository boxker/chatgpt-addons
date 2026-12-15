const statusLine=document.querySelector('p')
const button=document.querySelector('button')
async function connect(open=false){
  try{
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true})
    const result=await chrome.tabs.sendMessage(tab.id,{foldersUI:open?'open':'status'})
    if(!result?.message)throw Error()
    statusLine.textContent=result.message
    button.hidden=false
    if(open)window.close()
  }catch{
    button.hidden=true
    statusLine.textContent='当前页面未连接。请打开 chatgpt.com 并刷新网页，确认扩展有权访问此网站。'
  }
}
button.onclick=()=>connect(true)
connect()
