import { useAppContext } from '../app/AppContext';
// صفحات اطلاعاتی: تجربه والدین / مجوزها / آموزش‌ها / درباره ما / ارتباط با ما
import { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { seoKeyOf, matchSeoKey } from '../lib/seo';
import { isValidMediaUrl } from '../utils/detectCountry';
import useMediaVpn from '../hooks/useMediaVpn';
import MediaCard, { mediaThumb } from '../components/MediaCard';
import MediaDetailSheet from '../components/MediaDetailSheet';
import PublicBackButton from '../components/PublicBackButton';
import { VideoIcon, AudioIcon, TextIcon, SearchIcon } from '../components/Icons';
import EduCard from '../components/edu/EduCard';
import ArticleModal from '../components/edu/ArticleModal';
import SmartFAQ from '../components/edu/SmartFAQ';
import AskQuestionForm from '../components/AskQuestionForm';
import DailyTipBar from '../components/DailyTipBar';
import { submitUserQuestion } from '../lib/supabase';
import { EDU_SAMPLES, FAQ_SAMPLES, type EduItem } from '../components/edu/edu-data';
import '../components/edu/edu.css';
import JsonLd from '../components/JsonLd';
import SecurePage from '../components/SecurePage';
import { StoryHighlightsBar, LegacyStoryHighlightsBar } from '../components/StoryViewer';
import type { Highlight } from '../components/StoryViewer';
import ServicesSection from '../components/ServicesSection';
import TcMethodSection from '../components/TcMethodSection';
import { getMediaItemsForDestination, prioritizeRotatingExperienceVideo, toEducationMediaItem } from '../utils/mediaPlacement';
import { loadRealViews, recordView, totalViews } from '../utils/eduViews';
import { pushInPageHistoryState, replaceCurrentHistoryUrl } from '../utils/scrollRestoration';

const siteBrand=(cfg:any,fallback='سامانه رشد کودک')=>String(cfg?.browserTitle||cfg?.siteTitle||fallback).replace(/[“”"]/g,'').trim();

// پارامتر اختیاری topSlot برای نمایش هایلایت استوری، پس از ردیف عنوان و بازگشت.
function PageShell({app,title,children,topSlot,variant='default'}:{app:any,title:string,children:any,topSlot?:any,variant?:'default'|'trust'|'education'}){
 const {cfg,T,S,css,lang}=app;
 const en=lang==='en';
 return <div className={`zk-info-page zk-info-page--${variant}`} dir={en?'ltr':'rtl'} style={{...S.page,overflowX:'hidden'}}><style>{css}{`.zk-info-page--trust .zk-info-card{border-radius:20px;box-shadow:var(--zk-shadow-soft,0 4px 15px rgba(15,38,60,.06));border-color:${T.brd}}.zk-info-page--trust .zk-info-heading{font-size:clamp(20px,5vw,28px);line-height:1.45}.zk-info-page--trust .zk-info-body{font-size:14px;line-height:2;color:${T.mut}}.zk-info-page--education .zk-info-card{border-radius:20px;box-shadow:var(--zk-shadow-soft,0 4px 15px rgba(15,38,60,.06));border-color:${T.brd}}.zk-info-page--education .zk-info-heading{font-size:clamp(20px,5vw,28px);line-height:1.45}.zk-info-page--education .zk-info-body{font-size:14px;line-height:2;color:${T.mut}}@media(max-width:480px){.zk-info-page--trust .zk-info-card,.zk-info-page--education .zk-info-card{padding:18px 14px!important}.zk-info-page--trust .zk-info-header,.zk-info-page--education .zk-info-header{align-items:flex-start!important}}`}</style><div className="zk-info-card" style={{...S.card,maxWidth:760}}><div className="zk-info-header zk-public-title-row" style={{alignItems:'center',marginBottom:18}}><PublicBackButton lang={en?'en':'fa'}/><h1 className="zk-info-heading" style={{color:T.ttl,margin:0,fontSize:18,flex:1,fontWeight:800}}>{title}</h1></div>{/* عنوان و بازگشت باید پیش از هایلایت‌های تجربه باشند. */}{topSlot}<div className="zk-info-body"><DailyTipBar cfg={cfg} T={T} lang={lang} />{children}</div></div></div>
}

// اصلاح ۷: تشخیص خودکار وضعیت VPN برای انتخاب پلتفرم محتوا (یوتیوب اگر VPN روشن، آپارات اگر خاموش)
const useVpn = useMediaVpn;

function pickByPlatform(list: any[], type: string, vpnOn: boolean) {
  const typeMatches = (xt: string, t: string) => {
    if (t === 'article') return xt === 'article' || xt === 'text' || xt === 'image';
    return xt === t;
  };
  const valid = (list || []).filter((x: any) => {
    if (x.active === false) return false;
    if (!typeMatches((x.type || 'video'), type)) return false;
    if (type === 'text' || type === 'article') return true;

    const hasManual = !!String(x.manualCode || '').trim();
    const hasYt = !!(x.youtubeUrl || x.youtubeCode || x.platforms?.youtube);
    const hasAp = !!(x.aparatUrl || x.aparatCode || x.platforms?.aparat || x.url);
    const hasExtImg = !!(x.externalCode || x.platforms?.externalImage);
    const hasIntImg = !!(x.internalCode || x.platforms?.internalImage);
    const hasExtAud = !!(x.externalCode || x.platforms?.externalAudio);
    const hasIntAud = !!(x.internalCode || x.platforms?.internalAudio);

    return hasManual || hasYt || hasAp || hasExtImg || hasIntImg || hasExtAud || hasIntAud;
  }).sort((a: any, b: any) => {
    const ar=Number(a?._experienceRandomRank); const br=Number(b?._experienceRandomRank);
    if(Number.isFinite(ar)||Number.isFinite(br))return (Number.isFinite(ar)?ar:Number.MAX_SAFE_INTEGER)-(Number.isFinite(br)?br:Number.MAX_SAFE_INTEGER);
    return (a.order || 0) - (b.order || 0);
  });

  return valid;
}

function MediaTabsGrid({items,cfg,T,lang,withText=false,tabVisibility,secure=true,horizontal=false}: {items:any[],cfg:any,T:any,lang:string,withText?:boolean,tabVisibility?:any,secure?:boolean,horizontal?:boolean}){
 const vpnOn=useVpn(cfg);
 const baseTypes:{id:string; label:string; icon:React.ReactNode}[]=[
   {id:'video', label: lang==='en'?'Video':'ویدیو', icon:<VideoIcon size={14} color="currentColor" />},
   {id:'audio', label: lang==='en'?'Voice':'ویس', icon:<AudioIcon size={14} color="currentColor" />},
   {id:'article', label: lang==='en'?'Articles':'مقاله', icon:<TextIcon size={14} color="currentColor" />},
 ];
 // کنترل نمایش تب‌ها
 const tv = tabVisibility || cfg.experienceTabs || {};
 const types = baseTypes.filter(t=>{
   if(t.id==='video' && tv.video===false) return false;
   if(t.id==='audio' && tv.audio===false) return false;
   // مقاله = متن + عکس + مقاله (هماهنگ با آموزش‌ها)
   if(t.id==='article' && (tv.article === false || (tv.image === false && tv.text === false))) return false;
   return true;
 });
 const pools=useMemo(()=>Object.fromEntries(types.map((t)=>[t.id,pickByPlatform(items,t.id,vpnOn)])),[items,vpnOn,types.map(t=>t.id).join(',')]);
 const tabs=types.filter((t)=>(pools as any)[t.id].length>0);
 const [mtab,setMtab]=useState(tabs[0]?.id || 'video');
 const [openItem,setOpenItem]=useState<any|null>(null);
 // صفحه‌بندی: فقط وقتی تعداد زیاد شود فعال می‌شود (در غیر این صورت رفتار دقیقاً مثل قبل است)
 const [pageIdx,setPageIdx]=useState(0);
 // پل دستیار: لینک دقیق ?open=<id> تب مربوطه را انتخاب، کارت را وسط می‌آورد و جزئیات آن را باز می‌کند.
 useEffect(()=>{try{const o=new URLSearchParams(window.location.search).get('open');if(!o)return;const hit=items.find((x:any)=>String(x?.id)===o);if(!hit)return;const t=String(hit.type||'video')==='audio'?'audio':['article','text','image'].includes(String(hit.type))?'article':'video';if((pools as any)[t]?.some((x:any)=>String(x?.id)===o)&&t!==mtab)setMtab(t);window.setTimeout(()=>{const el=document.querySelector(`[data-media-id="${window.CSS.escape(o)}"]`) as HTMLElement|null;if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.style.outline='2px solid #7c5cff';el.style.outlineOffset='3px';window.setTimeout(()=>{el.style.outline=''},2600);const open=el.querySelector('[data-media-card-cover="true"], button') as HTMLElement|null;if(open)open.click();const url=new URL(window.location.href);url.searchParams.delete('open');replaceCurrentHistoryUrl(url.toString())},420)}catch{}},[items.length]);
 const scrollRef=useRef<HTMLDivElement|null>(null);
 useEffect(()=>{if(tabs.length&&!tabs.some(t=>t.id===mtab))setMtab(tabs[0].id)},[tabs.map(t=>t.id).join(','),mtab]);
 if(!tabs.length)return <p style={{fontSize:13,color:T.mut,lineHeight:2}}>{lang==='en'?'Content will be published here soon.':'محتوا به‌زودی در این بخش منتشر می‌شود.'}</p>;
 const __allItems=(pools as any)[mtab]||[];
 const PAGE_SIZE=24;
 // فقط در حالتِ شبکه‌ای (غیرِ ردیفی/کاروسل) و فقط وقتی تعداد از حد بگذرد صفحه‌بندی می‌شود؛
 // بنابراین بخش‌های کنونیِ سایت هیچ تغییری در ظاهر خود نمی‌بینند.
 const needPaging=!horizontal&&__allItems.length>PAGE_SIZE;
 const totalPages=needPaging?Math.ceil(__allItems.length/PAGE_SIZE):1;
 const safePage=Math.min(Math.max(pageIdx,0),Math.max(totalPages-1,0));
 const shown=needPaging?__allItems.slice(safePage*PAGE_SIZE,safePage*PAGE_SIZE+PAGE_SIZE):__allItems;
 const navBtn:React.CSSProperties={padding:'7px 14px',borderRadius:10,border:`1px solid ${(T as any)?.brd||'#ddd'}`,background:(T as any)?.card||'transparent',color:(T as any)?.txt||'inherit',fontSize:12.5,fontWeight:800,cursor:'pointer',fontFamily:'inherit'};
 const scroll=(dir:number)=>{const el=scrollRef.current;if(!el)return;const cardWidth=mtab==='image'?312:292;el.scrollBy({left:dir*cardWidth,behavior:'smooth'})};
 const ArrowBtn=({dir}:{dir:number})=>{const label=lang==='en'?(dir<0?'Previous':'Next'):(dir<0?'بعدی':'قبلی');return <button type="button" aria-label={label} title={label} onClick={()=>scroll(dir)} style={{width:38,height:38,borderRadius:'50%',border:`1px solid ${T.brd}`,background:T.card,color:T.accText,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:T.neuOut,fontSize:18,flexShrink:0}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{transform:dir<0?'scaleX(-1)':'none'}}><polyline points="9 18 15 12 9 6"/></svg></button>};
 const gridStyle:React.CSSProperties=horizontal?{display:'flex',gap:12,overflowX:'auto',paddingBottom:8,WebkitOverflowScrolling:'touch',scrollSnapType:'x mandatory',alignItems:'flex-start'}:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:12,alignItems:'flex-start'};
 const cardStyle=horizontal?{flex:'0 0 auto',scrollSnapAlign:'start' as any,width:mtab==='video'?280:mtab==='image'?300:260,display:'flex'}:{width:'100%',display:'flex'};
 return <>
  {tabs.length>1&&<div style={{display:'flex',gap:6,marginBottom:12,flexWrap:'wrap'}}>{tabs.map((tab)=><button key={tab.id} onClick={()=>{setMtab(tab.id);setPageIdx(0);}} style={{padding:'7px 13px',borderRadius:18,border:`1px solid ${mtab===tab.id?T.acc:T.brd}`,background:mtab===tab.id?T.soft:'transparent',color:mtab===tab.id?T.acc:T.mut,cursor:'pointer',fontFamily:'inherit',fontSize:12,fontWeight:700,transition:'all .65s',display:'flex',alignItems:'center',gap:5}}><span style={{display:'flex',alignItems:'center'}}>{tab.icon}</span><span>{tab.label}</span></button>)}</div>}
  {horizontal&&<div data-media-carousel-controls style={{display:'flex',direction:'ltr',justifyContent:'space-between',alignItems:'center',width:'100%',gap:12,marginBottom:8}}><ArrowBtn dir={-1}/><ArrowBtn dir={1}/></div>}
  <div ref={scrollRef} style={{...gridStyle,animation:'fadeSlide .65s ease both'}}>{shown.map((it:any)=><div key={it.id} style={cardStyle as any}><MediaCard item={it} T={T} lang={lang} vpnOn={vpnOn} secure={secure} onOpen={()=>setOpenItem(it)}/></div>)}</div>
  {needPaging&&totalPages>1&&(<div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:10,marginTop:14,flexWrap:'wrap'}}>
    <button type="button" onClick={()=>setPageIdx(Math.max(0,safePage-1))} disabled={safePage===0} aria-label={lang==='en'?'Previous page':'صفحه‌ی قبل'} style={{...navBtn,opacity:safePage===0?0.45:1}}>{lang==='en'?'Previous':'قبلی'}</button>
    <span style={{fontSize:12.5,color:(T as any)?.mut,fontWeight:700}}>{lang==='en'?`Page ${safePage+1} of ${totalPages}`:`صفحه ${safePage+1} از ${totalPages}`}</span>
    <button type="button" onClick={()=>setPageIdx(Math.min(totalPages-1,safePage+1))} disabled={safePage>=totalPages-1} aria-label={lang==='en'?'Next page':'صفحه‌ی بعد'} style={{...navBtn,opacity:safePage>=totalPages-1?0.45:1}}>{lang==='en'?'Next':'بعدی'}</button>
  </div>)}
  {openItem&&<MediaDetailSheet item={openItem} T={T} lang={lang} vpnOn={vpnOn} onClose={()=>setOpenItem(null)}/>}
 </>
}

