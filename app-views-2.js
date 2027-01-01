function carouselsView(){
 const items=state.carousels;
 return head("carousels")+`<div class="grid two">${formBox("carousel","Створити карусель",formField("Назва","title","Тема каруселі")+formField("Текст слайдів","slides","Кожен новий рядок — окремий слайд. Перший рядок стане обкладинкою.","textarea",true)+formField("CTA","cta","Що має зробити читач?","text",true),"Створити карусель")}${card("Збережені каруселі",items.length?items.slice().reverse().map(it=>`<div class="list-row"><div class="grow"><b>${esc(it.title)}</b><p>${it.slides.length} слайдів · ${esc(it.cta||"Без CTA")}</p><div class="item-actions"><button class="mini-btn" data-preview-carousel="${it.id}">Переглянути</button><button class="mini-btn delete" data-delete="carousels" data-id="${it.id}">Видалити</button></div></div></div>`).join(""):empty("Створи першу карусель, щоб побачити її тут."))}</div><div id="carouselPreview"></div>`;
}
function trialsView(){
 return head("trials")+`<div class="grid two">${formBox("trial","Додати тест хуків",formField("Тема ролика","title","Про що відео")+formField("Варіант A","hookA","Перший хук")+formField("Варіант B","hookB","Другий хук")+formField("Перегляди A","viewsA","0","number")+formField("Перегляди B","viewsB","0","number")+formField("Нотатка","notes","Висновок після тесту","textarea",true),"Зберегти тест")}${card("Історія тестів",state.trials.length?`<div class="list">${state.trials.slice().reverse().map(t=>`<div class="list-row"><div class="grow"><b>${esc(t.title)}</b><p>A: ${esc(t.hookA)} · ${t.viewsA||0} переглядів<br>B: ${esc(t.hookB)} · ${t.viewsB||0} переглядів<br>${esc(t.notes||"")}</p></div><button class="mini-btn delete" data-delete="trials" data-id="${t.id}">Видалити</button></div>`).join("")}</div>`:empty("Додавай варіанти перших фраз і порівнюй результати."))}</div><div class="tip">Розділ призначений для ручного порівняння результатів. Запуск Trial Reels і отримання даних безпосередньо з Instagram поки не підключені.</div>`;
}
function scriptsView(){
 return head("scripts")+`<div class="grid two">${formBox("script","Новий сценарій",formField("Тема","title","Назва або тема відео")+formField("Формат","format","Reels, Stories, експертне відео")+formField("Хук","hook","Перша фраза","text",true)+formField("Сцени та текст","body","Розпиши послідовність кадрів і репліки","textarea",true)+formField("CTA","cta","Заклик до дії","text",true),"Зберегти сценарій")}${card("Бібліотека сценаріїв",rows(state.scripts,{title:"title",sub:"hook",collection:"scripts"},"Збережені сценарії з'являться тут."))}</div>`;
}
function socialView(){
 return head("social")+`<div class="grid two">${formBox("comment","Додати коментар",formField("Коментар","comment","Текст повідомлення","textarea",true)+formField("Тема / контекст","context","До якого допису?")+formField("Чернетка відповіді","reply","Твоя відповідь","textarea",true)+selectField("Статус","status",["Потрібна відповідь","Чернетка готова","Відповідь надіслана"]),"Зберегти")}${card("Список коментарів",state.comments.length?`<div class="list">${state.comments.slice().reverse().map(c=>`<div class="list-row"><div class="grow"><b>${esc(c.comment)}</b><p>${esc(c.context||"")}<br><br><strong>Відповідь:</strong> ${esc(c.reply||"—")}</p>${statusPill(c.status)}</div><button class="mini-btn delete" data-delete="comments" data-id="${c.id}">Видалити</button></div>`).join("")}</div>`:empty("Додай коментарі, які потрібно опрацювати."))}</div><div class="tip">Відповіді тут зберігаються як чернетки. Платформа не читає та не надсилає Instagram Direct або коментарі автоматично.</div>`;
}
function calendarView(){
 const posts=state.posts.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||""));
 return head("calendar")+`<div class="grid two">${formBox("post","Запланувати контент",formField("Назва","title","Назва публікації")+formField("Дата","date","","date")+selectField("Формат","type",["Reels","Stories","Карусель","Пост","Live"])+selectField("Статус","status",["Ідея","У роботі","Готово","Опубліковано"])+formField("Тема / примітки","notes","Короткий опис","textarea",true),"Додати в календар")}${card("План публікацій",posts.length?`<div class="calendar-list">${posts.map(p=>`<div class="calendar-item"><div class="calendar-date">${dateLabel(p.date)}</div><b>${esc(p.title)}</b><div class="small muted">${esc(p.type)} · ${esc(p.notes||"")}</div><div style="margin-top:9px">${statusPill(p.status)}</div><div class="item-actions"><button class="mini-btn delete" data-delete="posts" data-id="${p.id}">Видалити</button></div></div>`).join("")}</div>`:empty("Додай першу публікацію, щоб зібрати контент-план."))}</div>`;
}
function footageView(){
 return head("footage")+`<div class="grid two">${formBox("footage","Додати матеріал до каталогу",formField("Назва файлу","title","Наприклад, IMG_2048.MOV")+formField("Тема / проєкт","project","Для якого ролика?")+formField("Теги","tags","beauty, lifestyle, product")+formField("Нотатки","notes","Що є в кадрі, потрібний фрагмент","textarea",true),"Додати матеріал")}${card("Каталог відео",state.footage.length?`<div class="list">${state.footage.slice().reverse().map(f=>`<div class="list-row"><div class="metric-icon">▣</div><div class="grow"><b>${esc(f.title)}</b><p>${esc(f.project||"Без проєкту")} · ${esc(f.tags||"")}<br>${esc(f.notes||"")}</p></div><button class="mini-btn delete" data-delete="footage" data-id="${f.id}">Видалити</button></div>`).join("")}</div>`:empty("Занось назви відеофайлів і додавай теги для пошуку."))}</div><div class="tip">Цей каталог зберігає описи та посилання на назви файлів. Самі відео залишаються у Фото або iCloud Drive.</div>`;
}
function brainView(){
 const b=state.brain;
 return head("brain")+`<div class="grid two">${formBox("brain","Профіль бренду",formField("Tone of voice","voice","Наприклад: експертний, живий, лаконічний","textarea",true,b.voice)+formField("Цільова аудиторія","audience","Хто дивиться контент?","textarea",true,b.audience)+formField("Контентні опори","pillars","3–5 основних напрямів","textarea",true,b.pillars)+formField("Правила та обмеження","rules","Слова, теми, формати, яких уникати","textarea",true,b.rules)+formField("Продукти / пропозиції","offers","Що просуваємо?","textarea",true,b.offers),"Зберегти профіль")}${card("Поточні налаштування",`<div class="list">${[["Tone of voice",b.voice],["Аудиторія",b.audience],["Контентні опори",b.pillars],["Правила",b.rules],["Пропозиції",b.offers]].map(([k,v])=>`<div class="list-row"><div class="grow"><b>${k}</b><p>${esc(v||"Ще не заповнено")}</p></div></div>`).join("")}</div>`)}</div>`;
}
function stylesView(){
 return head("styles")+`<div class="grid two">${formBox("style","Зберегти стиль монтажу",formField("Назва стилю","title","Наприклад, Expert Clean")+formField("Темп","pace","Динамічний / спокійний")+formField("Титри та шрифт","textStyle","Шрифт, розмір, позиція")+formField("Переходи","transitions","Які переходи використовувати?")+formField("Звук","sound","Гучність музики, ефекти")+formField("Кольори та правила","rules","Фірмові кольори, графіка","textarea",true),"Зберегти стиль")}${card("Збережені стилі",state.styles.length?`<div class="list">${state.styles.slice().reverse().map(s=>`<div class="list-row"><div class="grow"><b>${esc(s.title)}</b><p>Темп: ${esc(s.pace||"—")} · Титри: ${esc(s.textStyle||"—")}<br>Переходи: ${esc(s.transitions||"—")}<br>Звук: ${esc(s.sound||"—")}<br>${esc(s.rules||"")}</p></div><button class="mini-btn delete" data-delete="styles" data-id="${s.id}">Видалити</button></div>`).join("")}</div>`:empty("Збережи стиль, щоб повторно використовувати монтажні правила."))}</div>`;
}

