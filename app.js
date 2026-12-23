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
  {id:'music',name:'قنوات الموسيقى – iptv-org',url:'https://iptv-org.github.io/iptv/categories/music.m3u',kind:'m3u',builtin:true}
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

const SAFE_FILTER='AND format:"MPEG4" AND NOT title:(sex OR porn OR xxx OR erotica OR nude) AND NOT subject:(erotica OR adult OR porn)';
const VOD_MOVIE_CATS=[
  {id:'newest',label:'أحدث الإضافات',sort:'addeddate desc',q:`mediatype:movies AND collection:feature_films ${SAFE_FILTER}`},
  {id:'arabic',label:'أفلام عربية',sort:'downloads desc',q:`mediatype:movies AND (subject:"Egyptian cinema" OR subject:"Arabic film" OR subject:"Arabic movie" OR title:"فيلم") ${SAFE_FILTER}`},
  {id:'ar_rare',label:'أفلام مصرية وعربية نادرة',sort:'year asc',q:`mediatype:movies AND (subject:"Egyptian cinema" OR subject:"Egypt" OR subject:"Arabic" OR title:"فيلم") AND (subject:classic OR subject:vintage OR subject:archive OR year:[1920 TO 1995]) ${SAFE_FILTER}`},
  {id:'egypt_bw',label:'🎞️ أفلام بيضاء وسوداء مصرية (1930–1960)',sort:'year asc',q:`mediatype:movies AND (subject:"Egyptian cinema" OR subject:Egypt OR title:"فيلم") AND (year:[1930 TO 1960] OR subject:black-and-white OR subject:"silent film") ${SAFE_FILTER}`},
  {id:'egypt_golden',label:'✨ سينما مصرية ذهبية نادرة (1960–1980)',sort:'year asc',q:`mediatype:movies AND (subject:"Egyptian cinema" OR subject:Egypt OR title:"فيلم") AND year:[1960 TO 1980] AND (subject:classic OR subject:vintage) ${SAFE_FILTER}`},
  {id:'egypt_theater',label:'🎭 مسرحيات مصرية مسجلة نادرة',sort:'downloads desc',q:`mediatype:movies AND (subject:"Egyptian theater" OR subject:"Arab theater" OR title:مسرحية OR title:مسرح) AND (subject:Egypt OR subject:Arabic) ${SAFE_FILTER}`},
  {id:'egypt_cinema_docs',label:'🎬 وثائقيات تاريخ السينما المصرية',sort:'downloads desc',q:`mediatype:movies AND (subject:documentary OR title:"وثائقي") AND (subject:"Egyptian cinema" OR subject:"history of cinema" OR subject:Egypt OR title:سينما) ${SAFE_FILTER}`},
  {id:'egypt_tv_archive',label:'📺 أفلام نادرة من أرشيف التلفزيون المصري',sort:'year asc',q:`mediatype:movies AND (subject:"Egyptian television" OR subject:"TV archive" OR subject:Maspero OR title:التليفزيون OR title:ماسبيرو) ${SAFE_FILTER}`},
  {id:'egypt_pioneers',label:'🎬 رواد السينما المصرية (بركات، كامل، فجر، شريف)',sort:'year asc',q:`mediatype:movies AND (subject:"Egyptian cinema" OR title:"فيلم") AND (creator:"Barakat" OR creator:"Kamel" OR creator:"Fagr" OR creator:"Sharif" OR creator:"Chahine" OR creator:"Youssef" OR subject:"Ahmed Badrakhan" OR subject:"Salah Abu Seif" OR subject:"Henry Barakat" OR subject:"Hassan Imam") ${SAFE_FILTER}`},
  {id:'archival_docs',label:'وثائقيات وتقارير تاريخية نادرة',sort:'downloads desc',q:`mediatype:movies AND (subject:documentary OR subject:history OR subject:"human rights" OR title:"وثائقي") AND (subject:archive OR subject:"middle east" OR subject:arab OR subject:syria OR subject:egypt OR title:"وثائقي") ${SAFE_FILTER}`},
  {id:'action',label:'أكشن ومغامرة',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND (subject:action OR subject:adventure OR subject:war OR subject:western) ${SAFE_FILTER}`},
  {id:'drama',label:'دراما',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND subject:drama ${SAFE_FILTER}`},
  {id:'comedy',label:'كوميدي',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND subject:comedy ${SAFE_FILTER}`},
  {id:'crime',label:'إثارة وجريمة',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND (subject:crime OR subject:mystery OR subject:thriller OR subject:"film noir") ${SAFE_FILTER}`},
  {id:'horror',label:'رعب',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND subject:horror ${SAFE_FILTER}`},
  {id:'scifi',label:'خيال علمي',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND (subject:"sci-fi" OR subject:"science fiction") ${SAFE_FILTER}`},
  {id:'anime',label:'أنمي وكرتون',sort:'downloads desc',q:`mediatype:movies AND collection:animationandcartoons ${SAFE_FILTER}`},
  {id:'doc',label:'وثائقيات',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films AND (subject:documentary OR subject:history) ${SAFE_FILTER}`},
  {id:'wrestling',label:'مصارعة ورياضة',sort:'downloads desc',q:`mediatype:movies AND (subject:wrestling OR title:wrestling OR title:WWF OR title:WWE OR title:WCW) ${SAFE_FILTER}`},
  {id:'classics',label:'كلاسيكيات عالمية',sort:'downloads desc',q:`mediatype:movies AND collection:feature_films ${SAFE_FILTER}`}
];
const VOD_SERIES_CATS=[
  {id:'ar_series',label:'مسلسلات عربية',sort:'downloads desc',q:`mediatype:movies AND (title:"مسلسل" OR subject:"Arabic series") ${SAFE_FILTER}`},
  {id:'ar_newest',label:'أحدث المسلسلات العربية',sort:'addeddate desc',q:`mediatype:movies AND title:"مسلسل" ${SAFE_FILTER}`},
  {id:'classic_tv',label:'مسلسلات عالمية وكلاسيكية',sort:'downloads desc',q:`mediatype:movies AND collection:classic_tv ${SAFE_FILTER}`},
  {id:'wrestling_shows',label:'عروض وحلقات المصارعة',sort:'downloads desc',q:`mediatype:movies AND (subject:wrestling OR title:wrestling OR title:RAW OR title:SmackDown) ${SAFE_FILTER}`},
  {id:'cartoon_series',label:'مسلسلات كرتون وأنمي',sort:'downloads desc',q:`mediatype:movies AND collection:animationandcartoons AND (subject:series OR subject:cartoon OR title:episode) ${SAFE_FILTER}`},
  {id:'doc_series',label:'سلاسل وثائقية',sort:'downloads desc',q:`mediatype:movies AND (subject:documentary AND (title:episode OR title:series OR title:part)) ${SAFE_FILTER}`}
];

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
  movieCat:'newest',
  movieQuery:'',
  movieScope:'all',
  movieOnline:[],
  movieOnlineBusy:false,
  seriesCat:'ar_series',
  seriesQuery:'',
  seriesScope:'all',
  seriesOnline:[],
  seriesOnlineBusy:false,
  progQuery:'',
  favQuery:'',
  favorites:new Set(read('favorites',[])),
  favItems:read('favItems',{}),
  recent:read('recent',[]),
  recentItems:read('recentItems',{}),
  disabledBuiltins:new Set(read('disabledBuiltins',[])),
  sources:read('sources',[]),
  cache:{},
  vodCache:{},
  vodPages:{},
  vodTotals:{},
  channels:[],
  seriesList:[],
  busy:false,
  vodBusy:false,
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
function sourceKey(src){return src.kind==='xtream'?'xtream:'+src.id:src.url;}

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
  const rawSeries=state.channels.filter(c=>c.type==='series'||c.type==='xtream_series');
  state.seriesList=Playlist.groupSeries(rawSeries);
}

function lastSyncTime(){
  let latest=0;
  for(const src of activeSources()){const t=state.cache[sourceKey(src)]?.time||0;if(t>latest)latest=t;}
  for(const v of Object.values(state.vodCache)){const t=v?.time||0;if(t>latest)latest=t;}
  return latest;
}

function status(){
  const st=$('#sidebar-status'), mode=$('#modeLabel');
  if(state.busy||state.vodBusy){
    st.textContent=state.syncText||'جاري التحديث...';
    if(mode)mode.textContent='جاري جلب التحديثات...';
    return;
  }
  const t=lastSyncTime();
  st.textContent=t?'آخر تحديث '+new Date(t).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'جاهز للتحديث';
  const liveCount=liveChannelsAll().length;
  const vodCount=Object.values(state.vodCache).reduce((a,v)=>a+(v?.items?.length||0),0);
  if(mode)mode.textContent=`${liveCount} قناة مباشرة • ${vodCount} فيلم ومسلسل`;
}

/* Internet Archive Open-Source VOD Fetcher */
function mapArchiveDoc(doc,catLabel,isSeries){
  const id=String(doc.identifier||'').trim();
  const title=String(Array.isArray(doc.title)?doc.title[0]:(doc.title||id)).trim();
  const desc=String(Array.isArray(doc.description)?doc.description[0]:(doc.description||'')).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,260);
  const year=String(doc.year||'').slice(0,4);
  return {
    id:'ia_'+Playlist.stableId(id),archiveId:id,title,year,plot:desc,
    category:catLabel,group:catLabel,
    type:isSeries?'archive_series':'archive_movie',
    logo:`https://archive.org/services/img/${encodeURIComponent(id)}`,
    urls:[],qualities:[],source:'المكتبة المفتوحة (Archive)'
  };
}

