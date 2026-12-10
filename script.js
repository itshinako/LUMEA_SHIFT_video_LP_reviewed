"use strict";
const slides=[...document.querySelectorAll('.hero-slide')], dots=[...document.querySelectorAll('.slide-dot')], toggle=document.querySelector('.slide-toggle');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let current=0, timer=null, paused=motion.matches;
function showSlide(i){current=i;slides.forEach((s,j)=>{s.classList.toggle('is-active',i===j);s.setAttribute('aria-hidden',String(i!==j));});dots.forEach((d,j)=>d.setAttribute('aria-pressed',String(i===j)));}
function schedule(){clearInterval(timer);timer=null;if(!paused&&!document.hidden)timer=setInterval(()=>showSlide((current+1)%slides.length),4000);toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',paused?'自動切替を再開':'自動切替を停止');}
dots.forEach((d,i)=>d.addEventListener('click',()=>{showSlide(i);schedule();}));toggle.addEventListener('click',()=>{paused=!paused;schedule();});document.addEventListener('visibilitychange',schedule);motion.addEventListener?.('change',e=>{paused=e.matches;schedule();});showSlide(0);schedule();
const dialog=document.getElementById('demoDialog');
const title=document.getElementById('dialogTitle');
const description=document.getElementById('dialogText');
const summary=document.getElementById('dialogSummary');
const finish=document.getElementById('finishDemo');
const close=document.getElementById('closeDialog');
let lastTrigger=null; let finished=false;
function openDemo(plan, trigger){
  lastTrigger=trigger; finished=false; finish.textContent='デモを完了する →';
  const isRegister=plan==='会員登録';
  title.textContent=isRegister?'会員登録デモ':`${plan}デモ`;
  description.textContent=isRegister?'LINE・メール登録の体験画面です。':'選択したプランの内容をご確認ください。';
  summary.textContent=isRegister?'登録は行われません。実際のLINE・メールサービスには接続していません。':plan==='定期購入'?'初回 ¥1,980（税込・送料無料）／2回目以降 ¥3,480（税込）＋送料 ¥550／回数縛りなし／次回発送5日前まで解約可能':'通常購入 ¥3,980（税込）／送料 ¥550（仮設定）';
  if(typeof dialog.showModal==='function') dialog.showModal(); else dialog.setAttribute('open','');
}
document.querySelectorAll('.demo-btn').forEach(btn=>btn.addEventListener('click',()=>openDemo(btn.dataset.plan,btn)));
const register=document.getElementById('registerBtn');
register.addEventListener('click',()=>openDemo('会員登録',register));
function closeDemo(){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');lastTrigger?.focus();}}
close.addEventListener('click',closeDemo);
finish.addEventListener('click',()=>{
  if(finished){closeDemo();return;}
  finished=true;title.textContent='デモ体験が完了しました';
  description.textContent='ご覧いただきありがとうございます。実際の注文・登録は発生していません。';
  summary.textContent='LUMEA SHIFT / CREATIVE PORTFOLIO';finish.textContent='閉じる';
});
dialog.addEventListener('close',()=>{finished=false;finish.textContent='デモを完了する →';lastTrigger?.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDemo();});

// Load and play scene videos only when visible.
const sceneVideos=[...document.querySelectorAll('.scene-video')];
function syncVideo(v,visible){if(visible&&!motion.matches&&!document.hidden){if(!v.getAttribute('src'))v.src=v.dataset.src;v.muted=true;v.play().catch(()=>{v.controls=true;});}else v.pause();}
const visibleVideos=new Set();
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)visibleVideos.add(e.target);else visibleVideos.delete(e.target);syncVideo(e.target,e.isIntersecting);});},{threshold:0.2});sceneVideos.forEach(v=>observer.observe(v));}else{sceneVideos.forEach(v=>{v.src=v.dataset.src;v.controls=true;});}
document.addEventListener('visibilitychange',()=>sceneVideos.forEach(v=>syncVideo(v,visibleVideos.has(v))));
motion.addEventListener?.('change',()=>sceneVideos.forEach(v=>{syncVideo(v,visibleVideos.has(v));if(motion.matches){if(!v.getAttribute('src'))v.src=v.dataset.src;v.controls=true;}}));
if(motion.matches)sceneVideos.forEach(v=>{v.src=v.dataset.src;v.controls=true;});
