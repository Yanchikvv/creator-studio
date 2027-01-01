const SECTIONS = [
  ["home","⌂","Головна"],["strategist","◉","Стратег"],["editor","✂","Редактор"],["brands","✧","Бренди"],["references","▧","Референси"],
  ["carousels","▤","Каруселі"],["trials","◇","Trial Reels"],["scripts","✎","Сценарист"],
  ["social","◎","Social Manager"],["calendar","▦","Календар"],["footage","▣","Footage"],
  ["brain","✧","Brain"],["styles","◈","Стилі"]
];
const TITLES = {
 home:["Твоя робоча панель","Огляд контенту, задач і наступних публікацій."],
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
const KEY = "creator-studio-v1";
const fresh = () => ({
 posts:[], scripts:[], editor:[], carousels:[], trials:[], comments:[], footage:[], styles:[], brands:[], references:[],
 analytics:{followers:"",reach:"",likes:"",comments:"",saves:"",shares:"",period:""},
 brain:{
  voice:"English-first, natural, confident and visually driven. Short hooks, clear storytelling, polished but personal delivery.",
  audience:"Lifestyle, fashion, beauty and travel audiences across Germany, Poland, Greece, Italy, France, the UK, the Netherlands and the US.",
  pillars:"Fashion & outfits; lingerie and styling; beauty and perfumes; sportswear and active lifestyle; travel and hotels; creator behind-the-scenes and UGC.",
  rules:"One personal Instagram account. Main video language: English. Grow through Reels, Trial Reels and pinned posts. No direct selling through Stories for now. Able to film at home and outdoors. Initial tools budget: €0; workflow must work on iPhone and iPad.",
  offers:"UGC video; product demo and unboxing; lifestyle Reels; outfit and styling content; beauty/perfume content; photo and video assets; travel and hotel content; paid brand collaborations."
 },
 active:"home"
});
let state = load();
function load(){
 try{
  const raw=JSON.parse(localStorage.getItem(KEY)||"{}");
  const base=fresh();
  for(const key of ["posts","scripts","editor","carousels","trials","comments","footage","styles","brands","references"]){
   if(Array.isArray(raw[key]))base[key]=raw[key];
  }
  if(raw.analytics&&typeof raw.analytics==="object")base.analytics={...base.analytics,...raw.analytics};
  if(raw.brain&&typeof raw.brain==="object")base.brain={...base.brain,...raw.brain};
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
 document.getElementById("sideNav").innerHTML=SECTIONS.map(s=>navButton(s)).join("");
 const mobileIds=["home","strategist","editor","scripts","calendar","carousels","trials","social","footage","brain","styles"];
 document.getElementById("mobileNav").innerHTML=mobileIds.map(id=>navButton(SECTIONS.find(s=>s[0]===id))).join("");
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
