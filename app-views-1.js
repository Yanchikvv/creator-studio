function homeView(){
 const upcoming=state.posts.filter(p=>p.date).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
 const a=state.analytics;
 const er=(Number(a.likes||0)+Number(a.comments||0)+Number(a.saves||0)+Number(a.shares||0))/Math.max(1,Number(a.reach||0))*100;
 return head("home",`<button class="btn" data-action="export">↧ Резервна копія</button><button class="btn primary" data-tab="calendar">＋ Запланувати</button>`)
 + `<div class="card hero-card"><div class="eyebrow">YOUR CONTENT HQ</div><h2>Усе для роботи з Instagram — в одному просторі.</h2><p>Плануй публікації, готуй сценарії, збирай референси та фіксуй результати. Дані цієї версії зберігаються локально на пристрої.</p><button class="btn primary" data-tab="scripts">Створити сценарій →</button></div>
 <div class="section-title"><h2>Огляд робочого простору</h2><span>Твої поточні дані</span></div>
 <div class="grid stats">${metric("Заплановано публікацій",state.posts.length,state.posts.filter(p=>p.status!=="Опубліковано").length+" ще в роботі","▦")}${metric("Сценарії",state.scripts.length,"Збережено в бібліотеці","✎")}${metric("Монтажні завдання",state.editor.length,"Проєкти Reels","✂")}${metric("Останній ER",a.reach?er.toFixed(2)+"%":"—",a.reach?"За внесеними показниками":"Додай статистику в розділі Стратег","◉")}</div>
 <div class="section-title"><h2>Швидкий доступ</h2><span>Основні дії</span></div>
 <div class="quick-grid">
 <button class="quick-action" data-tab="scripts"><span>✎</span><b>Новий сценарій</b><small>Хук, сцени, CTA</small></button>
 <button class="quick-action" data-tab="calendar"><span>▦</span><b>Контент-план</b><small>Додати публікацію</small></button>
 <button class="quick-action" data-tab="editor"><span>✂</span><b>Монтаж Reels</b><small>Створити ТЗ</small></button>
 <button class="quick-action" data-tab="strategist"><span>◉</span><b>Статистика</b><small>Оцінити результати</small></button></div>
 <div class="grid two" style="margin-top:16px">
 ${card("Найближчі публікації",upcoming.length?`<div class="list">${upcoming.map(p=>`<div class="list-row"><div class="grow"><b>${esc(p.title)}</b><p>${dateLabel(p.date)} · ${esc(p.type||"Контент")}</p></div>${statusPill(p.status)}</div>`).join("")}</div>`:empty("Тут з'являться публікації з контент-календаря."))}
 ${card("Твоя система",`<div class="list-row"><div class="metric-icon">◇</div><div class="grow"><b>Локальне збереження</b><p>Дані зберігаються в браузері цього пристрою. Експортуй резервну копію, щоб перенести їх на інший пристрій.</p></div></div><div class="tip">Для синхронізації між iPhone та iPad у наступній версії можна підключити безкоштовну хмарну базу даних.</div>`)}
 </div>`;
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