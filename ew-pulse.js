;(()=>{
  const id=document.currentScript?.dataset.site
  if(!id||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
  function send(event){
    fetch('https://everydayworks.app/ew-pulse',{method:'POST',mode:'cors',credentials:'omit',
      referrerPolicy:'no-referrer',keepalive:true,body:id+':'+event}).catch(()=>{})
  }
  if(navigator.webdriver){
    if(!['studio','rrrip','cup','support','meet'].includes(id))send('auto')
    return
  }
  send('view')
  let reported=false
  function failed(kind){if(!reported){reported=true;send(kind)}}
  window.addEventListener('error',e=>{
    const tag=e.target?.tagName
    failed(tag==='SCRIPT'?'js':tag==='LINK'&&e.target.rel==='stylesheet'?'style':tag==='IMG'?'image':tag?'resource':'error')
  },true)
  window.addEventListener('unhandledrejection',()=>failed('promise'))
})()