// ===== تجربه والدین =====
export function ExperiencePage(){
 const app=useAppContext();
 const {cfg,T,lang,showContactOn,ContactPanel}=app;
 const withText = !!cfg.experienceTabs?.text;
 const title = lang==='en'?'Parents’ Experience':'تجربه والدین';
 // اصلاح ۱ (مرحله ۵): پیام هشدار سفارشی برای صفحه تجربه والدین
 const warningMessage = lang==='en'
  ? 'Taking a screenshot or screen recording of the Parents’ Experience page is prohibited. This content is shown with parental consent, and downloading or copying it will be legally prosecuted.'
  : 'گرفتن اسکرین‌شات یا اسکرین‌رکورد از صفحه تجربه والدین ممنوع است. با رضایت از والدین این محتواها نمایش داده شده‌اند و دانلود یا کپی آن پیگرد قانونی دارد.';
 const consentNotice = lang==='en'
  ? 'This content is shown with parental consent.'
  : 'با رضایت از والدین این محتواها نمایش داده شده‌اند.';
 // اصلاح ۳۲ (مرحله ۹): پاراگراف سئوی سوال‌محور/کلیدواژه‌محور در انتهای صفحه (قبل از ارتباط با ما) — قابل کنترل از پنل مدیریت
 const introText=lang==='en'?(cfg.experienceIntroTextEn||''):(cfg.experienceIntroText||'');
 const showIntro=cfg.pageContentOrder?.experience?.showIntro!==false&&!!introText;
 const contactFirst=cfg.pageContentOrder?.experience?.order==='contactFirst';
 const IntroBlock=showIntro?<div style={{marginTop:16,padding:'12px 16px',background:T.soft,border:`1px solid ${T.brd}`,borderRadius:14,fontSize:13,color:T.txt,lineHeight:1.9}}>{introText}</div>:null;
 const ContactBlock=showContactOn('experience')?<ContactPanel cfg={cfg} T={T} lang={lang}/>:null;
 const experienceItems=getMediaItemsForDestination(cfg,'experience');
 const experienceRotationSignature=JSON.stringify(experienceItems);
 // Settings may refresh once while this same page is mounting (SSR shell → current
 // public settings). Keep the already-selected first video when it is still present:
 // one user visit must consume one position from the persisted shuffle bag, not two.
 const experienceRotationRef=useRef<{selectedId:string}|null>(null);
 const randomizedExperienceItems=useMemo(()=>{
   const keyOf=(item:any,index:number)=>`${String(item?._mediaSource||'media')}:${String(item?.id||index)}`;
   const previous=experienceRotationRef.current;
   if(previous&&experienceItems.some((item:any,index:number)=>(item?.type||'video')==='video'&&keyOf(item,index)===previous.selectedId)){
     return experienceItems.map((item:any,index:number)=>keyOf(item,index)===previous.selectedId?{...item,_experienceRandomRank:0}:item);
   }
   const ranked=prioritizeRotatingExperienceVideo(experienceItems,typeof window!=='undefined'?window.localStorage:null);
   const first=ranked.find((item:any)=>(item?.type||'video')==='video'&&Number(item?._experienceRandomRank)===0);
   if(first){
     const sourceIndex=experienceItems.findIndex((item:any)=>String(item?._mediaSource||'')===String(first?._mediaSource||'')&&String(item?.id||'')===String(first?.id||''));
     experienceRotationRef.current={selectedId:keyOf(first,sourceIndex>=0?sourceIndex:0)};
   }
   return ranked;
 },[experienceRotationSignature]);
 return (
   <>
   <Helmet><title>{`${title} | ${siteBrand(cfg)}`}</title><meta name="description" content={`تجربه واقعی والدین از مشاوره رشد و تغذیه کودک در ${siteBrand(cfg,'مجموعه')}؛ درمان بدغذایی کودکان، بهبود اشتها و رشد قد`} /></Helmet>
     <SecurePage pageTitle={title} T={T} warningMessage={warningMessage} lang={lang} protect familiesNotice>
       <PageShell app={app} title={title} variant="trust" topSlot={cfg.storyHighlights?.highlights?.length?<StoryHighlightsBar highlights={cfg.storyHighlights.highlights} T={T} lang={lang} mediaCountryMode={cfg.mediaCountryMode}/>:cfg.storyHighlights?.items?.length?<LegacyStoryHighlightsBar items={cfg.storyHighlights.items} T={T} lang={lang} mediaCountryMode={cfg.mediaCountryMode}/>:null}>
         {/* اصلاح ۱ (مرحله ۵): متن راهنمای رضایت والدین در بالای صفحه */}
         <div style={{background:`${T.warn}15`,border:`1px solid ${T.warn}`,color:T.warn,borderRadius:12,padding:'11px 14px',fontSize:12.5,fontWeight:700,lineHeight:1.85,marginBottom:16}}>{consentNotice}</div>

         <div style={{marginBottom:14}}>
           <div style={{fontSize:15,fontWeight:800,color:T.ttl}}>{lang==='en'?'Real stories. Real results.':'داستان‌های واقعی. نتایج واقعی.'}</div>
           <p style={{fontSize:13.5,color:T.mut,lineHeight:1.85,marginTop:4}}>{lang==='en'?'Parents who walked this path share their journey — videos, voice notes and photos of real progress.':'والدینی که این مسیر را طی کرده‌اند، سفرشان را به اشتراک می‌گذارند — ویدیو، ویس و عکس پیشرفت واقعی.'}</p>
         </div>
         {/* اصلاح ۱۶: نمایش افقی محتوای چندرسانه‌ای با دکمه‌های اسکرول در صفحه تجربه والدین */}
         <MediaTabsGrid items={randomizedExperienceItems} cfg={cfg} T={T} lang={lang} withText={withText} tabVisibility={cfg.experienceTabs} horizontal/>
         {/* اصلاح ۵: بخش خدمات قابل فعال‌سازی در تجربه والدین */}
         {cfg.servicesVisibility?.parentExperience!==false&&<div style={{marginTop:18}}><h3 style={{color:T.ttl,fontSize:15,margin:'0 0 10px',fontWeight:800}}>{lang==='en'?'Our Services':'خدمات ما'}</h3><ServicesSection T={T} lang={lang} publicText={(k:string,fb?:string)=>lang==='en'?(cfg.translations?.en?.[k]||fb||k):(cfg.translations?.fa?.[k]||fb||k)} mode={cfg.servicesDisplayMode?.home==='carousel'?'carousel':'list'} listItems={cfg.listSettings?.items||[]} carouselSettings={cfg.carouselSettings||{columns:2,autoScrollInterval:8,autoScrollEnabled:true,pauseOnSwipe:3,columnsData:[]}}/></div>}
         {contactFirst?<>{ContactBlock}{IntroBlock}</>:<>{IntroBlock}{ContactBlock}</>}
       </PageShell>
     </SecurePage>
   </>
 );
}

