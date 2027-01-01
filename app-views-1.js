function homeView(){
 const upcoming=state.posts.filter(p=>p.date).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 const a=state.analytics;
 const interactions=Number(a.likes||0)+Number(a.comments||0)+Number(a.saves||0)+Number(a.shares||0);
 const er=Number(a.reach)>0?(interactions/Number(a.reach)*100).toFixed(2)+"%":"—";
 const count=state.posts.length+state.scripts.length+state.editor.length+state.carousels.length;
 const statusCount=status=>state.posts.filter(p=>p.status===status).length;
 const dailyIndex=new Date().getDate()%STARTER_IDEAS.length;
 const dailyIdea=STARTER_IDEAS[dailyIndex];
 const recentMedia=state.footage.slice().reverse().slice(0,4);
 const tools=[
  ["copilot","✦","AI Creative Director","Готові концепції та сценарії Reels"],
  ["editor","▶","Reels Studio","Монтажні ТЗ, хуки та структура відео"],
  ["carousels","▤","Carousel Lab","Слайди, логіка подачі та CTA"],
  ["scripts","✎","AI Scriptwriter","Бібліотека сценаріїв і гачків"],
  ["calendar","▦","Content Calendar","Планування публікацій за датами"],
  ["strategist","◉","Analytics","Охоплення, взаємодії та ER"],
  ["brands","✧","Brand Partnerships","Пошук брендів, контакти та співпраці"],
  ["references","▧","Reference Library","Візуальні приклади, скриншоти й ідеї"],
  ["footage","▣","Media Library","Каталог матеріалів і референсів"],
  ["brain","✧","Brand Brain","Тон комунікації та контентні опори"],
  ["trials","◇","Trial Reels","Порівняння гіпотез і перших хуків"]
 ];
 return head("home",`<button class="btn" data-action="export">↧ Backup</button><button class="btn primary" data-tab="calendar">＋ Новий контент</button>`)
 + `<section class="home-hero">
   <div class="hero-copy">
    <div class="hero-kicker"><span class="live-dot"></span> YOUR PERSONAL CREATOR WORKSPACE</div>
    <h2>Твій контент.<br><em>Твоя система.</em></h2>
    <p>Плануй Instagram, збирай ідеї, створюй сценарії та відстежуй результати в одному робочому просторі.</p>
    <div class="hero-actions"><button class="btn primary" data-tab="scripts">Створити сценарій <span>↗</span></button><button class="btn ghost" data-tab="calendar">Відкрити календар</button></div>
    <div class="hero-footnote"><span>01</span> CONTENT PLANNING <i></i><span>02</span> CREATIVE PRODUCTION <i></i><span>03</span> ANALYTICS</div>
   </div>
   <div class="hero-visual" aria-hidden="true">
    <div class="visual-glow"></div>
    <div class="visual-window">
     <div class="visual-top"><span class="window-dots"><i></i><i></i><i></i></span><span>CREATOR DESK</span><b>•••</b></div>
     <div class="visual-layout">
      <div class="visual-mini-nav"><b>CS</b><i>⌂</i><i>▶</i><i>▤</i><i>▦</i><i>◉</i></div>
      <div class="visual-main"><div class="visual-greeting">CONTENT OVERVIEW <b>↗</b></div><div class="visual-tiles"><div class="visual-tile tile-reel"><small>REELS / 01</small><b>Make<br>something<br>worth watching.</b><span>▶</span></div><div class="visual-tile tile-script"><small>YOUR NEXT IDEA</small><b>Hook.<br>Story.<br>Action.</b><span>✳</span></div><div class="visual-tile tile-calendar"><small>THIS WEEK</small><b>Plan<br>create<br>publish.</b><span>▦</span></div></div><div class="visual-bottom"><span>CONTENT FLOW</span><div><i></i><i></i><i></i><i></i></div><b>READY TO CREATE</b></div></div>
     </div>
    </div>
    <div class="floating-note note-top"><span>✦</span><div><b>Creative mode</b><small>Ideas into content</small></div></div>
    <div class="floating-note note-bottom"><span>↗</span><div><b>One workspace</b><small>From brief to publish</small></div></div>
   </div>
  </section>
  <section class="home-daily-brief">
   <div class="daily-brief-copy"><div class="eyebrow">✦ YOUR DAILY CREATIVE BRIEF</div><span class="daily-label">TODAY'S IDEA / ${String(dailyIndex+1).padStart(2,"0")}</span><h2>${esc(dailyIdea.title)}</h2><p class="daily-hook">${esc(dailyIdea.hook)}</p><div class="daily-brief-meta"><span>${esc(dailyIdea.category)}</span><span>${esc(dailyIdea.format)}</span><span>${dailyIdea.shots.length} SHOTS</span></div><button class="btn primary" data-generate-idea="${dailyIndex}">Зібрати готовий сценарій ↗</button></div>
   <div class="daily-brief-art art-${dailyIdea.art}">${dailyIdea.image?`<img src="${esc(dailyIdea.image)}" alt="${esc(dailyIdea.title)}" loading="lazy">`:""}<span>CREATIVE<br>BRIEF</span><b>${String(dailyIndex+1).padStart(2,"0")}</b><i>✦</i></div>
  </section>
  <section class="home-idea-strip"><div class="home-section-head compact"><div><div class="eyebrow">IDEAS READY TO SHOOT</div><h2>Три ідеї на вибір</h2></div><button class="text-action" data-tab="copilot">Відкрити AI Co-pilot ↗</button></div><div class="home-mini-ideas">${STARTER_IDEAS.slice(0,3).map((idea,i)=>`<button class="home-mini-idea" data-generate-idea="${i}"><span class="mini-idea-art art-${idea.art}">${idea.image?`<img src="${esc(idea.image)}" alt="" loading="lazy">`:""}<b>${String(i+1).padStart(2,"0")}</b></span><span class="mini-idea-copy"><small>${esc(idea.category)}</small><b>${esc(idea.title)}</b><em>Створити сценарій ↗</em></span></button>`).join("")}</div></section>
  <section class="home-media-strip"><div class="home-section-head compact"><div><div class="eyebrow">YOUR RECENT ASSETS</div><h2>Останні матеріали</h2></div><button class="text-action" data-tab="footage">Відкрити медіатеку ↗</button></div><div class="home-media-grid">${recentMedia.length?recentMedia.map(f=>`<button class="home-media-thumb" data-play-media="${f.id}">${f.thumbnail?`<img src="${f.thumbnail}" alt="${esc(f.title)}">`:`<span>▧</span>`}<small>${esc(f.title)}</small></button>`).join(""):`<button class="home-media-empty" data-tab="footage"><span>＋</span><b>Додай перші фото та відео</b><small>Завантажуй прямо з iPhone — вони з’являться тут.</small></button>`}</div></section>
  <div class="home-section-head"><div><div class="eyebrow">YOUR OVERVIEW</div><h2>Робочий простір</h2></div><span class="home-date">PERSONAL INSTAGRAM HQ</span></div>
  <div class="grid stats home-stats">
   ${metric("Публікації",state.posts.length,statusCount("Опубліковано")+" опубліковано","▦")}
   ${metric("Сценарії",state.scripts.length,"У твоїй бібліотеці","✎")}
   ${metric("Монтажні ТЗ",state.editor.length,"Reels та відеопроєкти","▶")}
   ${metric("Engagement rate",er,a.reach?"За внесеними показниками":"Додай статистику","↗")}
  </div>
  <div class="home-dashboard-grid">
   <section class="home-main-column">
    <div class="home-section-head compact"><div><div class="eyebrow">PICK YOUR TOOL</div><h2>Інструменти Creator Studio</h2></div><span class="muted small">${tools.length} WORKSPACES</span></div>
    <div class="home-feature-grid">
     ${tools.map((t,i)=>`<button class="feature-card feature-${i+1}" data-tab="${t[0]}"><span class="feature-icon">${t[1]}</span><span class="feature-text"><b>${t[2]}</b><small>${t[3]}</small></span><span class="feature-arrow">↗</span></button>`).join("")}
    </div>
    <div class="home-section-head compact"><div><div class="eyebrow">CONTENT PIPELINE</div><h2>Статус контенту</h2></div><button class="text-action" data-tab="calendar">Відкрити календар ↗</button></div>
    <div class="pipeline-card">
     <div class="pipeline-stage"><span class="stage-dot stage-idea"></span><small>ІДЕЇ</small><b>${statusCount("Ідея")}</b></div>
     <div class="pipeline-stage"><span class="stage-dot stage-work"></span><small>У РОБОТІ</small><b>${statusCount("У роботі")}</b></div>
     <div class="pipeline-stage"><span class="stage-dot stage-ready"></span><small>ГОТОВО</small><b>${statusCount("Готово")}</b></div>
     <div class="pipeline-stage"><span class="stage-dot stage-posted"></span><small>ОПУБЛІКОВАНО</small><b>${statusCount("Опубліковано")}</b></div>
    </div>
   </section>
   <aside class="home-side-column">
    <section class="side-panel next-panel"><div class="panel-topline"><span class="eyebrow">NEXT UP</span><span class="panel-mark">✦</span></div><h3>Наступний крок</h3><p>${upcoming.length?"Твій найближчий запланований контент.":"Додай першу публікацію, щоб зібрати власний контент-план."}</p>
     ${upcoming.length?upcoming.map(p=>`<div class="upcoming-item"><span class="upcoming-date">${dateLabel(p.date)}</span><b>${esc(p.title)}</b><small>${esc(p.type||"Контент")} · ${esc(p.status||"Ідея")}</small></div>`).join(""):empty("Календар поки порожній. Почни з однієї ідеї.")}
     <button class="btn primary full-btn" data-tab="calendar">＋ Додати в календар</button>
    </section>
    <section class="side-panel focus-panel"><div class="eyebrow">CREATOR FOCUS</div><h3>Твоя система росту</h3><div class="focus-row"><span>01</span><div><b>Стратегія</b><small>Визнач теми та цілі контенту</small></div></div><div class="focus-row"><span>02</span><div><b>Виробництво</b><small>Збери сценарій і монтажне ТЗ</small></div></div><div class="focus-row"><span>03</span><div><b>Аналіз</b><small>Порівняй результати публікацій</small></div></div><div class="focus-footer"><span>${count} збережених матеріалів</span><span>YOUR WORKSPACE</span></div></section>
   </aside>
  </div>
  <div class="home-disclaimer">Дані зберігаються локально на цьому пристрої. Автоматичне підключення до Instagram та AI-генерація ще не активовані.</div>`;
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