(function(root){
  'use strict';
  const safeUrl=(str,base)=>{
    if(typeof str!=='string'||!str.trim())return '';
    try{
      const u=new URL(str.trim(),base);
      return (u.protocol==='https:'||u.protocol==='http:')&&!u.username&&!u.password?u.href:'';
    }catch(_){return '';}
  };
  function norm(s){
    return String(s||'')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06EDـ]/g,'')
      .replace(/[أإآ]/g,'ا')
      .replace(/ى/g,'ي')
      .replace(/ة/g,'ه')
      .trim();
  }
  function attr(s){
    const out={};
    for(const m of s.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,]+))/g)){
      out[m[1].toLowerCase()]=m[2]??m[3]??m[4];
    }
    return out;
  }
  function extSplit(line){
    let quote='',cut=-1;
    for(let i=0;i<line.length;i++){
      const c=line[i];
      if(quote){if(c===quote)quote='';}
      else if(c==='"'||c==="'"){quote=c;}
      else if(c===','){cut=i;break;}
    }
    return cut<0?[line,'']:[line.slice(0,cut),line.slice(cut+1).trim()];
  }
  function extractQuality(title){
    const s=String(title||'');
    if(/\b(2160p|4k|uhd)\b/i.test(s))return '4K';
    if(/\b(1080p|fhd|full\s*hd)\b/i.test(s))return 'FHD 1080p';
    if(/\b(720p|hd)\b/i.test(s))return 'HD 720p';
    if(/\b(576p|540p|480p|sd)\b/i.test(s))return 'SD 480p';
    if(/\b(360p|240p|low)\b/i.test(s))return 'جودة منخفضة';
    return 'تلقائي';
  }
  function cleanTitle(title){
    return String(title||'')
      .replace(/\s*\((?:2160p|1080p|720p|576p|540p|480p|360p|240p|4k|uhd|fhd|hd|sd|geo-blocked|not 24\/7)[^)]*\)/gi,'')
      .replace(/\s*\[(?:geo-blocked|not 24\/7|hd|fhd|sd|4k)[^\]]*\]/gi,'')
      .replace(/\s+/g,' ')
      .trim();
  }
  function extractSeriesMeta(title){
    const raw=String(title||'').trim();
    if(!raw)return null;
    let m=raw.match(/^(.*?)[\s\-_|•:]*[sS](\d{1,2})\s*[-_. ]?\s*[eE](\d{1,3})\b/);
    if(m&&m[1].trim())return {seriesTitle:m[1].trim().replace(/[\s\-_|•:]+$/,''),season:parseInt(m[2],10)||1,episode:parseInt(m[3],10)||1};
    m=raw.match(/^(.*?)[\s\-_|•:]*(?:الموسم|موسم|جزء|ج)\s*(\d{1,2})\s*[-_. ]*(?:الحلقه|الحلقة|حلقه|حلقة|ح)\s*(\d{1,3})\b/);
    if(m&&m[1].trim())return {seriesTitle:m[1].trim().replace(/[\s\-_|•:]+$/,''),season:parseInt(m[2],10)||1,episode:parseInt(m[3],10)||1};
    m=raw.match(/^(.*?)[\s\-_|•:]*(?:الحلقه|الحلقة|حلقه|حلقة|ep\.?|episode)\s*(\d{1,3})\b/i);
    if(m&&m[1].trim())return {seriesTitle:m[1].trim().replace(/[\s\-_|•:]+$/,''),season:1,episode:parseInt(m[2],10)||1};
    return null;
  }
  function kind(group,name,url,meta){
    const g=norm(group), t=norm(meta['type']||meta['tvg-type']||'');
    const isVideoFile=/\.(mp4|mkv|webm|avi|mov)(\?|$)/i.test(url);
    const hasEp=Boolean(extractSeriesMeta(name));
    if(t==='series'||t==='episode'||/\/series\//i.test(url))return 'series';
    if(t==='movie'||t==='vod'||/\/movie\//i.test(url))return 'movie';
    if(isVideoFile)return hasEp?'series':'movie';
    if(hasEp&&/series|مسلسل|دراما|انمي|anime/.test(g))return 'series';
    if(/movies?|cinema|film|افلام|سينما|vod/.test(g))return 'movies';
    if(/series|drama|مسلسلات|دراما/.test(g))return 'serieslive';
    if(/entertainment|lifestyle|culture|education|program|cooking|travel|auto|shop|weather|business|منوعات|برامج|ثقاف|تعليم|ترفيه|طبخ/.test(g))return 'programs';
    return 'live';
  }
  const ARAB_SPORTS_RE=/ontime|on time|on sport|onsport|nile sport|al ahly|alahly|zamalek|ksa sport|riyadiya|ssc|saudi sport|abu dhabi sport|dubai sport|alkass|al kass|sharjah sport|kuwait sport|ktv sport|bahrain sport|oman sport|arryadia|arriadia|jordan sport|iraqi? sport|bein|الاهلي|الزمالك|اون تايم|اون سبورت|النيل للرياضه|الرياضيه السعوديه|السعوديه الرياضيه|ابوظبي الرياضيه|دبي الرياضيه|الكاس|المغربيه الرياضيه|الكويت الرياضيه|عمان الرياضيه|البحرين الرياضيه|الاردن الرياضيه|الرياضه المصريه/;
  const EGYPT_RE=/\.eg$|egypt|masr|misr|nile|dmc|cbc|on e|on drama|ontime|alhayah|al hayat|alnahar|el nahar|sada el balad|mehwar|ten tv|extra news|alqahera|al qahera|alahly|zamalek|rotana masriya|mbc masr|مصر|مصري|النيل|الحياه|النهار|صدي البلد|المحور|القاهره|الاهلي|الزمالك|اون تايم/;
  const SAUDI_RE=/\.sa$|saudi|ksa|sbc|thmanyah|rotana khalijia|al arabiya|alarabiya|al hadath|al ekhbariya|mbc 1|mbc1|mbc action|mbc2|mbc drama|makkah|madinah|quran tv|sunnah tv|ssc|السعوديه|الرياضيه|الاخباريه|العربيه|الحدث|مكه|المدينه|القران|السنه|روتانا خليجيه/;
  const GULF_RE=/\.ae$|\.qa$|\.kw$|\.bh$|\.om$|dubai|abu dhabi|sharjah|emarat|al jazeera|aljazeera|alkass|qatar|kuwait|ktv|bahrain|oman|دبي|ابوظبي|الامارات|الشارقه|الجزيره|قطر|الكويت|البحرين|عمان/;
  const MAGHREB_RE=/\.ma$|\.tn$|\.dz$|\.ly$|maroc|morocco|2m|arryadia|medi1|al aoula|tunisia|watania|nessma|algeria|echorouk|ennahar|libya|المغرب|تونس|الجزائر|ليبيا/;
  const LEVANT_RE=/\.lb$|\.jo$|\.sy$|\.ps$|\.iq$|lebanon|lbc|mtv lebanon|al jadeed|al manar|jordan|roya|amman|syria|palestine|iraq|al sumaria|al sharqiya|al rasheed|لبنان|الاردن|سوريا|فلسطين|العراق/;

  const LIVE_CAT_MAP=[
    [/sports?|رياض|كوره|مبار/,'⚽ رياضة عالمية'],
    [/news|اخبار/,'📰 باقة الأخبار'],
    [/movies?|cinema|film|افلام|سينما/,'🎬 باقة السينما والأفلام'],
    [/series|drama|مسلسلات|دراما/,'📺 باقة الدراما والمسلسلات'],
    [/kids|children|animation|cartoon|اطفال|كرتون|انمي/,'👶 باقة الأطفال والأنمي'],
    [/religio|islam|quran|دين|اسلام|قران/,'🕌 باقة القرآن والإسلاميات'],
    [/documen|science|history|nature|وثائق|علم|تاريخ/,'🌍 باقة الوثائقيات'],
    [/music|موسيقي|اغاني/,'🎵 باقة الموسيقى والمنوعات'],
    [/entertainment|lifestyle|منوعات|ترفيه/,'🎵 باقة الموسيقى والمنوعات'],
    [/educat|culture|ثقاف|تعليم/,'🌍 باقة الوثائقيات'],
    [/general|classic|عام/,'📡 قنوات عامة']
  ];
  const VOD_CAT_MAP=[
    [/arabic|عرب|مصري/,'أفلام عربية'],
    [/action|اكشن|حركه/,'أكشن'],
    [/comedy|كوميد/,'كوميدي'],
    [/drama|درام/,'دراما'],
    [/horror|رعب/,'رعب'],
    [/sci-?fi|fantasy|خيال/,'خيال علمي'],
    [/kids|family|animation|cartoon|anime|اطفال|عائل|انمي|كرتون/,'عائلي وأنمي'],
    [/documen|وثائق/,'وثائقي'],
    [/romance|رومانسي/,'رومانسي'],
    [/thriller|crime|mystery|اثاره|جريمه|غموض/,'إثارة وجريمة'],
    [/classic|كلاسيك/,'كلاسيكيات'],
    [/turkish|تركي/,'تركية'],
    [/ramadan|رمضان/,'رمضان'],
    [/asian|korean|كوري|اسيوي/,'آسيوية'],
    [/english|foreign|اجنب|hollywood/,'أجنبية']
  ];
  function category(group,type,title,tvgId,source){
    const raw=String(group||'').trim();
    const g=norm(raw);
    if(type==='movie'||type==='series'){
      if(!g||g==='undefined'||g==='uncategorized')return type==='movie'?'أفلام متنوعة':'مسلسلات متنوعة';
      for(const [re,ar] of VOD_CAT_MAP)if(re.test(g))return ar;
      return raw.length<=28?raw:(type==='movie'?'أفلام متنوعة':'مسلسلات متنوعة');
    }
    const combo=norm([title,tvgId,raw,source].filter(Boolean).join(' '));
    const isSport=/sports?|رياض|كوره|مبار/.test(g)||ARAB_SPORTS_RE.test(combo);
    if(isSport){
      const isArab=ARAB_SPORTS_RE.test(combo)||EGYPT_RE.test(combo)||SAUDI_RE.test(combo)||GULF_RE.test(combo)||MAGHREB_RE.test(combo)||LEVANT_RE.test(combo)||/عرب|مصر|سعود|خليج|مغرب|اردن|قطر|امارات|كويت/.test(combo);
      return isArab?'⚽ كرة القدم والرياضة العربية':'⚽ رياضة عالمية';
    }
    // Check specialized live bouquets first
    for(const [re,ar] of LIVE_CAT_MAP){
      if(ar==='📡 قنوات عامة'||ar==='⚽ رياضة عالمية')continue;
      if(re.test(g))return ar;
    }
    // Regional Arab bouquets (like popular Arab IPTV subscriptions)
    if(EGYPT_RE.test(combo))return '🇪🇬 باقة مصر';
    if(SAUDI_RE.test(combo))return '🇸🇦 باقة السعودية';
    if(GULF_RE.test(combo))return '🇦🇪 باقة الخليج';
    if(MAGHREB_RE.test(combo))return '🇲🇦 باقة المغرب العربي';
    if(LEVANT_RE.test(combo))return '🇱🇧 باقة الشام والعراق';
    if(!g||g==='undefined'||g==='uncategorized')return '📡 قنوات عامة';
    if(/general|classic|عام/.test(g))return '📡 قنوات عامة';
    return raw.length<=28?raw:'📡 قنوات عامة';
  }
  function stableId(s){
    let h=2166136261;
    for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
    return (h>>>0).toString(36);
  }
  function parse(text,base,source='مصر'){
    if(typeof text!=='string'||!/^\s*\uFEFF?#EXTM3U/i.test(text))throw Error('صيغة M3U غير صالحة');
    const entries=new Map();let current=null;
    for(const raw of text.split(/\r?\n/)){
      const line=raw.trim();if(!line)continue;
      if(line.startsWith('#EXTINF:')){const parts=extSplit(line);current={a:attr(parts[0]),name:parts[1]};continue;}
      if(line.startsWith('#EXTGRP:')&&current&&!current.a['group-title']){current.a['group-title']=line.slice(8).trim();continue;}
      if(line[0]==='#')continue;
      if(!current)continue;
      const {a,name}=current;current=null;
      const url=safeUrl(line,base);if(!url)continue;
      const rawTitle=(name||a['tvg-name']||a['tvg-id']||'قناة').trim().slice(0,150);
      const quality=extractQuality(rawTitle);
      const title=cleanTitle(rawTitle)||rawTitle;
      const group=(a['group-title']||'').trim().slice(0,100);
      const type=kind(group,rawTitle,url,a);
      const epMeta=type==='series'?extractSeriesMeta(title):null;
      const key=stableId(norm((a['tvg-id']||title)+'|'+type));
      if(entries.has(key)){
        const e=entries.get(key);
        if(!e.urls.includes(url)&&e.urls.length<8){
          e.urls.push(url);
          e.qualities.push(quality);
        }
        if(!e.logo&&a['tvg-logo'])e.logo=safeUrl(a['tvg-logo'],base);
        continue;
      }
      const item={
        id:key,
        title,
        group,
        category:category(group,type,rawTitle,a['tvg-id']||'',source),
        type,
        logo:safeUrl(a['tvg-logo']||'',base),
        urls:[url],
        qualities:[quality],
        source
      };
      if(epMeta){
        item.seriesTitle=epMeta.seriesTitle;
        item.season=epMeta.season;
        item.episode=epMeta.episode;
      }
      entries.set(key,item);
    }
    return Array.from(entries.values());
  }
  function groupSeries(items){
    const grouped=new Map();
    const standalone=[];
    for(const item of items){
      if(item.type==='series'&&item.seriesTitle){
        const k=stableId(norm(item.source+'|'+item.seriesTitle));
        let s=grouped.get(k);
        if(!s){
          s={
            id:'ser_'+k,
            title:item.seriesTitle,
            group:item.group,
            category:item.category,
            type:'series_group',
            logo:item.logo,
            source:item.source,
            seasons:{},
            episodeCount:0
          };
          grouped.set(k,s);
        }
        if(!s.logo&&item.logo)s.logo=item.logo;
        const sn=String(item.season||1);
        if(!s.seasons[sn])s.seasons[sn]=[];
        s.seasons[sn].push(item);
        s.episodeCount++;
      }else{
        standalone.push(item);
      }
    }
    for(const s of grouped.values()){
      for(const sn of Object.keys(s.seasons)){
        s.seasons[sn].sort((a,b)=>(a.episode||0)-(b.episode||0));
      }
      s.seasonCount=Object.keys(s.seasons).length;
    }
    return [...grouped.values(),...standalone];
  }
  const api={parse,norm,safeUrl,category,extractSeriesMeta,extractQuality,cleanTitle,groupSeries,stableId};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.Playlist=api;
})(typeof globalThis!=='undefined'?globalThis:this);