// ===== آموزش‌ها (با جستجوی شناور) =====
export function EducationPage(){
 const app=useAppContext();
 const {cfg,T,lang,showContactOn,ContactPanel,goToAppA}=app;
 const en=lang==='en';
 const [q,setQ]=useState(''); const [askOpen,setAskOpen]=useState(false);
 // Stage 8: فیلتر «نوع محتوا» (نه دسته‌بندی موضوعی — طبق تصمیم پروژه لغو شده)
 const [typeF,setTypeF]=useState<'all'|'article'|'video'|'audio'|'faq'>('all');
 const [sortUI,setSortUI]=useState('new'); // مرتب‌سازی: جدیدترین / پربازدیدترین (بر اساس بازدید واقعی)
 const [openItem,setOpenItem]=useState<EduItem|null>(null);
 // بازدیدهای واقعی (localStorage همان دستگاه) — روی عدد شروع هر محتوا اضافه می‌شود
 const [realViews,setRealViews]=useState<Record<string, number>>(() => loadRealViews());
 const viewsOf = (item: any) => totalViews(item, realViews[String(item?.id)] || 0);
 // آدرس دائمی هر محتوا (سئو): /education/:slug — باز شدن/بسته شدن همگام با URL
 // وقتی آدرسِ سئویی با navigate (push) باز می‌شود، بستنِ جزئیات باید همان entry را pop کند؛
 // وگرنه اسکرولِ صفحهٔ فهرست (که روی entry قبلی ذخیره شده) باز نمی‌گردد.
 const eduDetailPushedRef=useRef(false);
 const openEduItem=(it:EduItem, opts?:{nav?:boolean})=>{
  setOpenItem(it);
  setRealViews((prev)=>recordView(prev, String(it?.id)));
  try{window.scrollTo({top:0,behavior:'smooth'})}catch{}
  if(opts?.nav!==false){
    const key=seoKeyOf(it as any);
    if(key){ navigate(`/education/${encodeURIComponent(key)}`); eduDetailPushedRef.current=true; }
  }
 };
 const closeEduItem=()=>{
  setOpenItem(null);
  if(eduDetailPushedRef.current){
   eduDetailPushedRef.current=false;
   try{ window.history.back(); }catch{ navigate('/education', { replace: true }); }
  } else {
   navigate('/education', { replace: true });
  }
 };
 const mediaVpnOn=useVpn(cfg);
 const navigate = useNavigate();
 const { slug: eduSlug } = useParams();
 const location = useLocation();
 // ورود مستقیم با لینک دائمی (/education/:slug از گوگل/اشتراک) → صفحهٔ تمام‌صفحهٔ تک‌محتوا به‌جای مودال
 // ورود مستقیم فقط وقتی است که از ابتدا روی آدرسِ تک‌محتوا (/education/:slug) باز شده باشیم.
 // اگر صرفاً «بارگذاری تازه» ملاک باشد، کلیک روی کارت هم حالت تمام‌صفحه را فعال می‌کند و
 // مودالِ مقاله دیگر با دکمهٔ بازگشت بسته نمی‌شود.
 const [directEntry] = useState(() => { try { return (location as any).key === 'default' && Boolean(eduSlug); } catch { return false; } });
 const real=getMediaItemsForDestination(cfg,'education').map((item:any)=>toEducationMediaItem(item,mediaVpnOn));
 const usingSamples=real.length===0;
 // Backfill default author/source for any legacy education item missing author (E-E-A-T).
 const DEFAULT_AUTHOR='آرمین زینالی';
 const DEFAULT_AUTHOR_EN='Armin Zeinali';
 const withAuthor=(it:any)=>({...it, author:it.author||DEFAULT_AUTHOR, authorEn:it.authorEn||DEFAULT_AUTHOR_EN});
 const source:any[]=usingSamples?(EDU_SAMPLES as any[]).map(withAuthor):real.map(withAuthor);
 // پل دستیار: اگر لینک «مشاهده همین مورد» باز شد، همان آیتم خودکار در پنجره نمایشگرش باز می‌شود.
 useEffect(()=>{try{const o=new URLSearchParams(window.location.search).get('open');if(!o||openItem)return;const it=(source as any[]).find((x:any)=>!usingSamples&&String(x?.id)===o);if(it){openEduItem(it as EduItem);const url=new URL(window.location.href);url.searchParams.delete('open');replaceCurrentHistoryUrl(url.toString())}}catch{}},[source.length]);
 // بازکردن مستقیم از روی URLهای SEO: /education/:slug
 useEffect(()=>{
  if(usingSamples)return;
  if(directEntry)return; // در حالت صفحهٔ تمام‌صفحه مودال نمی‌گشیم — خود صفحه آیتم را نشان می‌دهد
  if(eduSlug){
    const it=matchSeoKey(source, eduSlug);
    if(it && String((openItem as any)?.id)!==String(it.id)) openEduItem(it as EduItem, {nav:false});
    else if(!it && openItem) closeEduItem();
  } else if(openItem){
    setOpenItem(null);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[eduSlug, source.length]);
 const searched=useMemo(()=>{const t=q.trim().toLowerCase();if(!t)return source;return source.filter((x:any)=>[x.title,x.titleEn,x.description,x.desc,x.body,...(x.keywords||[])].filter(Boolean).join(' ').toLowerCase().includes(t))},[q,source]);
 const filtered=useMemo(()=>{const base=typeF==='all'||typeF==='faq'?searched:searched.filter((x:any)=>x.type===typeF); if(sortUI==='seen')return [...base].sort((a:any,b:any)=>viewsOf(b)-viewsOf(a)); return base;},[searched,typeF,sortUI,realViews]);
 const suggestedKeywords=useMemo(()=>{const map=new Map<string,number>();source.forEach((x:any)=>(x.keywords||[]).forEach((kw:string)=>{const k=String(kw).trim().toLowerCase();if(k)map.set(k,(map.get(k)||0)+1)}));return Array.from(map.entries()).sort((a,b)=>b[1]-a[1]).slice(0,cfg.suggestedKeywordsCount||8).map(([k])=>k)},[source,cfg.suggestedKeywordsCount]);
 const faqReal=((en?cfg.faqItemsEn:cfg.faqItems)||[]).filter((x:any)=>x?.active!==false&&String(x?.question||'').trim()&&String(x?.answer||'').trim()&&(!Array.isArray(x.placements)||x.placements.includes('faq')||x.placements.includes('education')));
 const faqItems=faqReal.length?faqReal.map((x:any)=>({id:String(x.id),question:x.question,answer:x.answer})):FAQ_SAMPLES.map(x=>({id:x.id,question:(en&&x.qEn)?x.qEn:x.q,answer:(en&&x.aEn)?x.aEn:x.a}));
 const related=useMemo(()=>openItem?source.filter((x:any)=>x.id!==openItem.id&&x.type===openItem.type).slice(0,3):[],[openItem,source]);
 const consult=()=>{try{goToAppA?.()}catch{}};
 // صفحهٔ اختصاصی تک‌محتوا برای ورود مستقیم (SEO): فقط همان آیتم رندر می‌شود — بدون بارگذاری لیست
 const pageItem=(directEntry&&eduSlug)?matchSeoKey(source, eduSlug):null;
 useEffect(()=>{ if(directEntry&&eduSlug&&!pageItem&&!usingSamples&&source.length){ navigate('/education',{replace:true}); } // eslint-disable-next-line react-hooks/exhaustive-deps
 },[directEntry,eduSlug,!!pageItem,usingSamples,source.length]);
 useEffect(()=>{ if(pageItem){ setRealViews((prev)=>recordView(prev, String(pageItem.id))); } // eslint-disable-next-line react-hooks/exhaustive-deps
 },[String((pageItem as any)?.id||'')]);
 if(directEntry&&eduSlug){
  if(!pageItem){
   return <main className="zke-root" dir={en?'ltr':'rtl'}><div className="zke-container" style={{padding:'40px 0',textAlign:'center',color:'var(--zk-text-muted)'}}>{en?'Loading…':'در حال بارگذاری…'}</div></main>;
  }
  const pageRelated=source.filter((x:any)=>x.id!==pageItem.id&&x.type===pageItem.type).slice(0,3);
  return <ArticleModal fullPage item={pageItem as EduItem} related={pageRelated} lang={lang} brand={siteBrand(cfg)} onClose={()=>navigate('/education')} onOpen={(x:any)=>navigate(`/education/${encodeURIComponent(seoKeyOf(x as any))}`)} onConsult={consult} views={viewsOf(pageItem)} viewsOf={(x:any)=>viewsOf(x)}/>;
 }
 const title=en?'Learning & parent companionship':'آموزش و همراهی والدین';
 const introText=en?(cfg.educationIntroTextEn||''):(cfg.educationIntroText||'');
 const showIntro=cfg.pageContentOrder?.education?.showIntro!==false&&!!introText;
 const contactFirst=cfg.pageContentOrder?.education?.order==='contactFirst';
 const IntroBlock=showIntro?<div style={{marginTop:22,padding:'12px 16px',background:T.soft,border:`1px solid ${T.brd}`,borderRadius:14,fontSize:13,color:T.txt,lineHeight:1.9}}>{introText}</div>:null;
 const ContactBlock=showContactOn('education')?<ContactPanel cfg={cfg} T={T} lang={lang}/>:null;
 const chips:[('all'|'article'|'video'|'audio'|'faq'),string,any][]=[
  ['all',en?'All':'همه',null],
  ['article',en?'Articles':'مقاله‌ها',<TextIcon key="t" size={14}/>],
  ['video',en?'Videos':'ویدیوها',<VideoIcon key="v" size={14}/>],
  ['audio',en?'Podcasts':'پادکست‌ها',<AudioIcon key="a" size={14}/>],
  ['faq',en?'FAQ':'پرسش‌های رایج',<SearchIcon key="f" size={14}/>],
 ];
 return (
  <>
     <JsonLd id="ld-edu-faq" data={JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqItems.map((it:any)=>({'@type':'Question',name:it.question,acceptedAnswer:{'@type':'Answer',text:it.answer}}))})} />
   <Helmet><title>{en?`Education | ${siteBrand(cfg,'Child Growth')}`:`آموزش و همراهی والدین | ${siteBrand(cfg)}`}</title><meta name="description" content={en?'Articles, videos and podcasts for parents — from feeding picky eaters and treating picky eating to scientific tips for growth, nutrition and focus.':'آرشیو مقاله، ویدیو و پادکست تخصصی برای والدین؛ از غذا دادن به کودک بی‌اشتها و درمان بدغذایی کودکان تا راهکارهای علمی رشد قد، تغذیه و تمرکز.'}/></Helmet>
   <main className="zke-root" dir={en?'ltr':'rtl'}>
    <div className="zke-container">
     <header className="zke-hero"><div className="zke-hero-inner">
      <div className="zk-public-title-row"><PublicBackButton lang={en?'en':'fa'}/><h1 className="zke-title">{en?title:<>آموزش و <em>همراهی</em> والدین</>}</h1></div>
      {cfg.storyHighlights?.highlights?.length?<StoryHighlightsBar highlights={cfg.storyHighlights.highlights} T={T} lang={lang} mediaCountryMode={cfg.mediaCountryMode}/>:cfg.storyHighlights?.items?.length?<LegacyStoryHighlightsBar items={cfg.storyHighlights.items} T={T} lang={lang} mediaCountryMode={cfg.mediaCountryMode}/>:null}
      <p className="zke-sub">{en?'A calm, specialized archive of articles, videos and podcasts to help parents on the path of growth, appetite, nutrition, focus and everyday parenting — gathered from our consultation experience.':`این بخش آرشیو مقاله‌ها، ویدیوها و پادکست‌های تخصصی ${siteBrand(cfg,'مجموعه')} برای همراهی والدین در مسیر رشد، اشتها، تغذیه، تمرکز و فرزندپروری است.`}</p>
      <div className="zke-notice"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6h.01"/></svg><span>{en?'Content in this section is for general awareness and does not replace specialized consultation.':'محتوای این بخش برای اطلاع‌رسانی عمومی است و جایگزین مشاوره تخصصی نمی‌شود.'}</span></div>
     </div></header>

     <div className="zke-bar">
      <div className="zke-searchrow">
       <div className="zke-search"><SearchIcon size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={en?'Search articles, videos, podcasts…':'جستجو در مقاله‌ها، ویدیوها و پادکست‌ها…'} aria-label={en?'Search education content':'جستجوی محتوای آموزشی'}/></div>
       <select className="zke-sort" value={sortUI} onChange={e=>setSortUI(e.target.value)} title={en?'Sorting (preview)':'مرتب‌سازی (نمایشی)'} aria-label={en?'Sort':'مرتب‌سازی'}>
        <option value="new">{en?'Newest':'جدیدترین'}</option>
        <option value="seen">{en?'Most viewed':'پربازدیدترین'}</option>
       </select>
      </div>
      <div className="zke-chips" role="tablist" aria-label={en?'Content type filter':'فیلتر نوع محتوا'}>
       {chips.map(([id,label,icon])=><button key={id} type="button" role="tab" aria-selected={typeF===id} className={`zke-chip ${typeF===id?'on':''}`} onClick={()=>setTypeF(id)}>{icon}{label}</button>)}
      </div>
      {!q&&suggestedKeywords.length>0&&<div className="zke-kw">{suggestedKeywords.slice(0,4).map((kw:string)=><button key={kw} type="button" onClick={()=>setQ(kw)}>{kw}</button>)}</div>}
     </div>

     {typeF==='faq'?(
      <section aria-label={en?'Frequently asked questions':'پرسش‌های رایج'}>
       <SmartFAQ items={faqItems} lang={lang} onConsult={consult} q={q} onQ={setQ}/>
       <div style={{display:'flex',justifyContent:'center',marginTop:18}}><button type="button" onClick={()=>setAskOpen(true)} style={{minHeight:44,padding:'10px 20px',borderRadius:T.btnRadius||12,background:T.soft,color:T.accText,border:`1px solid ${T.brd}`,fontSize:13,fontWeight:700,cursor:'pointer',fontFamily:'inherit',display:'inline-flex',alignItems:'center',gap:8}}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>{en?'Ask a question?':'سوال دارم؟'}</span></button></div>{askOpen&&<AskQuestionForm T={T} lang={lang} pageSource="education" countries={cfg.countryCodes} onClose={()=>setAskOpen(false)} onSubmit={async(q,v,phone)=>{await submitUserQuestion(q,v,'education',phone);}}/>}
      </section>
     ):(
      <>
       {q&&<p style={{fontSize:11.5,color:'var(--zk-text-muted)',margin:'0 0 12px'}}>{en?`${filtered.length} result(s) for "${q}"`:`${filtered.length.toLocaleString('fa-IR')} نتیجه برای «${q}»`}</p>}
       {filtered.length?(
        <div className="zke-grid">{filtered.map((it:any)=><EduCard key={it.id} item={it as EduItem} lang={lang} onOpen={(x)=>openEduItem(x as EduItem)} views={viewsOf(it)}/>)}</div>
       ):(
        <div className="zke-empty">
         <SearchIcon size={26}/>
         <p>{en?'No matching content found.':'محتوایی مطابق جستجوی شما پیدا نشد.'}</p>
         <small>{en?'Try other words, or ask your question in a consultation.':'عبارت دیگری را امتحان کنید یا پرسش خود را در مشاوره مطرح کنید.'}</small>
         <button type="button" className="zke-pillbtn" onClick={()=>{setQ('');setTypeF('all')}}>{en?'Clear filters':'حذف فیلترها'}</button>
        </div>
       )}
       {usingSamples&&<p className="zke-sample-note">{en?'A few sample items are shown for preview; real content will be loaded from the admin panel.':'چند محتوای نمونه برای پیش‌نمایش نمایش داده می‌شود؛ محتوای اصلی از پنل مدیریت بارگذاری خواهد شد.'}</p>}
      </>
     )}

     {cfg.servicesVisibility?.trainings!==false&&<div style={{marginTop:26}}><h3 style={{color:T.ttl,fontSize:15,margin:'0 0 10px',fontWeight:800}}>{en?'Our Services':'خدمات ما'}</h3><ServicesSection T={T} lang={lang} publicText={(k:string,fb?:string)=>en?(cfg.translations?.en?.[k]||fb||k):(cfg.translations?.fa?.[k]||fb||k)} mode={cfg.servicesDisplayMode?.home==='carousel'?'carousel':'list'} listItems={cfg.listSettings?.items||[]} carouselSettings={cfg.carouselSettings||{columns:2,autoScrollInterval:8,autoScrollEnabled:true,pauseOnSwipe:3,columnsData:[]}}/></div>}
     {contactFirst?<>{ContactBlock}{IntroBlock}</>:<>{IntroBlock}{ContactBlock}</>}
    </div>
    {openItem&&<ArticleModal item={openItem} related={related} lang={lang} brand={siteBrand(cfg)} onClose={closeEduItem} onOpen={(x)=>openEduItem(x as EduItem)} onConsult={consult} views={viewsOf(openItem)} viewsOf={(x:any)=>viewsOf(x)}/>}
   </main>
  </>
 );
}

