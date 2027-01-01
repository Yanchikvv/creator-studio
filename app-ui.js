const VIEWS={home:homeView,strategist:strategistView,editor:editorView,carousels:carouselsView,trials:trialsView,scripts:scriptsView,social:socialView,calendar:calendarView,footage:footageView,brain:brainView,styles:stylesView};
function render(){
 const root=document.getElementById("view");
 try{
  renderNav();
  root.innerHTML=(VIEWS[state.active]||homeView)();
  save();
 }catch(error){
  console.error("Creator Studio render error:",error);
  root.innerHTML=`<section class="card error-card"><div class="eyebrow">CREATOR STUDIO / RECOVERY</div><h1>Не вдалося завантажити робочий простір</h1><p class="page-subtitle">Схоже, браузер зупинив один із модулів. Дані не видаляються. Онови сторінку або відкрий її в Safari.</p><button class="btn primary" onclick="location.reload()">Перезавантажити</button><details><summary>Технічна інформація</summary><pre>${String(error&&error.stack||error).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</pre></details></section>`;
 }
}
window.addEventListener("error",event=>{
 const root=document.getElementById("view");
 if(root&&!root.innerHTML.trim()){
  root.innerHTML='<section class="card error-card"><h1>Помилка запуску Creator Studio</h1><p>Перезавантаж сторінку. Якщо помилка повториться, надішли скриншот цього екрана.</p></section>';
 }
});
window.addEventListener("unhandledrejection",event=>console.error("Creator Studio async error:",event.reason));
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function add(collection,obj){state[collection].push({id:id(),...obj,createdAt:new Date().toISOString()});save();render();toast("Збережено")}
function exportData(){
 const blob=new Blob([JSON.stringify({...state,exportedAt:new Date().toISOString()},null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="creator-studio-backup.json";a.click();URL.revokeObjectURL(url);toast("Резервну копію підготовлено");
}
function importData(file){
 const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);const base=fresh();for(const k of Object.keys(base)){if(x[k]!==undefined)base[k]=x[k]}state=base;save();render();toast("Дані імпортовано")}catch(e){toast("Не вдалося прочитати файл копії")}};r.readAsText(file);
}
function showHelp(){
 document.getElementById("modalRoot").innerHTML=`<div class="modal-backdrop" data-close><div class="modal"><button class="mini-btn modal-close" data-close>Закрити ✕</button><h2>Як користуватися Creator Studio</h2><p><b>1. Збереження.</b> У версії 1.0 дані записуються в локальне сховище браузера на поточному пристрої.</p><p><b>2. Перенесення на iPad або iPhone.</b> Натисни «Експортувати дані», збережи JSON у Файли, а на іншому пристрої відкрий платформу та натисни «Імпортувати копію».</p><p><b>3. Додавання на головний екран.</b> Відкрий платформу в Safari → Поділитися → На початковий екран.</p><p><b>4. Офлайн.</b> Після першого завантаження платформа може відкриватися без інтернету, якщо браузер зберіг кеш.</p><p><b>5. Межі версії.</b> Автоматичний монтаж, автоматичні субтитри, пряме підключення Instagram та синхронізація між пристроями поки не активовані.</p></div></div>`;
}
document.addEventListener("click",e=>{
 const tab=e.target.closest("[data-tab]");if(tab){state.active=tab.dataset.tab;render();return}
 const del=e.target.closest("[data-delete]");if(del){const k=del.dataset.delete;state[k]=state[k].filter(x=>x.id!==del.dataset.id);save();render();toast("Запис видалено");return}
 const action=e.target.closest("[data-action]")?.dataset.action;
 if(action==="export")exportData();if(action==="import")document.getElementById("importFile").click();if(action==="help")showHelp();
 const prev=e.target.closest("[data-preview-carousel]");if(prev){const item=state.carousels.find(x=>x.id===prev.dataset.previewCarousel);const target=document.getElementById("carouselPreview");target.innerHTML=`<section class="card" style="margin-top:14px"><div class="card-head"><h2>${esc(item.title)}</h2><button class="mini-btn" id="closePreview">Закрити</button></div><div class="slide-preview">${item.slides.map((s,i)=>`<div class="slide"><small>SLIDE ${String(i+1).padStart(2,"0")}</small><b>${esc(s)}</b><p>${i===item.slides.length-1?esc(item.cta||""): " "}</p></div>`).join("")}</div></section>`;document.getElementById("closePreview").onclick=()=>target.innerHTML="";target.scrollIntoView({behavior:"smooth"});}
 if(e.target.closest("[data-close]"))document.getElementById("modalRoot").innerHTML="";
});
document.addEventListener("submit",e=>{
 const f=e.target.closest("form[data-form]");if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(f).entries());const type=f.dataset.form;
 if(type==="analytics"){state.analytics=d;save();render();toast("Статистику оновлено");return}
 if(type==="brain"){state.brain=d;save();render();toast("Профіль бренду збережено");return}
 if(type==="carousel"){const slides=(d.slides||"").split("\n").map(x=>x.trim()).filter(Boolean);if(!slides.length){toast("Додай хоча б один слайд");return}add("carousels",{title:d.title,slides,cta:d.cta});return}
 const map={post:"posts",script:"scripts",editor:"editor",trial:"trials",comment:"comments",footage:"footage",style:"styles"};
 const collection=map[type];if(collection)add(collection,d);
});
document.getElementById("backupBtn").addEventListener("click",exportData);
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("importFile").addEventListener("change",e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value=""});
render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=2",{updateViaCache:"none"}).then(registration=>registration.update()).catch(()=>{}))}