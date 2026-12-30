(()=>{
const frame=document.getElementById('demo-frame'),status=document.getElementById('demo-status'),box=document.getElementById('framebox'),label=document.getElementById('preview-label'),buttons=[...document.querySelectorAll('[data-mode]')],reset=document.getElementById('demo-reset'),wrap=document.getElementById('frame-scale');
let mode=matchMedia('(max-width:700px)').matches?'mobile':'pc',loaded={};
function fit(){
  const avail=box.clientWidth-32; // framebox padding 16*2
  if(mode==='pc'){
    const W=900,H=640,scale=Math.min(1,avail/W);
    frame.style.width=W+'px';frame.style.height=H+'px';
    frame.style.transform='scale('+scale+')';
    wrap.style.width=(W*scale)+'px';wrap.style.height=(H*scale)+'px';
  }else{
    const W=Math.min(420,avail),H=640;
    frame.style.width=W+'px';frame.style.height=H+'px';
    frame.style.transform='none';
    wrap.style.width=W+'px';wrap.style.height=H+'px';
  }
}
function select(m,load=true){
  mode=m;
  buttons.forEach(b=>{b.classList.toggle('active',b.dataset.mode===m);b.setAttribute('aria-pressed',String(b.dataset.mode===m))});
  box.classList.toggle('phone',m==='mobile');
  label.textContent=m==='pc'?'Looma PC版 v'+LOOMAVERSION.pc:LOOMAVERSION.mobileEdition+'｜v'+LOOMAVERSION.mobile;
  fit();
  if(!load){status.textContent='プレビューを選ぶと読み込みます。入力内容は保存されません。';return}
  if(m==='pc'){frame.removeAttribute('src');loaded.pc=true;loadDemo()}
  else{loaded.mobile=true;loadMobileDemo(frame,status)}
}
buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.mode,true)));
reset.addEventListener('click',()=>{loaded[mode]=false;frame.srcdoc='';select(mode,true)});
addEventListener('resize',fit);
select(mode,true);
window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow)return;
  if(e.data==='demo-ready'||e.data==='mobile-demo-ready')status.textContent='';
  if(e.data==='demo-error'||e.data==='mobile-demo-error')status.textContent='プレビューを準備できませんでした。';
});
})();