async function fetchVodCategory(cat,isSeries,page=1,force=false){
  const key=(isSeries?'vod_s_':'vod_m_')+cat.id;
  if(!force&&page===1&&state.vodCache[key]?.items?.length)return state.vodCache[key].items;
  const url=`https://archive.org/advancedsearch.php?q=${encodeURIComponent(cat.q)}&fl[]=identifier&fl[]=title&fl[]=year&fl[]=description&sort[]=${encodeURIComponent(cat.sort)}&rows=36&page=${page}&output=json`;
  const data=await requestJson(url);
  const total=Number(data?.response?.numFound||0);
  const docs=Array.isArray(data?.response?.docs)?data.response.docs:[];
  const mapped=docs.filter(d=>d.identifier).map(d=>mapArchiveDoc(d,cat.label,isSeries));
  const prev=page>1?(state.vodCache[key]?.items||[]):[];
  const seen=new Set(prev.map(x=>x.id));
  const merged=[...prev,...mapped.filter(x=>{if(seen.has(x.id))return false;seen.add(x.id);return true;})];
  const entry={items:merged,total,page,time:Date.now()};
  state.vodCache[key]=entry;state.vodPages[key]=page;state.vodTotals[key]=total;
  await CacheDB.put(key,entry);
  return merged;
}

