'use strict';
const BUILTIN_SOURCES=[
  {id:'ara',name:'القنوات العربية الشاملة – iptv-org',url:'https://iptv-org.github.io/iptv/languages/ara.m3u',kind:'m3u',builtin:true},
  {id:'eg',name:'باقة مصر والكرة المصرية – iptv-org',url:'https://iptv-org.github.io/iptv/countries/eg.m3u',kind:'m3u',builtin:true},
  {id:'sa',name:'باقة السعودية والكرة السعودية – iptv-org',url:'https://iptv-org.github.io/iptv/countries/sa.m3u',kind:'m3u',builtin:true},
  {id:'ae',name:'باقة الإمارات وأبوظبي ودبي الرياضية – iptv-org',url:'https://iptv-org.github.io/iptv/countries/ae.m3u',kind:'m3u',builtin:true},
  {id:'qa',name:'باقة قطر والكأس والجزيرة – iptv-org',url:'https://iptv-org.github.io/iptv/countries/qa.m3u',kind:'m3u',builtin:true},
  {id:'kw',name:'باقة الكويت – iptv-org',url:'https://iptv-org.github.io/iptv/countries/kw.m3u',kind:'m3u',builtin:true},
  {id:'ma',name:'باقة المغرب والرياضية المغربية – iptv-org',url:'https://iptv-org.github.io/iptv/countries/ma.m3u',kind:'m3u',builtin:true},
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
  {id:'ft_eg',name:'مصر (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8',kind:'m3u',builtin:true},
  {id:'ft_sa',name:'السعودية (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8',kind:'m3u',builtin:true},
  {id:'ft_ae',name:'الإمارات (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8',kind:'m3u',builtin:true},
  {id:'ft_qa',name:'قطر (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8',kind:'m3u',builtin:true},
  {id:'ft_lb',name:'لبنان (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8',kind:'m3u',builtin:true},
  {id:'ft_iq',name:'العراق (بث مباشر مستقر) – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_iraq.m3u8',kind:'m3u',builtin:true},
  {id:'ft_news_ar',name:'أخبار عربية – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_news_ar.m3u8',kind:'m3u',builtin:true},
  {id:'ft_movies',name:'قنوات أفلام FAST عالمية – Free-TV',url:'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_movies.m3u8',kind:'m3u',builtin:true},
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
  '🎬 باقة السينما والأفلام',
  '📺 باقة الدراما والمسلسلات',
  '📰 باقة الأخبار',
  '👶 باقة الأطفال والأنمي',
  '🕌 باقة القرآن والإسلاميات',
  '🌍 باقة الوثائقيات',
  '🎵 باقة الموسيقى والمنوعات',
  '⚽ رياضة عالمية',
  '📡 قنوات عامة'
];

const MOVIE_CAT_ORDER=[
  'الكل','أحدث الإضافات','أفلام عربية','أجنبية','كلاسيكيات','عروض المصارعة','البرامج','أكشن','دراما',
  'كوميدي','إثارة وجريمة','رعب','خيال علمي','رومانسي','عائلي وأنمي','وثائقي','تركية','آسيوية','أفلام متنوعة'
];
const SERIES_CAT_ORDER=[
  'الكل','أحدث الإضافات','رمضان','مسلسلات عربية','تركية','أجنبية','آسيوية',
  'عائلي وأنمي','دراما','كوميدي','أكشن','إثارة وجريمة','وثائقي','مسلسلات متنوعة'
];

function normalizeVodCategory(rawCat,title,isSeries){
  const combo=Playlist.norm((rawCat||'')+' '+(title||''));
  if(!isSeries&&/wrestl|wwe|wwf|wcw|aew|raw|smackdown|ufc|مصارع/.test(combo))return 'عروض المصارعة';
  if(!isSeries&&/program|talk\s*show|tv\s*show|برامج|برنامج|حواري|مسرحيه|مسرح/.test(combo))return 'البرامج';
  const mapped=Playlist.category(rawCat||'',isSeries?'series':'movie',title||'','','');
  if(isSeries&&mapped==='أفلام عربية')return 'مسلسلات عربية';
  if(isSeries&&mapped==='أفلام متنوعة')return 'مسلسلات متنوعة';
  if(!isSeries&&mapped==='مسلسلات عربية')return 'أفلام عربية';
  if(!isSeries&&mapped==='مسلسلات متنوعة')return 'أفلام متنوعة';
  return mapped;
}

const SYNC_MS=15*60*1000;
const $=s=>document.querySelector(s);
const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v);}catch(_){return fallback;}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}};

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
        const store=tx.objectStore('sources');
        const out={};
        const cur=store.openCursor();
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
  page:'home',
  liveBouquet:'⚽ كرة القدم والرياضة العربية',
  liveQuery:'',
  liveScope:'all',
  movieCat:'الكل',
  movieQuery:'',
  seriesCat:'الكل',
  seriesQuery:'',
  progQuery:'',
  favQuery:'',
  favorites:new Set(read('favorites',[])),
  favItems:read('favItems',{}),
  recent:read('recent',[]),
  recentItems:read('recentItems',{}),
  disabledBuiltins:new Set(read('disabledBuiltins',[])),
  sources:read('sources',[]),
  tmdbKey:read('tmdbKey',''),
  tmdbCache:{},
  playerEngine:read('playerEngine','auto'),
  streamHealth:read('streamHealth',{}),
  cache:{},
  channels:[],
  seriesList:[],
  busy:false,
  syncText:'',
  limit:60,
  lastFocus:null,
  lastPlayedId:null
};

const labels={home:'الرئيسية',live:'البث المباشر',movies:'مكتبة الأفلام',series:'مكتبة المسلسلات',programs:'البرامج',favorites:'المفضلة',settings:'الإعدادات'};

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
function section(title,sub){const h=el('div','section-head');h.append(el('h2','',title));if(sub)h.append(el('span','',sub));return h;}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),3200);}

function activeSources(){
  const builtins=BUILTIN_SOURCES.filter(s=>!state.disabledBuiltins.has(s.id));
  const custom=state.sources.map(s=>({kind:s.kind||'m3u',id:s.id||s.url,...s}));
  return [...builtins,...custom];
}
function sourceKey(src){
  if(src.kind==='xtream')return 'xtream:'+src.id;
  if(src.kind==='jellyfin')return 'jellyfin:'+src.id;
  if(src.kind==='ott')return 'ott:'+src.id;
  return src.url;
}

