'use strict';
const BUILTIN_SOURCES=[
  {id:'ara',name:'القنوات العربية الشاملة – iptv-org',url:'https://iptv-org.github.io/iptv/languages/ara.m3u',kind:'m3u',builtin:true},
  {id:'eg',name:'باقة مصر – iptv-org',url:'https://iptv-org.github.io/iptv/countries/eg.m3u',kind:'m3u',builtin:true},
  {id:'sa',name:'باقة السعودية – iptv-org',url:'https://iptv-org.github.io/iptv/countries/sa.m3u',kind:'m3u',builtin:true},
  {id:'ae',name:'باقة الإمارات – iptv-org',url:'https://iptv-org.github.io/iptv/countries/ae.m3u',kind:'m3u',builtin:true},
  {id:'qa',name:'باقة قطر – iptv-org',url:'https://iptv-org.github.io/iptv/countries/qa.m3u',kind:'m3u',builtin:true},
  {id:'kw',name:'باقة الكويت – iptv-org',url:'https://iptv-org.github.io/iptv/countries/kw.m3u',kind:'m3u',builtin:true},
  {id:'ma',name:'باقة المغرب – iptv-org',url:'https://iptv-org.github.io/iptv/countries/ma.m3u',kind:'m3u',builtin:true},
  {id:'jo',name:'باقة الأردن – iptv-org',url:'https://iptv-org.github.io/iptv/countries/jo.m3u',kind:'m3u',builtin:true},
  {id:'lb',name:'باقة لبنان – iptv-org',url:'https://iptv-org.github.io/iptv/countries/lb.m3u',kind:'m3u',builtin:true},
  {id:'iq',name:'باقة العراق – iptv-org',url:'https://iptv-org.github.io/iptv/countries/iq.m3u',kind:'m3u',builtin:true},
  {id:'tn',name:'باقة تونس – iptv-org',url:'https://iptv-org.github.io/iptv/countries/tn.m3u',kind:'m3u',builtin:true},
  {id:'dz',name:'باقة الجزائر – iptv-org',url:'https://iptv-org.github.io/iptv/countries/dz.m3u',kind:'m3u',builtin:true},
  {id:'sports',name:'الرياضة العالمية – iptv-org',url:'https://iptv-org.github.io/iptv/categories/sports.m3u',kind:'m3u',builtin:true},
  {id:'movies',name:'قنوات الأفلام المباشرة – iptv-org',url:'https://iptv-org.github.io/iptv/categories/movies.m3u',kind:'m3u',builtin:true},
  {id:'series',name:'قنوات الدراما المباشرة – iptv-org',url:'https://iptv-org.github.io/iptv/categories/series.m3u',kind:'m3u',builtin:true},
  {id:'kids',name:'قنوات الأطفال والأنمي – iptv-org',url:'https://iptv-org.github.io/iptv/categories/kids.m3u',kind:'m3u',builtin:true},
  {id:'news',name:'قنوات الأخبار – iptv-org',url:'https://iptv-org.github.io/iptv/categories/news.m3u',kind:'m3u',builtin:true},
  {id:'religious',name:'قنوات القرآن والإسلاميات – iptv-org',url:'https://iptv-org.github.io/iptv/categories/religious.m3u',kind:'m3u',builtin:true},
  {id:'doc',name:'قنوات الوثائقيات – iptv-org',url:'https://iptv-org.github.io/iptv/categories/documentary.m3u',kind:'m3u',builtin:true},
  {id:'music',name:'قنوات الموسيقى – iptv-org',url:'https://iptv-org.github.io/iptv/categories/music.m3u',kind:'m3u',builtin:true},
  {id:'ft_eg',name:'مصر (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8',kind:'m3u',builtin:true},
  {id:'ft_sa',name:'السعودية (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8',kind:'m3u',builtin:true},
  {id:'ft_ae',name:'الإمارات (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8',kind:'m3u',builtin:true},
  {id:'ft_qa',name:'قطر (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8',kind:'m3u',builtin:true},
  {id:'ft_lb',name:'لبنان (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8',kind:'m3u',builtin:true},
  {id:'ft_iq',name:'العراق (بث مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_iraq.m3u8',kind:'m3u',builtin:true},
  {id:'ft_news_ar',name:'أخبار عربية – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_news_ar.m3u8',kind:'m3u',builtin:true},
  {id:'ft_movies',name:'قنوات أفلام FAST – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_movies.m3u8',kind:'m3u',builtin:true},
  {id:'ft_uk',name:'باقة بريطانيا UK – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_uk.m3u8',kind:'m3u',builtin:true},
  {id:'ft_usa',name:'باقة أمريكا USA – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_usa.m3u8',kind:'m3u',builtin:true}
];

const BOUQUET_ORDER=[
  'الكل',
  '⚽ كرة القدم والرياضة العربية',
  '🇪🇬 باقة مصر',
  '🇸🇦 باقة السعودية',
  '🇦🇪 باقة الخليج',
  '🇲🇦 باقة المغرب العربي',
  '🇱🇧 باقة الشام والعراق',
  '📰 باقة الأخبار',
  '🎬 باقة السينما والأفلام',
  '📺 باقة الدراما والمسلسلات',
  '👶 باقة الأطفال والأنمي',
  '🕌 باقة القرآن والإسلاميات',
  '🌍 باقة الوثائقيات',
  '🎵 باقة الموسيقى والمنوعات',
  '⚽ رياضة عالمية',
  '📡 قنوات عامة'
];

const PLAYER_ENGINES=[
  ['auto','⚡ تلقائي ذكي (موصى به)'],
  ['hls','🚀 HLS Turbo (سريع بدون تقطيع)'],
  ['mpegts','📡 MPEG-TS (لقنوات TS و Xtream)'],
  ['native','📱 HTML5 مباشر (خفيف)']
];