async function syncVodDefaults(manual=false){
  if(state.vodBusy)return;
  state.vodBusy=true;state.syncText='تحديث الأفلام والمسلسلات...';status();$('#refresh').textContent='…';
  let ok=0;
  await Promise.all([
    ...VOD_MOVIE_CATS.slice(0,5).map(c=>fetchVodCategory(c,false,1,true).then(()=>ok++).catch(()=>{})),
    ...VOD_SERIES_CATS.slice(0,4).map(c=>fetchVodCategory(c,true,1,true).then(()=>ok++).catch(()=>{}))
  ]);
  state.vodBusy=false;state.syncText='';status();$('#refresh').textContent='↻';
  if($('#modal').classList.contains('hidden'))render(false);
  if(manual)toast(ok?`تم تحديث ${ok} أقسام من مكتبة الأفلام والمسلسلات`:'تعذر تحديث المكتبة، تحقق من الإنترنت');
}

async function ensureVodCategory(cat,isSeries,page=1,force=false){
  const key=(isSeries?'vod_s_':'vod_m_')+cat.id;
  if(!force&&page===1&&state.vodCache[key]?.items?.length)return;
  state.vodBusy=true;state.syncText=`تحميل ${cat.label}...`;status();
  try{await fetchVodCategory(cat,isSeries,page,force);if(force)toast(`تم تحديث قسم: ${cat.label}`);}
  catch(_){if(force)toast('تعذر تحديث القسم، تحقق من الاتصال');}
  finally{state.vodBusy=false;state.syncText='';status();if($('#modal').classList.contains('hidden'))render(false);}
}