function rebuild(){
  const merged=new Map();
  for(const src of activeSources()){
    const list=state.cache[sourceKey(src)]?.channels||[];
    for(const item of list){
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
  const rawSeries=state.channels.filter(c=>c.type==='series'||c.type==='xtream_series'||c.type==='jellyfin_series'||c.type==='ott_series');
  state.seriesList=Playlist.groupSeries(rawSeries);
}

function lastSyncTime(){
  let latest=0;
  for(const src of activeSources()){const t=state.cache[sourceKey(src)]?.time||0;if(t>latest)latest=t;}
  return latest;
}

function status(){
  const st=$('#sidebar-status'), mode=$('#modeLabel');
  if(state.busy){
    st.textContent=state.syncText||'جاري التحديث...';
    if(mode)mode.textContent='جاري جلب التحديثات...';
    return;
  }
  const t=lastSyncTime();
  st.textContent=t?'آخر تحديث '+new Date(t).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'جاهز للتحديث';
  const liveCount=liveChannelsAll().length;
  const vodCount=allVodMovies().length+allVodSeries().length;
  if(mode)mode.textContent=vodCount?`${liveCount} قناة مباشرة • ${vodCount} فيلم ومسلسل`:`${liveCount} قناة مباشرة`;
}

/* Xtream Codes API fetcher */
function xtreamBase(server){return server.trim().replace(/\/+$/,'');}
function xtreamApiUrl(src,action,extra=''){
  return `${xtreamBase(src.server)}/player_api.php?username=${encodeURIComponent(src.username)}&password=${encodeURIComponent(src.password)}${action?'&action='+action:''}${extra}`;
}
async function fetchXtreamSource(src){
  const base=xtreamBase(src.server), u=encodeURIComponent(src.username), p=encodeURIComponent(src.password);
  const items=[];
  const [liveCats,vodCats,serCats]=await Promise.all([
    requestJson(xtreamApiUrl(src,'get_live_categories')).catch(()=>[]),
    requestJson(xtreamApiUrl(src,'get_vod_categories')).catch(()=>[]),
    requestJson(xtreamApiUrl(src,'get_series_categories')).catch(()=>[])
  ]);
  const toMap=arr=>{const m=new Map();if(Array.isArray(arr))for(const c of arr)m.set(String(c.category_id),String(c.category_name||'عامة').trim());return m;};
  const liveMap=toMap(liveCats), vodMap=toMap(vodCats), serMap=toMap(serCats);
  const [liveStreams,vodStreams,seriesStreams]=await Promise.all([
    requestJson(xtreamApiUrl(src,'get_live_streams')).catch(()=>[]),
    requestJson(xtreamApiUrl(src,'get_vod_streams')).catch(()=>[]),
    requestJson(xtreamApiUrl(src,'get_series')).catch(()=>[])
  ]);
  if(Array.isArray(liveStreams)){
    for(const s of liveStreams){
      const sid=s.stream_id;if(!sid)continue;
      const grp=liveMap.get(String(s.category_id))||'بث مباشر';
      const title=String(s.name||'قناة').trim();
      items.push({
        id:'xl_'+Playlist.stableId(src.id+'|'+sid),title,group:grp,category:grp,type:'live',
        logo:Playlist.safeUrl(s.stream_icon||''),
        urls:[`${base}/live/${u}/${p}/${sid}.m3u8`,`${base}/live/${u}/${p}/${sid}.ts`],
        qualities:[Playlist.extractQuality(title),'بث احتياطي TS'],source:src.name
      });
    }
  }
  if(Array.isArray(vodStreams)){
    for(const v of vodStreams){
      const sid=v.stream_id;if(!sid)continue;
      const grp=vodMap.get(String(v.category_id))||'أفلام';
      const ext=v.container_extension||'mp4';
      items.push({
        id:'xv_'+Playlist.stableId(src.id+'|'+sid),title:String(v.name||'فيلم').trim(),group:grp,category:grp,type:'movie',
        logo:Playlist.safeUrl(v.stream_icon||''),rating:v.rating||'',
        urls:[`${base}/movie/${u}/${p}/${sid}.${ext}`],qualities:['VOD'],source:src.name
      });
    }
  }
  if(Array.isArray(seriesStreams)){
    for(const sr of seriesStreams){
      const sid=sr.series_id;if(!sid)continue;
      const grp=serMap.get(String(sr.category_id))||'مسلسلات';
      items.push({
        id:'xs_'+Playlist.stableId(src.id+'|'+sid),title:String(sr.name||'مسلسل').trim(),group:grp,category:grp,type:'xtream_series',
        logo:Playlist.safeUrl(sr.cover||''),plot:sr.plot||'',rating:sr.rating||'',
        seriesId:sid,xtreamSourceId:src.id,urls:[],qualities:[],source:src.name
      });
    }
  }
  if(!items.length)throw Error('لم يتم العثور على محتوى في اشتراك Xtream');
  return items;
}

/* Jellyfin Media Server API fetcher (100% free & open-source) */
async function fetchJellyfinSource(src){
  const base=xtreamBase(src.server), key=encodeURIComponent(src.apiKey);
  const url=`${base}/Items?IncludeItemTypes=Movie,Series&Recursive=true&Fields=Overview,Genres,ProductionYear,CommunityRating,DateCreated&Limit=500&api_key=${key}`;
  const data=await requestJson(url);
  const rows=Array.isArray(data?.Items)?data.Items:[];
  const items=[];
  for(const it of rows){
    if(!it?.Id)continue;
    const isSer=it.Type==='Series';
    const rawGenre=Array.isArray(it.Genres)&&it.Genres.length?it.Genres.join(' '):'';
    const title=String(it.Name||(isSer?'مسلسل':'فيلم')).trim();
    const cat=normalizeVodCategory(rawGenre,title,isSer);
    const logo=`${base}/Items/${encodeURIComponent(it.Id)}/Images/Primary?maxWidth=400&api_key=${key}`;
    const year=it.ProductionYear?String(it.ProductionYear):'';
    const rating=it.CommunityRating?Number(it.CommunityRating).toFixed(1):'';
    const plot=String(it.Overview||'').slice(0,320);
    if(isSer){
      items.push({
        id:'jfs_'+Playlist.stableId(src.id+'|'+it.Id),title,group:rawGenre||cat,category:cat,
        type:'jellyfin_series',logo,rating,plot,year,addedAt:it.DateCreated||'',
        seriesId:String(it.Id),jellyfinSourceId:src.id,urls:[],qualities:[],source:src.name
      });
    }else{
      items.push({
        id:'jfm_'+Playlist.stableId(src.id+'|'+it.Id),title,group:rawGenre||cat,category:cat,
        type:'movie',logo,rating,plot,year,addedAt:it.DateCreated||'',
        urls:[`${base}/Videos/${encodeURIComponent(it.Id)}/stream?static=true&api_key=${key}`],
        qualities:['VOD'],source:src.name
      });
    }
  }
  if(!items.length)throw Error('لم يتم العثور على أفلام أو مسلسلات في سيرفر Jellyfin');
  return items;
}

/* Alsalahy OTT Backend API fetcher (CMS + Signed HLS/DASH + DRM) */
async function ottLoginToken(src){
  const base=xtreamBase(src.server);
  const r=await fetch(`${base}/api/v1/auth/login`,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({username:src.username,password:src.password})
  });
  const d=await r.json().catch(()=>({}));
  if(!r.ok||!d.token)throw Error(d.error||'فشل تسجيل الدخول في سيرفر OTT');
  src._token=d.token;
  return d.token;
}
async function fetchOttSource(src){
  const base=xtreamBase(src.server);
  const token=await ottLoginToken(src);
  const r=await fetch(`${base}/api/v1/catalog`,{headers:{Authorization:'Bearer '+token}});
  const data=await r.json().catch(()=>({}));
  if(!r.ok)throw Error(data.error||'تعذر جلب كتالوج OTT');
  const items=[];
  for(const ch of (data.live||[])){
    if(!ch.urls?.length)continue;
    items.push({
      id:'ottl_'+Playlist.stableId(src.id+'|'+ch.id),title:ch.title,group:ch.bouquet||'📡 قنوات عامة',
      category:ch.bouquet||'📡 قنوات عامة',type:'live',logo:Playlist.safeUrl(ch.logo||''),
      urls:ch.urls,qualities:ch.urls.map((_,i)=>i?`بديل ${i}`:'تلقائي'),source:src.name
    });
  }
  for(const mv of (data.movies||[])){
    if(!mv.url)continue;
    items.push({
      id:'ottm_'+Playlist.stableId(src.id+'|'+mv.id),title:mv.title,group:mv.category||'أفلام عربية',
      category:normalizeVodCategory(mv.category,mv.title,false),type:'movie',logo:Playlist.safeUrl(mv.poster||''),
      year:mv.year||'',rating:mv.rating||'',plot:mv.plot||'',addedAt:mv.created_at||'',
      urls:[mv.url],qualities:[mv.drm_protected?'🔒 HLS':'HLS'],source:src.name
    });
  }
  for(const sr of (data.series||[])){
    items.push({
      id:'otts_'+Playlist.stableId(src.id+'|'+sr.id),title:sr.title,group:sr.category||'مسلسلات عربية',
      category:normalizeVodCategory(sr.category,sr.title,true),type:'ott_series',logo:Playlist.safeUrl(sr.poster||''),
      year:sr.year||'',rating:sr.rating||'',plot:sr.plot||'',addedAt:sr.created_at||'',
      seriesId:String(sr.id),ottSourceId:src.id,urls:[],qualities:[],source:src.name
    });
  }
  return items;
}

/* Free TMDB Arabic Metadata Enrichment (optional user API key) */
async function fetchTmdbMeta(title,isSeries){
  const key=String(state.tmdbKey||'').trim();
  if(!key||!title)return null;
  const clean=Playlist.cleanTitle(title).replace(/\b(19|20)\d{2}\b/g,'').trim();
  if(!clean)return null;
  const cacheKey=(isSeries?'tv:':'mv:')+Playlist.norm(clean);
  if(cacheKey in state.tmdbCache)return state.tmdbCache[cacheKey];
  try{
    const ep=isSeries?'tv':'movie';
    const url=`https://api.themoviedb.org/3/search/${ep}?api_key=${encodeURIComponent(key)}&language=ar&query=${encodeURIComponent(clean)}`;
    const data=await requestJson(url);
    const hit=Array.isArray(data?.results)&&data.results[0]?data.results[0]:null;
    const out=hit?{
      poster:hit.poster_path?`https://image.tmdb.org/t/p/w500${hit.poster_path}`:'',
      plot:hit.overview||'',
      rating:hit.vote_average?Number(hit.vote_average).toFixed(1):'',
      year:String(hit.release_date||hit.first_air_date||'').slice(0,4)
    }:null;
    state.tmdbCache[cacheKey]=out;
    return out;
  }catch(_){return null;}
}

/* ==================== SMART AUTO-FAILOVER ENGINE (PLAYLIST + STREAM) ==================== */
const SOURCE_MIRRORS={
  ara:['https://cdn.jsdelivr.net/gh/iptv-org/iptv@master/streams/ar.m3u','https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_news_ar.m3u8'],
  eg:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_egypt.m3u8'],
  sa:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_saudi_arabia.m3u8'],
  ae:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_united_arab_emirates.m3u8'],
  qa:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_qatar.m3u8'],
  lb:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_lebanon.m3u8'],
  iq:['https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_iraq.m3u8','https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_iraq.m3u8'],
  ft_eg:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_egypt.m3u8','https://iptv-org.github.io/iptv/countries/eg.m3u'],
  ft_sa:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_saudi_arabia.m3u8','https://iptv-org.github.io/iptv/countries/sa.m3u'],
  ft_ae:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_united_arab_emirates.m3u8','https://iptv-org.github.io/iptv/countries/ae.m3u'],
  ft_qa:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_qatar.m3u8','https://iptv-org.github.io/iptv/countries/qa.m3u'],
  ft_lb:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_lebanon.m3u8','https://iptv-org.github.io/iptv/countries/lb.m3u'],
  ft_iq:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_iraq.m3u8','https://iptv-org.github.io/iptv/countries/iq.m3u'],
  ft_news_ar:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_zz_news_ar.m3u8','https://iptv-org.github.io/iptv/categories/news.m3u'],
  ft_movies:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_zz_movies.m3u8','https://iptv-org.github.io/iptv/categories/movies.m3u'],
  ft_uk:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_uk.m3u8','https://iptv-org.github.io/iptv/countries/uk.m3u'],
  ft_usa:['https://cdn.jsdelivr.net/gh/Free-TV/IPTV@master/playlists/playlist_usa.m3u8','https://iptv-org.github.io/iptv/countries/us.m3u']
};

function markStreamHealth(url,ok){
  if(!url)return;
  const k=Playlist.stableId(url);
  const prev=state.streamHealth[k]||{ok:0,fail:0,ts:0};
  state.streamHealth[k]={ok:ok?prev.ok+1:prev.ok,fail:ok?0:prev.fail+1,ts:Date.now()};
  const keys=Object.keys(state.streamHealth);
  if(keys.length>400){keys.slice(0,100).forEach(x=>delete state.streamHealth[x]);}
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
  const candidates=liveChannelsAll().filter(c=>c.id!==failedItem.id&&!triedIds.has(c.id)&&c.urls?.length);
  let best=null, bestScore=-999;
  for(const c of candidates){
    const cTokens=smartTokens(c.title);
    let overlap=0;
    for(const t of targetTokens)if(cTokens.has(t))overlap++;
    const union=targetTokens.size+cTokens.size-overlap||1;
    const sim=overlap/union;
    const sameCat=c.category===failedItem.category?1:0;
    const health=Math.max(...c.urls.map(streamHealthScore));
    if(health<=-5)continue;
    const score=sim*100+sameCat*25+health*4+(c.source!==failedItem.source?6:0);
    if(score>bestScore&&(sim>=0.34||sameCat)){bestScore=score;best=c;}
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
  throw lastErr||Error('تعذر جلب القائمة من جميع البدائل');
}

async function sync(manual=false){
  if(state.busy)return;
  state.busy=true;state.syncText='جاري تحديث القنوات...';status();$('#refresh').textContent='…';
  const list=activeSources();
  let ok=0, done=0;
  for(let i=0;i<list.length;i+=5){
    await Promise.all(list.slice(i,i+5).map(async src=>{
      try{
        const channels=src.kind==='xtream'
          ?await fetchXtreamSource(src)
          :(src.kind==='jellyfin'?await fetchJellyfinSource(src):(src.kind==='ott'?await fetchOttSource(src):await fetchM3uWithSmartFailover(src)));
        if(!channels.length)throw Error('قائمة فارغة');
        const entry={channels,time:Date.now()};
        state.cache[sourceKey(src)]=entry;
        await CacheDB.put(sourceKey(src),entry);
        ok++;
      }catch(e){console.warn('Source unavailable:',src.name,e?.message||e);}
      finally{done++;state.syncText=`تحديث ${done}/${list.length}`;status();}
    }));
  }
  rebuild();
  state.busy=false;state.syncText='';status();$('#refresh').textContent='↻';
  if($('#modal').classList.contains('hidden'))render(false);
  if(manual){
    toast(ok?`تم تحديث ${ok} باقة بث مباشر (${liveChannelsAll().length} قناة)`:'تعذر تحديث البث المباشر');
  }
}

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

function typeLabel(ch){
  if(ch.type==='movie')return ch.year?`فيلم • ${ch.year}`:'فيلم VOD';
  if(ch.type==='xtream_series'||ch.type==='jellyfin_series'||ch.type==='ott_series')return ch.year?`مسلسل • ${ch.year}`:'مسلسل VOD';
  if(ch.type==='series_group')return `${ch.seasonCount||1} موسم • ${ch.episodeCount||0} حلقة`;
  if(ch.type==='series')return ch.episode?`موسم ${ch.season||1} • حلقة ${ch.episode}`:'حلقة';
  return ch.urls?.length>1?`${ch.urls.length} جودات`:(ch.qualities?.[0]||'بث مباشر');
}

function toggleFavorite(ch){
  if(state.favorites.has(ch.id)){state.favorites.delete(ch.id);delete state.favItems[ch.id];}
  else{state.favorites.add(ch.id);state.favItems[ch.id]=ch;}
  write('favorites',[...state.favorites]);write('favItems',state.favItems);
}

function liveChannelsAll(){return state.channels.filter(c=>!['movie','series','xtream_series','jellyfin_series','ott_series'].includes(c.type));}
function allVodMovies(){return state.channels.filter(c=>c.type==='movie');}
function allVodSeries(){return state.seriesList;}

function card(ch,opts={}){
  const {posterMode=false,num=0,queueList=null,queueIdx=0}=opts;
  const cls=posterMode?'channel poster-card':'channel';
  const onClick=()=>{
    if(ch.type==='series_group'||ch.type==='xtream_series'||ch.type==='jellyfin_series'||ch.type==='ott_series')openSeries(ch);
    else details(ch,queueList,queueIdx);
  };
  const b=button('',cls,onClick);
  b.dataset.channel=ch.id;b.setAttribute('aria-label',ch.title);
  const v=el('div','channel-visual');logo(v,ch);
  if(num>0)v.append(el('span','badge-num',String(num).padStart(3,'0')));
  if(['live','movies','serieslive','programs'].includes(ch.type)){
    v.append(el('span','badge-live','LIVE'));
    if(ch.urls?.length>1)v.append(el('span','badge-qual',`${ch.urls.length} جودات`));
    else if(ch.qualities?.[0]&&ch.qualities[0]!=='تلقائي')v.append(el('span','badge-qual',ch.qualities[0]));
  }else if(ch.type==='series_group'){
    v.append(el('span','badge-count',`${ch.episodeCount} حلقة`));
  }else if(ch.year){
    v.append(el('span','badge-count',ch.year));
  }else if(ch.rating){
    v.append(el('span','badge-count','★ '+ch.rating));
  }
  b.append(v,el('strong','',ch.title),el('small','',ch.category+' • '+typeLabel(ch)));
  if(state.favorites.has(ch.id))b.append(el('span','fav-marker','♥'));
  return b;
}

function grid(items,opts={}){
  const {posterMode=false,liveGrid=false,numbered=false,queueList=null}=opts;
  const cls=posterMode?'cards poster-cards':(liveGrid?'cards live-cards':'cards');
  const g=el('div',cls);
  items.forEach((ch,i)=>g.append(card(ch,{posterMode,num:numbered?i+1:0,queueList,queueIdx:i})));
  return g;
}

function empty(title,desc,action,label){
  const p=el('div','empty');p.append(el('h2','',title),el('p','',desc));
  if(action)p.append(button(label||'إعادة المحاولة','primary',action));
  return p;
}

/* ==================== 1. LIVE TV 2-PANE IPTV BOUQUET VIEW ==================== */
function livePage(content){
  const allLive=liveChannelsAll();
  const counts=new Map();
  for(const c of allLive)counts.set(c.category,(counts.get(c.category)||0)+1);
  const bouquetList=['الكل',...Array.from(counts.keys()).sort((a,b)=>{
    const ia=BOUQUET_ORDER.indexOf(a), ib=BOUQUET_ORDER.indexOf(b);
    if(ia>=0&&ib>=0)return ia-ib;
    if(ia>=0)return -1;if(ib>=0)return 1;
    return (counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b,'ar');
  })];
  if(!bouquetList.includes(state.liveBouquet))state.liveBouquet='الكل';

  const topBar=el('div','vod-toolbar live-theme');
  topBar.append(
    el('span','vod-note',`◉ البث المباشر التلفزيوني — ${allLive.length.toLocaleString('ar-EG')} قناة موزعة على ${bouquetList.length-1} باقة`),
    button('↻ تحديث باقات البث المباشر','primary',()=>sync(true))
  );
  content.append(topBar);

  const searchBar=el('div','section-search');
  const inp=el('input','focusable');
  inp.placeholder=state.liveScope==='bouquet'?`ابحث داخل (${state.liveBouquet})...`:'ابحث في جميع قنوات البث المباشر (مثال: ON Time, SSC, MBC, الجزيرة)...';
  inp.value=state.liveQuery;inp.autocomplete='off';
  const scopeBtn=button(
    state.liveScope==='bouquet'?'النطاق: الباقة الحالية':'النطاق: كل البث المباشر',
    'scope-btn'+(state.liveScope==='bouquet'?' active':''),
    ()=>{state.liveScope=state.liveScope==='bouquet'?'all':'bouquet';state.limit=60;render(false);}
  );
  searchBar.append(inp,scopeBtn);
  content.append(searchBar);

  const layout=el('div','live-layout');
  const rail=el('div','bouquet-rail');
  bouquetList.forEach(bq=>{
    const cnt=bq==='الكل'?allLive.length:(counts.get(bq)||0);
    const b=button('','bouquet-btn'+(state.liveBouquet===bq?' active':''),()=>{state.liveBouquet=bq;state.limit=60;render(false);});
    b.append(el('span','',bq),el('span','',String(cnt)));
    rail.append(b);
  });

  const rightPane=el('div','live-main');
  layout.append(rail,rightPane);
  content.append(layout);

  function drawLive(){
    rightPane.replaceChildren();
    const q=Playlist.norm(state.liveQuery);
    let pool=state.liveBouquet==='الكل'||(q&&state.liveScope==='all')?allLive:allLive.filter(c=>c.category===state.liveBouquet);
    if(q)pool=pool.filter(c=>Playlist.norm(c.title+' '+c.category+' '+c.group+' '+c.source).includes(q));
    rightPane.append(section(q?`نتائج البحث في البث المباشر (${pool.length})`:state.liveBouquet,pool.length.toLocaleString('ar-EG')+' قناة'));
    if(!pool.length){
      rightPane.append(empty('لا توجد قنوات مطابقة',q?'جرّب كلمة بحث أخرى أو غيّر النطاق إلى "كل البث المباشر".':'اضغط تحديث لجلب أحدث باقات القنوات.',q?null:()=>sync(true),'تحديث الباقات'));
      return;
    }
    rightPane.append(grid(pool.slice(0,state.limit),{liveGrid:true,numbered:true,queueList:pool}));
    if(pool.length>state.limit){
      rightPane.append(button(`عرض المزيد (${pool.length-state.limit} قناة متبقية)`,'secondary',()=>{state.limit+=60;drawLive();}));
    }
  }
  inp.addEventListener('input',()=>{state.liveQuery=inp.value;state.limit=60;drawLive();});
  drawLive();
}

/* ==================== 2. MOVIES & SERIES VOD VIEWS (SMART ARABIC CATEGORIES + USER SOURCES) ==================== */
function vodPage(content,isSeries){
  const customItems=(isSeries?allVodSeries():allVodMovies()).map(item=>({
    ...item,
    category:normalizeVodCategory(item.category||item.group,item.title,isSeries)
  }));
  const curQuery=isSeries?state.seriesQuery:state.movieQuery;
  const activeCat=isSeries?state.seriesCat:state.movieCat;
  const order=isSeries?SERIES_CAT_ORDER:MOVIE_CAT_ORDER;

  const topBar=el('div','vod-toolbar '+(isSeries?'series-theme':'movies-theme'));
  topBar.append(
    el('span','vod-note',isSeries?`▤ مكتبة المسلسلات (${customItems.length})`:`▣ مكتبة الأفلام (${customItems.length})`),
    button('+ إضافة Jellyfin / Xtream / M3U','primary',()=>go('settings'))
  );
  content.append(topBar);

  if(!customItems.length){
    const previewChips=el('div','chips');
    order.slice(1,12).forEach(cat=>{
      const b=button(cat,'chip',()=>go('settings'));
      previewChips.append(b);
    });
    content.append(previewChips);
    content.append(empty(
      isSeries?'لا توجد مسلسلات VOD مضافة حاليًا':'لا توجد أفلام أو عروض VOD مضافة حاليًا',
      isSeries
        ?'هذه الواجهة مخصصة لمكتبة المسلسلات (قوائم التشغيل عند الطلب فقط — منفصلة تمامًا عن قنوات البث المباشر). اربط Jellyfin أو اشتراك Xtream Codes أو رابط M3U VOD من الإعدادات ليتم تحديثها وتصنيفها تلقائيًا.'
        :'هذه الواجهة مخصصة لمكتبة الأفلام وعروض المصارعة والبرامج (قوائم التشغيل عند الطلب فقط — منفصلة تمامًا عن قنوات البث المباشر). اربط Jellyfin أو اشتراك Xtream Codes أو رابط M3U VOD من الإعدادات ليتم تحديثها وتصنيفها تلقائيًا.',
      ()=>go('settings'),
      'إضافة مصدر من الإعدادات'
    ));
    return;
  }

  const searchBar=el('div','section-search');
  const inp=el('input','focusable');
  inp.placeholder=isSeries?'ابحث في المسلسلات...':'ابحث في الأفلام...';
  inp.value=curQuery;inp.autocomplete='off';
  searchBar.append(inp);
  content.append(searchBar);

  const counts=new Map();
  for(const item of customItems)counts.set(item.category,(counts.get(item.category)||0)+1);
  const sortedCats=Array.from(counts.keys()).sort((a,b)=>{
    const ia=order.indexOf(a), ib=order.indexOf(b);
    if(ia>=0&&ib>=0)return ia-ib;
    if(ia>=0)return -1;if(ib>=0)return 1;
    return (counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b,'ar');
  });
  const cats=['الكل','أحدث الإضافات',...sortedCats];
  const selectedCat=cats.includes(activeCat)?activeCat:'الكل';
  const chipRow=el('div','chips');
  cats.forEach(cat=>{
    const cnt=cat==='الكل'?customItems.length:(cat==='أحدث الإضافات'?Math.min(customItems.length,30):(counts.get(cat)||0));
    chipRow.append(button(`${cat} (${cnt})`,'chip'+(selectedCat===cat?' active':''),()=>{
      if(isSeries)state.seriesCat=cat;else state.movieCat=cat;
      state.limit=60;render(false);
    }));
  });
  content.append(chipRow);

  const body=el('div');content.append(body);
  function drawVod(){
    body.replaceChildren();
    const q=Playlist.norm(isSeries?state.seriesQuery:state.movieQuery);
    let pool=customItems;
    if(selectedCat==='أحدث الإضافات'){
      pool=[...customItems].sort((a,b)=>String(b.addedAt||b.year||'').localeCompare(String(a.addedAt||a.year||'')));
    }else if(selectedCat!=='الكل'){
      pool=customItems.filter(x=>x.category===selectedCat);
    }
    if(q)pool=pool.filter(c=>Playlist.norm(c.title+' '+c.category+' '+(c.year||'')).includes(q));
    body.append(section(q?(isSeries?'نتائج البحث في المسلسلات':'نتائج البحث في الأفلام'):selectedCat,pool.length+' عنصر'));
    if(!pool.length){body.append(empty('لا توجد نتائج','جرّب كلمة بحث أخرى.'));return;}
    body.append(grid(pool.slice(0,state.limit),{posterMode:true}));
    if(pool.length>state.limit)body.append(button('عرض المزيد','secondary',()=>{state.limit+=60;drawVod();}));
  }
  inp.addEventListener('input',()=>{
    if(isSeries)state.seriesQuery=inp.value;else state.movieQuery=inp.value;
    state.limit=60;drawVod();
  });
  drawVod();
}

/* ==================== 3. PROGRAMS & FAVORITES ==================== */
function simpleListPage(content,isFav){
  const searchBar=el('div','section-search');
  const inp=el('input','focusable');
  inp.placeholder=isFav?'ابحث في المفضلة...':'ابحث في قنوات البرامج...';
  inp.value=isFav?state.favQuery:state.progQuery;inp.autocomplete='off';
  searchBar.append(inp);content.append(searchBar);
  const body=el('div');content.append(body);
  function draw(){
    body.replaceChildren();
    let pool=[];
    if(isFav){
      const map=new Map();
      for(const c of [...state.channels,...allVodMovies(),...allVodSeries()])if(state.favorites.has(c.id))map.set(c.id,c);
      for(const id of state.favorites)if(!map.has(id)&&state.favItems[id])map.set(id,state.favItems[id]);
      pool=[...map.values()];
    }else pool=state.channels.filter(c=>c.type==='programs');
    const q=Playlist.norm(isFav?state.favQuery:state.progQuery);
    if(q)pool=pool.filter(c=>Playlist.norm(c.title+' '+c.category).includes(q));
    body.append(section(labels[state.page],pool.length+' عنصر'));
    if(!pool.length){body.append(empty('لا توجد نتائج',isFav?'أضف أي قناة أو فيلم أو مسلسل إلى المفضلة للوصول السريع.':'لا توجد قنوات برامج مطابقة.'));return;}
    body.append(grid(pool.slice(0,state.limit),{queueList:isFav?null:pool}));
  }
  inp.addEventListener('input',()=>{if(isFav)state.favQuery=inp.value;else state.progQuery=inp.value;draw();});
  draw();
}

/* ==================== 4. HOME PAGE ==================== */
function home(content){
  const liveAll=liveChannelsAll();
  const recent=state.recent.map(id=>state.channels.find(c=>c.id===id)||state.recentItems[id]).filter(Boolean);
  const featured=recent[0]||liveAll.find(c=>c.category==='⚽ كرة القدم والرياضة العربية')||liveAll[0];

  const box=el('section','hero');
  const cp=el('div','hero-copy');
  const eye=el('div','eyebrow');
  eye.append(el('span','live-dot'),el('span','',featured?featured.category:'Alsalahy TV'));
  cp.append(eye,
    el('h1','',featured?featured.title:'البث المباشر ومكتبة الأفلام والمسلسلات'),
    el('p','','نفس تجربة Alsalahy TV على أي جهاز: كمبيوتر، موبايل، تابلت، أو شاشة سمارت — ببث مباشر HLS ومكتبة أفلام ومسلسلات ومصارعة عند الطلب.')
  );
  const ac=el('div','actions');
  ac.append(
    button('◉ البث المباشر','primary',()=>go('live')),
    button('▣ مكتبة الأفلام','secondary',()=>go('movies')),
    button('▤ مكتبة المسلسلات','secondary',()=>go('series')),
    button('↻ تحديث الكل','secondary',()=>sync(true))
  );
  cp.append(ac);
  const vis=el('div','hero-visual');
  vis.append(el('div','ring'),el('div','ring'),el('div','ring'));
  const emblem=el('div','hero-emblem');
  if(featured)logo(emblem,featured);else emblem.textContent='A';
  vis.append(emblem);box.append(cp,vis);content.append(box);

  const stats=el('div','stat-grid');
  [
    ['live','◉','البث المباشر',liveAll.length+' قناة • باقات مرتبة'],
    ['movies','▣','مكتبة الأفلام',allVodMovies().length?allVodMovies().length+' فيلم':'من اشتراكاتك الخاصة'],
    ['series','▤','مكتبة المسلسلات',allVodSeries().length?allVodSeries().length+' مسلسل':'من اشتراكاتك الخاصة'],
    ['favorites','♡','المفضلة',state.favorites.size+' عنصر محفوظ']
  ].forEach(([pg,ico,name,meta])=>{
    const s=button('','stat-card',()=>go(pg));
    s.append(el('i','',ico),el('b','',name),el('small','',meta));
    stats.append(s);
  });
  content.append(stats);

  if(recent.length)content.append(section('شاهدت مؤخرًا',recent.length+' عنصر'),grid(recent.slice(0,4)));

  const arabSports=liveAll.filter(c=>c.category==='⚽ كرة القدم والرياضة العربية');
  if(arabSports.length){
    content.append(section('⚽ كرة القدم والرياضة العربية',arabSports.length+' قناة'),grid(arabSports.slice(0,8),{numbered:true,queueList:arabSports}),button('تصفح جميع باقات البث المباشر','secondary',()=>go('live')));
  }
  const vodM=allVodMovies();
  if(vodM.length)content.append(section('أحدث الأفلام عند الطلب (VOD)',vodM.length+'+ فيلم'),grid(vodM.slice(0,5),{posterMode:true}),button('دخول مكتبة الأفلام','secondary',()=>go('movies')));
  const vodS=allVodSeries();
  if(vodS.length)content.append(section('المسلسلات والعروض عند الطلب (VOD)',vodS.length+'+ مسلسل'),grid(vodS.slice(0,5),{posterMode:true}),button('دخول مكتبة المسلسلات','secondary',()=>go('series')));
}

/* ==================== 5. MULTI-ENGINE TURBO WEB PLAYER (HLS.js + MPEG-TS + HTML5 Native) ==================== */
const PLAYER_ENGINES=[
  ['auto','⚡ تلقائي ذكي (موصى به)'],
  ['hls','🚀 HLS Turbo (سريع بدون تقطيع)'],
  ['mpegts','📡 MPEG-TS (لقنوات TS و Xtream)'],
  ['native','📱 HTML5 مباشر (خفيف)']
];

const WebPlayer=(()=>{
  let hls=null, mpegtsPlayer=null, queue=[], qIdx=0, qualIdx=0, hlsLevel=-1, isVod=false;
  let fadeTimer=null, stallTimer=null, lastTime=0, stallHits=0, fitMode=0, mediaRetries=0, netRetries=0, muxRetries=0;
  let activeEngine='auto', failoverHops=0, triedIds=new Set();
  const FIT_MODES=[['','⊡ عادي'],['fit-cover','⊞ ملء'],['fit-zoom','⊕ تكبير']];
  const layer=()=>$('#playerLayer'), video=()=>$('#webVideo'), header=()=>$('#playerHeader');
  const titleEl=()=>$('#playerTitle'), metaEl=()=>$('#playerMeta'), hintEl=()=>$('#playerHint');
  const loadEl=()=>$('#playerLoading'), errEl=()=>$('#playerError');

  function showHeader(){
    header().classList.remove('faded');
    clearTimeout(fadeTimer);
    fadeTimer=setTimeout(()=>header().classList.add('faded'),4200);
  }
  function stopWatchdog(){clearInterval(stallTimer);stallTimer=null;stallHits=0;lastTime=0;}
  function startWatchdog(){
    stopWatchdog();
    const v=video();
    stallTimer=setInterval(()=>{
      if(!isOpen()||v.paused||v.ended)return;
      if(Math.abs(v.currentTime-lastTime)<0.08){
        stallHits++;
        if(stallHits===2){
          try{if(v.buffered.length&&v.currentTime<v.buffered.end(v.buffered.length-1)-0.3)v.currentTime+=0.25;}catch(_){}
        }else if(stallHits>=4){
          stallHits=0;
          if(hls){try{hls.startLoad();}catch(_){}}
          else if(mpegtsPlayer){playCurrent();}
        }
      }else{
        stallHits=0;
        lastTime=v.currentTime;
      }
    },2000);
  }
  function destroyEngines(){
    stopWatchdog();
    if(hls){try{hls.stopLoad();hls.detachMedia();hls.destroy();}catch(_){}hls=null;}
    if(mpegtsPlayer){try{mpegtsPlayer.pause();mpegtsPlayer.unload();mpegtsPlayer.detachMediaElement();mpegtsPlayer.destroy();}catch(_){}mpegtsPlayer=null;}
  }
  function isOpen(){return !layer().classList.contains('hidden');}

  function applyFit(){
    const v=video();
    v.classList.remove('fit-cover','fit-zoom');
    const [cls,label]=FIT_MODES[fitMode];
    if(cls)v.classList.add(cls);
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
    if(/\.(mp4|mkv|webm|mov)(\?|$)/i.test(url))return 'native';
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
    hintEl().textContent=isVod
      ?'◀▶ تقديم/ترجيع • نقرتان: ملء الشاشة • Esc إغلاق'
      :`${queue.length>1?'▲▼ تغيير القناة • ':''}◀▶ تغيير الجودة • نقرتان: ملء الشاشة`;
    $('#btnPrevCh').classList.toggle('hidden',isVod||queue.length<=1);
    $('#btnNextCh').classList.toggle('hidden',isVod||queue.length<=1);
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
    errEl().classList.add('hidden');
    loadEl().classList.remove('hidden');

    const v=video();
    v.pause();
    v.removeAttribute('src');
    try{v.load();}catch(_){}

    activeEngine=resolveEngine(url);
    updateOverlay();
    showHeader();

    if(activeEngine==='mpegts'&&window.mpegts&&window.mpegts.isSupported()){
      try{
        const isFlv=/\.flv(\?|$)/i.test(url);
        mpegtsPlayer=window.mpegts.createPlayer({type:isFlv?'flv':'mpegts',isLive:!isVod,url},{
          enableWorker:true,
          enableStashBuffer:true,
          stashInitialSize:256,
          autoCleanupSourceBuffer:true,
          autoCleanupMaxBackwardDuration:20,
          autoCleanupMinBackwardDuration:10,
          liveBufferLatencyChasing:!isVod,
          liveBufferLatencyMaxLatency:4.5,
          liveBufferLatencyMinRemain:1.2
        });
        mpegtsPlayer.attachMediaElement(v);
        mpegtsPlayer.load();
        mpegtsPlayer.play().catch(()=>{});
        mpegtsPlayer.on(window.mpegts.Events.ERROR,()=>{
          if(netRetries<2){netRetries++;setTimeout(()=>playCurrent(),700);return;}
          if(!tryNextQuality()){
            loadEl().classList.add('hidden');
            errEl().textContent='تعذر تشغيل البث عبر MPEG-TS. جرّب تبديل المحرك من الأعلى أو جودة أخرى.';
            errEl().classList.remove('hidden');
          }
        });
        startWatchdog();
        return;
      }catch(_){activeEngine='native';}
    }

    if(activeEngine==='hls'&&window.Hls&&window.Hls.isSupported()){
      hls=new window.Hls({
        enableWorker:true,
        lowLatencyMode:!isVod,
        startLevel:-1,
        startFragPrefetch:true,
        testBandwidth:false,
        abrEwmaDefaultEstimate:2500000,
        capLevelToPlayerSize:true,
        maxBufferLength:24,
        maxMaxBufferLength:45,
        backBufferLength:15,
        maxBufferHole:0.8,
        nudgeOffset:0.2,
        nudgeMaxRetry:10,
        highBufferWatchdogPeriod:2,
        liveSyncDurationCount:3,
        liveMaxLatencyDurationCount:8,
        maxBufferSize:60*1000*1000,
        manifestLoadingMaxRetry:4,
        manifestLoadingRetryDelay:300,
        levelLoadingMaxRetry:4,
        levelLoadingRetryDelay:300,
        fragLoadingMaxRetry:6,
        fragLoadingRetryDelay:300,
        appendErrorMaxRetry:5,
        enableSoftwareAES:true,
        forceKeyFrameOnDiscontinuity:true,
        abrEwmaFastLive:2.5,
        abrEwmaSlowLive:7.5,
        abrBandWidthFactor:0.9,
        abrBandWidthUpFactor:0.7,
        enableDateRange:false,
        enableCEA708Captions:false,
        enableIMSC1:false,
        enableWebVTT:false
      });
      hls.loadSource(url);
      hls.attachMedia(v);
      hls.on(window.Hls.Events.MANIFEST_PARSED,()=>{
        loadEl().classList.add('hidden');
        updateOverlay();
        v.play().catch(()=>{});
        startWatchdog();
      });
      hls.on(window.Hls.Events.LEVEL_SWITCHED,()=>updateOverlay());
      hls.on(window.Hls.Events.ERROR,(_,data)=>{
        if(!data.fatal)return;
        if(data.type===window.Hls.ErrorTypes.MEDIA_ERROR&&mediaRetries<3){
          mediaRetries++;hls.recoverMediaError();return;
        }
        if(data.type===window.Hls.ErrorTypes.NETWORK_ERROR&&netRetries<3){
          netRetries++;hls.startLoad();return;
        }
        if(data.type===window.Hls.ErrorTypes.MUX_ERROR&&muxRetries<2){
          muxRetries++;hls.recoverMediaError();return;
        }
        if(!tryNextQuality()){
          loadEl().classList.add('hidden');
          errEl().textContent='تعذر تشغيل هذا البث في المتصفح (قد يكون متوقفًا أو يمنع CORS). جرّب تبديل المحرك أو فتحه في VLC.';
          errEl().classList.remove('hidden');
        }
      });
    }else{
      v.src=url;
      v.play().catch(()=>{});
      startWatchdog();
    }
  }

  function tryNextQuality(){
    const item=queue[qIdx];if(!item)return false;
    markStreamHealth(item.urls?.[qualIdx],false);
    if(qualIdx+1<item.urls.length){qualIdx++;playCurrent();return true;}
    // Smart AI Auto-Failover to another working stream/playlist automatically
    if(!isVod&&failoverHops<5){
      triedIds.add(item.id);
      const alt=findSmartAlternative(item,triedIds);
      if(alt){
        failoverHops++;
        triedIds.add(alt.id);
        const existingIdx=queue.findIndex(x=>x.id===alt.id);
        if(existingIdx>=0)qIdx=existingIdx;
        else{queue.splice(qIdx+1,0,alt);qIdx=qIdx+1;}
        qualIdx=0;
        state.lastPlayedId=alt.id;
        toast(`⚡ تعطل البث — تحويل ذكي تلقائي إلى: ${alt.title}`);
        playCurrent();
        return true;
      }
    }
    return false;
  }

  function open(list,index=0,quality=0,vod=false){
    queue=[...list];qIdx=index;qualIdx=quality;isVod=vod;
    failoverHops=0;triedIds=new Set();
    fitMode=0;applyFit();
    layer().classList.remove('hidden');
    playCurrent();
    $('#btnClosePlayer').focus();
  }
  function close(){
    destroyEngines();
    const v=video();v.pause();v.removeAttribute('src');try{v.load();}catch(_){}
    layer().classList.add('hidden');
    clearTimeout(fadeTimer);
    try{screen.orientation?.unlock?.();}catch(_){}
    if(document.fullscreenElement||document.webkitFullscreenElement){
      (document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{});
    }
    if(state.lastPlayedId)document.querySelector('[data-channel="'+state.lastPlayedId+'"]')?.focus();
  }
  function stepChannel(delta){
    if(isVod||queue.length<=1)return;
    qIdx=(qIdx+delta+queue.length)%queue.length;
    qualIdx=0;
    const item=queue[qIdx];
    if(item)state.lastPlayedId=item.id;
    playCurrent();
  }
  function stepQuality(delta){
    const item=queue[qIdx];if(!item){showHeader();return;}
    if(hls&&hls.levels&&hls.levels.length>1){
      const total=hls.levels.length+1;
      const nextPos=(hlsLevel+1+delta+total)%total;
      hlsLevel=nextPos-1;
      hls.currentLevel=hlsLevel;
      updateOverlay();
      toast(hlsLevel===-1?'الجودة: تلقائي (ABR)':`الجودة: ${hls.levels[hlsLevel]?.height||''}p`);
      showHeader();
      return;
    }
    if(item.urls.length<=1){showHeader();return;}
    qualIdx=(qualIdx+delta+item.urls.length)%item.urls.length;
    playCurrent();
  }
  function cycleEngine(){
    const idx=PLAYER_ENGINES.findIndex(e=>e[0]===(state.playerEngine||'auto'));
    const next=PLAYER_ENGINES[(idx+1)%PLAYER_ENGINES.length];
    state.playerEngine=next[0];
    write('playerEngine',state.playerEngine);
    toast('المحرك: '+next[1]);
    playCurrent();
  }
  function reloadStream(){toast('جاري إنعاش البث...');playCurrent();}
  function toggleFull(){
    const v=video(), l=layer();
    const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
    if(fsEl){
      try{screen.orientation?.unlock?.();}catch(_){}
      (document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{});
      return;
    }
    if(l.requestFullscreen){
      l.requestFullscreen({navigationUI:'hide'}).then(()=>{
        try{screen.orientation?.lock?.('landscape').catch?.(()=>{});}catch(_){}
      }).catch(()=>{
        if(v.webkitEnterFullscreen)try{v.webkitEnterFullscreen();}catch(_){}
      });
    }else if(l.webkitRequestFullscreen){
      try{l.webkitRequestFullscreen();}catch(_){}
    }else if(v.webkitEnterFullscreen){
      try{v.webkitEnterFullscreen();}catch(_){}
    }
  }

  function init(){
    const v=video();
    let lastTap=0;
    v.addEventListener('playing',()=>{
      loadEl().classList.add('hidden');
      const cur=queue[qIdx];
      if(cur?.urls?.[qualIdx])markStreamHealth(cur.urls[qualIdx],true);
      failoverHops=0;
    });
    v.addEventListener('canplay',()=>loadEl().classList.add('hidden'));
    v.addEventListener('waiting',()=>loadEl().classList.remove('hidden'));
    v.addEventListener('error',()=>{
      if(!isOpen())return;
      if(!tryNextQuality()){
        loadEl().classList.add('hidden');
        errEl().textContent='تعذر تشغيل الرابط الحالي. جرّب تبديل المحرك أو جودة أخرى.';
        errEl().classList.remove('hidden');
      }
    });
    v.addEventListener('dblclick',toggleFull);
    v.addEventListener('touchend',ev=>{
      const now=Date.now();
      if(now-lastTap<300){ev.preventDefault();toggleFull();}
      lastTap=now;
    },{passive:false});
    layer().addEventListener('mousemove',showHeader);
    layer().addEventListener('touchstart',showHeader,{passive:true});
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

/* ==================== 6. DIALOGS ==================== */
function openDialog(title,subtitle){
  const modal=$('#modal');state.lastFocus=document.activeElement;modal.replaceChildren();modal.classList.remove('hidden');
  const d=el('div','dialog');d.append(el('h2','',title));if(subtitle)d.append(el('p','',subtitle));modal.append(d);return d;
}
function closeDialog(){
  const modal=$('#modal');modal.classList.add('hidden');modal.replaceChildren();
  if(state.lastFocus?.isConnected)state.lastFocus.focus();else focusContent();
}

function details(ch,queueList=null,queueIdx=0){
  const isVodItem=ch.type==='movie';
  const qCount=ch.urls?.length||1;
  const sub=[ch.category,ch.year||'',ch.rating?'★ '+ch.rating:'',qCount>1?`${qCount} جودات / مصادر متاحة`:(ch.qualities?.[0]||'بث مباشر'),ch.source].filter(Boolean).join(' • ');
  const d=openDialog(ch.title,sub);
  if(ch.logo){const preview=el('div','dialog-poster');logo(preview,ch);d.prepend(preview);}
  const plotNode=ch.plot?el('p','series-plot',ch.plot):null;
  if(plotNode)d.append(plotNode);
  const ac=el('div','actions');
  (ch.urls||[]).forEach((_,i)=>{
    const qLabel=ch.qualities?.[i]||(i?`مصدر ${i+1}`:'تلقائي');
    ac.append(button(`▶ تشغيل (${qLabel})`,i===0?'primary':'secondary',()=>play(ch,i,queueList,queueIdx,isVodItem)));
  });
  const fav=button(state.favorites.has(ch.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة','secondary',()=>{
    toggleFavorite(ch);closeDialog();render(false);
    document.querySelector('[data-channel="'+ch.id+'"]')?.focus();toast('تم تحديث المفضلة');
  });
  ac.append(fav);
  if(ch.urls?.[0]){
    ac.append(
      button('🎬 فتح في VLC','secondary',()=>{window.location.href='vlc://'+ch.urls[0];}),
      button('📋 نسخ الرابط','secondary',()=>{navigator.clipboard?.writeText(ch.urls[0]).then(()=>toast('تم نسخ رابط البث')).catch(()=>toast('تعذر النسخ'));})
    );
  }
  if(queueList&&queueList.length>1){
    const prevIdx=(queueIdx-1+queueList.length)%queueList.length;
    const nextIdx=(queueIdx+1)%queueList.length;
    ac.append(
      button('▲ التالية','secondary',()=>{closeDialog();details(queueList[nextIdx],queueList,nextIdx);}),
      button('▼ السابقة','secondary',()=>{closeDialog();details(queueList[prevIdx],queueList,prevIdx);})
    );
  }
  ac.append(button('رجوع','secondary',closeDialog));
  d.append(ac);ac.querySelector('button')?.focus();
  if(isVodItem&&state.tmdbKey&&(!ch.plot||!ch.logo)){
    fetchTmdbMeta(ch.title,false).then(meta=>{
      if(!meta||!d.isConnected)return;
      if(meta.poster&&!ch.logo){const preview=el('div','dialog-poster');logo(preview,{...ch,logo:meta.poster});d.prepend(preview);}
      if(meta.plot&&!plotNode){d.insertBefore(el('p','series-plot',meta.plot),ac);}
    });
  }
}

async function openSeries(ser){
  const d=openDialog(ser.title,[ser.category,ser.year||'',ser.source,ser.rating?'★ '+ser.rating:''].filter(Boolean).join(' • '));
  d.classList.add('dialog-wide');
  const plotEl=ser.plot?el('p','series-plot',ser.plot):null;
  if(plotEl)d.append(plotEl);
  const body=el('div','series-body');d.append(body);
  const foot=el('div','actions');
  const fav=button(state.favorites.has(ser.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة','secondary',()=>{
    toggleFavorite(ser);toast('تم تحديث المفضلة');
    fav.textContent=state.favorites.has(ser.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة';
  });
  foot.append(fav,button('رجوع','secondary',closeDialog));d.append(foot);

  if(state.tmdbKey&&(!ser.plot||!ser.logo)){
    fetchTmdbMeta(ser.title,true).then(meta=>{
      if(!meta||!d.isConnected)return;
      if(meta.plot&&!plotEl)d.insertBefore(el('p','series-plot',meta.plot),body);
    });
  }

  let seasons=ser.seasons||null;
  if(ser.type==='ott_series'){
    body.append(el('p','','جاري تحميل المواسم والحلقات من سيرفر OTT...'));
    const src=state.sources.find(s=>s.id===ser.ottSourceId);
    if(!src){body.replaceChildren(el('p','','لم يتم العثور على سيرفر OTT.'));return;}
    try{
      const token=src._token||await ottLoginToken(src);
      const r=await fetch(`${xtreamBase(src.server)}/api/v1/series/${encodeURIComponent(ser.seriesId)}/episodes`,{headers:{Authorization:'Bearer '+token}});
      const data=await r.json();
      seasons={};
      for(const ep of (data.episodes||[])){
        const sn=String(ep.season||1);
        if(!seasons[sn])seasons[sn]=[];
        seasons[sn].push({id:'ottep_'+ep.id,title:ep.title||`الحلقة ${ep.episode}`,episode:ep.episode||0,season:ep.season||1,urls:[ep.url],qualities:[ep.drm_protected?'🔒 HLS':'HLS']});
      }
    }catch(_){body.replaceChildren(el('p','','تعذر تحميل الحلقات من سيرفر OTT.'));return;}
  }else if(ser.type==='jellyfin_series'){
    body.append(el('p','','جاري تحميل المواسم والحلقات من Jellyfin...'));
    const src=state.sources.find(s=>s.id===ser.jellyfinSourceId);
    if(!src){body.replaceChildren(el('p','','لم يتم العثور على مصدر Jellyfin.'));return;}
    try{
      const base=xtreamBase(src.server), key=encodeURIComponent(src.apiKey);
      const data=await requestJson(`${base}/Shows/${encodeURIComponent(ser.seriesId)}/Episodes?Fields=Overview&api_key=${key}`);
      seasons={};
      for(const ep of (Array.isArray(data?.Items)?data.Items:[])){
        const sn=String(ep.ParentIndexNumber||1);
        if(!seasons[sn])seasons[sn]=[];
        seasons[sn].push({
          id:'jfep_'+ep.Id,title:ep.Name||`الحلقة ${ep.IndexNumber||''}`,
          episode:parseInt(ep.IndexNumber,10)||0,season:parseInt(sn,10)||1,
          urls:[`${base}/Videos/${encodeURIComponent(ep.Id)}/stream?static=true&api_key=${key}`],qualities:['VOD']
        });
      }
    }catch(_){body.replaceChildren(el('p','','تعذر تحميل الحلقات من سيرفر Jellyfin.'));return;}
  }else if(ser.type==='xtream_series'){
    body.append(el('p','','جاري تحميل المواسم والحلقات...'));
    const src=state.sources.find(s=>s.id===ser.xtreamSourceId);
    if(!src){body.replaceChildren(el('p','','لم يتم العثور على مصدر الاشتراك.'));return;}
    try{
      const info=await requestJson(xtreamApiUrl(src,'get_series_info','&series_id='+encodeURIComponent(ser.seriesId)));
      const base=xtreamBase(src.server), u=encodeURIComponent(src.username), p=encodeURIComponent(src.password);
      seasons={};
      for(const [sn,eps] of Object.entries(info?.episodes||{})){
        if(!Array.isArray(eps))continue;
        seasons[sn]=eps.map(ep=>({
          id:'xep_'+ep.id,title:ep.title||`الحلقة ${ep.episode_num||''}`,
          episode:parseInt(ep.episode_num,10)||0,season:parseInt(sn,10)||1,
          urls:[`${base}/series/${u}/${p}/${ep.id}.${ep.container_extension||'mp4'}`],qualities:['VOD']
        }));
      }
    }catch(_){body.replaceChildren(el('p','','تعذر تحميل الحلقات من السيرفر.'));return;}
  }
  const seasonKeys=Object.keys(seasons||{}).sort((a,b)=>Number(a)-Number(b));
  if(!seasonKeys.length){body.replaceChildren(el('p','','لا توجد حلقات متاحة حاليًا.'));return;}
  let activeSeason=seasonKeys[0];
  function drawSeason(){
    body.replaceChildren();
    const tabs=el('div','chips');
    seasonKeys.forEach(sn=>tabs.append(button(`الموسم ${sn} (${seasons[sn].length})`,'chip'+(activeSeason===sn?' active':''),()=>{activeSeason=sn;drawSeason();})));
    body.append(tabs);
    const list=el('div','episode-list');
    for(const ep of seasons[activeSeason]){
      const label=ep.episode?`الحلقة ${ep.episode} — ${ep.title}`:ep.title;
      list.append(button('▶  '+label,'episode-btn',()=>play({id:ep.id||ser.id,title:`${ser.title} - ${label}`,urls:ep.urls,qualities:['VOD']},0,null,0,true)));
    }
    body.append(list);list.querySelector('button')?.focus();
  }
  drawSeason();
}

function play(ch,qIdx=0,queueList=null,queueIdx=0,isVod=false){
  if(!ch.urls?.[qIdx]&&!ch.urls?.[0])return;
  state.lastPlayedId=ch.id;
  state.recent=[ch.id,...state.recent.filter(x=>x!==ch.id)].slice(0,20);
  state.recentItems[ch.id]={...ch,urls:ch.urls};
  write('recent',state.recent);write('recentItems',state.recentItems);
  if(!$('#modal').classList.contains('hidden'))closeDialog();
  const list=Array.isArray(queueList)&&queueList.length?queueList:[ch];
  const idx=Array.isArray(queueList)&&queueList.length?queueIdx:0;
  WebPlayer.open(list,idx,qIdx,isVod);
}

/* ==================== 7. SETTINGS ==================== */
function settings(content){
  content.append(section('محرك تشغيل الفيديو (بدون تقطيع)','اختر المشغّل الأنسب لسرعة الإنترنت ونوع البث'));
  const playerPanel=el('div','panel');
  const engRow=el('div','chips');
  PLAYER_ENGINES.forEach(([id,label])=>{
    engRow.append(button(label,'chip'+((state.playerEngine||'auto')===id?' active':''),()=>{
      state.playerEngine=id;write('playerEngine',id);render(false);toast('تم اختيار: '+label);
    }));
  });
  playerPanel.append(engRow);content.append(playerPanel);

  content.append(section('تحديث القنوات والمصادر','تحديث تلقائي عند الفتح أو يدويًا في أي وقت'));
  const syncPanel=el('div','panel');
  const syncActions=el('div','actions');
  syncActions.append(
    button('↻ تحديث باقات البث المباشر','primary',()=>sync(true))
  );
  syncPanel.append(syncActions);content.append(syncPanel);

  content.append(section('إضافة مصادرك ومكتبتك الخاصة','يدعم سيرفر Alsalahy OTT و Jellyfin و Xtream Codes وروابط M3U'));
  const customPanel=el('div','panel');
  const addActions=el('div','actions');
  addActions.append(
    button('+ ربط سيرفر Alsalahy OTT','primary',addOttSource),
    button('+ إضافة سيرفر Jellyfin (مجاني)','secondary',addJellyfinSource),
    button('+ إضافة اشتراك Xtream Codes','secondary',addXtreamSource),
    button('+ إضافة رابط M3U','secondary',addM3uSource)
  );
  customPanel.append(addActions);
  if(state.sources.length){
    for(const src of state.sources){
      const key=sourceKey(src), cached=state.cache[key];
      const row=el('div','settings-row');
      const info=el('div');
      const badge=src.kind==='xtream'?' (Xtream Codes)':(src.kind==='jellyfin'?' (Jellyfin)':(src.kind==='ott'?' (Alsalahy OTT)':' (M3U)'));
      const subTxt=(src.kind==='xtream'||src.kind==='ott')?`${src.server} • المستخدم: ${src.username}`:(src.kind==='jellyfin'?src.server:src.url);
      info.append(
        el('b','',src.name+badge),
        el('small','',subTxt),
        el('small','',cached?.time?`آخر تحديث: ${new Date(cached.time).toLocaleString('ar-EG')} • ${cached.channels.length} عنصر`:'لم يتم التحميل بعد')
      );
      row.append(info,button('حذف','secondary',async()=>{
        state.sources=state.sources.filter(s=>sourceKey(s)!==key);delete state.cache[key];
        write('sources',state.sources);await CacheDB.del(key);rebuild();render(false);toast('تم حذف المصدر');
      }));
      customPanel.append(row);
    }
  }else customPanel.append(el('p','','اربط سيرفر Jellyfin المجاني على جهازك، أو أضف اشتراك Xtream Codes أو رابط M3U لتظهر قنواتك وأفلامك ومسلسلاتك مصنّفة تلقائيًا.'));
  content.append(customPanel);

  content.append(section('معلومات وبوسترات الأفلام والمسلسلات (TMDB — مجاني)','يعرض البوسترات والوصف بالعربي والتقييمات تلقائيًا'));
  const tmdbPanel=el('div','panel');
  const tmdbRow=el('div','settings-row');
  const tmdbInfo=el('div');
  tmdbInfo.append(
    el('b','','مفتاح TMDB API المجاني'),
    el('small','',state.tmdbKey?'مفعّل ✓ (يتم جلب البوسترات والوصف بالعربي تلقائيًا)':'غير مفعّل — احصل على مفتاح مجاني من themoviedb.org')
  );
  tmdbRow.append(tmdbInfo,button(state.tmdbKey?'تعديل / حذف':'إضافة مفتاح TMDB','secondary',configureTmdb));
  tmdbPanel.append(tmdbRow);
  content.append(tmdbPanel);

  content.append(section('باقات البث المباشر المفتوحة (iptv-org + Free-TV)','30 باقة عربية ورياضية وعالمية مجانية'));
  const builtPanel=el('div','panel');
  for(const src of BUILTIN_SOURCES){
    const enabled=!state.disabledBuiltins.has(src.id), cached=state.cache[src.url];
    const row=el('div','settings-row');
    const info=el('div');
    info.append(el('b','',src.name),el('small','',cached?.time?`${cached.channels.length} قناة • آخر تحديث ${new Date(cached.time).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}`:enabled?'جاهز للتحديث':'معطّل'));
    row.append(info,button(enabled?'مفعّل ✓':'معطّل',enabled?'primary':'secondary',()=>{
      if(enabled)state.disabledBuiltins.add(src.id);else state.disabledBuiltins.delete(src.id);
      write('disabledBuiltins',[...state.disabledBuiltins]);rebuild();render(false);if(!enabled)sync(false);
    }));
    builtPanel.append(row);
  }
  content.append(builtPanel);

  const about=el('div','panel');
  about.append(el('h2','','Alsalahy TV — نسخة الويب (PWA)'),el('p','','تعمل على أي متصفح: موبايل، تابلت، كمبيوتر، أو شاشة سمارت. يمكنك تثبيتها على الشاشة الرئيسية عبر خيار "Add to Home Screen".'));
  about.append(button('مسح سجل المشاهدة','secondary',()=>{state.recent=[];state.recentItems={};write('recent',[]);write('recentItems',{});toast('تم مسح السجل');}));
  content.append(about);
}

function addM3uSource(){
  const d=openDialog('إضافة قائمة M3U','أدخل اسم المصدر ورابط M3U / M3U8 الخاص بك.');
  const fields=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم القائمة (مثال: اشتراكي)';
  const url=el('input','focusable');url.placeholder='https://example.com/playlist.m3u';url.dir='ltr';
  fields.append(name,url);d.append(fields);
  const ac=el('div','actions');
  ac.append(button('إضافة وتحديث','primary',()=>{
    const u=Playlist.safeUrl(url.value.trim());
    if(!u||!name.value.trim()){toast('أدخل اسمًا ورابط HTTP أو HTTPS صالحًا');return;}
    if(activeSources().some(x=>x.url===u)){toast('المصدر موجود بالفعل');return;}
    if(state.sources.length>=15){toast('الحد الأقصى 15 مصدرًا إضافيًا');return;}
    state.sources.push({id:'m3u_'+Date.now().toString(36),kind:'m3u',name:name.value.trim().slice(0,50),url:u});
    write('sources',state.sources);closeDialog();render(false);sync(true);
  }),button('إلغاء','secondary',closeDialog));
  d.append(ac);name.focus();
}

function addXtreamSource(){
  const d=openDialog('إضافة اشتراك Xtream Codes','أدخل بيانات اشتراك الـ IPTV ليتم جلب القنوات والأفلام والمسلسلات وتحديثها تلقائيًا.');
  const fields=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم الاشتراك (مثال: اشتراك المنزل)';
  const server=el('input','focusable');server.placeholder='رابط السيرفر (مثال: http://host.example:8080)';server.dir='ltr';
  const user=el('input','focusable');user.placeholder='اسم المستخدم (Username)';user.dir='ltr';
  const pass=el('input','focusable');pass.placeholder='كلمة المرور (Password)';pass.type='password';pass.dir='ltr';
  fields.append(name,server,user,pass);d.append(fields);
  const ac=el('div','actions');
  ac.append(button('حفظ وجلب القوائم','primary',()=>{
    const srv=Playlist.safeUrl(server.value.trim());
    if(!srv||!name.value.trim()||!user.value.trim()||!pass.value.trim()){toast('أكمل جميع الحقول برابط سيرفر صالح');return;}
    if(state.sources.length>=15){toast('الحد الأقصى 15 مصدرًا إضافيًا');return;}
    state.sources.push({id:'xt_'+Date.now().toString(36),kind:'xtream',name:name.value.trim().slice(0,50),server:srv.replace(/\/+$/,''),username:user.value.trim(),password:pass.value.trim()});
    write('sources',state.sources);closeDialog();render(false);sync(true);
  }),button('إلغاء','secondary',closeDialog));
  d.append(ac);name.focus();
}

function addOttSource(){
  const d=openDialog('ربط سيرفر Alsalahy OTT الخاص بك','أدخل رابط سيرفر الـ OTT Backend (مثل http://192.168.1.10:8787) وبيانات الحساب.');
  const fields=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم السيرفر (مثال: منصتي الخاصة)';
  const server=el('input','focusable');server.placeholder='رابط السيرفر (مثال: http://localhost:8787)';server.dir='ltr';
  const user=el('input','focusable');user.placeholder='اسم المستخدم (مثال: admin)';user.dir='ltr';
  const pass=el('input','focusable');pass.placeholder='كلمة المرور';pass.type='password';pass.dir='ltr';
  fields.append(name,server,user,pass);d.append(fields);
  const ac=el('div','actions');
  ac.append(button('اتصال وجلب المكتبة','primary',()=>{
    const srv=Playlist.safeUrl(server.value.trim());
    if(!srv||!name.value.trim()||!user.value.trim()||!pass.value.trim()){toast('أكمل جميع الحقول برابط سيرفر صالح');return;}
    if(state.sources.length>=15){toast('الحد الأقصى 15 مصدرًا إضافيًا');return;}
    state.sources.push({id:'ott_'+Date.now().toString(36),kind:'ott',name:name.value.trim().slice(0,50),server:srv.replace(/\/+$/,''),username:user.value.trim(),password:pass.value.trim()});
    write('sources',state.sources);closeDialog();render(false);sync(true);
  }),button('إلغاء','secondary',closeDialog));
  d.append(ac);name.focus();
}

function addJellyfinSource(){
  const d=openDialog('إضافة سيرفر Jellyfin (مجاني)','أدخل رابط سيرفر Jellyfin الشخصي ومفتاح الـ API من لوحة تحكم Jellyfin (Dashboard → API Keys).');
  const fields=el('div','fields');
  const name=el('input','focusable');name.placeholder='اسم السيرفر (مثال: مكتبتي المنزلية)';
  const server=el('input','focusable');server.placeholder='رابط السيرفر (مثال: http://192.168.1.10:8096)';server.dir='ltr';
  const apiKey=el('input','focusable');apiKey.placeholder='مفتاح API Key';apiKey.type='password';apiKey.dir='ltr';
  fields.append(name,server,apiKey);d.append(fields);
  const ac=el('div','actions');
  ac.append(button('حفظ وجلب المكتبة','primary',()=>{
    const srv=Playlist.safeUrl(server.value.trim());
    if(!srv||!name.value.trim()||!apiKey.value.trim()){toast('أكمل جميع الحقول برابط سيرفر صالح');return;}
    if(state.sources.length>=15){toast('الحد الأقصى 15 مصدرًا إضافيًا');return;}
    state.sources.push({id:'jf_'+Date.now().toString(36),kind:'jellyfin',name:name.value.trim().slice(0,50),server:srv.replace(/\/+$/,''),apiKey:apiKey.value.trim()});
    write('sources',state.sources);closeDialog();render(false);sync(true);
  }),button('إلغاء','secondary',closeDialog));
  d.append(ac);name.focus();
}

function configureTmdb(){
  const d=openDialog('مفتاح TMDB API (مجاني)','الصق مفتاح API المجاني من themoviedb.org (Settings → API) لعرض بوسترات عالية الجودة ووصف بالعربي تلقائيًا، أو اتركه فارغًا لإيقافه.');
  const fields=el('div','fields');
  const inp=el('input','focusable');inp.placeholder='TMDB API Key (v3)';inp.dir='ltr';inp.value=state.tmdbKey||'';
  fields.append(inp);d.append(fields);
  const ac=el('div','actions');
  ac.append(button('حفظ','primary',()=>{
    state.tmdbKey=inp.value.trim();state.tmdbCache={};
    write('tmdbKey',state.tmdbKey);closeDialog();render(false);
    toast(state.tmdbKey?'تم تفعيل TMDB بنجاح':'تم إزالة مفتاح TMDB');
  }),button('إلغاء','secondary',closeDialog));
  d.append(ac);inp.focus();
}

/* ==================== 8. NAVIGATION & KEYBOARD ==================== */
function go(page){
  state.page=page;state.limit=60;
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  $('#pageTitle').textContent=labels[page];$('#main').scrollTop=0;render(true);
}
function focusContent(){
  const root=$('#content');
  (root.querySelector('.bouquet-btn.active')||root.querySelector('.primary')||root.querySelector('.focusable')||document.querySelector('.nav.active'))?.focus();
}
function render(focus){
  const old=document.activeElement, id=old?.dataset?.channel;
  const content=$('#content');content.replaceChildren();status();
  if(state.page==='home')home(content);
  else if(state.page==='live')livePage(content);
  else if(state.page==='movies')vodPage(content,false);
  else if(state.page==='series')vodPage(content,true);
  else if(state.page==='programs')simpleListPage(content,false);
  else if(state.page==='favorites')simpleListPage(content,true);
  else if(state.page==='settings')settings(content);
  if(focus)focusContent();else if(id)document.querySelector('[data-channel="'+id+'"]')?.focus();
}

document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
$('#refresh').addEventListener('click',()=>sync(true));
function clock(){$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});}
clock();setInterval(clock,30000);

document.addEventListener('keydown',ev=>{
  if(WebPlayer.isOpen()){
    if(ev.key==='Escape'){ev.preventDefault();WebPlayer.close();return;}
    if(ev.key==='ArrowUp'){ev.preventDefault();WebPlayer.stepChannel(1);return;}
    if(ev.key==='ArrowDown'){ev.preventDefault();WebPlayer.stepChannel(-1);return;}
    if(ev.key==='ArrowRight'){ev.preventDefault();WebPlayer.stepQuality(1);return;}
    if(ev.key==='ArrowLeft'){ev.preventDefault();WebPlayer.stepQuality(-1);return;}
    return;
  }
  if(ev.key==='Escape'){
    if(!$('#modal').classList.contains('hidden')){ev.preventDefault();closeDialog();}
    else if(state.page!=='home'){ev.preventDefault();go('home');}
  }
});

async function boot(){
  WebPlayer.init();
  if('serviceWorker' in navigator&&location.protocol!=='file:'){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
  const allCached=await CacheDB.getAll();
  for(const [k,v] of Object.entries(allCached)){
    if(k.startsWith('vod_m_')||k.startsWith('vod_s_')){
      CacheDB.del(k).catch(()=>{});
    }else state.cache[k]=v;
  }
  const cleanFav=[...state.favorites].filter(id=>!String(id).startsWith('ia_'));
  if(cleanFav.length!==state.favorites.size){
    state.favorites=new Set(cleanFav);
    for(const k of Object.keys(state.favItems))if(k.startsWith('ia_'))delete state.favItems[k];
    write('favorites',cleanFav);write('favItems',state.favItems);
  }
  const cleanRec=state.recent.filter(id=>!String(id).startsWith('ia_'));
  if(cleanRec.length!==state.recent.length){
    state.recent=cleanRec;
    for(const k of Object.keys(state.recentItems))if(k.startsWith('ia_'))delete state.recentItems[k];
    write('recent',cleanRec);write('recentItems',state.recentItems);
  }
  rebuild();render(false);
  setTimeout(()=>sync(false),120);
  setInterval(()=>sync(false),SYNC_MS);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastSyncTime()>SYNC_MS)sync(false);});
}
boot();