const SOURCE_MIRRORS={
  ara:['https://cdn.jsdelivr.net/gh/iptv-org/iptv@master/streams/ar.m3u','https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_news_ar.m3u8'],
  eg:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8'],
  sa:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8'],
  ae:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8'],
  qa:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8'],
  lb:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8'],
  iq:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_iraq.m3u8'],
  ft_eg:['https://iptv-org.github.io/iptv/countries/eg.m3u'],
  ft_sa:['https://iptv-org.github.io/iptv/countries/sa.m3u'],
  ft_ae:['https://iptv-org.github.io/iptv/countries/ae.m3u'],
  ft_qa:['https://iptv-org.github.io/iptv/countries/qa.m3u'],
  ft_lb:['https://iptv-org.github.io/iptv/countries/lb.m3u'],
  ft_iq:['https://iptv-org.github.io/iptv/countries/iq.m3u'],
  ft_news_ar:['https://iptv-org.github.io/iptv/categories/news.m3u'],
  ft_movies:['https://iptv-org.github.io/iptv/categories/movies.m3u'],
  ft_uk:['https://iptv-org.github.io/iptv/countries/uk.m3u'],
  ft_usa:['https://iptv-org.github.io/iptv/countries/us.m3u']
};

const SYNC_MS=15*60*1000;
const $=s=>document.querySelector(s);
const read=(k,fb)=>{try{const v=localStorage.getItem(k);return v===null?fb:JSON.parse(v);}catch(_){return fb;}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(_){return false;}};

const CacheDB=(()=>{
  let dbPromise=null;
  function open(){
    if(dbPromise)return dbPromise;
    if(typeof indexedDB==='undefined')return Promise.resolve(null);
    dbPromise=new Promise(resolve=>{
      try{
        const req=indexedDB.open('alsalahy_tv_web_cache',1);
        req.onupgradeneeded=()=>req.result.createObjectStore('sources');
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>resolve(null);
      }catch(_){resolve(null);}
    });
    return dbPromise;
  }
  async function getAll(){
    const db=await open();
    if(!db)return read('cache',{});
    return new Promise(resolve=>{
      try{
        const tx=db.transaction('sources','readonly');
        const out={};
        const cur=tx.objectStore('sources').openCursor();
        cur.onsuccess=e=>{const c=e.target.result;if(c){out[c.key]=c.value;c.continue();}else resolve(out);};
        cur.onerror=()=>resolve({});
      }catch(_){resolve({});}
    });
  }
  async function put(key,val){
    const db=await open();
    if(!db){write('cache',{...read('cache',{}),[key]:val});return;}
    return new Promise(resolve=>{
      try{const tx=db.transaction('sources','readwrite');tx.objectStore('sources').put(val,key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>resolve(false);}
      catch(_){resolve(false);}
    });
  }
  async function del(key){
    const db=await open();
    if(!db){const c=read('cache',{});delete c[key];write('cache',c);return;}
    return new Promise(resolve=>{
      try{const tx=db.transaction('sources','readwrite');tx.objectStore('sources').delete(key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>resolve(false);}
      catch(_){resolve(false);}
    });
  }
  return {getAll,put,del};
})();

const state={
  liveBouquet:'⚽ كرة القدم والرياضة العربية',
  liveQuery:'',
  liveScope:'all',
  disabledBuiltins:new Set(read('disabledBuiltins',[])),
  sources:read('sources',[]),
  playerEngine:read('playerEngine','auto'),
  streamHealth:read('streamHealth',{}),
  cache:{},
  channels:[],
  busy:false,
  syncText:'',
  limit:60,
  lastFocus:null,
  lastPlayedId:null
};

function request(url){
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),25000);
  return fetch(url,{signal:ctrl.signal,cache:'no-store'})
    .then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.text();})
    .finally(()=>clearTimeout(t));
}
async function requestJson(url){return JSON.parse(await request(url));}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function button(label,cls,fn){const b=el('button',(cls||'secondary')+' focusable',label);b.type='button';b.addEventListener('click',fn);return b;}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),3000);}

function activeSources(){
  const builtins=BUILTIN_SOURCES.filter(s=>!state.disabledBuiltins.has(s.id));
  const custom=state.sources.map(s=>({kind:s.kind||'m3u',id:s.id||s.url,...s}));
  return [...builtins,...custom];
}
function sourceKey(src){
  if(src.kind==='xtream')return 'xtream:'+src.id;
  if(src.kind==='ott')return 'ott:'+src.id;
  return src.url;
}

function rebuild(){
  const merged=new Map();
  for(const src of activeSources()){
    const items=state.cache[sourceKey(src)]?.channels||[];
    for(const item of items){
      if(['movie','series','xtream_series','jellyfin_series','ott_series'].includes(item.type))continue;
      const existing=merged.get(item.id);
      if(existing){
        const urls=item.urls||[], quals=item.qualities||[];
        for(let i=0;i<urls.length;i++){
          if(!existing.urls.includes(urls[i])&&existing.urls.length<8){
            existing.urls.push(urls[i]);
            existing.qualities.push(quals[i]||`مصدر ${existing.urls.length}`);
          }
        }
        if(!existing.logo&&item.logo)existing.logo=item.logo;
        continue;
      }
      merged.set(item.id,{
        ...item,
        urls:[...(item.urls||[])],
        qualities:[...(item.qualities||(item.urls||[]).map((_,i)=>i?`مصدر ${i+1}`:'تلقائي'))]
      });
    }
  }
  state.channels=Array.from(merged.values());
}

function lastSyncTime(){
  let latest=0;
  for(const src of activeSources()){const t=state.cache[sourceKey(src)]?.time||0;if(t>latest)latest=t;}
  return latest;
}

function updateStatus(){
  const st=$('#sidebar-status'), mode=$('#modeLabel');
  if(state.busy){
    if(st)st.textContent=state.syncText||'جاري التحديث...';
    if(mode)mode.textContent='جاري تحديث القنوات...';
    return;
  }
  const t=lastSyncTime();
  if(st)st.textContent=t?'آخر تحديث '+new Date(t).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'جاهز';
  if(mode)mode.textContent=`${state.channels.length.toLocaleString('ar-EG')} قناة مباشرة`;
}