async function resolveArchiveVideos(archiveId){
  const data=await requestJson(`https://archive.org/metadata/${encodeURIComponent(archiveId)}/files`);
  const files=Array.isArray(data?.result)?data.result:[];
  const mp4s=files.filter(f=>f.name&&/\.mp4$/i.test(f.name)&&!/\.ia\.mp4$/i.test(f.name));
  const pool=mp4s.length?mp4s:files.filter(f=>f.name&&/\.mp4$/i.test(f.name));
  const names=new Set(pool.map(f=>f.name));
  const clean=pool.filter(f=>!(/_512kb\.mp4$/i.test(f.name)&&names.has(f.name.replace(/_512kb\.mp4$/i,'.mp4'))));
  clean.sort((a,b)=>String(a.name).localeCompare(String(b.name),undefined,{numeric:true}));
  return clean.map((f,idx)=>{
    const cleanName=String(f.name).split('/').pop().replace(/\.mp4$/i,'').replace(/[_]+/g,' ').trim();
    const encodedPath=String(f.name).split('/').map(encodeURIComponent).join('/');
    return {title:cleanName||`جزء ${idx+1}`,url:`https://archive.org/download/${encodeURIComponent(archiveId)}/${encodedPath}`};
  });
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

async function sync(manual=false){
  if(state.busy)return;
  state.busy=true;state.syncText='جاري تحديث القنوات...';status();$('#refresh').textContent='…';
  const list=activeSources();
  let ok=0, done=0;
  for(let i=0;i<list.length;i+=5){
    await Promise.all(list.slice(i,i+5).map(async src=>{
      try{
        const channels=src.kind==='xtream'?await fetchXtreamSource(src):Playlist.parse(await request(src.url),src.url,src.name);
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
    syncVodDefaults(true);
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
  if(ch.type==='archive_movie'||ch.type==='movie')return ch.year?`فيلم • ${ch.year}`:'فيلم VOD';
  if(ch.type==='archive_series'||ch.type==='xtream_series')return ch.year?`مسلسل • ${ch.year}`:'مسلسل VOD';
  if(ch.type==='series_group')return `${ch.seasonCount||1} موسم • ${ch.episodeCount||0} حلقة`;
  if(ch.type==='series')return ch.episode?`موسم ${ch.season||1} • حلقة ${ch.episode}`:'حلقة';
  return ch.urls?.length>1?`${ch.urls.length} جودات`:(ch.qualities?.[0]||'بث مباشر');
}

function toggleFavorite(ch){
  if(state.favorites.has(ch.id)){state.favorites.delete(ch.id);delete state.favItems[ch.id];}
  else{state.favorites.add(ch.id);state.favItems[ch.id]=ch;}
  write('favorites',[...state.favorites]);write('favItems',state.favItems);
}

function liveChannelsAll(){return state.channels.filter(c=>!['movie','series','xtream_series'].includes(c.type));}
function allVodMovies(){
  const custom=state.channels.filter(c=>c.type==='movie');
  const open=VOD_MOVIE_CATS.flatMap(c=>state.vodCache['vod_m_'+c.id]?.items||[]);
  const seen=new Set();
  return [...custom,...open].filter(x=>{if(seen.has(x.id))return false;seen.add(x.id);return true;});
}
function allVodSeries(){
  const open=VOD_SERIES_CATS.flatMap(c=>state.vodCache['vod_s_'+c.id]?.items||[]);
  const seen=new Set();
  return [...state.seriesList,...open].filter(x=>{if(seen.has(x.id))return false;seen.add(x.id);return true;});
}

function card(ch,opts={}){
  const {posterMode=false,num=0,queueList=null,queueIdx=0}=opts;
  const cls=posterMode?'channel poster-card':'channel';
  const onClick=()=>{
    if(ch.type==='series_group'||ch.type==='xtream_series')openSeries(ch);
    else if(ch.type==='archive_movie'||ch.type==='archive_series')openArchiveItem(ch);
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

/* ==================== 2. MOVIES & SERIES ISOLATED VOD VIEWS ==================== */
const vodSearchTimers={movie:null,series:null};
async function runScopedVodSearch(q,isSeries,catDef,scope){
  if(!q||q.length<2){
    if(isSeries){state.seriesOnline=[];state.seriesOnlineBusy=false;}else{state.movieOnline=[];state.movieOnlineBusy=false;}
    return;
  }
  if(isSeries)state.seriesOnlineBusy=true;else state.movieOnlineBusy=true;
  try{
    const safeQ=q.replace(/["()]/g,' ').trim();
    const baseScope=scope==='cat'&&catDef
      ? `(${catDef.q})`
      : (isSeries
          ? `(mediatype:movies AND (collection:classic_tv OR title:"مسلسل" OR subject:series OR subject:wrestling OR collection:animationandcartoons) ${SAFE_FILTER})`
          : `(mediatype:movies AND (collection:feature_films OR subject:"Egyptian cinema" OR subject:"Arabic film" OR title:"فيلم" OR subject:wrestling) ${SAFE_FILTER})`);
    const query=`${baseScope} AND (title:("${safeQ}") OR subject:("${safeQ}"))`;
    const url=`https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier&fl[]=title&fl[]=year&fl[]=description&sort[]=downloads+desc&rows=24&page=1&output=json`;
    const data=await requestJson(url);
    const docs=Array.isArray(data?.response?.docs)?data.response.docs:[];
    const label=isSeries?'نتائج المسلسلات (أونلاين)':'نتائج الأفلام (أونلاين)';
    const mapped=docs.filter(d=>d.identifier).map(d=>mapArchiveDoc(d,label,isSeries));
    if(isSeries)state.seriesOnline=mapped;else state.movieOnline=mapped;
  }catch(_){if(isSeries)state.seriesOnline=[];else state.movieOnline=[];}
  finally{
    if(isSeries)state.seriesOnlineBusy=false;else state.movieOnlineBusy=false;
    if((isSeries&&state.page==='series')||(!isSeries&&state.page==='movies'))render(false);
  }
}

function vodPage(content,isSeries){
  const defs=isSeries?VOD_SERIES_CATS:VOD_MOVIE_CATS;
  const activeId=isSeries?state.seriesCat:state.movieCat;
  const curQuery=isSeries?state.seriesQuery:state.movieQuery;
  const curScope=isSeries?state.seriesScope:state.movieScope;
  const customItems=isSeries?state.seriesList:state.channels.filter(c=>c.type==='movie');
  const activeDef=defs.find(d=>d.id===activeId)||defs[0];

  const topBar=el('div','vod-toolbar '+(isSeries?'series-theme':'movies-theme'));
  topBar.append(
    el('span','vod-note',isSeries?'▤ مكتبة المسلسلات والعروض عند الطلب (VOD)':'▣ مكتبة الأفلام والمصارعة عند الطلب (VOD)'),
    button(isSeries?'↻ تحديث مكتبة المسلسلات':'↻ تحديث مكتبة الأفلام','primary',()=>{
      if(activeId==='custom'){sync(true);return;}
      ensureVodCategory(activeDef,isSeries,1,true);
    })
  );
  content.append(topBar);

  const searchBar=el('div','section-search');
  const inp=el('input','focusable');
  inp.placeholder=isSeries
    ?(curScope==='cat'?`ابحث داخل (${activeDef.label})...`:'ابحث في جميع المسلسلات فقط (عربي أو إنجليزي)...')
    :(curScope==='cat'?`ابحث داخل (${activeDef.label})...`:'ابحث في جميع الأفلام والمصارعة فقط (عربي أو إنجليزي)...');
  inp.value=curQuery;inp.autocomplete='off';
  const scopeBtn=button(
    curScope==='cat'?'النطاق: القسم الحالي':(isSeries?'النطاق: كل المسلسلات':'النطاق: كل الأفلام'),
    'scope-btn'+(curScope==='cat'?' active':''),
    ()=>{if(isSeries)state.seriesScope=curScope==='cat'?'all':'cat';else state.movieScope=curScope==='cat'?'all':'cat';render(false);}
  );
  searchBar.append(inp,scopeBtn);
  content.append(searchBar);

  const chipRow=el('div','chips');
  if(customItems.length){
    chipRow.append(button(`من اشتراكاتي (${customItems.length})`,'chip'+(activeId==='custom'?' active':''),()=>{
      if(isSeries)state.seriesCat='custom';else state.movieCat='custom';render(false);
    }));
  }
  defs.forEach(def=>{
    const key=(isSeries?'vod_s_':'vod_m_')+def.id;
    const total=state.vodTotals[key]||state.vodCache[key]?.total||0;
    const label=total?`${def.label} (${total.toLocaleString('ar-EG')})`:def.label;
    chipRow.append(button(label,'chip'+(activeId===def.id?' active':''),()=>{
      if(isSeries)state.seriesCat=def.id;else state.movieCat=def.id;render(false);
      ensureVodCategory(def,isSeries,1,false);
    }));
  });
  content.append(chipRow);

  const body=el('div');content.append(body);

  function drawVod(){
    body.replaceChildren();
    const q=Playlist.norm(isSeries?state.seriesQuery:state.movieQuery);
    if(q){
      const localPool=curScope==='cat'
        ?(activeId==='custom'?customItems:(state.vodCache[(isSeries?'vod_s_':'vod_m_')+activeId]?.items||[]))
        :(isSeries?allVodSeries():allVodMovies());
      const localHits=localPool.filter(c=>Playlist.norm(c.title+' '+c.category+' '+(c.year||'')).includes(q));
      const onlineHits=isSeries?state.seriesOnline:state.movieOnline;
      const onlineBusy=isSeries?state.seriesOnlineBusy:state.movieOnlineBusy;
      const seen=new Set(localHits.map(x=>x.id));
      const combined=[...localHits,...onlineHits.filter(x=>!seen.has(x.id))];
      body.append(section(isSeries?'نتائج البحث في المسلسلات':'نتائج البحث في الأفلام',onlineBusy?'جاري البحث أونلاين...':`${combined.length} نتيجة`));
      if(combined.length)body.append(grid(combined,{posterMode:true}));
      else if(!onlineBusy)body.append(empty('لا توجد نتائج','جرّب كلمة بحث أخرى أو بدّل النطاق ليشمل كل المكتبة.'));
      return;
    }
    if(activeId==='custom'){
      body.append(section(isSeries?'مسلسلات اشتراكاتي':'أفلام اشتراكاتي',customItems.length+' عنصر'));
      body.append(grid(customItems.slice(0,state.limit),{posterMode:true}));
      if(customItems.length>state.limit)body.append(button('عرض المزيد','secondary',()=>{state.limit+=60;drawVod();}));
      return;
    }
    const key=(isSeries?'vod_s_':'vod_m_')+activeDef.id;
    const cached=state.vodCache[key];
    const items=cached?.items||[], total=cached?.total||0, page=cached?.page||1;
    body.append(section(activeDef.label,total?`${items.length} من ${total.toLocaleString('ar-EG')} متاح`:(state.vodBusy?'جاري التحميل...':'')));
    if(!items.length){
      if(!state.vodBusy)ensureVodCategory(activeDef,isSeries,1,false);
      body.append(empty(state.vodBusy?'جاري تحميل القسم...':'اضغط لتحميل هذا القسم','يتم جلب الأفلام والمسلسلات مباشرة من المكتبة المفتوحة المصدر.',()=>ensureVodCategory(activeDef,isSeries,1,true),'تحميل الآن'));
      return;
    }
    body.append(grid(items,{posterMode:true}));
    if(total>items.length){
      body.append(button(state.vodBusy?'جاري تحميل المزيد...':`تحميل المزيد من ${activeDef.label} (${(total-items.length).toLocaleString('ar-EG')} متبقي)`,'secondary',()=>ensureVodCategory(activeDef,isSeries,page+1,true)));
    }
  }
  inp.addEventListener('input',()=>{
    const val=inp.value;
    if(isSeries)state.seriesQuery=val;else state.movieQuery=val;
    drawVod();
    const tKey=isSeries?'series':'movie';
    clearTimeout(vodSearchTimers[tKey]);
    if(val.trim().length>=2)vodSearchTimers[tKey]=setTimeout(()=>runScopedVodSearch(val.trim(),isSeries,activeDef,curScope),450);
    else if(isSeries)state.seriesOnline=[];else state.movieOnline=[];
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
    ['movies','▣','مكتبة الأفلام',allVodMovies().length?allVodMovies().length+'+ فيلم ومصارعة':'آلاف الأفلام VOD'],
    ['series','▤','مكتبة المسلسلات',allVodSeries().length?allVodSeries().length+'+ مسلسل':'آلاف المسلسلات VOD'],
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

/* ==================== 5. FULLSCREEN WEB HLS + MP4 PLAYER ==================== */
const WebPlayer=(()=>{
  let hls=null, queue=[], qIdx=0, qualIdx=0, isVod=false, fadeTimer=null, fitMode=0, mediaRetries=0, netRetries=0, muxRetries=0;
  const FIT_MODES=[['','⊡ عادي'],['fit-cover','⊞ ملء'],['fit-zoom','⊕ تكبير']];
  const layer=()=>$('#playerLayer'), video=()=>$('#webVideo'), header=()=>$('#playerHeader');
  const titleEl=()=>$('#playerTitle'), metaEl=()=>$('#playerMeta'), hintEl=()=>$('#playerHint');
  const loadEl=()=>$('#playerLoading'), errEl=()=>$('#playerError');

  function showHeader(){
    header().classList.remove('faded');
    clearTimeout(fadeTimer);
    fadeTimer=setTimeout(()=>header().classList.add('faded'),4000);
  }
  function destroyHls(){if(hls){try{hls.stopLoad();hls.detachMedia();hls.destroy();}catch(_){}hls=null;}}
  function isOpen(){return !layer().classList.contains('hidden');}

  function applyFit(){
    const v=video();
    v.classList.remove('fit-cover','fit-zoom');
    const [cls,label]=FIT_MODES[fitMode];
    if(cls)v.classList.add(cls);
    const btn=$('#btnZoom');if(btn)btn.textContent=label;
  }
  function cycleFit(){fitMode=(fitMode+1)%FIT_MODES.length;applyFit();showHeader();}

  function updateOverlay(){
    const item=queue[qIdx];if(!item)return;
    const num=queue.length>1?`${String(qIdx+1).padStart(3,'0')} • `:'';
    titleEl().textContent=num+item.title;
    const ql=item.qualities?.[qualIdx]||'تلقائي';
    const qCnt=item.urls.length>1?` (${qualIdx+1}/${item.urls.length})`:'';
    metaEl().textContent=[item.category,`الجودة: ${ql}${qCnt}`].filter(Boolean).join(' • ');
    hintEl().textContent=isVod
      ?'◀▶ تقديم/ترجيع • نقرتان: ملء الشاشة • Esc إغلاق'
      :`${queue.length>1?'▲▼ تغيير القناة • ':''}${item.urls.length>1?'◀▶ تغيير الجودة • ':''}نقرتان: ملء الشاشة`;
    $('#btnPrevCh').classList.toggle('hidden',isVod||queue.length<=1);
    $('#btnNextCh').classList.toggle('hidden',isVod||queue.length<=1);
    $('#btnQuality').classList.toggle('hidden',item.urls.length<=1);
  }

  function playCurrent(){
    const item=queue[qIdx];if(!item)return;
    if(qualIdx<0||qualIdx>=item.urls.length)qualIdx=0;
    const url=item.urls[qualIdx];
    mediaRetries=0;netRetries=0;
    destroyHls();
    errEl().classList.add('hidden');
    loadEl().classList.remove('hidden');
    updateOverlay();
    showHeader();

    const v=video();
    v.pause();
    const isHls=/\.m3u8(\?|$)/i.test(url);
    if(isHls&&window.Hls&&window.Hls.isSupported()){
      hls=new window.Hls({
        enableWorker:true,
        lowLatencyMode:!isVod,
        startLevel:-1,
        capLevelToPlayerSize:true,
        maxBufferLength:30,
        maxMaxBufferLength:60,
        backBufferLength:30,
        maxBufferSize:60*1000*1000,
        maxMaxBufferSize:120*1000*1000,
        manifestLoadingMaxRetry:5,
        manifestLoadingRetryDelay:300,
        manifestLoadingMaxRetryTimeout:15000,
        levelLoadingMaxRetry:5,
        levelLoadingRetryDelay:300,
        levelLoadingMaxRetryTimeout:15000,
        fragLoadingMaxRetry:6,
        fragLoadingRetryDelay:300,
        fragLoadingMaxRetryTimeout:20000,
        fragLoadingLoopThreshold:3,
        appendErrorMaxRetry:5,
        appendErrorMaxRetryTimeout:10000,
        enableSoftwareAES:true,
        forceKeyFrameOnDiscontinuity:true,
        abrEwmaFastLive:3.0,
        abrEwmaSlowLive:9.0,
        abrEwmaFastVoD:3.0,
        abrEwmaSlowVoD:9.0,
        abrBandWidthFactor:0.95,
        abrBandWidthUpFactor:0.7,
        maxFragLookUpTolerance:0.25,
        enableDateRange:false,
        enableCEA708Captions:false,
        enableIMSC1:false,
        enableWebVTT:false
      });
      hls.loadSource(url);
      hls.attachMedia(v);
      hls.on(window.Hls.Events.MANIFEST_PARSED,()=>{loadEl().classList.add('hidden');v.play().catch(()=>{});});
      hls.on(window.Hls.Events.ERROR,(_,data)=>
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
        // Try next quality/URL before giving up
        if(!tryNextQuality()){
          loadEl().classList.add('hidden');
          errEl().textContent='تعذر تشغيل هذا البث في المتصفح (قد يكون متوقفًا أو يمنع CORS). جرّب جودة أخرى أو قناة أخرى.';
          errEl().classList.remove('hidden');
        }
      });
    }else{
      v.src=url;
      v.play().catch(()=>{});
    }
  }

  function tryNextQuality(){
    const item=queue[qIdx];if(!item)return false;
    if(qualIdx+1<item.urls.length){qualIdx++;playCurrent();return true;}
    return false;
  }

  function open(list,index=0,quality=0,vod=false){
    queue=list;qIdx=index;qualIdx=quality;isVod=vod;
    fitMode=0;applyFit();
    layer().classList.remove('hidden');
    playCurrent();
    $('#btnClosePlayer').focus();
  }
  function close(){
    destroyHls();
    const v=video();v.pause();v.removeAttribute('src');v.load();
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
    qualIdx=0;playCurrent();
  }
  function stepQuality(delta){
    const item=queue[qIdx];if(!item||item.urls.length<=1){showHeader();return;}
    qualIdx=(qualIdx+delta+item.urls.length)%item.urls.length;
    playCurrent();
  }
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
      // iOS Safari native fullscreen support
      try{v.webkitEnterFullscreen();}catch(_){}
    }
  }

  function init(){
    const v=video();
    let lastTap=0;
    v.addEventListener('playing',()=>loadEl().classList.add('hidden'));
    v.addEventListener('canplay',()=>loadEl().classList.add('hidden'));
    v.addEventListener('waiting',()=>loadEl().classList.remove('hidden'));
    v.addEventListener('error',()=>{
      if(!isOpen())return;
      if(!tryNextQuality()){
        loadEl().classList.add('hidden');
        errEl().textContent='تعذر تشغيل الرابط الحالي. جرّب جودة أو قناة أخرى.';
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
    $('#btnQuality').addEventListener('click',()=>stepQuality(1));
    $('#btnZoom').addEventListener('click',cycleFit);
    $('#btnFull').addEventListener('click',toggleFull);
  }
  return {open,close,isOpen,stepChannel,stepQuality,showHeader,init};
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
  const qCount=ch.urls?.length||1;
  const sub=[ch.category,qCount>1?`${qCount} جودات / مصادر متاحة`:(ch.qualities?.[0]||'بث مباشر'),ch.source].filter(Boolean).join(' • ');
  const d=openDialog(ch.title,sub);
  if(ch.logo){const preview=el('div','dialog-poster');logo(preview,ch);d.prepend(preview);}
  const ac=el('div','actions');
  (ch.urls||[]).forEach((_,i)=>{
    const qLabel=ch.qualities?.[i]||(i?`مصدر ${i+1}`:'تلقائي');
    ac.append(button(`▶ تشغيل (${qLabel})`,i===0?'primary':'secondary',()=>play(ch,i,queueList,queueIdx,false)));
  });
  const fav=button(state.favorites.has(ch.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة','secondary',()=>{
    toggleFavorite(ch);closeDialog();render(false);
    document.querySelector('[data-channel="'+ch.id+'"]')?.focus();toast('تم تحديث المفضلة');
  });
  ac.append(fav);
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
}

async function openArchiveItem(item){
  const sub=[item.category,item.year,item.source].filter(Boolean).join(' • ');
  const d=openDialog(item.title,sub);
  d.classList.add('dialog-wide');
  if(item.plot)d.append(el('p','series-plot',item.plot));
  const body=el('div','series-body');body.append(el('p','','جاري تجهيز ملفات الفيديو (MP4) للتشغيل...'));d.append(body);
  const foot=el('div','actions');
  const fav=button(state.favorites.has(item.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة','secondary',()=>{
    toggleFavorite(item);toast('تم تحديث المفضلة');
    fav.textContent=state.favorites.has(item.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة';
  });
  foot.append(fav,button('رجوع','secondary',closeDialog));d.append(foot);
  try{
    const videos=await resolveArchiveVideos(item.archiveId);
    body.replaceChildren();
    if(!videos.length){body.append(el('p','','لم يتم العثور على ملف MP4 مباشر لهذا العنصر.'));foot.querySelector('button')?.focus();return;}
    if(videos.length===1){
      const playBtn=button('▶  تشغيل الفيلم الآن (MP4)','primary',()=>play({...item,urls:[videos[0].url],qualities:['MP4']},0,null,0,true));
      body.append(playBtn);playBtn.focus();
    }else{
      body.append(el('p','',`يحتوي هذا العنصر على ${videos.length} حلقة / جزء جاهز للتشغيل:`));
      const list=el('div','episode-list');
      videos.forEach((v,idx)=>list.append(button(`▶  ${idx+1}. ${v.title}`,'episode-btn',()=>play({...item,id:item.id+'_p'+idx,title:`${item.title} - ${v.title}`,urls:[v.url],qualities:['MP4']},0,null,0,true))));
      body.append(list);list.querySelector('button')?.focus();
    }
  }catch(_){body.replaceChildren(el('p','','تعذر الاتصال بالمكتبة المفتوحة. تأكد من الإنترنت وحاول مرة أخرى.'));foot.querySelector('button')?.focus();}
}

async function openSeries(ser){
  const d=openDialog(ser.title,[ser.category,ser.source,ser.rating?'★ '+ser.rating:''].filter(Boolean).join(' • '));
  d.classList.add('dialog-wide');
  if(ser.plot)d.append(el('p','series-plot',ser.plot));
  const body=el('div','series-body');d.append(body);
  const foot=el('div','actions');
  const fav=button(state.favorites.has(ser.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة','secondary',()=>{
    toggleFavorite(ser);toast('تم تحديث المفضلة');
    fav.textContent=state.favorites.has(ser.id)?'إزالة من المفضلة':'♡ إضافة للمفضلة';
  });
  foot.append(fav,button('رجوع','secondary',closeDialog));d.append(foot);

  let seasons=ser.seasons||null;
  if(ser.type==='xtream_series'){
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
  content.append(section('تحديث القنوات ومكتبة الأفلام والمسلسلات','تحديث تلقائي عند الفتح أو يدويًا في أي وقت'));
  const syncPanel=el('div','panel');
  const syncActions=el('div','actions');
  syncActions.append(
    button('↻ تحديث باقات البث المباشر','primary',()=>sync(true)),
    button('↻ تحديث مكتبة الأفلام والمسلسلات (VOD)','secondary',()=>syncVodDefaults(true))
  );
  syncPanel.append(syncActions);content.append(syncPanel);

  content.append(section('إضافة اشتراكك أو قوائمك الخاصة','يدعم Xtream Codes وروابط M3U المتجددة'));
  const customPanel=el('div','panel');
  const addActions=el('div','actions');
  addActions.append(button('+ إضافة اشتراك Xtream Codes','primary',addXtreamSource),button('+ إضافة رابط M3U','secondary',addM3uSource));
  customPanel.append(addActions);
  if(state.sources.length){
    for(const src of state.sources){
      const key=sourceKey(src), cached=state.cache[key];
      const row=el('div','settings-row');
      const info=el('div');
      info.append(
        el('b','',src.name+(src.kind==='xtream'?' (Xtream Codes)':' (M3U)')),
        el('small','',src.kind==='xtream'?`${src.server} • المستخدم: ${src.username}`:src.url),
        el('small','',cached?.time?`آخر تحديث: ${new Date(cached.time).toLocaleString('ar-EG')} • ${cached.channels.length} عنصر`:'لم يتم التحميل بعد')
      );
      row.append(info,button('حذف','secondary',async()=>{
        state.sources=state.sources.filter(s=>sourceKey(s)!==key);delete state.cache[key];
        write('sources',state.sources);await CacheDB.del(key);rebuild();render(false);toast('تم حذف المصدر');
      }));
      customPanel.append(row);
    }
  }else customPanel.append(el('p','','أضف اشتراك Xtream Codes أو رابط M3U خاص بك لتظهر جميع قنواته ومكتبة أفلامه ومسلسلاته هنا.'));
  content.append(customPanel);

  content.append(section('باقات البث المباشر المفتوحة المصدر (iptv-org)','20 باقة عربية ورياضية وعالمية'));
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
      state.vodCache[k]=v;if(v?.total)state.vodTotals[k]=v.total;if(v?.page)state.vodPages[k]=v.page;
    }else state.cache[k]=v;
  }
  rebuild();render(false);
  setTimeout(()=>{sync(false);syncVodDefaults(false);},120);
  setInterval(()=>sync(false),SYNC_MS);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastSyncTime()>SYNC_MS){sync(false);syncVodDefaults(false);}});
}
boot();
