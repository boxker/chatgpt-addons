const folders = (() => {
  const empty = () => ({version:1,rev:0,dirs:[],chats:[],def:null,fold:false})
  const validID = id => typeof id==='string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id)
  function check(ok, message='备份格式错误') {
    if(!ok) throw Error(message)
  }
  function validate(s) {
    check(s.version===1 && Array.isArray(s.dirs) && Array.isArray(s.chats) &&
      typeof s.fold==='boolean' && Number.isSafeInteger(s.rev) && s.rev>=0)
    const map=new Map(), names=new Set(), chats=new Set()
    for(const d of s.dirs) {
      check(validID(d.id)&&!map.has(d.id)&&typeof d.open==='boolean')
      check(typeof d.name==='string' && d.name.trim() && d.name.length<=36,'名称需为 1 到 36 个字符')
      const key=JSON.stringify([d.parent,d.name.trim()])
      check(!names.has(key),'同级已有此名称')
      names.add(key)
      map.set(d.id,d)
    }
    for(const d of s.dirs) {
      let n=0, id=d.id
      while(id!==null) {
        check(map.has(id),'找不到目标目录')
        check(++n<=3,'不能循环嵌套或超过三级')
        id=map.get(id).parent
      }
    }
    check(s.def===null || map.has(s.def),'默认目录不存在')
    for(const c of s.chats) {
      check(validID(c.id)&&!chats.has(c.id)&&map.has(c.parent)&&typeof c.title==='string'&&c.title.length<=500)
      chats.add(c.id)
    }
    return s
  }
  function apply(state,op) {
    let s=structuredClone(state)
    const {type,id,parent=null}=op
    const dir=k=>s.dirs.find(x=>x.id===k)
    const d=dir(id), c=s.chats.find(x=>x.id===id)
    const show=k=>{
      s.fold=false
      for(let i=0;k && i<3;i++) {
        const a=dir(k)
        check(a,'目标目录已删除')
        a.open=true
        k=a.parent
      }
    }
    switch(type) {
      case 'create':
        s.dirs.push({id,parent,name:op.name.trim(),open:true})
        if(op.default) s.def=id
        show(parent)
        break
      case 'rename': d.name=op.name.trim(); break
      case 'default': s.def=id; break
      case 'toggle': d.open=!d.open; break
      case 'fold': s.fold=!s.fold; break
      case 'move': {
        if(op.relative===id) return state
        d.parent=parent
        s.dirs.splice(s.dirs.indexOf(d),1)
        let index=s.dirs.length
        if(op.relative) {
          check(dir(op.relative)?.parent===parent)
          index=s.dirs.indexOf(dir(op.relative))+Number(op.after===true)
        }
        s.dirs.splice(index,0,d)
        show(parent)
        break
      }
      case 'delete':
        s.dirs=s.dirs.filter(x=>x!==d)
        for(const child of s.dirs) if(child.parent===id) child.parent=d.parent
        s.chats=s.chats.filter(x=>x.parent!==id)
        if(s.def===id) s.def=null
        break
      case 'file':
        if(op.auto && c) return state
        s.chats=s.chats.filter(x=>x.id!==id)
        if(parent) {
          show(parent)
          s.chats.unshift({id,parent,title:(op.title||c?.title||'新聊天').slice(0,500)})
        }
        break
      case 'visit':
        if(!c) return state
        s.chats.splice(s.chats.indexOf(c),1)
        s.chats.unshift(c)
        show(c.parent)
        break
      case 'titles':
        for(const row of s.chats) if(Object.hasOwn(op.values,row.id)) row.title=op.values[row.id]
        break
      case 'restore': s=structuredClone(validate(op.data)); break
      default: throw Error('未知操作')
    }
    s.rev=state.rev+1
    return validate(s)
  }
  const chatID=path=>/^\/c\/([\w-]{1,128})\/?$/.exec(path)?.[1]
  function candidate(pending,path,links,now) {
    const id=chatID(path)
    if(!pending||now>pending.until||!id||pending.old.has(id)||!links.has(id)) return null
    return {type:'file',id,title:links.get(id),parent:pending.parent,auto:true}
  }
  return {empty,validate,apply,chatID,candidate}
})()
if(typeof module!=='undefined') module.exports=folders
