const VIEWS={home:homeView,copilot:copilotView,strategist:strategistView,editor:editorView,brands:brandView,references:referencesView,carousels:carouselsView,trials:trialsView,scripts:scriptsView,social:socialView,calendar:calendarView,footage:footageView,brain:brainView,styles:stylesView};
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
function copyText(text){
 try{
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>toast("Текст скопійовано")).catch(()=>fallbackCopy(text));}
  else fallbackCopy(text);
 }catch(e){fallbackCopy(text)}
}
function fallbackCopy(text){
 const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();
 try{document.execCommand("copy");toast("Текст скопійовано")}catch(e){toast("Не вдалося скопіювати текст")}
 area.remove();
}

let pendingMediaFiles=[];
let activeMediaObjectUrl=null;
const MEDIA_DB_NAME="creator-studio-media-v1";
function openMediaDB(){
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in window)){reject(new Error("IndexedDB unavailable"));return}
  const request=indexedDB.open(MEDIA_DB_NAME,1);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("files"))db.createObjectStore("files",{keyPath:"id"})};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("Cannot open media database"));
 });
}
async function putMediaBlob(mediaId,file){
 const db=await openMediaDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("files","readwrite");
  tx.objectStore("files").put({id:mediaId,blob:file,name:file.name,type:file.type});
  tx.oncomplete=()=>{db.close();resolve(true)};
  tx.onerror=()=>{db.close();reject(tx.error||new Error("Cannot save media"))};
 });
}
async function getMediaBlob(mediaId){
 const db=await openMediaDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("files","readonly"),req=tx.objectStore("files").get(mediaId);
  req.onsuccess=()=>{const result=req.result;db.close();resolve(result?.blob||null)};
  req.onerror=()=>{db.close();reject(req.error)};
 });
}
async function deleteMediaBlob(mediaId){
 try{
  const db=await openMediaDB();
  await new Promise((resolve,reject)=>{const tx=db.transaction("files","readwrite");tx.objectStore("files").delete(mediaId);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
  db.close();
 }catch(error){console.warn("Media delete failed",error)}
}
function fileSizeLabel(bytes){
 if(bytes<1024*1024)return Math.round(bytes/1024)+" KB";
 return (bytes/(1024*1024)).toFixed(1)+" MB";
}
function createMediaThumbnail(file){
 return new Promise(resolve=>{
  const url=URL.createObjectURL(file);let finished=false;
  const finish=value=>{if(finished)return;finished=true;clearTimeout(timer);URL.revokeObjectURL(url);resolve(value)};
  const timer=setTimeout(()=>finish(""),6000);
  const draw=(source,w,h)=>{
   try{const max=420,scale=Math.min(1,max/Math.max(w,h)),canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));canvas.getContext("2d").drawImage(source,0,0,canvas.width,canvas.height);finish(canvas.toDataURL("image/jpeg",.55))}
   catch(error){finish("")}
  };
  if(file.type.startsWith("image/")){const img=new Image();img.onload=()=>draw(img,img.naturalWidth,img.naturalHeight);img.onerror=()=>finish("");img.src=url}
  else{const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="metadata";video.onloadedmetadata=()=>{try{video.currentTime=Math.min(1,Math.max(.1,(video.duration||1)/3))}catch(error){finish("")}};video.onseeked=()=>draw(video,video.videoWidth||480,video.videoHeight||270);video.onerror=()=>finish("");video.src=url}
 });
}
async function saveMediaFiles(files,meta){
 let saved=0;
 for(const file of files){
  if(!(file.type.startsWith("image/")||file.type.startsWith("video/")))continue;
  if(file.size>100*1024*1024){toast(file.name+" перевищує 100 МБ — пропущено");continue}
  const mediaId=id();
  try{
   const thumbnail=await createMediaThumbnail(file);
   await putMediaBlob(mediaId,file);
   state.footage.push({id:mediaId,mediaId,title:file.name,project:meta.project||"Особиста медіатека",tags:meta.tags||"",notes:meta.notes||"",mediaType:file.type,size:file.size,sizeLabel:fileSizeLabel(file.size),thumbnail,createdAt:new Date().toISOString()});
   saved++;
  }catch(error){console.error(error);toast("Не вдалося зберегти "+file.name+" у Safari")}
 }
 pendingMediaFiles=[];save();render();
 toast(saved?"Додано матеріалів: "+saved:"Файли не збережено");
}
async function openMediaFile(mediaId){
 const meta=state.footage.find(x=>x.id===mediaId);if(!meta)return;
 try{
  const blob=await getMediaBlob(mediaId);
  if(!blob){toast("Оригінал не знайдено. Можливо, дані Safari були очищені.");return}
  if(activeMediaObjectUrl)URL.revokeObjectURL(activeMediaObjectUrl);
  activeMediaObjectUrl=URL.createObjectURL(blob);
  const isVideo=(meta.mediaType||blob.type).startsWith("video/");
  const preview=isVideo?'<video class="media-viewer-video" src="'+activeMediaObjectUrl+'" controls playsinline autoplay></video>':'<img class="media-viewer-image" src="'+activeMediaObjectUrl+'" alt="'+esc(meta.title)+'">';
  document.getElementById("modalRoot").innerHTML='<div class="modal-backdrop" data-close><div class="modal media-modal"><button class="mini-btn modal-close" data-close>Закрити ✕</button><div class="eyebrow">YOUR ORIGINAL FILE</div><h2>'+esc(meta.title)+'</h2>'+preview+'<div class="media-viewer-meta">'+esc(meta.project||"")+' · '+esc(meta.sizeLabel||"")+'</div><a class="btn primary" href="'+activeMediaObjectUrl+'" download="'+esc(meta.title)+'">Завантажити оригінал ↓</a></div></div>';
 }catch(error){console.error(error);toast("Не вдалося відкрити файл")}
}
async function removeMediaFile(mediaId){
 await deleteMediaBlob(mediaId);state.footage=state.footage.filter(x=>x.id!==mediaId);save();render();toast("Медіафайл видалено");
}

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
 document.getElementById("modalRoot").innerHTML=`<div class="modal-backdrop" data-close><div class="modal"><button class="mini-btn modal-close" data-close>Закрити ✕</button><h2>Як користуватися Creator Studio</h2><p><b>1. Збереження.</b> Creator Studio 4.0 зберігає записи в браузері на поточному пристрої. Медіафайли Footage зберігаються окремо в IndexedDB.</p><p><b>2. Резервна копія.</b> Експорт JSON переносить записи, сценарії, бренди, календар і налаштування. Оригінали відео з Footage залишаються на пристрої, де їх завантажили.</p><p><b>3. Додавання на головний екран.</b> Відкрий платформу в Safari → Поділитися → На початковий екран.</p><p><b>4. Офлайн.</b> Після першого завантаження платформа може відкриватися без інтернету, якщо браузер зберіг кеш.</p><p><b>5. Brand Partnerships.</b> Додавай бренди, контакти, follow-up, змінюй етап співпраці та копіюй англомовні DM/email-шаблони.</p><p><b>6. Reference Library.</b> Зберігай посилання, нотатки та стиснуті скриншоти референсів. Зображення входять до резервної копії.</p><p><b>7. Медіатека.</b> Відео й фото зберігаються локально в IndexedDB цього браузера. Для великих оригіналів потрібне вільне місце на пристрої.</p><p><b>8. Creative Director.</b> Створи концепцію, збережи сценарій або відразу додай його до календаря. Для розширеної генерації відкривається ChatGPT із підготовленим запитом.</p><p><b>9. Контент-календар.</b> Натисни на день, щоб швидко створити запис. Прикріпи матеріали з Footage та змінюй статус від ідеї до публікації.</p><p><b>10. Межі версії.</b> Пряме підключення Instagram, автоматичне читання Insights і синхронізація між пристроями поки не активовані.</p></div></div>`;
}
document.addEventListener("click",e=>{
 const tab=e.target.closest("[data-tab]");if(tab){state.active=tab.dataset.tab;render();document.getElementById("sidebar")?.classList.remove("open");return}
 const monthShift=e.target.closest("[data-month-shift]");
 if(monthShift){const n=Number(monthShift.dataset.monthShift);const d=n===0?new Date():new Date((state.calendarMonth||new Date().toISOString().slice(0,7))+"-01T12:00:00");if(n!==0)d.setMonth(d.getMonth()+n);state.calendarMonth=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");save();render();return}
 const calendarDay=e.target.closest("[data-calendar-date]");
 if(calendarDay){const input=document.getElementById("calendarDate");if(input)input.value=calendarDay.dataset.calendarDate;document.getElementById("calendarAddForm")?.scrollIntoView({behavior:"smooth",block:"start"});document.querySelector('.calendar-form input[name="title"]')?.focus({preventScroll:true});return}
 const del=e.target.closest("[data-delete]");if(del){const k=del.dataset.delete;if(k==="footage"){removeMediaFile(del.dataset.id);return}state[k]=state[k].filter(x=>x.id!==del.dataset.id);save();render();toast("Запис видалено");return}
 const action=e.target.closest("[data-action]")?.dataset.action;
 if(action==="export")exportData();if(action==="import")document.getElementById("importFile").click();if(action==="help")showHelp();
 if(action==="open-menu"){document.getElementById("sidebar").classList.toggle("open");return}
 if(action==="quick-add-post"||action==="focus-calendar-form"){state.active="calendar";render();document.getElementById("calendarAddForm")?.scrollIntoView({behavior:"smooth",block:"start"});document.querySelector('.calendar-form input[name="title"]')?.focus({preventScroll:true});return}
 if(action==="create-week-plan"){
  const picks=[STARTER_IDEAS[0],STARTER_IDEAS[1],STARTER_IDEAS[2],STARTER_IDEAS[4],STARTER_IDEAS[7]];
  picks.forEach((idea,i)=>{
   const date=new Date();date.setDate(date.getDate()+i+1);
   const dateKey=date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
   const draft=buildCreatorDraft(idea);
   state.posts.push({id:id(),title:idea.title,date:dateKey,type:idea.format.includes("Carousel")?"Карусель":"Reels",status:"Ідея",notes:"Hook: "+idea.hook+"\n\n"+idea.shots.join("\n")});
   state.scripts.push({id:id(),title:draft.title,format:draft.format,hook:draft.hook,body:draft.body,cta:draft.cta,createdAt:new Date().toISOString()});
  });
  state.active="home";save();render();toast("Створено план на 5 днів і 5 чернеток сценаріїв");return
 }
 if(action==="focus-brand-form"){document.getElementById("brandFormWrap")?.scrollIntoView({behavior:"smooth"});document.querySelector('#brandFormWrap input[name="name"]')?.focus()}
 if(action==="focus-reference-form"){document.getElementById("referenceFormWrap")?.scrollIntoView({behavior:"smooth"});document.querySelector('#referenceFormWrap input[name="title"]')?.focus()}
 if(action==="copy-general-dm")copyText(brandMessage({name:"[Brand name]"},"dm"));
 if(action==="copy-general-email")copyText(brandMessage({name:"[Brand name]"},"email"));
 const copyBrand=e.target.closest("[data-copy-brand]");
 if(copyBrand){const brand=state.brands.find(x=>x.id===copyBrand.dataset.copyBrand);if(brand)copyText(brandMessage(brand,copyBrand.dataset.copyKind||"dm"))}
 const saveIdea=e.target.closest("[data-save-reference-idea]");
 if(saveIdea){const idea=REFERENCE_STARTERS[Number(saveIdea.dataset.saveReferenceIdea)];if(idea){add("references",{title:idea.title,category:idea.category,format:idea.format,platform:"Пошуковий бриф",url:"",tags:"пошуковий бриф, "+idea.category,notes:idea.brief+" Що аналізувати: "+idea.check,imageData:""});return}}
 const media=e.target.closest("[data-play-media]");if(media){openMediaFile(media.dataset.playMedia);return}
 const generateIdea=e.target.closest("[data-generate-idea]");if(generateIdea){const idea=STARTER_IDEAS[Number(generateIdea.dataset.generateIdea)];if(idea){state.copilotDraft=buildCreatorDraft(idea);state.active="copilot";save();render();document.getElementById("copilotResult")?.scrollIntoView({behavior:"smooth"});return}}
 if(e.target.closest("[data-save-copilot]")&&state.copilotDraft){const d=state.copilotDraft;state.scripts.push({id:id(),title:d.title,format:d.format,hook:d.hook,body:d.body,cta:d.cta,createdAt:new Date().toISOString()});state.active="scripts";save();render();toast("Сценарій збережено в бібліотеці");return}
 if(e.target.closest("[data-add-draft-to-calendar]")&&state.copilotDraft){
  const d=state.copilotDraft,date=new Date();date.setDate(date.getDate()+1);
  const dateKey=date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
  state.posts.push({id:id(),title:d.title,date:dateKey,type:d.format.includes("Carousel")?"Карусель":"Reels",category:d.category,status:"Ідея",notes:"Hook: "+d.hook+"\\n\\n"+d.voiceover+"\\n\\nShot list: "+d.shots.join("; "),mediaIds:[]});
  state.active="calendar";save();render();document.getElementById("calendarAddForm")?.scrollIntoView({behavior:"smooth",block:"start"});toast("Ідею додано до календаря на завтра");return
 }
 if(e.target.closest("[data-copy-copilot]")&&state.copilotDraft){const d=state.copilotDraft;copyText(d.title+"\n\n"+d.body+"\n\nCAPTION\n"+d.caption);return}
 if(e.target.closest("[data-open-chatgpt]")&&state.copilotDraft){copyText(state.copilotDraft.prompt);window.open("https://chatgpt.com/?q="+encodeURIComponent(state.copilotDraft.prompt),"_blank","noopener");toast("Відкриваю ChatGPT із готовим запитом. Якщо текст не підставився — встав його з буфера.");return}
 const prev=e.target.closest("[data-preview-carousel]");if(prev){const item=state.carousels.find(x=>x.id===prev.dataset.previewCarousel);const target=document.getElementById("carouselPreview");target.innerHTML=`<section class="card" style="margin-top:14px"><div class="card-head"><h2>${esc(item.title)}</h2><button class="mini-btn" id="closePreview">Закрити</button></div><div class="slide-preview">${item.slides.map((s,i)=>`<div class="slide"><small>SLIDE ${String(i+1).padStart(2,"0")}</small><b>${esc(s)}</b><p>${i===item.slides.length-1?esc(item.cta||""): " "}</p></div>`).join("")}</div></section>`;document.getElementById("closePreview").onclick=()=>target.innerHTML="";target.scrollIntoView({behavior:"smooth"});}
 if(e.target.matches("[data-close]")){document.getElementById("modalRoot").innerHTML="";if(activeMediaObjectUrl){URL.revokeObjectURL(activeMediaObjectUrl);activeMediaObjectUrl=null}}
});
document.addEventListener("input",e=>{if(e.target.matches("[data-media-search]")){const q=e.target.value.toLowerCase();document.querySelectorAll(".media-asset").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(q)})}});
document.addEventListener("change",e=>{
 const mediaInput=e.target.closest("[data-media-upload]");if(mediaInput){pendingMediaFiles=Array.from(mediaInput.files||[]);const label=document.getElementById("mediaSelected");if(label)label.textContent=pendingMediaFiles.length?pendingMediaFiles.map(f=>f.name+" · "+fileSizeLabel(f.size)).join(" | "):"Файли ще не вибрані"}
 const postStatus=e.target.closest("[data-post-status]");
 if(postStatus){const post=state.posts.find(x=>x.id===postStatus.dataset.postStatus);if(post){post.status=postStatus.value;save();render();toast("Статус контенту оновлено")}return}
 const stage=e.target.closest("[data-brand-stage]");
 if(stage){const brand=state.brands.find(x=>x.id===stage.dataset.brandStage);if(brand){brand.stage=stage.value;save();toast("Етап співпраці оновлено")}return}
 const upload=e.target.closest("[data-reference-upload]");
 if(upload&&upload.files&&upload.files[0]){
  const file=upload.files[0];
  if(!file.type.startsWith("image/")){toast("Обери файл зображення");return}
  if(file.size>15*1024*1024){toast("Файл завеликий. Обери зображення до 15 МБ.");upload.value="";return}
  const reader=new FileReader();
  reader.onload=()=>{
   const img=new Image();
   img.onload=()=>{
    const max=1100,scale=Math.min(1,max/Math.max(img.width,img.height));
    const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
    const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0,canvas.width,canvas.height);
    const data=canvas.toDataURL("image/jpeg",.7);
    const form=upload.closest("form");form.querySelector('[name="imageData"]').value=data;form.querySelector('[name="imageName"]').value=file.name;
    const preview=document.getElementById("referenceUploadPreview");preview.innerHTML='<img alt="Preview" src="'+data+'"><small>'+esc(file.name)+' · оптимізовано для збереження</small>';
   };
   img.onerror=()=>toast("Не вдалося прочитати це зображення. Спробуй JPG або PNG.");
   img.src=reader.result;
  };
  reader.onerror=()=>toast("Не вдалося завантажити зображення");
  reader.readAsDataURL(file);
 }
});
document.addEventListener("submit",e=>{
 const f=e.target.closest("form[data-form]");if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(f).entries());const type=f.dataset.form;
 if(type==="analytics"){state.analytics=d;save();render();toast("Статистику оновлено");return}
 if(type==="post"){d.mediaIds=new FormData(f).getAll("mediaIds");add("posts",d);return}
 if(type==="brain"){state.brain=d;save();render();toast("Профіль бренду збережено");return}
 if(type==="brand"){add("brands",d);return}
 if(type==="reference"){(()=>{delete d.refImage;add("references",{...d,imageData:d.imageData||"",imageName:d.imageName||""})})();return}
 if(type==="media"){if(!pendingMediaFiles.length){toast("Спочатку обери відео або фото");return}saveMediaFiles(pendingMediaFiles,d);return}
 if(type==="copilot"){const idea=STARTER_IDEAS.find(x=>x.category===d.category)||STARTER_IDEAS[0];state.copilotDraft=buildCreatorDraft(idea,d.topic||"",d.goal||"Reach",d.duration||"20–30 sec");save();render();document.getElementById("copilotResult")?.scrollIntoView({behavior:"smooth"});toast("Концепцію підготовлено");return}
 if(type==="carousel"){const slides=(d.slides||"").split("\n").map(x=>x.trim()).filter(Boolean);if(!slides.length){toast("Додай хоча б один слайд");return}add("carousels",{title:d.title,slides,cta:d.cta});return}
 const map={post:"posts",script:"scripts",editor:"editor",trial:"trials",comment:"comments",footage:"footage",style:"styles"};
 const collection=map[type];if(collection)add(collection,d);
});
document.getElementById("backupBtn").addEventListener("click",exportData);
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("importFile").addEventListener("change",e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value=""});
render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=10",{updateViaCache:"none"}).then(registration=>registration.update()).catch(()=>{}))}