/* ==================== SMART AUTO-FAILOVER ENGINE ==================== */
function markStreamHealth(url,ok){
  if(!url)return;
  const k=Playlist.stableId(url);
  const prev=state.streamHealth[k]||{ok:0,fail:0,ts:0};
  state.streamHealth[k]={ok:ok?prev.ok+1:prev.ok,fail:ok?0:prev.fail+1,ts:Date.now()};
  const keys=Object.keys(state.streamHealth);
  if(keys.length>400)keys.slice(0,100).forEach(x=>delete state.streamHealth[x]);
  write('streamHealth',state.streamHealth);
}
function streamHealthScore(url){
  if(!url)return -10;
  const h=state.streamHealth[Playlist.stableId(url)];
  if(!h)return 0;
  if(h.fail>0&&(Date.now()-h.ts)<30*60*1000)return -5*h.fail;
  return Math.min(5,h.ok);
}
function smartTokens(s){
  return new Set(Playlist.norm(Playlist.cleanTitle(s||'')).split(/[^a-z0-9\u0621-\u064a]+/).filter(w=>w.length>=2));
}
function findSmartAlternative(failedItem,triedIds){
  if(!failedItem)return null;
  const targetTokens=smartTokens(failedItem.title);
  if(!targetTokens.size)return null;
  const candidates=state.channels.filter(c=>c.id!==failedItem.id&&!triedIds.has(c.id)&&c.urls?.length);
  let best=null, bestScore=-999;
  for(const c of candidates){
    const cTokens=smartTokens(c.title);
    let overlap=0;
    for(const t of targetTokens)if(cTokens.has(t))overlap++;
    const union=targetTokens.size+cTokens.size-overlap||1;
    const sim=overlap/union;
    // STRICT: only switch to a mirror of the EXACT SAME channel, never a different channel
    if(sim<0.75)continue;
    const health=Math.max(...c.urls.map(streamHealthScore));
    if(health<=-5)continue;
    const score=sim*100+health*4+(c.source!==failedItem.source?6:0);
    if(score>bestScore){bestScore=score;best=c;}
  }
  return best;
}

async function fetchM3uWithSmartFailover(src){
  const urls=[src.url,...(SOURCE_MIRRORS[src.id]||[])];
  if(src.url.includes('raw.githubusercontent.com/')){
    const m=src.url.match(/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/);
    if(m)urls.push(`https://cdn.jsdelivr.net/gh/${m[1]}/${m[2]}@${m[3]}/${m[4]}`);
  }
  const uniq=[...new Set(urls)];
  let lastErr=null;
  for(const u of uniq){
    try{
      const parsed=Playlist.parse(await request(u),u,src.name);
      if(parsed.length)return parsed;
    }catch(e){lastErr=e;}
  }
  throw lastErr||Error('تعذر جلب القائمة');
}

function xtreamBase(server){return server.trim().replace(/\/+$/,'');}
async function fetchXtreamLive(src){
  const base=xtreamBase(src.server), u=encodeURIComponent(src.username), p=encodeURIComponent(src.password);
  const [cats,streams]=await Promise.all([
    requestJson(`${base}/player_api.php?username=${u}&password=${p}&action=get_live_categories`).catch(()=>[]),
    requestJson(`${base}/player_api.php?username=${u}&password=${p}&action=get_live_streams`).catch(()=>[])
  ]);
  const catMap=new Map((Array.isArray(cats)?cats:[]).map(c=>[String(c.category_id),String(c.category_name||'')]));
  const items=[];
  for(const st of (Array.isArray(streams)?streams:[])){
    if(!st.stream_id)continue;
    const grp=catMap.get(String(st.category_id))||'بث مباشر';
    const rawTitle=String(st.name||'قناة').trim();
    const title=Playlist.cleanTitle(rawTitle)||rawTitle;
    items.push({
      id:'xl_'+Playlist.stableId(src.id+'|'+st.stream_id),title,group:grp,
      category:Playlist.category(grp,'live',rawTitle,'',src.name),type:'live',
      logo:Playlist.safeUrl(st.stream_icon||''),
      urls:[`${base}/live/${u}/${p}/${st.stream_id}.m3u8`,`${base}/live/${u}/${p}/${st.stream_id}.ts`],
      qualities:[Playlist.extractQuality(rawTitle),'TS'],source:src.name
    });
  }
  if(!items.length)throw Error('لا توجد قنوات في الاشتراك');
  return items;
}

