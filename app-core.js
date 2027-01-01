const SECTIONS = [
  ["home","⌂","Головна"],["copilot","✦","AI Co-pilot"],["strategist","◉","Стратег"],["editor","✂","Редактор"],["brands","✧","Бренди"],["references","▧","Референси"],
  ["carousels","▤","Каруселі"],["trials","◇","Trial Reels"],["scripts","✎","Сценарист"],
  ["social","◎","Social Manager"],["calendar","▦","Календар"],["footage","▣","Footage"],
  ["brain","✧","Brain"],["styles","◈","Стилі"]
];
const TITLES = {
 home:["Твоя робоча панель","Ідеї, зйомки, сценарії та наступні кроки — в одному місці."],
 copilot:["AI Creative Director","Готові концепції та сценарії для Reels під твої ніші й цілі."],
 strategist:["Стратег","Внось статистику Instagram і відстежуй динаміку контенту."],
 editor:["Редактор Reels","Готуй монтажні завдання, структуру роликів і технічні примітки."],
 carousels:["Конструктор каруселей","Створюй структуру слайдів і перевіряй послідовність подачі."],
 trials:["Trial Reels","Порівнюй тестові хуки та результати пробних роликів."],
 scripts:["Сценарист","Зберігай сценарії, хуки, сцени та заклики до дії."],
 social:["Social Manager","Веди список коментарів і готуй відповіді."],
 calendar:["Контент-календар","Плануй публікації та контролюй їхній статус."],
 footage:["Бібліотека Footage","Каталогізуй відеоматеріали за темами та проєктами."],
 brain:["Brain — база бренду","Зберігай позиціонування, тон комунікації та контентні опори."],
 styles:["Стилі монтажу","Фіксуй повторювані правила монтажу й оформлення."],
 brands:["Brand Partnerships","Веди базу брендів, контакти, пропозиції та статуси співпраці."],
 references:["Reference Library","Збирай візуальні референси, посилання, приклади подачі та монтажні прийоми."]
};