// ===== مجوزها / درباره ما / ارتباط با ما =====
export function LicensesPage(){
 const app=useAppContext();
 const {cfg,T,lang,showContactOn,ContactPanel}=app;
 // محافظتِ محتوا: زومِ این صفحه غیرفعال است (بدون اختلال در اسکرول) و
 // کپی/ذخیرهٔ تصویر با یک پیامِ محترمانهٔ حریم‌خصوصی پاسخ داده می‌شود.
 // Phase 8: اگر صفحه مجوزها غیرفعال باشد، لینک مستقیم به صفحه اصلی هدایت می‌شود (داده‌ها حذف نمی‌شوند)
 const showLicensesPage=(cfg.showLicensesPage ?? cfg.menuVisibility?.licenses ?? true)!==false;
 if(!showLicensesPage) return <Navigate to="/" replace/>;
 const title = lang==='en'?'Licenses':'مجوزها';
 // پل دستیار: لینک دقیق ?open=<id> همان مجوز را وسط صفحه می‌آورد و برجسته می‌کند.
 useEffect(()=>{try{const o=new URLSearchParams(window.location.search).get('open');if(!o)return;window.setTimeout(()=>{const el=document.querySelector(`[data-license-id="${window.CSS.escape(o)}"]`) as HTMLElement|null;if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.style.outline='2px solid #7c5cff';el.style.outlineOffset='3px';window.setTimeout(()=>{el.style.outline=''},2600);const url=new URL(window.location.href);url.searchParams.delete('open');replaceCurrentHistoryUrl(url.toString())},350)}catch{}},[]);
 return (
   <>
     <Helmet><title>{`مجوزها | ${siteBrand(cfg)}`}</title><meta name="description" content={`مجوزها و گواهینامه‌های منتشرشده ${siteBrand(cfg,'مجموعه')}`} /></Helmet>
     <SecurePage pageTitle={title} T={T} lang={lang} protect noZoom>
       <PageShell app={app} title={title} variant="trust">
         <p style={{fontSize:13,color:T.mut,lineHeight:2,whiteSpace:'pre-wrap'}}>{cfg.licensesText||(lang==='en'?'Licenses and certificates will be published here soon.':'مجوزها و گواهینامه‌ها به‌زودی در این بخش منتشر می‌شوند.')}</p>
         {/* لیست مجوزها — از تنظیمات پنل (cfg.licenses) */}
         {(()=>{
           const licRaw = cfg.licenses;
           const licList: any[] = Array.isArray(licRaw) ? licRaw : (licRaw && typeof licRaw==='object' ? Object.values(licRaw) : []);
           const visible = licList.filter((x:any)=>x.isVisible!==false);
           if(!visible.length) return null;
           return (
             <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:14,marginTop:18}}>
               {visible.map((it:any,i:number)=>(
                 <div key={it.id||i} data-license-id={String(it.id ?? i)} style={{background:T.card,border:`1px solid ${T.brd}`,borderRadius:16,overflow:'hidden',boxShadow:T.shadowMedium||'0 6px 20px rgba(0,0,0,.06)'}}>
                   <div style={{width:'100%',background:'#00000008',display:'flex',alignItems:'center',justifyContent:'center'}}>
                     <img src={it.image} alt={it.title||''} loading="lazy" style={{width:'100%',height:'auto',display:'block',objectFit:'contain'}} onError={(e:any)=>{e.currentTarget.style.display='none'}}/>
                   </div>
                   <div style={{padding:'12px 14px'}}>
                     <div style={{fontSize:13,fontWeight:800,color:T.ttl,lineHeight:1.6}}>{it.title||''}</div>
                     {it.description&&<div style={{fontSize:12,color:T.mut,lineHeight:1.7,marginTop:4}}>{it.description}</div>}
                   </div>
                 </div>
               ))}
             </div>
           );
         })()}
         {/* اصلاح ۴-۴ (مرحله ۴): افزودن ContactPanel به این صفحه (طبق تنظیمات نمایش) */}
         {/* اصلاح ۵: بخش خدمات قابل فعال‌سازی در مجوزها */}
         {cfg.servicesVisibility?.licenses!==false&&<div style={{marginTop:18}}><h3 style={{color:T.ttl,fontSize:15,margin:'0 0 10px',fontWeight:800}}>{lang==='en'?'Our Services':'خدمات ما'}</h3><ServicesSection T={T} lang={lang} publicText={(k:string,fb?:string)=>lang==='en'?(cfg.translations?.en?.[k]||fb||k):(cfg.translations?.fa?.[k]||fb||k)} mode={cfg.servicesDisplayMode?.home==='carousel'?'carousel':'list'} listItems={cfg.listSettings?.items||[]} carouselSettings={cfg.carouselSettings||{columns:2,autoScrollInterval:8,autoScrollEnabled:true,pauseOnSwipe:3,columnsData:[]}}/></div>}
         {showContactOn('licenses')&&<ContactPanel cfg={cfg} T={T} lang={lang}/>}
       </PageShell>
     </SecurePage>
   </>
 );
}
export function AboutPage(){
 const app=useAppContext();
 const {cfg,T,lang,showContactOn,ContactPanel}=app;
 const aboutText=lang==="en"
  ?(cfg.aboutTextEn||cfg.aboutText||`${siteBrand(cfg,'Child Growth')} provides specialized educational guidance for child and adolescent growth and nutrition.`)
  :(cfg.aboutText||`مرکز مشاوره ${siteBrand(cfg,'رشد کودک')} با هدف همراهی علمی والدین در زمینه رشد و تغذیه کودک و نوجوان فعالیت می‌کند.`);
 const introText=lang==="en"?(cfg.aboutIntroTextEn||""):(cfg.aboutIntroText||"");
 const showIntro=cfg.pageContentOrder?.about?.showIntro!==false&&!!introText;
 const contactFirst=cfg.pageContentOrder?.about?.order==="contactFirst";
 const tcMethodGraphic=cfg.images?.tcMethodGraphic||{};
 const tcMethodFallback="/images/graphics/graphic-tc-method.webp";
 const IntroBlock=showIntro?<div style={{marginTop:18,padding:"16px 18px",background:T.soft,border:`1px solid ${T.brd}`,borderRadius:16,fontSize:14,color:T.mut,lineHeight:1.85}}>{introText}</div>:null;
 const ContactBlock=showContactOn("about")?<ContactPanel cfg={cfg} T={T} lang={lang}/>:null;

 return (
  <>
   <Helmet><title>{`درباره ما | ${siteBrand(cfg)}`}</title><meta name="description" content={`آشنایی با تیم ${siteBrand(cfg,'مجموعه')} در حوزه رشد و تغذیه کودک و نوجوان`} /></Helmet>
   <PageShell app={app} title={lang==="en"?"About Us":"درباره ما"} variant="trust">
     {/* Hero with specialist-hero-master.webp */}
     <div style={{marginBottom:26,borderRadius:20,overflow:"hidden",border:`1px solid ${T.brd}`,position:"relative"}}>
       <img src={cfg.images?.aboutHero?.url || "/images/specialist/specialist-hero-master.webp"} alt={lang==="en"?`${siteBrand(cfg,'Child Growth')} specialist`:`کارشناس ${siteBrand(cfg,'رشد کودک')}`} style={{width:"100%",height:220,objectFit:"cover"}}/>
       <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent, rgba(0,0,0,.65))",padding:"48px 18px 18px"}}>
         <div style={{color:"#fff",fontSize:20,fontWeight:900,lineHeight:1.15}}>{cfg.specialistName||""}</div>
         <div style={{color:"rgba(255,255,255,.92)",fontSize:13.5,marginTop:2}}>{lang==="en"?"Child & Adolescent Growth & Nutrition Specialist":"کارشناس رشد و تغذیه کودک و نوجوان"}</div>
       </div>
     </div>

     <p style={{fontSize:15.5,color:T.mut,lineHeight:1.85,whiteSpace:"pre-wrap",marginBottom:20}}>{aboutText}</p>

     {/* روش TC — بخش کامل (بعد از معرفی برند و قبل از تیم/تماس) */}
     <TcMethodSection cfg={cfg} T={T} lang={lang} brand={siteBrand(cfg)} />

     {/* Story */}
     <div style={{background:T.card,border:`1px solid ${T.brd}`,borderRadius:20,padding:"22px 20px",marginBottom:24}}>
       <div style={{fontWeight:800,fontSize:15.5,color:T.ttl,marginBottom:10}}>{lang==="en"?"Our Story":"داستان ما"}</div>
       <div style={{fontSize:14.5,lineHeight:1.9,color:T.mut,whiteSpace:"pre-wrap"}}>
         {lang==="en"
           ?(cfg.aboutStoryTextEn||cfg.aboutStoryText||"Founded with a single promise: every child deserves to grow, thrive and feel confident. We use the TC method — a warm, science-based approach rooted in tongue analysis, personalized nutrition, and continuous parental support.")
           :(cfg.aboutStoryText||"با یک وعده ساده شروع کردیم: هر کودک شایسته رشد، شکوفایی و اعتماد به نفس است. ما از روش TC استفاده می‌کنیم — رویکردی گرم، مبتنی بر علم و ریشه‌دار در تحلیل زبان، تغذیه شخصی‌سازی‌شده و پشتیبانی مداوم والدین.")}
       </div>
     </div>

     {/* TC Method + graphic */}
     <div style={{margin:"22px 0",padding:"18px",background:T.card,border:`1px solid ${T.brd}`,borderRadius:20}}>
       <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
         {tcMethodGraphic.enabled!==false&&<div data-public-image="tc-method" style={{flex:"0 0 138px",maxWidth:158}}>
           <img
             src={tcMethodGraphic.url||tcMethodFallback}
             style={{width:"100%",borderRadius:14,border:`1px solid ${T.brd}`,aspectRatio:tcMethodGraphic.aspectRatio||"4 / 3",objectFit:"cover",objectPosition:tcMethodGraphic.objectPosition||"center"}}
             alt={tcMethodGraphic.alt||(lang==="en"?"TC Method visual":"تصویر روش TC")}
             onError={(e:any)=>{const target=e.currentTarget;if(!target.src.includes("graphic-tc-method.webp"))target.src=tcMethodFallback}}
           />
         </div>}
         <div style={{flex:1,minWidth:180}}>
           <div style={{fontWeight:800,color:T.ttl,marginBottom:8,fontSize:15}}>{lang==="en"?(cfg.tcMethodTitleEn||"The TC Method"):(cfg.tcMethodTitle||"روش TC")}</div>
           <div style={{fontSize:13.5,lineHeight:1.85,color:T.mut,whiteSpace:"pre-wrap"}}>{lang==="en"
             ?(cfg.tcMethodTextEn||cfg.tcMethodText||"A calm, evidence-informed path: 1) Tongue analysis 2) Personalized supplement & nutrition plan 3) Weekly support 4) Growth tracking")
             :(cfg.tcMethodText||"مسیر آرام و مبتنی بر شواهد: ۱) تحلیل زبان ۲) برنامه تغذیه و مکمل شخصی‌سازی‌شده ۳) پشتیبانی هفتگی ۴) پیگیری رشد")}</div>
         </div>
       </div>
     </div>

     {/* 5 Domains */}
     <div style={{marginBottom:24}}>
       <div style={{fontWeight:800,fontSize:15.5,marginBottom:10,color:T.ttl}}>{lang==="en"?"What we focus on":"حوزه‌های تمرکز ما"}</div>
       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(138px,1fr))",gap:9}}>
         {["رشد قد","اشتها و تغذیه","هوش و تمرکز","ایمنی و خواب","حمایت والدین"].map((d,i)=><div key={i} style={{background:T.soft,border:`1px solid ${T.brd}`,padding:"11px 14px",borderRadius:14,fontSize:13.5,fontWeight:700}}>{d}</div>)}
       </div>
     </div>

    {/* Trust strip */}
    <div style={{background:T.soft,border:`1px solid ${T.brd}`,borderRadius:16,padding:"16px 18px",marginBottom:18,fontSize:13.5,lineHeight:1.8,color:T.mut}}>
      {lang==="en"?"Over 10,000 families. No shortcuts. Just care, science, and results that speak for themselves." : "بیش از ۱۰٬۰۰۰ خانواده. بدون میان‌بر. فقط مراقبت، علم و نتایج واقعی."}
    </div>

    {cfg.servicesVisibility?.about!==false&&<div style={{marginTop:18}}><h3 style={{color:T.ttl,fontSize:15,margin:"0 0 10px",fontWeight:800}}>{lang==="en"?"Our Services":"خدمات ما"}</h3><ServicesSection T={T} lang={lang} publicText={(k:string,fb?:string)=>lang==="en"?(cfg.translations?.en?.[k]||fb||k):(cfg.translations?.fa?.[k]||fb||k)} mode={cfg.servicesDisplayMode?.home==="carousel"?"carousel":"list"} listItems={cfg.listSettings?.items||[]} carouselSettings={cfg.carouselSettings||{columns:2,autoScrollInterval:8,autoScrollEnabled:true,pauseOnSwipe:3,columnsData:[]}}/></div>}
     {contactFirst?<>{ContactBlock}{IntroBlock}</>:<>{IntroBlock}{ContactBlock}</>}
   </PageShell>
  </>
 );
}export function ContactPage(){
 const app=useAppContext();

 const {cfg,T,lang,ContactPanel}=app;
 return <><Helmet><title>{`ارتباط با ما | ${siteBrand(cfg)}`}</title><meta name="description" content={`راه‌های ارتباط با تیم ${siteBrand(cfg,'مجموعه')}`} /></Helmet><PageShell app={app} title={lang==='en'?'Contact Us':'ارتباط با ما'} variant="trust"><ContactPanel cfg={cfg} T={T} lang={lang}/>{/* اصلاح ۵۲: بخش خدمات در ارتباط با ما */}{cfg.servicesVisibility?.contact!==false&&<div style={{marginTop:18}}><h3 style={{color:T.ttl,fontSize:15,margin:'0 0 10px',fontWeight:800}}>{lang==='en'?'Our Services':'خدمات ما'}</h3><ServicesSection T={T} lang={lang} publicText={(k:string,fb?:string)=>lang==='en'?(cfg.translations?.en?.[k]||fb||k):(cfg.translations?.fa?.[k]||fb||k)} mode={cfg.servicesDisplayMode?.home==='carousel'?'carousel':'list'} listItems={cfg.listSettings?.items||[]} carouselSettings={cfg.carouselSettings||{columns:2,autoScrollInterval:8,autoScrollEnabled:true,pauseOnSwipe:3,columnsData:[]}}/></div>}</PageShell></>
}