const BRAND_STAGES=["У списку","Дослідити","Підготувати пропозицію","Написано","Відповіли","Переговори","Угода","Опубліковано","Пауза","Відмова"];
const BRAND_COUNTRIES=["Німеччина","Польща","Греція","Італія","Франція","Велика Британія","Нідерланди","США","Фінляндія","Данія"];
const BRAND_CATEGORIES=["Fashion / одяг","Lingerie / білизна","Beauty / косметика","Perfume / парфуми","Sportswear / спорт","Watches & accessories","Travel / готелі","Lifestyle / інше"];
function brandMessage(brand,kind="dm"){
 const name=brand.name||"[Brand name]";
 if(kind==="followup")return `Hi ${name} team! Just following up on my previous message about a potential creator / UGC collaboration. I’d be happy to share a few tailored content ideas for your brand. Let me know if this could be relevant. Thank you!`;
 if(kind==="email")return `Subject: Creator / UGC collaboration with ${name}

Hello ${name} team,

I’m a content creator, videographer and video editor producing English-language short-form content across fashion, beauty, lifestyle and travel. I can support the full creative cycle — from concept and shoot planning to filming and editing — both at home and outdoors.

I’d love to explore a collaboration with ${name}. I can create Reels and UGC videos, product demonstrations, styling content, unboxings, and photo/video assets that fit your brand’s visual identity.

I have ideas for a concept around [specific product or campaign]. I’d be happy to send a short creative proposal and relevant examples.

Would you be open to discussing a potential partnership?

Best regards,
[Your name]
[Instagram profile]
[Email / contact]`;
 return `Hi ${name} team! I’m a content creator, videographer and video editor making English-language content across fashion, beauty, lifestyle and travel. I really like [specific detail about your brand] and would love to explore a collaboration. I can support the full creative cycle — concept, shoot planning, filming and editing — and create Reels, UGC videos, product demos, styling content and photo/video assets at home or outdoors. Would you be open to discussing a potential partnership? I’d be happy to share a few creative ideas.`;
}
function brandView(){
 const counts=BRAND_STAGES.slice(0,8).map(stage=>({stage,count:state.brands.filter(b=>b.stage===stage).length}));
 const sorted=state.brands.slice().sort((a,b)=>{if(!a.followUp)return 1;if(!b.followUp)return -1;return a.followUp.localeCompare(b.followUp)});
 const brandCards=sorted.length?sorted.map(b=>`
  <article class="brand-record">
   <div class="brand-record-top"><div><div class="brand-category">${esc(b.category||"Категорію не вказано")} · ${esc(b.country||"Країну не вказано")}</div><h3>${esc(b.name)}</h3></div><span class="priority-label priority-${esc((b.priority||"Середній").toLowerCase())}">${esc(b.priority||"Середній")} пріоритет</span></div>
   <div class="brand-record-meta">${b.website?`<a href="${esc(safeHttpUrl(b.website))}" target="_blank" rel="noopener">Сайт ↗</a>`:""} ${b.instagram?`<a href="${esc(safeHttpUrl(b.instagram))}" target="_blank" rel="noopener">Instagram ↗</a>`:""} ${b.email?`<span>${esc(b.email)}</span>`:""}</div>
   ${b.angle?`<p class="brand-angle">${esc(b.angle)}</p>`:""}
   ${b.notes?`<p class="brand-notes">${esc(b.notes)}</p>`:""}
   <div class="brand-record-bottom"><label>Етап <select data-brand-stage="${b.id}">${BRAND_STAGES.map(s=>`<option ${b.stage===s?"selected":""}>${s}</option>`).join("")}</select></label><span class="follow-date">${b.followUp?"Follow-up: "+dateLabel(b.followUp):"Follow-up не заплановано"}</span></div>
   <div class="item-actions"><button class="mini-btn" data-copy-brand="${b.id}" data-copy-kind="dm">Скопіювати DM</button><button class="mini-btn" data-copy-brand="${b.id}" data-copy-kind="email">Email</button><button class="mini-btn" data-copy-brand="${b.id}" data-copy-kind="followup">Follow-up</button><button class="mini-btn delete" data-delete="brands" data-id="${b.id}">Видалити</button></div>
  </article>`).join(""):empty("Додай перший бренд, з яким хочеш співпрацювати. Тут буде твоя база контактів і статусів.");
 return head("brands",`<button class="btn" data-action="copy-general-dm">↗ Шаблон DM</button><button class="btn primary" data-action="focus-brand-form">＋ Додати бренд</button>`)+`
 <section class="brand-intro"><div><div class="eyebrow">YOUR COLLABORATION PIPELINE</div><h2>Від першого контакту до оплаченої співпраці.</h2><p>Одна база для брендів, UGC-запитів, контактів, follow-up та домовленостей. Працюй зі своїм особистим акаунтом.</p></div><div class="brand-intro-mark">✦</div></section>
 <div class="brand-stage-grid">${counts.map(x=>`<div class="brand-stage-count"><small>${esc(x.stage)}</small><b>${x.count}</b></div>`).join("")}</div>
 <div class="brand-layout">
  <section class="brand-form-wrap" id="brandFormWrap">${formBox("brand","Додати бренд до бази",formField("Назва бренду","name","Brand name")+selectField("Категорія","category",BRAND_CATEGORIES)+selectField("Країна","country",BRAND_COUNTRIES)+formField("Сайт","website","https://brand.com")+formField("Instagram","instagram","https://instagram.com/brand")+formField("Контакт / email","email","PR, marketing або partnerships")+selectField("Пріоритет","priority",["Високий","Середній","Низький"])+selectField("Етап","stage",BRAND_STAGES)+formField("Наступний контакт","followUp","","date")+formField("Ідея співпраці","angle","Який формат і чому бренду це підходить?","textarea",true)+formField("Нотатки","notes","Контактна особа, умови, відповідь, домовленості","textarea",true),"Зберегти бренд")}</section>
  <section class="brand-list-wrap"><div class="brand-list-head"><div><div class="eyebrow">BRAND DATABASE</div><h2>Мої потенційні партнери <span>${state.brands.length}</span></h2></div></div><div class="brand-record-list">${brandCards}</div></section>
 </div>
 <div class="brand-pitch-grid">
  <section class="side-panel"><div class="eyebrow">OUTREACH / INSTAGRAM DM</div><h3>Перше повідомлення</h3><p>Короткий англомовний шаблон. Перед надсиланням додай конкретну деталь про бренд і персональну ідею.</p><button class="btn primary" data-action="copy-general-dm">Скопіювати DM</button></section>
  <section class="side-panel"><div class="eyebrow">OUTREACH / EMAIL</div><h3>Комерційна пропозиція</h3><p>Лист із переліком форматів: Reels, UGC, product demo, styling та фото/відео assets. Без вигаданих цифр охоплення.</p><button class="btn primary" data-action="copy-general-email">Скопіювати email</button></section>
 </div>
 <div class="brand-pitch-grid">
  <section class="side-panel"><div class="eyebrow">MEDIA KIT CHECKLIST</div><h3>Що підготувати до першого пітчу</h3><div class="focus-row"><span>01</span><div><b>Короткий профіль англійською</b><small>Ніша, формат контенту, мови та країни аудиторії.</small></div></div><div class="focus-row"><span>02</span><div><b>3–5 сильних прикладів</b><small>Reels, UGC, product demo, styling або travel.</small></div></div><div class="focus-row"><span>03</span><div><b>Актуальні Insights</b><small>Охоплення, середні перегляди, географія й залученість.</small></div></div><div class="focus-row"><span>04</span><div><b>Умови виробництва</b><small>Deliverables, строки, кількість правок, usage rights та paid ads.</small></div></div><button class="btn" data-tab="strategist">Внести статистику ↗</button></section>
  <section class="side-panel"><div class="eyebrow">YOUR CREATOR POSITIONING</div><h3>Твоя сильна сторона</h3><p>Повний цикл створення контенту: концепція, організація зйомки, фото й відео, монтаж, візуальна подача та публікація. У пропозиціях брендам акцентуй на готовому контенті й продакшені, а не лише на кількості підписників.</p><button class="btn" data-tab="brain">Переглянути профіль ↗</button></section>
 </div>
 <div class="tip">Початковий список країн і категорій уже врахований. Контакти брендів не вигадуються: додавай перевірені PR, influencer marketing або partnerships адреси. Умови й ціни фіксуй після відповіді бренду.</div>`;
}
const REFERENCE_STARTERS=[
 {title:"Perfume / sensory story",category:"Perfume / beauty",format:"Reel",brief:"Побудуй ролик навколо відчуттів: флакон, текстура, нанесення, деталі образу, атмосфера та короткий опис аромату.",check:"Перший кадр; макроплани; світло на склі; темп монтажу; титри; фінальний кадр із продуктом."},
 {title:"Outfit transition / city look",category:"Fashion / styling",format:"Reel",brief:"Один базовий предмет одягу у трьох образах. Зйомка вдома та продовження на вулиці.",check:"Зрозумілий перший кадр; переходи; повний силует; деталі тканини; природний рух; збереження цілісності образу."},
 {title:"UGC product demo",category:"UGC / product",format:"Reel",brief:"Покажи продукт у реальному використанні: проблема або потреба, демонстрація, деталі та особисте враження.",check:"Хук до 2 секунд; продукт у кадрі; реальна демонстрація; читабельні титри; конкретна користь; природний CTA."},
 {title:"Hotel / travel mini-guide",category:"Travel / hotels",format:"Reel",brief:"Короткий візуальний огляд локації: вхід, номер, вид, сніданок, деталі сервісу та одна причина зберегти місце.",check:"Сильний establishing shot; послідовність локацій; рух камери; деталі; геолокація; корисна інформація."},
 {title:"Sportswear in motion",category:"Sportswear",format:"Reel",brief:"Покажи посадку та поведінку одягу в русі: прогулянка, тренування або активність на вулиці.",check:"Рух у перших кадрах; посадка; тканина; комфорт; кілька ракурсів; природне освітлення."},
 {title:"Accessories / detail edit",category:"Watches & accessories",format:"Reel / carousel",brief:"Зроби акцент на матеріалах, фактурі, застібках, блиску та поєднанні аксесуара з повсякденним образом.",check:"Макродеталі; масштаб у кадрі; чистий фон; поєднання з образом; ритм; фінальний загальний план."}
];
function referencesView(){
 const saved=state.references.slice().reverse();
 const cards=saved.length?saved.map(r=>`
  <article class="reference-card">
   ${r.imageData?`<img class="reference-image" src="${r.imageData}" alt="${esc(r.title)}">`: `<div class="reference-placeholder"><span>▧</span><small>${esc(r.format||"REFERENCE")}</small></div>`}
   <div class="reference-card-body"><div class="reference-meta">${esc(r.category||"Без категорії")} · ${esc(r.platform||"Джерело не вказано")}</div><h3>${esc(r.title)}</h3>${r.tags?`<div class="reference-tags">${esc(r.tags)}</div>`:""}${r.notes?`<p>${esc(r.notes)}</p>`:""}<div class="reference-actions">${safeHttpUrl(r.url)?`<a href="${esc(safeHttpUrl(r.url))}" target="_blank" rel="noopener">Відкрити джерело ↗</a>`:""}<button class="mini-btn delete" data-delete="references" data-id="${r.id}">Видалити</button></div></div>
  </article>`).join(""):empty("Тут зберігатимуться приклади Reels, TikTok, Pinterest, профілі брендів, кадрування, монтаж і візуальні рішення.");
 return head("references",`<button class="btn primary" data-action="focus-reference-form">＋ Додати референс</button>`)+`
 <section class="reference-intro"><div><div class="eyebrow">YOUR CREATIVE LIBRARY</div><h2>Збирай приклади. Розбирай механіку. Адаптуй під свій стиль.</h2><p>Зберігай посилання на Reels, TikTok, Pinterest і сайти брендів, додавай скриншоти та записуй, що саме хочеш повторити або адаптувати.</p></div><div class="reference-counter"><b>${state.references.length}</b><span>ЗБЕРЕЖЕНО</span></div></section>
 <div class="reference-layout">
  <section class="reference-form card" id="referenceFormWrap"><div class="card-head"><h2>Додати референс</h2><span class="pill blue">REFERENCE INBOX</span></div>
   <form data-form="reference"><div class="form-grid">
    ${formField("Назва","title","Наприклад, perfume unboxing")}
    ${selectField("Категорія","category",["Fashion","Lingerie","Beauty","Perfume","Sportswear","Accessories","Travel / Hotels","UGC / Product","Editing / Visual style","Profile / Branding"])}
    ${selectField("Формат","format",["Reel","TikTok","Carousel","Story","Photo","Profile","Website / Campaign"])}
    ${selectField("Джерело","platform",["Instagram","TikTok","Pinterest","YouTube","Website","Other"])}
    ${formField("Посилання","url","https://...","url",true)}
    ${formField("Теги","tags","hook, lighting, transition, styling")}
    ${formField("Що саме беремо в роботу?","notes","Хук, ракурси, світло, монтаж, структура, подача продукту...","textarea",true)}
    <div class="field full"><label>Скріншот або фото референсу</label><input type="file" accept="image/*" data-reference-upload><input type="hidden" name="imageData"><input type="hidden" name="imageName"><div class="reference-upload-preview" id="referenceUploadPreview"><small>Зображення буде стиснуте перед локальним збереженням.</small></div></div>
   </div><div class="form-actions"><button class="btn primary" type="submit">Зберегти референс</button></div></form>
  </section>
  <section class="reference-saved"><div class="brand-list-head"><div><div class="eyebrow">SAVED REFERENCES</div><h2>Моя бібліотека</h2></div></div><div class="reference-grid">${cards}</div></section>
 </div>
 <section class="reference-starters"><div class="home-section-head"><div><div class="eyebrow">STARTER REFERENCE BRIEFS</div><h2>Початкові напрямки для пошуку</h2></div><span class="muted small">6 CREATIVE PROMPTS</span></div><p class="muted small">Це не вигадані приклади чужих акаунтів, а готові брифи для пошуку референсів під твої рекламні категорії.</p><div class="reference-starter-grid">${REFERENCE_STARTERS.map((x,i)=>`<article class="reference-starter"><div class="reference-starter-top"><span>0${i+1}</span><small>${esc(x.category)} · ${esc(x.format)}</small></div><h3>${esc(x.title)}</h3><p>${esc(x.brief)}</p><div class="reference-check"><b>Що аналізувати</b><span>${esc(x.check)}</span></div><button class="mini-btn" data-save-reference-idea="${i}">＋ Додати в бібліотеку</button></article>`).join("")}</div></section>
 <div class="tip">Скріншоти стискаються до JPEG і зберігаються в локальному сховищі браузера. Для перенесення на інший пристрій експортуй резервну копію; не очищай дані Safari без копії.</div>`;
}
