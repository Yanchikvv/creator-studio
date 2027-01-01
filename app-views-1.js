function homeView(){
 const today=new Date();
 const todayKey=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");
 const upcoming=state.posts.filter(p=>p.date&&p.date>=todayKey&&p.status!=="Опубліковано").sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 const a=state.analytics;
 const interactions=Number(a.likes||0)+Number(a.comments||0)+Number(a.saves||0)+Number(a.shares||0);
 const er=Number(a.reach)>0?(interactions/Number(a.reach)*100).toFixed(2)+"%":"—";
 const statusCount=status=>state.posts.filter(p=>p.status===status).length;
 const ideaIndex=today.getDate()%STARTER_IDEAS.length;
 const idea=STARTER_IDEAS[ideaIndex];
 const feature=STARTER_IDEAS.find(x=>x.category==="Fashion"&&x.image)||STARTER_IDEAS[0];
 const recent=state.footage.slice().reverse().slice(0,4);
 const total=state.posts.length+state.scripts.length+state.footage.length+state.references.length;
 const steps=[
  ["01","Плануй","Додавай ідеї та дати в календар.","calendar"],
  ["02","Створюй","Збирай сценарії, кадри й монтажні ТЗ.","copilot"],
  ["03","Публікуй та аналізуй","Фіксуй результат і покращуй наступний ролик.","strategist"]
 ];
 const tools=[
  ["copilot","✦","Creative Director","Ідеї та сценарії"],
  ["calendar","▦","Content Calendar","План і статуси"],
  ["footage","▧","Media Library","Фото й відео"],
  ["editor","▶","Reels Studio","Монтажні завдання"],
  ["brands","↗","Brand Partnerships","Контакти й угоди"],
  ["references","▤","Reference Library","Візуальні орієнтири"],
  ["strategist","◉","Analytics","Охоплення та ER"],
  ["brain","✧","Brand Brain","Твій стиль і правила"]
 ];
 return head("home",`<button class="btn" data-action="export">↧ Backup</button><button class="btn primary" data-action="quick-add-post">＋ Додати контент</button>`)
 + `<section class="studio-hero">
   <div class="studio-hero-copy">
    <div class="studio-kicker"><span class="live-dot"></span> YOUR PERSONAL CREATOR OS <span class="studio-year">/ 2027</span></div>
    <h2>Make room for<br><em>good ideas.</em></h2>
    <p>Один простір для планування, зйомок, сценаріїв, партнерств і результатів. Від першої ідеї до опублікованого Reels.</p>
    <div class="studio-hero-actions"><button class="btn lime" data-action="quick-add-post">＋ Запланувати публікацію</button><button class="btn hero-outline" data-tab="copilot">Створити ідею ↗</button></div>
    <div class="studio-hero-stats"><span><b>${state.posts.length}</b>ПУБЛІКАЦІЙ</span><i></i><span><b>${state.scripts.length}</b>СЦЕНАРІЇВ</span><i></i><span><b>${state.footage.length}</b>МЕДІАФАЙЛІВ</span></div>
   </div>
   <div class="studio-hero-visual">
    <img src="${esc(feature.image||idea.image||"")}" alt="Creative inspiration" loading="lazy">
    <div class="studio-image-shade"></div>
    <div class="studio-image-index">CREATIVE JOURNAL <b>001—027</b></div>
    <div class="studio-image-note"><span>✳</span><div><b>Ideas become content.</b><small>Plan · Create · Publish</small></div></div>
   </div>
  </section>
  <section class="quick-actions">
   <div class="quick-actions-heading"><div><div class="eyebrow">START HERE</div><h2>Що робимо сьогодні?</h2></div><span class="section-hint">Швидкий доступ</span></div>
   <div class="quick-action-grid">
    <button class="quick-action qa-lime" data-action="quick-add-post"><span>＋</span><b>Додати контент</b><small>Публікація в календар</small><i>↗</i></button>
    <button class="quick-action qa-blue" data-tab="copilot"><span>✦</span><b>Знайти ідею</b><small>Хук, сценарій, кадри</small><i>↗</i></button>
    <button class="quick-action qa-peach" data-tab="footage"><span>▧</span><b>Завантажити медіа</b><small>Фото та відео для зйомок</small><i>↗</i></button>
    <button class="quick-action qa-lavender" data-tab="brands"><span>↗</span><b>Знайти бренд</b><small>Потенційні партнерства</small><i>↗</i></button>
   </div>
  </section>
  <section class="workflow-section">
   <div class="section-heading"><div><div class="eyebrow">ONE CONNECTED WORKFLOW</div><h2>Від ідеї до результату</h2></div><span class="section-hint">Три зрозумілі етапи</span></div>
   <div class="workflow-grid">${steps.map((x,i)=>`<button class="workflow-step" data-tab="${x[3]}"><span class="workflow-number">${x[0]}</span><div><b>${x[1]}</b><small>${x[2]}</small></div><i>↗</i></button>`).join("")}</div>
  </section>
  <section class="dashboard-feature-grid">
   <div class="dashboard-idea-card">
    <div class="idea-card-image">${idea.image?`<img src="${esc(idea.image)}" alt="" loading="lazy">`:""}<span>THE DAILY SPARK</span><b>0${String(ideaIndex+1).padStart(2,"0")}</b></div>
    <div class="dashboard-idea-copy"><div class="eyebrow">TODAY'S CREATIVE PROMPT · ${esc(idea.category.toUpperCase())}</div><h3>${esc(idea.title)}</h3><p>${esc(idea.hook)}</p><button class="text-action" data-generate-idea="${ideaIndex}">Зібрати сценарій ↗</button></div>
   </div>
   <section class="up-next-card">
    <div class="section-heading compact"><div><div class="eyebrow">UP NEXT</div><h2>Найближчі публікації</h2></div><button class="text-action" data-tab="calendar">Увесь план ↗</button></div>
    ${upcoming.length?upcoming.map(p=>`<div class="up-next-item"><div class="up-next-date"><b>${new Date(p.date+"T12:00:00").getDate()}</b><small>${new Date(p.date+"T12:00:00").toLocaleDateString("uk-UA",{month:"short"})}</small></div><div class="grow"><b>${esc(p.title)}</b><small>${esc(p.type||"Контент")} · ${esc(p.status||"Ідея")}</small></div><span class="up-next-arrow">↗</span></div>`).join(""):`<div class="up-next-empty"><span>＋</span><b>Календар ще порожній</b><small>Додай першу публікацію — вона з'явиться тут.</small><button class="btn dark" data-action="quick-add-post">Створити перший запис</button></div>`}
   </section>
  </section>
  <section class="pipeline-section">
   <div class="section-heading"><div><div class="eyebrow">CONTENT PIPELINE</div><h2>Де зараз твій контент</h2></div><button class="text-action" data-tab="calendar">Керувати календарем ↗</button></div>
   <div class="pipeline-board">
    <button class="pipeline-column" data-tab="calendar"><span class="pipeline-label"><i class="p-dot p-idea"></i>ІДЕЇ</span><b>${statusCount("Ідея")}</b><small>Потрібно спланувати</small></button>
    <button class="pipeline-column" data-tab="calendar"><span class="pipeline-label"><i class="p-dot p-work"></i>У РОБОТІ</span><b>${statusCount("У роботі")}</b><small>Зйомка або монтаж</small></button>
    <button class="pipeline-column" data-tab="calendar"><span class="pipeline-label"><i class="p-dot p-ready"></i>ГОТОВО</span><b>${statusCount("Готово")}</b><small>Можна публікувати</small></button>
    <button class="pipeline-column" data-tab="calendar"><span class="pipeline-label"><i class="p-dot p-posted"></i>ОПУБЛІКОВАНО</span><b>${statusCount("Опубліковано")}</b><small>Переходь до аналізу</small></button>
   </div>
  </section>
  <section class="workspace-section">
   <div class="section-heading"><div><div class="eyebrow">YOUR TOOLS</div><h2>Усі інструменти в одному місці</h2></div><span class="section-hint">8 робочих просторів</span></div>
   <div class="workspace-grid">${tools.map((t,i)=>`<button class="workspace-tile workspace-${i+1}" data-tab="${t[0]}"><span>${t[1]}</span><div><b>${t[2]}</b><small>${t[3]}</small></div><i>↗</i></button>`).join("")}</div>
  </section>
  <section class="recent-media-section">
   <div class="section-heading"><div><div class="eyebrow">YOUR ASSET LIBRARY</div><h2>Останні матеріали</h2></div><button class="text-action" data-tab="footage">Відкрити медіатеку ↗</button></div>
   <div class="home-media-grid">${recent.length?recent.map(f=>`<button class="home-media-thumb" data-play-media="${f.id}">${f.thumbnail?`<img src="${f.thumbnail}" alt="${esc(f.title)}">`:`<span>▧</span>`}<small>${esc(f.title)}</small></button>`).join(""):`<button class="home-media-empty" data-tab="footage"><span>＋</span><b>Тут будуть твої фото та відео</b><small>Завантаж матеріали один раз і додавай їх до контент-плану.</small></button>`}
   </div>
  </section>
  <section class="dashboard-footnote"><div><b>${total}</b><span>елементів у твоєму просторі</span></div><div><b>${er}</b><span>engagement rate за внесеною статистикою</span></div><div><b>${a.followers||"—"}</b><span>підписників за останнім оновленням</span></div></section>
  <p class="home-disclaimer">Твої записи й медіафайли зберігаються у браузері на цьому пристрої. Статистика Instagram вноситься вручну; автоматичне підключення акаунта потребує окремої інтеграції.</p>`;
}
function formField(label,name,placeholder="",type="text",full=false,value=""){
 return `<div class="field ${full?"full":""}"><label>${label}</label>${type==="textarea"?`<textarea name="${name}" placeholder="${placeholder}">${esc(value)}</textarea>`:`<input name="${name}" type="${type}" placeholder="${placeholder}" value="${esc(value)}">`}</div>`;
}
function selectField(label,name,opts){
 return `<div class="field"><label>${label}</label><select name="${name}">${opts.map(x=>`<option>${x}</option>`).join("")}</select></div>`;
}
function formBox(id,title,fields,submit="Зберегти"){
 return `<section class="card"><div class="card-head"><h2>${title}</h2><span class="pill blue">НОВИЙ ЗАПИС</span></div><form data-form="${id}"><div class="form-grid">${fields}</div><div class="form-actions"><button class="btn primary" type="submit">${submit}</button></div></form></section>`;
}
function strategistView(){
 const a=state.analytics, interactions=Number(a.likes||0)+Number(a.comments||0)+Number(a.saves||0)+Number(a.shares||0), er=Number(a.reach)>0?interactions/Number(a.reach)*100:0;
 const advice=[];
 if(a.reach){if(Number(a.saves)>Number(a.likes)*.25)advice.push("Збереження мають помітну частку взаємодій. Продовжуй розвивати практичні формати, до яких хочеться повертатися.");if(Number(a.shares)>Number(a.likes)*.2)advice.push("Контентом діляться. Перевір, які теми та формулювання стимулюють поширення.");if(er<2)advice.push("Поточний ER нижче 2%. Перевір відповідність теми аудиторії, перші секунди відео та чіткість CTA.");else advice.push("Показник взаємодії виглядає активним. Порівняй його з попереднім періодом і окремо за форматами.");}
 return head("strategist")+`<div class="grid stats">${metric("Охоплення",a.reach||"—","За вибраний період","◉")}${metric("Взаємодії",interactions||"—","Лайки + коментарі + збереження + поширення","↗")}${metric("Engagement rate",a.reach?er.toFixed(2)+"%":"—","Взаємодії / охоплення × 100","％")}${metric("Підписники",a.followers||"—","Внеси актуальне значення","◎")}</div>
 <div class="grid two">${formBox("analytics","Оновити статистику",formField("Підписники","followers","Наприклад, 12500","number",false,a.followers)+formField("Охоплення","reach","За період","number",false,a.reach)+formField("Лайки","likes","Кількість","number",false,a.likes)+formField("Коментарі","comments","Кількість","number",false,a.comments)+formField("Збереження","saves","Кількість","number",false,a.saves)+formField("Поширення","shares","Кількість","number",false,a.shares)+formField("Період","period","Наприклад, 1–15 січня","text",true,a.period),"Зберегти статистику")}${card("Аналітичні підказки",advice.length?advice.map(t=>`<div class="tip">${esc(t)}</div>`).join(""):empty("Внеси показники, щоб отримати базові підказки."))}</div>
 <div class="tip">Це ручний облік і базові розрахунки. Платформа поки не підключена до Instagram API та не отримує статистику автоматично.</div>`;
}
function editorView(){
 return head("editor")+`<div class="grid two">${formBox("editor","Нове монтажне завдання",formField("Назва ролика","title","Тема або робоча назва")+formField("Хук на початку","hook","Перші 1–3 секунди", "text",true)+formField("Тривалість","duration","Наприклад, 35–40 сек")+formField("Стиль монтажу","style","Назва збереженого стилю")+formField("Матеріали","assets","Назви файлів у Фото або iCloud", "textarea",true)+formField("Монтажне ТЗ","notes","Темп, титри, звуки, переходи, фінал","textarea",true),"Зберегти ТЗ")}${card("Монтажні завдання",rows(state.editor,{title:"title",sub:"hook",collection:"editor"},"Тут будуть монтажні ТЗ."))}</div><div class="tip">У версії 1.0 цей розділ формує та зберігає монтажні завдання. Автоматичне обрізання, субтитрування та рендер відео ще не реалізовані.</div>`;
}