async function fetchOttLive(src){
  const base=xtreamBase(src.server);
  const lr=await fetch(`${base}/api/v1/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:src.username,password:src.password})});
  const ld=await lr.json().catch(()=>({}));
  if(!lr.ok||!ld.token)throw Error(ld.error||'فشل تسجيل الدخول');
  const cr=await fetch(`${base}/api/v1/catalog`,{headers:{Authorization:'Bearer '+ld.token}});
  const data=await cr.json().catch(()=>({}));
  return (data.live||[]).filter(c=>c.urls?.length).map(c=>({
    id:'ottl_'+Playlist.stableId(src.id+'|'+c.id),title:c.title,group:c.bouquet||'📡 قنوات عامة',
    category:c.bouquet||'📡 قنوات عامة',type:'live',logo:Playlist.safeUrl(c.logo||''),
    urls:c.urls,qualities:c.urls.map((_,i)=>i?`بديل ${i}`:'تلقائي'),source:src.name
  }));
}

async function sync(manual=false){
  if(state.busy)return;
  state.busy=true;state.syncText='جاري تحديث القنوات...';updateStatus();$('#refresh').textContent='…';
  const list=activeSources();
  let ok=0, done=0;
  for(let i=0;i<list.length;i+=5){
    await Promise.all(list.slice(i,i+5).map(async src=>{
      try{
        const channels=src.kind==='xtream'?await fetchXtreamLive(src):(src.kind==='ott'?await fetchOttLive(src):await fetchM3uWithSmartFailover(src));
        if(!channels.length)throw Error('قائمة فارغة');
        const entry={channels,time:Date.now()};
        state.cache[sourceKey(src)]=entry;
        await CacheDB.put(sourceKey(src),entry);
        ok++;
      }catch(e){console.warn('Source unavailable:',src.name,e?.message||e);}
      finally{done++;state.syncText=`تحديث ${done}/${list.length}`;updateStatus();}
    }));
  }
  rebuild();
  state.busy=false;state.syncText='';updateStatus();$('#refresh').textContent='↻';
  renderLive();
  if(manual)toast(ok?`تم تحديث ${ok} باقة (${state.channels.length} قناة مباشرة)`:'تعذر تحديث القنوات');
}

/* ==================== RENDERING LIVE TV UI ==================== */
function logo(node,ch){
  const initials=ch.title.replace(/\s*\(.+\)\s*$/,'').trim().slice(0,2)||'TV';
  const placeholder=el('span','placeholder',initials);
  node.append(placeholder);
  if(ch.logo&&(ch.logo.startsWith('https://')||ch.logo.startsWith('http://'))){
    const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
    img.addEventListener('load',()=>placeholder.remove());
    img.addEventListener('error',()=>img.remove());
    img.src=ch.logo;node.append(img);
  }
}

function renderLive(){
  const allLive=state.channels;
  const counts=new Map();
  for(const c of allLive)counts.set(c.category,(counts.get(c.category)||0)+1);
  const bouquetList=['الكل',...Array.from(counts.keys()).sort((a,b)=>{
    const ia=BOUQUET_ORDER.indexOf(a), ib=BOUQUET_ORDER.indexOf(b);
    if(ia>=0&&ib>=0)return ia-ib;
    if(ia>=0)return -1;if(ib>=0)return 1;
    return (counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b,'ar');
  })];
  if(!bouquetList.includes(state.liveBouquet))state.liveBouquet='الكل';

  // Render horizontal bouquet pill bar
  const bar=$('#bouquetBar');
  bar.replaceChildren();
  bouquetList.forEach(bq=>{
    const cnt=bq==='الكل'?allLive.length:(counts.get(bq)||0);
    const pill=button('','bouquet-pill'+(state.liveBouquet===bq?' active':''),()=>{
      state.liveBouquet=bq;state.limit=60;renderLive();
    });
    pill.append(el('span','',bq),el('span','cnt',String(cnt)));
    bar.append(pill);
  });

  // Filter channels
  const q=Playlist.norm(state.liveQuery);
  let pool=state.liveBouquet==='الكل'||(q&&state.liveScope==='all')?allLive:allLive.filter(c=>c.category===state.liveBouquet);
  if(q)pool=pool.filter(c=>Playlist.norm(c.title+' '+c.category+' '+c.group+' '+c.source).includes(q));

  $('#bouquetTitle').textContent=q?`نتائج البحث`:state.liveBouquet;
  $('#bouquetCount').textContent=`${pool.length.toLocaleString('ar-EG')} قناة`;
  updateStatus();

  const content=$('#content');
  content.replaceChildren();
  if(!pool.length){
    const emp=el('div','empty');
    emp.append(
      el('h2','',q?'لا توجد قنوات مطابقة':'جاري تحميل باقات البث المباشر...'),
      el('p','',q?'جرّب كلمة بحث أخرى أو غيّر النطاق إلى "الكل".':'اضغط تحديث لجلب أحدث باقات القنوات المباشرة.')
    );
    if(!q)emp.append(button('↻ تحديث الآن','primary',()=>sync(true)));
    content.append(emp);
    return;
  }

  const grid=el('div','cards');
  const slice=pool.slice(0,state.limit);
  slice.forEach((ch,i)=>{
    const card=button('','channel',()=>details(ch,pool,i));
    card.dataset.channel=ch.id;
    card.style.animationDelay=`${Math.min(i,16)*18}ms`;
    const v=el('div','channel-visual');
    logo(v,ch);
    v.append(el('span','badge-live','LIVE'));
    if(ch.urls?.length>1)v.append(el('span','badge-qual',`${ch.urls.length} جودات`));
    else if(ch.qualities?.[0]&&ch.qualities[0]!=='تلقائي')v.append(el('span','badge-qual',ch.qualities[0]));
    v.append(el('span','badge-num',String(i+1).padStart(3,'0')));
    card.append(v,el('strong','',ch.title),el('small','',ch.category));
    grid.append(card);
  });
  content.append(grid);

  if(pool.length>state.limit){
    const wrap=el('div','load-more-wrap');
    wrap.append(button(`عرض المزيد (${(pool.length-state.limit).toLocaleString('ar-EG')} قناة متبقية)`,'secondary',()=>{
      state.limit+=60;renderLive();
    }));
    content.append(wrap);
  }
}

/* ==================== MULTI-ENGINE TURBO PLAYER ==================== */
const WebPlayer=(()=>{
  let hls=null, mpegtsPlayer=null, queue=[], qIdx=0, qualIdx=0, hlsLevel=-1;
  let fadeTimer=null, stallTimer=null, lastTime=0, stallHits=0, fitMode=0, mediaRetries=0, netRetries=0, muxRetries=0;
  let activeEngine='auto', failoverHops=0, triedIds=new Set();
  const FIT_MODES=[['','⊡ عادي'],['fit-cover','⊞ ملء'],['fit-zoom','⊕ تكبير']];
  const layer=()=>$('#playerLayer'), video=()=>$('#webVideo'), header=()=>$('#playerHeader');
  const titleEl=()=>$('#playerTitle'), metaEl=()=>$('#playerMeta'), hintEl=()=>$('#playerHint');
  const loadEl=()=>$('#playerLoading'), errEl=()=>$('#playerError');

  function showHeader(){header().classList.remove('faded');clearTimeout(fadeTimer);fadeTimer=setTimeout(()=>header().classList.add('faded'),4200);}
  function stopWatchdog(){clearInterval(stallTimer);stallTimer=null;stallHits=0;lastTime=0;}
  function startWatchdog(){
    stopWatchdog();
    const v=video();
    stallTimer=setInterval(()=>{
      if(!isOpen()||v.paused||v.ended)return;
      if(Math.abs(v.currentTime-lastTime)<0.08){
        stallHits++;
        if(stallHits===2){try{if(v.buffered.length&&v.currentTime<v.buffered.end(v.buffered.length-1)-0.3)v.currentTime+=0.25;}catch(_){}}
        else if(stallHits>=4){stallHits=0;if(hls){try{hls.startLoad();}catch(_){}}else if(mpegtsPlayer){playCurrent();}}
      }else{stallHits=0;lastTime=v.currentTime;}
    },2000);
  }
  function destroyEngines(){
    stopWatchdog();
    if(hls){try{hls.stopLoad();hls.detachMedia();hls.destroy();}catch(_){}hls=null;}
    if(mpegtsPlayer){try{mpegtsPlayer.pause();mpegtsPlayer.unload();mpegtsPlayer.detachMediaElement();mpegtsPlayer.destroy();}catch(_){}mpegtsPlayer=null;}
  }
  function isOpen(){return !layer().classList.contains('hidden');}
  function applyFit(){
    const v=video();v.classList.remove('fit-cover','fit-zoom');
    const [cls,label]=FIT_MODES[fitMode];if(cls)v.classList.add(cls);
    const btn=$('#btnZoom');if(btn)btn.textContent=label;
  }
  function cycleFit(){fitMode=(fitMode+1)%FIT_MODES.length;applyFit();showHeader();}
  function engineShortLabel(eng){
    if(eng==='hls')return '🚀 HLS Turbo';
    if(eng==='mpegts')return '📡 MPEG-TS';
    if(eng==='native')return '📱 مباشر';
    return '⚡ تلقائي';
  }
  function resolveEngine(url){
    const pref=state.playerEngine||'auto';
    if(pref!=='auto')return pref;
    if(/\.(ts|flv)(\?|$)/i.test(url))return (window.mpegts&&window.mpegts.isSupported())?'mpegts':'native';
    if(window.Hls&&window.Hls.isSupported())return 'hls';
    return 'native';
  }
  function updateOverlay(){
    const item=queue[qIdx];if(!item)return;
    const num=queue.length>1?`${String(qIdx+1).padStart(3,'0')} • `:'';
    titleEl().textContent=num+item.title;
    let ql=item.qualities?.[qualIdx]||'تلقائي';
    if(hls&&hls.levels&&hls.levels.length>1){
      ql=hlsLevel===-1?'تلقائي (ABR)':(hls.levels[hlsLevel]?.height?`${hls.levels[hlsLevel].height}p`:`مستوى ${hlsLevel+1}`);
    }
    const qCnt=item.urls.length>1?` (${qualIdx+1}/${item.urls.length})`:'';
    metaEl().textContent=[item.category,`المحرك: ${engineShortLabel(activeEngine)}`,`الجودة: ${ql}${qCnt}`].filter(Boolean).join(' • ');
    hintEl().textContent=`${queue.length>1?'اسحب ▲▼ أو اضغط الأسهم لتغيير القناة • ':''}◀▶ للجودة • نقرتان: ملء الشاشة • Esc إغلاق`;
    $('#btnPrevCh').classList.toggle('hidden',queue.length<=1);
    $('#btnNextCh').classList.toggle('hidden',queue.length<=1);
    const hasQual=(item.urls.length>1)||(hls&&hls.levels&&hls.levels.length>1);
    $('#btnQuality').classList.toggle('hidden',!hasQual);
    const engBtn=$('#btnEngine');if(engBtn)engBtn.textContent=engineShortLabel(state.playerEngine||'auto');
  }
  function playCurrent(){
    const item=queue[qIdx];if(!item)return;
    if(qualIdx<0||qualIdx>=item.urls.length)qualIdx=0;
    const url=item.urls[qualIdx];
    mediaRetries=0;netRetries=0;muxRetries=0;hlsLevel=-1;
    destroyEngines();
    errEl().classList.add('hidden');loadEl().classList.remove('hidden');
    const v=video();v.pause();v.removeAttribute('src');try{v.load();}catch(_){}
    activeEngine=resolveEngine(url);
    updateOverlay();showHeader();

    if(activeEngine==='mpegts'&&window.mpegts&&window.mpegts.isSupported()){
      try{
        const isFlv=/\.flv(\?|$)/i.test(url);
        mpegtsPlayer=window.mpegts.createPlayer({type:isFlv?'flv':'mpegts',isLive:true,url},{
          enableWorker:true,enableStashBuffer:true,stashInitialSize:256,
          autoCleanupSourceBuffer:true,autoCleanupMaxBackwardDuration:20,autoCleanupMinBackwardDuration:10,
          liveBufferLatencyChasing:true,liveBufferLatencyMaxLatency:4.5,liveBufferLatencyMinRemain:1.2
        });
        mpegtsPlayer.attachMediaElement(v);mpegtsPlayer.load();mpegtsPlayer.play().catch(()=>{});
        mpegtsPlayer.on(window.mpegts.Events.ERROR,()=>{
          if(netRetries<2){netRetries++;setTimeout(()=>playCurrent(),700);return;}
          if(!tryNextQuality()){loadEl().classList.add('hidden');errEl().textContent='تعذر التشغيل عبر MPEG-TS. جرّب تبديل المحرك.';errEl().classList.remove('hidden');}
        });
        startWatchdog();return;
      }catch(_){activeEngine='native';}
    }

    if(activeEngine==='hls'&&window.Hls&&window.Hls.isSupported()){
      hls=new window.Hls({
        enableWorker:true,lowLatencyMode:true,startLevel:-1,startFragPrefetch:true,testBandwidth:false,
        abrEwmaDefaultEstimate:2500000,capLevelToPlayerSize:true,maxBufferLength:24,maxMaxBufferLength:45,
        backBufferLength:15,maxBufferHole:0.8,nudgeOffset:0.2,nudgeMaxRetry:10,highBufferWatchdogPeriod:2,
        liveSyncDurationCount:3,liveMaxLatencyDurationCount:8,maxBufferSize:60*1000*1000,
        manifestLoadingMaxRetry:4,manifestLoadingRetryDelay:300,levelLoadingMaxRetry:4,levelLoadingRetryDelay:300,
        fragLoadingMaxRetry:6,fragLoadingRetryDelay:300,appendErrorMaxRetry:5,enableSoftwareAES:true,
        forceKeyFrameOnDiscontinuity:true,abrEwmaFastLive:2.5,abrEwmaSlowLive:7.5,abrBandWidthFactor:0.9,abrBandWidthUpFactor:0.7
      });
      hls.loadSource(url);hls.attachMedia(v);
      hls.on(window.Hls.Events.MANIFEST_PARSED,()=>{loadEl().classList.add('hidden');updateOverlay();v.play().catch(()=>{});startWatchdog();});
      hls.on(window.Hls.Events.LEVEL_SWITCHED,()=>updateOverlay());
      hls.on(window.Hls.Events.ERROR,(_,data)=>{
        if(!data.fatal)return;
        if(data.type===window.Hls.ErrorTypes.MEDIA_ERROR&&mediaRetries<3){mediaRetries++;hls.recoverMediaError();return;}
        if(data.type===window.Hls.ErrorTypes.NETWORK_ERROR&&netRetries<3){netRetries++;hls.startLoad();return;}
        if(data.type===window.Hls.ErrorTypes.MUX_ERROR&&muxRetries<2){muxRetries++;hls.recoverMediaError();return;}
        if(!tryNextQuality()){loadEl().classList.add('hidden');errEl().textContent='تعذر تشغيل البث. جرّب تبديل المحرك أو فتحه في VLC.';errEl().classList.remove('hidden');}
      });
    }else{
      v.src=url;v.play().catch(()=>{});startWatchdog();
    }
  }
  function tryNextQuality(){
    const item=queue[qIdx];if(!item)return false;
    markStreamHealth(item.urls?.[qualIdx],false);
    if(qualIdx+1<item.urls.length){qualIdx++;playCurrent();return true;}
    if(failoverHops<2){
      triedIds.add(item.id);
      const alt=findSmartAlternative(item,triedIds);
      if(alt){
        failoverHops++;triedIds.add(alt.id);
        const existingIdx=queue.findIndex(x=>x.id===alt.id);
        if(existingIdx>=0)qIdx=existingIdx;else{queue.splice(qIdx+1,0,alt);qIdx=qIdx+1;}
        qualIdx=0;state.lastPlayedId=alt.id;
        toast(`⚡ تم التحويل لمصدر بديل لنفس القناة: ${alt.title}`);
        playCurrent();return true;
      }
    }
    return false;
  }
  function open(list,index=0,quality=0){
    queue=[...list];qIdx=index;qualIdx=quality;failoverHops=0;triedIds=new Set();
    fitMode=0;applyFit();layer().classList.remove('hidden');playCurrent();$('#btnClosePlayer').focus();
  }
  function close(){
    destroyEngines();const v=video();v.pause();v.removeAttribute('src');try{v.load();}catch(_){}
    layer().classList.add('hidden');clearTimeout(fadeTimer);
    try{screen.orientation?.unlock?.();}catch(_){}
    if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{});
    if(state.lastPlayedId)document.querySelector('[data-channel="'+state.lastPlayedId+'"]')?.focus();
  }
  function stepChannel(delta){
    if(queue.length<=1)return;
    qIdx=(qIdx+delta+queue.length)%queue.length;qualIdx=0;
    const item=queue[qIdx];if(item)state.lastPlayedId=item.id;playCurrent();
  }
  function stepQuality(delta){
    const item=queue[qIdx];if(!item){showHeader();return;}
    if(hls&&hls.levels&&hls.levels.length>1){
      const total=hls.levels.length+1;
      hlsLevel=((hlsLevel+1+delta+total)%total)-1;
      hls.currentLevel=hlsLevel;updateOverlay();
      toast(hlsLevel===-1?'الجودة: تلقائي (ABR)':`الجودة: ${hls.levels[hlsLevel]?.height||''}p`);
      showHeader();return;
    }
    if(item.urls.length<=1){showHeader();return;}
    qualIdx=(qualIdx+delta+item.urls.length)%item.urls.length;playCurrent();
  }
  function cycleEngine(){
    const idx=PLAYER_ENGINES.findIndex(e=>e[0]===(state.playerEngine||'auto'));
    const next=PLAYER_ENGINES[(idx+1)%PLAYER_ENGINES.length];
    state.playerEngine=next[0];write('playerEngine',state.playerEngine);
    toast('المحرك: '+next[1]);playCurrent();
  }
  function reloadStream(){toast('جاري إنعاش البث...');playCurrent();}
  function toggleFull(){
    const v=video(), l=layer();
    const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
    if(fsEl){try{screen.orientation?.unlock?.();}catch(_){}(document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{});return;}
    if(l.requestFullscreen)l.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation?.lock?.('landscape').catch?.(()=>{});}catch(_){}}).catch(()=>{if(v.webkitEnterFullscreen)try{v.webkitEnterFullscreen();}catch(_){}});
    else if(l.webkitRequestFullscreen)try{l.webkitRequestFullscreen();}catch(_){}
    else if(v.webkitEnterFullscreen)try{v.webkitEnterFullscreen();}catch(_){}
  }
  function init(){
    const v=video();let lastTap=0;
    v.addEventListener('playing',()=>{loadEl().classList.add('hidden');const cur=queue[qIdx];if(cur?.urls?.[qualIdx])markStreamHealth(cur.urls[qualIdx],true);failoverHops=0;});
    v.addEventListener('canplay',()=>loadEl().classList.add('hidden'));
    v.addEventListener('waiting',()=>loadEl().classList.remove('hidden'));
    v.addEventListener('error',()=>{if(!isOpen())return;if(!tryNextQuality()){loadEl().classList.add('hidden');errEl().textContent='تعذر تشغيل الرابط الحالي. جرّب تبديل المحرك.';errEl().classList.remove('hidden');}});
    v.addEventListener('dblclick',toggleFull);
    v.addEventListener('touchend',ev=>{const now=Date.now();if(now-lastTap<300){ev.preventDefault();toggleFull();}lastTap=now;},{passive:false});
    let touchStartY=0, touchStartX=0;
    layer().addEventListener('mousemove',showHeader);
    layer().addEventListener('touchstart',ev=>{
      showHeader();
      if(ev.touches?.length===1){touchStartY=ev.touches[0].clientY;touchStartX=ev.touches[0].clientX;}
    },{passive:true});
    layer().addEventListener('touchend',ev=>{
      if(!isOpen()||!ev.changedTouches?.length)return;
      const dy=ev.changedTouches[0].clientY-touchStartY;
      const dx=ev.changedTouches[0].clientX-touchStartX;
      if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.3){
        if(dy<0)stepChannel(1);
        else stepChannel(-1);
      }
    },{passive:true});
    $('#btnClosePlayer').addEventListener('click',close);
    $('#btnPrevCh').addEventListener('click',()=>stepChannel(-1));
    $('#btnNextCh').addEventListener('click',()=>stepChannel(1));
    $('#btnEngine')?.addEventListener('click',cycleEngine);
    $('#btnReload')?.addEventListener('click',reloadStream);
    $('#btnQuality').addEventListener('click',()=>stepQuality(1));
    $('#btnZoom').addEventListener('click',cycleFit);
    $('#btnFull').addEventListener('click',toggleFull);
  }
  return {open,close,isOpen,stepChannel,stepQuality,cycleEngine,reloadStream,showHeader,init};
})();

/* ==================== DIALOGS & SETTINGS MODAL ==================== */
function openDialog(title,subtitle){
  const modal=$('#modal');state.lastFocus=document.activeElement;modal.replaceChildren();modal.classList.remove('hidden');
  const d=el('div','dialog');d.append(el('h2','',title));if(subtitle)d.append(el('p','',subtitle));modal.append(d);return d;
}
function closeDialog(){
  const modal=$('#modal');modal.classList.add('hidden');modal.replaceChildren();
  if(state.lastFocus?.isConnected)state.lastFocus.focus();
}

function details(ch,queueList,queueIdx){
  const qCount=ch.urls?.length||1;
  const sub=[ch.category,qCount>1?`${qCount} جودات متاحة`:(ch.qualities?.[0]||'بث مباشر'),ch.source].filter(Boolean).join(' • ');
  const d=openDialog(ch.title,sub);
  if(ch.logo){const pv=el('div','dialog-poster');logo(pv,ch);d.prepend(pv);}
  const ac=el('div','actions');
  (ch.urls||[]).forEach((_,i)=>{
    const qLabel=ch.qualities?.[i]||(i?`مصدر ${i+1}`:'تلقائي');
    ac.append(button(`▶ تشغيل (${qLabel})`,i===0?'primary':'secondary',()=>{
      state.lastPlayedId=ch.id;closeDialog();WebPlayer.open(queueList||[ch],queueIdx||0,i);
    }));
  });
  if(ch.urls?.[0]){
    ac.append(
      button('🎬 فتح في VLC','secondary',()=>{window.location.href='vlc://'+ch.urls[0];}),
      button('📋 نسخ الرابط','secondary',()=>{navigator.clipboard?.writeText(ch.urls[0]).then(()=>toast('تم نسخ رابط البث')).catch(()=>toast('تعذر النسخ'));})
    );
  }
  ac.append(button('إغلاق','secondary',closeDialog));
  d.append(ac);ac.querySelector('button')?.focus();
}

function openSettingsModal(){
  const d=openDialog('إعدادات البث المباشر','تحكم في محرك التشغيل، مصادرك الخاصة، والباقات المفعّلة.');

  // 1. Player Engine
  const g1=el('div','settings-group');
  g1.append(el('h3','','محرك تشغيل الفيديو (بدون تقطيع)'));
  const engRow=el('div','chips');
  PLAYER_ENGINES.forEach(([id,label])=>{
    engRow.append(button(label,'chip'+((state.playerEngine||'auto')===id?' active':''),()=>{
      state.playerEngine=id;write('playerEngine',id);toast('تم اختيار: '+label);openSettingsModal();
    }));
  });
  g1.append(engRow);d.append(g1);

  // 2. Custom Sources
  const g2=el('div','settings-group');
  g2.append(el('h3','','إضافة مصادرك الخاصة (OTT / Xtream / M3U)'));
  const addAc=el('div','actions');
  addAc.append(
    button('+ ربط سيرفر Alsalahy OTT','primary',addOttSource),
    button('+ اشتراك Xtream Codes','secondary',addXtreamSource),
    button('+ رابط M3U','secondary',addM3uSource)
  );
  g2.append(addAc);
  for(const src of state.sources){
    const key=sourceKey(src), cached=state.cache[key];
    const row=el('div','settings-row');
    const info=el('div');
    info.append(el('b','',src.name),el('small','',cached?.time?`${cached.channels.length} قناة`:src.server||src.url));
    row.append(info,button('حذف','secondary',async()=>{
      state.sources=state.sources.filter(s=>sourceKey(s)!==key);delete state.cache[key];
      write('sources',state.sources);await CacheDB.del(key);rebuild();renderLive();openSettingsModal();toast('تم حذف المصدر');
    }));
    g2.append(row);
  }
  d.append(g2);

  // 3. Built-in Bouquets
  const g3=el('div','settings-group');
  g3.append(el('h3','','الباقات المجانية المدمجة (30 باقة)'));
  for(const src of BUILTIN_SOURCES){
    const enabled=!state.disabledBuiltins.has(src.id), cached=state.cache[src.url];
    const row=el('div','settings-row');
    const info=el('div');
    info.append(el('b','',src.name),el('small','',cached?.time?`${cached.channels.length} قناة`:(enabled?'مفعّل':'معطّل')));
    row.append(info,button(enabled?'مفعّل ✓':'معطّل',enabled?'primary':'secondary',()=>{
      if(enabled)state.disabledBuiltins.add(src.id);else state.disabledBuiltins.delete(src.id);
      write('disabledBuiltins',[...state.disabledBuiltins]);rebuild();renderLive();openSettingsModal();if(!enabled)sync(false);
    }));
    g3.append(row);
  }
  d.append(g3);

  const foot=el('div','actions');
  foot.append(button('↻ تحديث القنوات الآن','primary',()=>{closeDialog();sync(true);}),button('إغلاق','secondary',closeDialog));
  d.append(foot);
}

function addM3uSource(){
  const d=openDialog('إضافة قائمة M3U','أدخل اسم المصدر ورابط M3U / M3U8 الخاص بك.');
  const f=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم القائمة';
  const url=el('input','focusable');url.placeholder='https://example.com/playlist.m3u';url.dir='ltr';
  f.append(name,url);d.append(f);
  const ac=el('div','actions');
  ac.append(button('إضافة وتحديث','primary',()=>{
    const u=Playlist.safeUrl(url.value.trim());
    if(!u||!name.value.trim()){toast('أدخل اسمًا ورابطًا صالحًا');return;}
    state.sources.push({id:'m3u_'+Date.now().toString(36),kind:'m3u',name:name.value.trim().slice(0,50),url:u});
    write('sources',state.sources);closeDialog();sync(true);
  }),button('إلغاء','secondary',openSettingsModal));
  d.append(ac);name.focus();
}

function addXtreamSource(){
  const d=openDialog('إضافة اشتراك Xtream Codes','أدخل بيانات اشتراك الـ IPTV لجلب قنوات البث المباشر.');
  const f=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم الاشتراك';
  const server=el('input','focusable');server.placeholder='http://host.example:8080';server.dir='ltr';
  const user=el('input','focusable');user.placeholder='Username';user.dir='ltr';
  const pass=el('input','focusable');pass.placeholder='Password';pass.type='password';pass.dir='ltr';
  f.append(name,server,user,pass);d.append(f);
  const ac=el('div','actions');
  ac.append(button('حفظ وجلب القنوات','primary',()=>{
    const srv=Playlist.safeUrl(server.value.trim());
    if(!srv||!name.value.trim()||!user.value.trim()||!pass.value.trim()){toast('أكمل جميع الحقول');return;}
    state.sources.push({id:'xt_'+Date.now().toString(36),kind:'xtream',name:name.value.trim().slice(0,50),server:srv.replace(/\/+$/,''),username:user.value.trim(),password:pass.value.trim()});
    write('sources',state.sources);closeDialog();sync(true);
  }),button('إلغاء','secondary',openSettingsModal));
  d.append(ac);name.focus();
}

function addOttSource(){
  const d=openDialog('ربط سيرفر Alsalahy OTT','أدخل رابط سيرفر الـ OTT Backend وبيانات الحساب.');
  const f=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم السيرفر';
  const server=el('input','focusable');server.placeholder='http://localhost:8787';server.dir='ltr';
  const user=el('input','focusable');user.placeholder='admin';user.dir='ltr';
  const pass=el('input','focusable');pass.placeholder='Password';pass.type='password';pass.dir='ltr';
  f.append(name,server,user,pass);d.append(f);
  const ac=el('div','actions');
  ac.append(button('اتصال وجلب القنوات','primary',()=>{
    const srv=Playlist.safeUrl(server.value.trim());
    if(!srv||!name.value.trim()||!user.value.trim()||!pass.value.trim()){toast('أكمل جميع الحقول');return;}
    state.sources.push({id:'ott_'+Date.now().toString(36),kind:'ott',name:name.value.trim().slice(0,50),server:srv.replace(/\/+$/,''),username:user.value.trim(),password:pass.value.trim()});
    write('sources',state.sources);closeDialog();sync(true);
  }),button('إلغاء','secondary',openSettingsModal));
  d.append(ac);name.focus();
}

/* ==================== EVENTS & BOOT ==================== */
$('#refresh').addEventListener('click',()=>sync(true));
$('#openSettings').addEventListener('click',openSettingsModal);
$('#liveSearch').addEventListener('input',e=>{state.liveQuery=e.target.value;state.limit=60;renderLive();});
$('#scopeToggle').addEventListener('click',()=>{
  state.liveScope=state.liveScope==='all'?'bouquet':'all';
  $('#scopeToggle').textContent=state.liveScope==='all'?'الكل':'الباقة الحالية';
  $('#scopeToggle').classList.toggle('active',state.liveScope==='bouquet');
  state.limit=60;renderLive();
});
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))closeDialog();});

function clock(){$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});}
clock();setInterval(clock,30000);

document.addEventListener('keydown',ev=>{
  if(WebPlayer.isOpen()){
    if(ev.key==='Escape'){ev.preventDefault();WebPlayer.close();return;}
    if(ev.key==='ArrowUp'||ev.key==='ChannelUp'||ev.key==='PageUp'){ev.preventDefault();WebPlayer.stepChannel(1);return;}
    if(ev.key==='ArrowDown'||ev.key==='ChannelDown'||ev.key==='PageDown'){ev.preventDefault();WebPlayer.stepChannel(-1);return;}
    if(ev.key==='ArrowRight'){ev.preventDefault();WebPlayer.stepQuality(1);return;}
    if(ev.key==='ArrowLeft'){ev.preventDefault();WebPlayer.stepQuality(-1);return;}
    return;
  }
  if(ev.key==='Escape'&&!$('#modal').classList.contains('hidden')){ev.preventDefault();closeDialog();}
});

async function boot(){
  WebPlayer.init();
  if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
  const allCached=await CacheDB.getAll();
  for(const [k,v] of Object.entries(allCached)){
    if(k.startsWith('vod_m_')||k.startsWith('vod_s_'))CacheDB.del(k).catch(()=>{});
    else state.cache[k]=v;
  }
  rebuild();renderLive();
  setTimeout(()=>sync(false),120);
  setInterval(()=>sync(false),SYNC_MS);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastSyncTime()>SYNC_MS)sync(false);});
}
boot();