const STARTER_BRANDS=[
 {id:"seed-alpa",name:"Alpa Knitwear",country:"Фінляндія",category:"Fashion / одяг",website:"https://alpaknitwear.com/pages/alpa-creator-program",instagram:"",email:"collab@alpaknitwear.com",priority:"Високий",stage:"Дослідити",followUp:"",angle:"Premium knitwear styling: English voiceover, outfit details and a natural try-on Reel.",notes:"Офіційна Creator Program. Приймають європейських fashion/lifestyle creators; для voiceover перевага англійській. Новим креаторам можуть запропонувати продукт, досвідченим або постійним партнерам — оплату за контент. Уточнити usage rights та paid-ad usage."},
 {id:"seed-chillmind",name:"CHILLMIND",country:"Німеччина",category:"Fashion / одяг",website:"https://www.chillmind.co/de/pages/creator-partnerships",instagram:"",email:"",priority:"Високий",stage:"Дослідити",followUp:"",angle:"Denim fit-check, 2–3 styling looks and an outdoor outfit Reel.",notes:"Офіційна Creator Partnerships сторінка. Вказано публічний Instagram або TikTok від 1 000 підписників; для відібраних креаторів — щомісячна оплата та безкоштовний denim. Перевірити відповідність критерію до подачі."},
 {id:"seed-jann",name:"Jann Products",country:"Нідерланди",category:"Perfume / парфуми",website:"https://www.jannproducts.nl/creators",instagram:"",email:"",priority:"Високий",stage:"Дослідити",followUp:"",angle:"Perfume and bodycare UGC: sensory close-ups, product routine, fragrance storytelling and short-form video.",notes:"Офіційна creator application. Працюють із парфумерними та bodycare-брендами; залежно від кампанії можливі продукти, фіксована оплата або довгострокова співпраця. Подача через форму на сайті."},
 {id:"seed-akt",name:"AKT London",country:"Велика Британія",category:"Beauty / косметика",website:"https://www.aktlondon.com/pages/partner-with-us",instagram:"",email:"joelle@aktlondon.com",priority:"Середній",stage:"Дослідити",followUp:"",angle:"Premium bodycare UGC: product demo, daily routine and active-lifestyle use case.",notes:"Офіційна сторінка вказує Joelle та partnerships@aktlondon.com для brand partnerships; influencer, ambassador та UGC enquiries спрямовують до affiliate centre. Персоналізувати пропозицію під deodorant/bodycare."},
 {id:"seed-levefit",name:"LeveFit",country:"Велика Британія",category:"Sportswear / спорт",website:"https://www.levefitclub.com/en-au/pages/join-the-levefit-family",instagram:"https://www.instagram.com/levefit.club/",email:"contact@levefit.de",priority:"Високий",stage:"Дослідити",followUp:"",angle:"Activewear in motion: fit, comfort, outdoor movement and lifestyle training Reel.",notes:"Офіційна сторінка Brand Partner запрошує fitness/lifestyle creators; просить profile links та audience metrics. Зазначені довгострокові партнерства, продукти та умови за результатами. Контакт для заявок: contact@levefit.de."},
 {id:"seed-mrwear",name:"MR WEAR",country:"Польща",category:"Fashion / одяг",website:"https://www.mrwear.pl/wspolpraca/?lang=en",instagram:"",email:"marianarybkina@mrwear.pl",priority:"Середній",stage:"Дослідити",followUp:"",angle:"Minimal streetwear styling, outfit transitions and short-form fashion content.",notes:"Офіційна сторінка collaboration приймає creator enquiries для Instagram, TikTok та YouTube; контакт marianarybkina@mrwear.pl. Перевірити логістику доставки й відповідність стилю бренду."},
 {id:"seed-debriefed",name:"Debriefed",country:"Велика Британія",category:"Fashion / одяг",website:"https://debriefed.co.uk/pages/press-and-influencers",instagram:"",email:"",priority:"Середній",stage:"Дослідити",followUp:"",angle:"Lifestyle / gifting / styling concept; only pitch if the product and audience fit naturally.",notes:"Британський men's lifestyle бренд: underwear, clothing, accessories та grooming. Є офіційна форма для creators; бренд відкритий до UGC і paid collaborations. Ніша чоловіча, тому перевірити релевантність твоєму контенту перед зверненням."},
 {id:"seed-vmens",name:"VMEN'S",country:"Данія",category:"Beauty / косметика",website:"https://www.vmens.com/pages/creator-partnerships",instagram:"",email:"office@vmens.com",priority:"Низький",stage:"Дослідити",followUp:"",angle:"Men's skincare routine or gifting-style product demo; consider only if you can create a natural audience fit.",notes:"Офіційна Creator Partnerships програма для men's skincare/grooming. Можливі gifting, affiliate, paid campaigns та ambassador collaborations; контакт для media/partnerships — office@vmens.com. Нішевий fit, перевірити перед пітчем."}
];
const STARTER_REFERENCES=[
 {id:"ref-alpa-program",title:"Alpa — Creator Program",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://alpaknitwear.com/pages/alpa-creator-program",tags:"fashion, knitwear, UGC, Europe",notes:"Приклад програми, де цінують якість креативу й англомовний voiceover; є оплата за контент для досвідчених партнерів."},
 {id:"ref-chillmind-program",title:"CHILLMIND — Creator Partnerships",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://www.chillmind.co/de/pages/creator-partnerships",tags:"denim, fashion, monthly fee",notes:"Орієнтир для подачі fashion creator: fit-check, styling, регулярність та умови щомісячної співпраці."},
 {id:"ref-jann-program",title:"Jann Products — Creators",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://www.jannproducts.nl/creators",tags:"perfume, bodycare, UGC",notes:"Програма для creators у парфумерії та bodycare; можливі gifted, fixed fee та довгострокові кампанії."},
 {id:"ref-akt-program",title:"AKT London — Partner With Us",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://www.aktlondon.com/pages/partner-with-us",tags:"bodycare, beauty, partnerships",notes:"Офіційний шлях до brand partnerships та окремий affiliate centre для UGC/ambassador enquiries."},
 {id:"ref-levefit-program",title:"LeveFit — Brand Partner",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://www.levefitclub.com/en-au/pages/join-the-levefit-family",tags:"sportswear, active lifestyle, ambassador",notes:"Програма для fitness/lifestyle creators; у заявці просять профіль і показники аудиторії."},
 {id:"ref-mrwear-program",title:"MR WEAR — Collaboration",category:"Brand partnership",format:"Creator program",platform:"Official website",url:"https://www.mrwear.pl/wspolpraca/?lang=en",tags:"streetwear, fashion, Poland",notes:"Офіційний контакт для creator collaborations і спільного контенту."}
];

const KEY = "creator-studio-v1";
const fresh = () => ({
 posts:[], scripts:[], editor:[], carousels:[], trials:[], comments:[], footage:[], styles:[], brands:STARTER_BRANDS.map(x=>({...x})), references:STARTER_REFERENCES.map(x=>({...x})),
 analytics:{followers:"",reach:"",likes:"",comments:"",saves:"",shares:"",period:""},
 brain:{
  voice:"English-first, natural, confident and visually driven. Short hooks, clear storytelling, polished but personal delivery.",
  audience:"Lifestyle, fashion, beauty and travel audiences across Germany, Poland, Greece, Italy, France, the UK, the Netherlands and the US.",
  pillars:"Fashion & outfits; lingerie and styling; beauty and perfumes; sportswear and active lifestyle; travel and hotels; creator behind-the-scenes and UGC.",
  rules:"One personal Instagram account. Main video language: English. Grow through Reels, Trial Reels and pinned posts. No direct selling through Stories for now. Able to film at home and outdoors. Initial tools budget: €0; workflow must work on iPhone and iPad.",
  offers:"UGC video; product demo and unboxing; lifestyle Reels; outfit and styling content; beauty/perfume content; photo and video assets; travel and hotel content; paid brand collaborations."
 },
 active:"home", copilotDraft:null, calendarMonth:new Date().toISOString().slice(0,7), seedVersion:4
});
let state = load();
function load(){
 try{
  const raw=JSON.parse(localStorage.getItem(KEY)||"{}");
  const base=fresh();
  for(const key of ["posts","scripts","editor","carousels","trials","comments","footage","styles","brands","references"]){
   if(Array.isArray(raw[key])){if((key==="brands"||key==="references")&&raw[key].length===0&&Number(raw.seedVersion||0)<3)continue;base[key]=raw[key]}
  }
  if(raw.analytics&&typeof raw.analytics==="object")base.analytics={...base.analytics,...raw.analytics};
  if(raw.copilotDraft&&typeof raw.copilotDraft==="object")base.copilotDraft=raw.copilotDraft;
  if(typeof raw.calendarMonth==="string"&&/^\\d{4}-\\d{2}$/.test(raw.calendarMonth))base.calendarMonth=raw.calendarMonth;
  if(raw.brain&&typeof raw.brain==="object"){for(const key of Object.keys(base.brain)){if(typeof raw.brain[key]==="string"&&raw.brain[key].trim())base.brain[key]=raw.brain[key]}}
  if(SECTIONS.some(section=>section[0]===raw.active))base.active=raw.active;
  return base;
 }catch(e){return fresh()}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));return true}
 catch(e){console.warn("Creator Studio: local save unavailable",e);return false}
}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function navButton(s,compact=false){return `<button class="nav-link ${state.active===s[0]?"active":""}" data-tab="${s[0]}"><span class="nav-icon">${s[1]}</span><span>${s[2]}</span></button>`}
function renderNav(){
 const groups=[
  ["PLAN & CREATE",["home","calendar","copilot","scripts","editor","carousels"]],
  ["GROW & CONNECT",["strategist","trials","brands","social"]],
  ["YOUR LIBRARY",["footage","references","brain","styles"]]
 ];
 document.getElementById("sideNav").innerHTML=groups.map(([label,ids])=>`<div class="nav-group"><div class="nav-group-label">${label}</div>${ids.map(id=>navButton(SECTIONS.find(s=>s[0]===id))).join("")}</div>`).join("");
 const mobileIds=["home","calendar","copilot","footage","strategist"];
 document.getElementById("mobileNav").innerHTML=mobileIds.map(id=>navButton(SECTIONS.find(s=>s[0]===id),true)).join("")+`<button class="nav-link mobile-more" data-action="open-menu"><span class="nav-icon">＋</span><span>Ще</span></button>`;
}
function head(id,actions=""){
 const [title,sub]=TITLES[id];
 return `<div class="page-head"><div><div class="eyebrow">CREATOR WORKSPACE / ${id.toUpperCase()}</div><h1>${title}</h1><p class="page-subtitle">${sub}</p></div><div class="head-actions">${actions}</div></div>`;
}
function card(title,body,extra=""){return `<section class="card ${extra}"><div class="card-head"><h2>${title}</h2></div>${body}</section>`}
function empty(text){return `<div class="empty"><div class="empty-icon">◇</div>${text}</div>`}
function dateLabel(d){if(!d)return "Без дати";try{return new Date(d+"T12:00:00").toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"})}catch(e){return d}}
function statusPill(s){const c=s==="Опубліковано"||s==="Готово"?"green":s==="У роботі"?"blue":"purple";return `<span class="pill ${c}">${esc(s||"Ідея")}</span>`}
function rows(items,fields,emptyText){
 if(!items.length)return empty(emptyText);
 return `<div class="list">${items.slice().reverse().map((it,idx)=>`<div class="list-row"><div class="grow"><b>${esc(it[fields.title]||"Без назви")}</b><p>${esc(it[fields.sub]||"")}</p>${it.status?statusPill(it.status):""}${it.date?` <span class="pill">${dateLabel(it.date)}</span>`:""}</div><button class="mini-btn delete" data-delete="${fields.collection}" data-id="${it.id}">Видалити</button></div>`).join("")}</div>`;
}
function metric(label,value,foot,icon){return `<div class="card"><div class="card-head"><span class="metric-label">${label}</span><span class="metric-icon">${icon}</span></div><div class="metric-value">${value}</div><div class="metric-foot">${foot}</div></div>`}
function safeHttpUrl(value=""){try{const u=new URL(String(value));return ["http:","https:"].includes(u.protocol)?u.href:""}catch(e){return ""}}
