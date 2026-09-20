// ─────────────────────────────────────────────────────────────────────────
// بخش «روش TC» برای صفحهٔ «درباره ما» (دربارهٔ ما / About)
// · بدون ایموجی — فقط آیکون‌های وکتور SVG (سبکِ استروک هماهنگ با پروژه)
// · رنگ‌بندی کاملاً از تمِ فعال (T) و متغیرهای برند گرفته می‌شود
// · پیوندهای داخلی (/courses، /form) با Link و پیوندهای بیرونی با target=_blank
// · در موبایل کارت‌های مقایسه روی هم قرار می‌گیرند (stack)
// ─────────────────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom';

type P = { cfg: any; T: any; lang: string; brand: string };
type Ip = { size?: number; color?: string };

const vb = { viewBox: '0 0 24 24', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const mk = (size = 20) => ({ width: size, height: size, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 } as React.CSSProperties);

const IcTarget   = ({ size = 22, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill={color} stroke="none"/></svg>);
const IcLayers   = ({ size = 22, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></svg>);
const IcWarn     = ({ size = 18, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>);
const IcShield   = ({ size = 18, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>);
const IcLeaf     = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>);
const IcSprout   = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>);
const IcAward    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><circle cx="12" cy="8" r="6"/><path d="M15.48 12.83 17 21l-5-3-5 3 1.52-8.17"/></svg>);
const IcSliders  = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>);
const IcCamera   = ({ size = 18, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>);
const IcPackage  = ({ size = 18, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>);
const IcJuice    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M6 2h12l-1 6a5 5 0 0 1-10 0z"/><path d="M12 8v13"/><line x1="8" y1="21" x2="16" y2="21"/></svg>);
const IcDrink    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M10 2h4"/><path d="M12 2v4.5"/><path d="M9 6.5h6"/><path d="M9.5 6.5 9 21a1.5 1.5 0 0 0 1.5 1.6h3A1.5 1.5 0 0 0 15 21l-.5-14.5"/></svg>);
const IcGummy    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><rect x="2.5" y="8" width="19" height="8" rx="4"/><line x1="6" y1="12" x2="6.01" y2="12"/><line x1="10" y1="12" x2="10.01" y2="12"/><line x1="14" y1="12" x2="14.01" y2="12"/><line x1="18" y1="12" x2="18.01" y2="12"/></svg>);
const IcBar      = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><rect x="4" y="5" width="16" height="14" rx="4"/><path d="M4 12h3.5l1.5 2 2-3 2 3 1.5-2H20"/></svg>);
const IcDrop     = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M12 2.7S5.5 9.6 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.6 12 2.7 12 2.7z"/></svg>);
const IcChart    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>);
const IcHelp     = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>);
const IcClock    = ({ size = 17, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>);
const IcUtensils = ({ size = 17, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>);
const IcHeart    = ({ size = 17, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>);
const IcSmile    = ({ size = 17, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>);
const IcFlask    = ({ size = 20, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={1.9} style={mk(size)}><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.77 3h10.46A2 2 0 0 0 19 18l-5-9V3"/></svg>);
const IcCheck    = ({ size = 16, color = 'currentColor' }: Ip) => (<svg {...vb} stroke={color} strokeWidth={2.2} style={mk(size)}><path d="M20 6 9 17l-5-5"/></svg>);

/* ────────────────────────── کامپوننت اصلی ────────────────────────── */
export default function TcMethodSection({ cfg, T, lang, brand }: P) {
  const en = lang === 'en';
  const t = (fa: string, enTxt: string) => (en ? enTxt : fa);
  const digits = (s: any) => String(s || '').replace(/[^0-9]/g, '');

  const contacts = cfg?.contacts || {};
  // fallbackهای برندآگاه: در پیش‌رندر (SSG) هنوز تنظیمات از دیتابیس نیامده،
  // پس هر پروژه باید با پیوندهای رسمیِ خودش رندر شود (نه پیوندهای پروژهٔ دیگر).
  const isFm = /فرزند|افرادی|afradikid|farzand/i.test(String(brand || ''));
  // نرمال‌سازی شماره واتساپ: ۰۹۱۲… → ۹۸۹۱۲… (بدون صفر ابتدایی، با کد کشور)
  const waRaw = digits(contacts.whatsapp);
  const waNum = waRaw
    ? (waRaw.startsWith('00') ? waRaw.slice(2) : waRaw.startsWith('0') ? `98${waRaw.slice(1)}` : waRaw)
    : (isFm ? '989104305561' : '989198305774');
  const wa = `https://wa.me/${waNum}`;
  const rRaw = String(contacts.rubika || '');
  const rubika = (rRaw && !/^\d+$/.test(digits(rRaw)))
    ? (rRaw.startsWith('http') ? rRaw : (rRaw.startsWith('rubika.ir') ? `https://${rRaw}` : `https://rubika.ir/${rRaw.replace(/^@/, '')}`))
    : (isFm ? 'https://rubika.ir/afradikid' : 'https://rubika.ir/Zeynalikid');
  const iRaw = String(contacts.instagram || '').replace(/^@/, '');
  const instagram = (iRaw && !/^\d+$/.test(digits(iRaw)))
    ? `https://instagram.com/${iRaw}`
    : (isFm ? null : 'https://www.instagram.com/zeynalikid');

  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

  const heading = t('روش TC چیه؟', 'What is the TC Method?');
  const intro = t(
    `روش TC، روش اختصاصی ${brand} برای رشد و تغذیه بچه‌های ۲ تا ۱۷ ساله‌ست. تو این روش، مشکل هر بچه ریشه‌ای بررسی می‌شه — یعنی به‌جای اینکه یه نسخه آماده برای همه بدیم، دقیقاً طبق شرایط بدنی، طبع، مزاج و ذائقه همون بچه، یه برنامه غذایی و مکمل اختصاصی تعیین می‌کنیم. مهم‌ترین ویژگی روش TC اینه که بدون داروی شیمیایی و بدون هورمون جلو می‌ره؛ یعنی بچه با تغذیه و مکمل‌های ارگانیک، به رشد طبیعی و پایدارش می‌رسه.`,
    `The TC Method is ${brand}'s exclusive approach to growth and nutrition for children aged 2 to 17. Here, every child's issue is examined at its root — instead of a one-size-fits-all prescription, we design a nutrition and supplement plan exactly around that child's physical condition, temperament and taste. Its most important feature: no chemical drugs and no hormones. Through organic nutrition and supplements, your child reaches natural, lasting growth.`
  );

  const pillarsTitle = t('روش TC از سه بخش اساسی تشکیل شده:', 'The TC Method is built on three core parts:');

  const pillars = [
    {
      icon: <IcLeaf size={21} />, num: '۱',
      title: t('تغذیه و مکمل‌های ارگانیک', 'Organic nutrition & supplements'),
      body: t(
        'محصولات ما پایه کاملاً ارگانیک و گیاهی دارن و هیچ ماده شیمیایی، هورمون یا افزودنی مصنوعی توشون استفاده نمی‌شه.',
        'Our products are built on a fully organic, plant-based base — no chemicals, hormones or artificial additives.'
      ),
      callout: t(
        'توضیح مهم درباره «گیاهی» بودن: گیاهی بودن محصولات ما به این معنی نیست که ما دمنوش یا عرقیجات می‌دیم! مشکلات رشد بچه‌ها با دمنوش و عرق حل نمی‌شه. منظور از گیاهی بودن اینه که پایه محصولات بدون مواد شیمیاییه — نه دارو می‌دیم، نه توی تولید مکمل‌ها ماده شیمیایی ترکیب می‌شه؛ فقط از مواد طبیعی، گیاهی و مغذی استفاده می‌کنیم.',
        'An important note about "plant-based": it does not mean we give herbal teas or distillates! Growth problems cannot be solved with herbal tea. It means our base is free of chemicals — we prescribe no drugs and use no chemical compounds in production, only natural, plant-based, nourishing ingredients.'
      ),
      foot: t(
        'مکمل‌های ما بخش زیادی از نیازهای بدن بچه رو تأمین می‌کنن — از پروتئین و کلسیم و ویتامین D3 گرفته تا آهن، زینک، منیزیم و ویتامین‌های گروه B؛ طوری که حتی اگه بچه تغذیه روزانه‌اش کم باشه، بدنش دچار ضعف نشه.',
        'Our supplements cover a large share of the child\'s needs — protein, calcium, vitamin D3, iron, zinc, magnesium and B-group vitamins — so the body stays strong even when daily intake falls short.'
      ),
    },
    {
      icon: <IcAward size={21} />, num: '۲',
      title: t('مجوزهای رسمی و سلامت‌محور', 'Official licenses, health-first'),
      body: t(
        `همه محصولات ${brand} دارای مجوز رسمی سیب سلامت، پروانه بهداشت و تأییدیه سازمان غذا و دارو هستن. این محصولات از بیش از ۱۲۰ فیلتر بهداشتی عبور کرده و تأییدیه گرفتن.`,
        `Every ${brand} product holds the official Health Apple license, hygiene permit and Food & Drug Administration approval — each having passed more than 120 health filters.`
      ),
      callout: t(
        'بدون عارضه، بدون نگرانی: مکمل‌های ما به هیچ عنوان دست‌ساز نیستن؛ کاملاً بهداشتی، پلمپ و وکیوم‌شده، با رعایت کامل استانداردهای لازم و زیر نظر سازمان غذا و دارو تولید می‌شن. بعضی از این مکمل‌ها هم تحت لیسانس و فرمولاسیون آلمان تولید می‌شن.',
        'No side effects, no worries: our supplements are never handmade. They are fully hygienic, sealed and vacuum-packed, produced to full standards under Food & Drug Administration supervision — some of them under German license and formulation.'
      ),
      foot: null,
    },
    {
      icon: <IcSliders size={21} />, num: '۳',
      title: t('شخصی‌سازی‌شده برای هر بچه', 'Personalized for every child'),
      body: t(
        'بعد از اینکه ثبت دوره و فرم مشاوره رو انجام دادی، ازت می‌خوایم یه عکس از زبان فرزندت برای ما بفرستی. این عکس توسط متخصص زبان‌شناس تیم ما بررسی می‌شه تا علت اصلی مشکل (مثل بی‌اشتهایی یا کندی رشد) ریشه‌یابی بشه؛ بعد بر اساس همون آنالیز، از بین بیش از ۱۷۰۰ نوع مکمل غذایی که داریم، ۴ مکمل اختصاصی دقیقاً طبق طبع، مزاج و ذائقه فرزندت تعیین می‌شه.',
        'After you enroll in a course and fill in the consultation form, we ask you to send a photo of your child\'s tongue. A tongue specialist on our team analyzes it to root-cause the issue (such as poor appetite or slow growth). Based on that analysis, from more than 1,700 supplements, four are chosen exactly to your child\'s temperament and taste.'
      ),
      callout: t(
        `این مکمل‌ها انحصاری توسط تیم ${brand} عرضه می‌شن و تو داروخانه یا فروشگاه نمی‌تونی تهیه‌شون کنی. ممکنه مشابهشون رو جای دیگه ببینی، ولی هیچ تضمینی برای اصالت، سلامت، کیفیت و تاریخ انقضای اون‌ها وجود نداره.`,
        `These supplements are supplied exclusively by the ${brand} team — you can't get them in pharmacies or stores. You may see lookalikes elsewhere, but there is no guarantee of authenticity, safety, quality or expiry.`
      ),
      foot: null,
    },
  ];

  const productsTitle = t('محصولات غذایی روش TC شامل چه چیزهایی می‌شه؟', 'What do TC-method food products include?');
  const productsLead = t(
    'محصولات ما در قالب تنقلات سالم و خوشمزه طراحی شدن تا بچه‌ها با میل و رغبت بخورن. چند نمونه از مهم‌ترین‌هاشون:',
    'Our products are designed as healthy, tasty snacks so children eat them willingly. A few of the most important ones:'
  );
  const products = [
    { icon: <IcJuice size={22} />, title: t('آبمیوه‌های ارگانیک', 'Organic juices'), desc: t('با طعم‌های پاستیلی و میوه‌ای مثل انبه، پرتقال، سیب، توت‌فرنگی، لیمو، بلوبری و تمشک — دقیقاً طبق ذائقه کودک.', 'With pastel, fruity flavors like mango, orange, apple, strawberry, lemon, blueberry and raspberry — exactly to the child\'s taste.') },
    { icon: <IcDrink size={22} />, title: t('نوشیدنی داینامین', 'Dynamin drink'), desc: t('نوشیدنی ایزوتونیک (زودجذب) با فرمولاسیون آلمانی، حاوی ۱۰ ویتامین و ۸ املاح معدنی برای رشد قد و استحکام استخوان‌ها.', 'An isotonic (fast-absorbing) drink with German formulation, containing 10 vitamins and 8 minerals for height growth and bone strength.') },
    { icon: <IcGummy size={22} />, title: t('پاستیل‌های ویتامینه', 'Vitamin gummies'), desc: t('با ژلاتین و مواد مغذی گیاهی غنی‌شده؛ کمک به تقویت صفحات رشد، وزن‌گیری و رشد قدی. طعم‌های متنوع: شکلاتی، میوه‌ای، خرما، کنجد، مغز گردو، زعفران، هل و گل محمدی.', 'Enriched with gelatin and plant nutrients; supports growth plates, weight gain and height. Varied flavors: chocolate, fruity, date, sesame, walnut, saffron, cardamom and rose.') },
    { icon: <IcBar size={22} />, title: t('پروتئین بارها', 'Protein bars'), desc: t('در ۷ طعم مختلف (شکلات نعنا، گردویی، ترکیب مغزیجات، بادام‌زمینی، ماچا، قهوه و...) طبق ذائقه هر بچه.', 'In 7 flavors (chocolate-mint, walnut, mixed nuts, peanut, matcha, coffee and more) to suit every child\'s taste.') },
    { icon: <IcSprout size={22} />, title: t('پودرهای گیاهی', 'Herbal powders'), desc: t('بدون طعم و مزه، ترکیبی از بیش از ۵۹ نوع گیاه درمانی (سبوس برنج، سبوس جو، جوانه گندم و بذر ۶۰ گیاه). می‌تونی داخل غذای مورد علاقه فرزندت بریزی.', 'Tasteless, a blend of more than 59 healing plants (rice bran, oat bran, wheat germ and seeds of 60 plants). You can stir it into your child\'s favorite food.') },
  ];
  const productsNote = t(
    'یادت باشه: این‌ها فقط چند نمونه از محصولات ما هستن؛ مجموعاً بیش از ۱۵۰۰ تا ۱۷۰۰ نوع مکمل برای طبع و مزاج و ذائقه‌های مختلف و سنین مختلف داریم.',
    'Remember: these are just a few examples. In total we offer more than 1,500 to 1,700 supplement types for different temperaments, tastes and ages.'
  );

  const isotonicTitle = t('ایزوتونیک یعنی چی؟ (به زبان ساده)', 'What does "isotonic" mean? (In simple words)');
  const isotonicBody = t(
    'ایزوتونیک یعنی یه نوشیدنی که غلظتش با خون بدن برابره؛ به همین خاطر وقتی بچه می‌خوردش، بدن خیلی سریع و راحت جذبش می‌کنه — حدود ۱۰ برابر سریع‌تر از آب معمولی. یعنی مواد مغذی این نوشیدنی فوراً به استخوان‌ها و اندام‌های بدن می‌رسه؛ نتیجه‌اش رشد بهتر، استحکام استخوان‌ها، شادابی و تمرکز بیشتره.',
    'Isotonic means a drink whose concentration matches the blood, so the body absorbs it very quickly and easily — about 10× faster than plain water. Its nutrients reach the bones and organs almost instantly: better growth, stronger bones, more energy and focus.'
  );
  const isotonicFoot = t(
    'نوشیدنی داینامین علاوه بر خاصیت ایزوتونیک، با گیاه استویا (سالم‌ترین شیرین‌کننده طبیعی دنیا) شیرین شده — یعنی بدون شکر و کم‌کالری؛ پس هم خوشمزه‌ست، هم سالم، هم بدون نگرانی از قند و چاقی.',
    'Besides being isotonic, Dynamin is sweetened with stevia — the world\'s healthiest natural sweetener — sugar-free and low-calorie: delicious, healthy, and free of sugar or weight-gain worries.'
  );

  const compareTitle = t('مقایسه روش TC با روش‌های شیمیایی و هورمونی', 'TC Method vs. chemical & hormonal methods');
  const compareRows = [
    { icon: <IcSprout size={17} />, label: t('نوع رشد', 'Growth type'), good: t('فعال از درون، پایدار و طبیعی', 'Active from within — natural & lasting'), bad: t('تحمیل از بیرون، موقت', 'Imposed from outside — temporary') },
    { icon: <IcClock size={17} />, label: t('ماندگاری نتیجه', 'Durability'), good: t('ریشه‌ای و پایدار (حتی بعد از پایان دوره)', 'Root-level & lasting (even after the course)'), bad: t('موقت (بعد از قطع دوره متوقف می‌شه)', 'Temporary (stops after the course)') },
    { icon: <IcUtensils size={17} />, label: t('طعم', 'Taste'), good: t('خوشمزه و دلچسب', 'Delicious and enjoyable'), bad: t('بدطعم و تلخ', 'Bad-tasting and bitter') },
    { icon: <IcHeart size={17} />, label: t('عوارض', 'Side effects'), good: t('بدون عوارض جانبی', 'No side effects'), bad: t('گوارشی، وابستگی، عصبانیت', 'Digestive issues, dependency, irritability') },
    { icon: <IcSmile size={17} />, label: t('احساس کودک', 'Child\'s mood'), good: t('آرامش، خواب راحت، خلق‌وخوی خوب', 'Calm, restful sleep, good mood'), bad: t('کج‌خلقی، بی‌قراری، خستگی', 'Grumpiness, restlessness, fatigue') },
    { icon: <IcLeaf size={17} />, label: t('نوع ترکیب', 'Composition'), good: t('گیاهی و ارگانیک', 'Plant-based & organic'), bad: t('شیمیایی', 'Chemical') },
  ];

  const faqTitle = t('اگه بچه‌ام نخورد چی؟', 'What if my child won\'t eat it?');
  const faqBody = t(
    'خیالت راحت باشه! ما طعم همه مکمل‌ها رو قبل از ارسال با تو هماهنگ می‌کنیم تا دقیقاً مطابق ذائقه فرزندت باشه — یعنی حتی بچه‌های بدغذا هم با میل و رغبت می‌خورن. اگه بازم مشکلی پیش اومد، ما تو طول دوره همراهتیم و طریقه مصرف رو تغییر می‌دیم تا فرزندت راحت‌تر بتونه استفاده کنه.',
    'Don\'t worry! We agree on the flavor of every supplement with you before shipping so it matches your child\'s taste — even picky eaters take them willingly. And if an issue ever comes up, we stay with you through the course and adjust how it\'s taken until it\'s comfortable.'
  );

  const notesTitle = t('چند نکته مهم', 'A few important notes');
  const notes = [
    t('همه محصولات ما کاملاً غذایی و ارگانیک هستن — نه دارو، نه هورمون.', 'All our products are fully food-grade and organic — no drugs, no hormones.'),
    t('تک به تک محصولات دارای مجوز سیب سلامت، پروانه بهداشت و تأییدیه سازمان غذا و دارو هستن.', 'Each product individually holds the Health Apple license, hygiene permit and Food & Drug Administration approval.'),
    t(`مکمل‌ها انحصاری ${brand} هستن؛ تو فروشگاه‌ها ممکنه مشابهشون رو ببینی، ولی اصالت، سلامت، کیفیت و تاریخ انقضاشون تضمین‌شده نیست.`, `Supplements are exclusive to ${brand}. Lookalikes in stores are not guaranteed for authenticity, safety, quality or expiry.`),
  ];

  /* پیوندهای اقدام (داخلی + بیرونی) */
  const actionLinks = (
    <>
      <Link className="zktc-link" to="/courses">{t('صفحه دوره‌ها', 'the courses page')}</Link>{t('، ', ', ')}
      <Link className="zktc-link" to="/form">{t('فرم مشاوره', 'the consultation form')}</Link>{t('، ', ', ')}
      <a className="zktc-link" href={wa} {...ext}>{t('واتساپ', 'WhatsApp')}</a>{t('، ', ', ')}
      <a className="zktc-link" href={rubika} {...ext}>{t('روبیکا', 'Rubika')}</a>
      {instagram && <>{t(' یا ', ' or ')}<a className="zktc-link" href={instagram} {...ext}>{t('اینستاگرام', 'Instagram')}</a></>}
      {t(` ${brand} اقدام کن.`, ` of ${brand}.`)}
    </>
  );

  return (
    <section className="zktc" aria-label={t('روش TC', 'TC Method')} style={{ margin: '28px 0', fontFamily: 'var(--zk-font)' }}>
      <style>{`
        .zktc{--zktc-card:${T.card};--zktc-brd:${T.brd};--zktc-txt:${T.txt};--zktc-mut:${T.mut};--zktc-ttl:${T.ttl};
          --zktc-acc:${T.acc};--zktc-soft:${T.soft};--zktc-ok:${T.ok || '#047857'};--zktc-err:${T.err || '#B91C1C'};
          --zktc-shadow:${T.shadowLight || '0 4px 15px rgba(0,0,0,.06)'};--zktc-shadowH:${T.shadowMedium || '0 8px 24px rgba(0,0,0,.10)'};
          --zktc-radius:${typeof T.cardRadius === 'number' ? T.cardRadius + 'px' : '18px'};}
        .zktc h2,.zktc h3{margin:0}
        .zktc-head{display:flex;align-items:center;gap:11px;margin:0 0 12px}
        .zktc-head .zktc-ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;
          background:var(--zktc-soft);color:var(--zktc-ttl);border:1px solid var(--zktc-brd)}
        .zktc-head h2{font-size:clamp(19px,4.6vw,24px);font-weight:900;color:var(--zktc-ttl);line-height:1.5;letter-spacing:-.01em}
        .zktc p{margin:0;color:var(--zktc-mut);line-height:2.05;font-size:14px}
        .zktc .zktc-lead{margin-bottom:16px}
        .zktc-sub{display:flex;align-items:center;gap:9px;margin:26px 0 13px}
        .zktc-sub h3{font-size:16.5px;font-weight:900;color:var(--zktc-ttl)}
        .zktc-sub .zktc-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;
          background:var(--zktc-soft);color:var(--zktc-ttl);border:1px solid var(--zktc-brd)}
        .zktc-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:13px}
        .zktc-pillar{background:var(--zktc-card);border:1px solid var(--zktc-brd);border-radius:var(--zktc-radius);
          padding:18px 16px;box-shadow:var(--zktc-shadow)}
        .zktc-pillar-top{display:flex;align-items:center;gap:10px;margin-bottom:11px}
        .zktc-pillar-ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;
          background:var(--zktc-soft);color:var(--zktc-acc);border:1px solid var(--zktc-brd)}
        .zktc-pillar-num{font-size:11px;font-weight:900;color:var(--zktc-acc);background:var(--zktc-soft);
          border:1px solid var(--zktc-brd);border-radius:8px;min-width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center}
        .zktc-pillar h4{margin:0;font-size:14.5px;font-weight:900;color:var(--zktc-ttl);line-height:1.5}
        .zktc-callout{display:flex;gap:10px;align-items:flex-start;border-radius:13px;padding:11px 12px;margin-top:11px;font-size:12.5px;line-height:1.95}
        .zktc-callout--warn{background:color-mix(in srgb,var(--zktc-err) 7%,transparent);border:1px solid color-mix(in srgb,var(--zktc-err) 26%,transparent);color:var(--zktc-txt)}
        .zktc-callout--warn svg{color:var(--zktc-err)}
        .zktc-callout--ok{background:color-mix(in srgb,var(--zktc-ok) 8%,transparent);border:1px solid color-mix(in srgb,var(--zktc-ok) 28%,transparent);color:var(--zktc-txt)}
        .zktc-callout--ok svg{color:var(--zktc-ok)}
        .zktc-callout--brand{background:var(--zktc-soft);border:1px solid var(--zktc-brd);color:var(--zktc-txt)}
        .zktc-callout--brand svg{color:var(--zktc-acc)}
        .zktc-callout svg{margin-top:2px}
        .zktc-foot{font-size:12.5px;margin-top:11px;color:var(--zktc-mut);line-height:1.95}
        .zktc-products{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
        .zktc-prod{background:var(--zktc-card);border:1px solid var(--zktc-brd);border-radius:var(--zktc-radius);
          padding:15px;box-shadow:var(--zktc-shadow);transition:transform .2s ease,box-shadow .2s ease}
        .zktc-prod:hover{transform:translateY(-3px);box-shadow:var(--zktc-shadowH)}
        .zktc-prod-ic{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;
          background:var(--zktc-soft);color:var(--zktc-acc);border:1px solid var(--zktc-brd);margin-bottom:10px}
        .zktc-prod h4{margin:0 0 6px;font-size:13.5px;font-weight:900;color:var(--zktc-ttl)}
        .zktc-prod p{font-size:12px;line-height:1.9;color:var(--zktc-mut)}
        .zktc-note-inline{display:flex;gap:9px;align-items:flex-start;margin-top:13px;font-size:12.5px;line-height:1.95;color:var(--zktc-mut)}
        .zktc-note-inline svg{color:var(--zktc-acc);margin-top:3px}
        .zktc-isotonic{background:var(--zktc-card);border:1px solid var(--zktc-brd);border-radius:var(--zktc-radius);
          padding:18px 16px;box-shadow:var(--zktc-shadow)}
        .zktc-isotonic .zktc-sub{margin:0 0 10px}
        .zktc-cmp{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:13px}
        .zktc-cmp-card{border-radius:var(--zktc-radius);padding:16px 15px;transition:transform .2s ease,box-shadow .2s ease}
        .zktc-cmp-card:hover{transform:translateY(-4px)}
        .zktc-cmp-good{background:color-mix(in srgb,var(--zktc-ok) 8%,var(--zktc-card));
          border:1px solid color-mix(in srgb,var(--zktc-ok) 32%,var(--zktc-brd));box-shadow:var(--zktc-shadow)}
        .zktc-cmp-good:hover{box-shadow:0 14px 34px -18px color-mix(in srgb,var(--zktc-ok) 55%,transparent)}
        .zktc-cmp-bad{background:color-mix(in srgb,var(--zktc-err) 6%,var(--zktc-card));
          border:1px solid color-mix(in srgb,var(--zktc-err) 26%,var(--zktc-brd));box-shadow:var(--zktc-shadow)}
        .zktc-cmp-bad:hover{box-shadow:0 14px 34px -18px color-mix(in srgb,var(--zktc-err) 45%,transparent)}
        .zktc-cmp-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
        .zktc-cmp-head .zktc-ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;border:1px solid}
        .zktc-cmp-good .zktc-cmp-head .zktc-ic{background:color-mix(in srgb,var(--zktc-ok) 16%,transparent);border-color:color-mix(in srgb,var(--zktc-ok) 34%,transparent);color:var(--zktc-ok)}
        .zktc-cmp-bad .zktc-cmp-head .zktc-ic{background:color-mix(in srgb,var(--zktc-err) 14%,transparent);border-color:color-mix(in srgb,var(--zktc-err) 30%,transparent);color:var(--zktc-err)}
        .zktc-cmp-head h4{margin:0;font-size:14px;font-weight:900;color:var(--zktc-ttl);line-height:1.5}
        .zktc-cmp-row{display:flex;gap:10px;align-items:flex-start;padding:11px 2px;min-height:48px;
          border-top:1px dashed color-mix(in srgb,var(--zktc-brd) 80%,transparent)}
        .zktc-cmp-row:first-of-type{border-top:0}
        .zktc-cmp-row .zktc-ic{width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .zktc-cmp-good .zktc-cmp-row .zktc-ic{background:color-mix(in srgb,var(--zktc-ok) 13%,transparent);color:var(--zktc-ok)}
        .zktc-cmp-bad .zktc-cmp-row .zktc-ic{background:color-mix(in srgb,var(--zktc-err) 11%,transparent);color:var(--zktc-err)}
        .zktc-cmp-row .zktc-cmp-val{min-width:0}
        .zktc-cmp-row .zktc-cmp-lbl{font-size:10.5px;font-weight:800;color:var(--zktc-mut);display:block;margin-bottom:1px}
        .zktc-cmp-row .zktc-cmp-txt{font-size:12.5px;font-weight:800;color:var(--zktc-txt);line-height:1.7}
        .zktc-faq{display:flex;gap:12px;align-items:flex-start;background:var(--zktc-card);border:1px solid var(--zktc-brd);
          border-radius:var(--zktc-radius);padding:16px;box-shadow:var(--zktc-shadow)}
        .zktc-faq .zktc-ic{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;
          background:var(--zktc-soft);color:var(--zktc-acc);border:1px solid var(--zktc-brd)}
        .zktc-faq h4{margin:0 0 6px;font-size:14.5px;font-weight:900;color:var(--zktc-ttl)}
        .zktc-notes{background:var(--zktc-card);border:1px solid var(--zktc-brd);border-radius:var(--zktc-radius);padding:16px;box-shadow:var(--zktc-shadow)}
        .zktc-notes ul{margin:0;padding:0;list-style:none}
        .zktc-notes li{display:flex;gap:10px;align-items:flex-start;padding:9px 0;font-size:13px;line-height:1.95;color:var(--zktc-mut)}
        .zktc-notes li+li{border-top:1px dashed color-mix(in srgb,var(--zktc-brd) 80%,transparent)}
        .zktc-notes li svg{color:var(--zktc-ok);margin-top:5px;flex-shrink:0}
        .zktc-link{color:var(--zktc-acc);font-weight:800;text-decoration:underline;text-decoration-thickness:1px;
          text-decoration-color:color-mix(in srgb,var(--zktc-acc) 40%,transparent);text-underline-offset:3px;
          transition:color .15s ease,text-decoration-color .15s ease}
        .zktc-link:hover{color:var(--zktc-ttl);text-decoration-color:var(--zktc-acc)}
        @media(max-width:560px){
          .zktc-cmp{grid-template-columns:1fr}
          .zktc-pillars{grid-template-columns:1fr}
        }
      `}</style>

      {/* ── معرفی ── */}
      <div className="zktc-head">
        <span className="zktc-ic"><IcTarget size={24} /></span>
        <h2>{heading}</h2>
      </div>
      <p className="zktc-lead">{intro}</p>

      {/* ── سه ستون ── */}
      <div className="zktc-sub">
        <span className="zktc-ic"><IcLayers size={20} /></span>
        <h3>{pillarsTitle}</h3>
      </div>
      <div className="zktc-pillars">
        {pillars.map((p) => (
          <div className="zktc-pillar" key={p.num}>
            <div className="zktc-pillar-top">
              <span className="zktc-pillar-ic">{p.icon}</span>
              <h4>{p.title}</h4>
              <span className="zktc-pillar-num">{p.num}</span>
            </div>
            <p>{p.body}</p>
            {p.callout && (
              <div className={`zktc-callout ${p.num === '۱' ? 'zktc-callout--warn' : p.num === '۲' ? 'zktc-callout--ok' : 'zktc-callout--brand'}`}>
                {p.num === '۱' ? <IcWarn size={17} /> : p.num === '۲' ? <IcShield size={17} /> : <IcPackage size={17} />}
                <span>{p.callout}</span>
              </div>
            )}
            {p.foot && <div className="zktc-foot">{p.foot}</div>}
          </div>
        ))}
      </div>

      {/* ── محصولات ── */}
      <div className="zktc-sub">
        <span className="zktc-ic"><IcGummy size={20} /></span>
        <h3>{productsTitle}</h3>
      </div>
      <p className="zktc-lead">{productsLead}</p>
      <div className="zktc-products">
        {products.map((p) => (
          <div className="zktc-prod" key={p.title}>
            <div className="zktc-prod-ic">{p.icon}</div>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
      <div className="zktc-note-inline">
        <IcCheck size={15} />
        <span>{productsNote}</span>
      </div>

      {/* ── ایزوتونیک ── */}
      <div className="zktc-isotonic" style={{ marginTop: 24 }}>
        <div className="zktc-sub">
          <span className="zktc-ic"><IcDrop size={20} /></span>
          <h3>{isotonicTitle}</h3>
        </div>
        <p>{isotonicBody}</p>
        <p style={{ marginTop: 10 }}>{isotonicFoot}</p>
      </div>

      {/* ── مقایسه ── */}
      <div className="zktc-sub">
        <span className="zktc-ic"><IcChart size={20} /></span>
        <h3>{compareTitle}</h3>
      </div>
      <div className="zktc-cmp">
        <div className="zktc-cmp-card zktc-cmp-good">
          <div className="zktc-cmp-head">
            <span className="zktc-ic"><IcSprout size={21} /></span>
            <h4>{t(`روش TC (${brand})`, `TC Method (${brand})`)}</h4>
          </div>
          {compareRows.map((r) => (
            <div className="zktc-cmp-row" key={r.label}>
              <span className="zktc-ic">{r.icon}</span>
              <div className="zktc-cmp-val">
                <span className="zktc-cmp-lbl">{r.label}</span>
                <span className="zktc-cmp-txt">{r.good}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="zktc-cmp-card zktc-cmp-bad">
          <div className="zktc-cmp-head">
            <span className="zktc-ic"><IcFlask size={21} /></span>
            <h4>{t('روش‌های شیمیایی و هورمونی', 'Chemical & hormonal methods')}</h4>
          </div>
          {compareRows.map((r) => (
            <div className="zktc-cmp-row" key={r.label}>
              <span className="zktc-ic">{r.icon}</span>
              <div className="zktc-cmp-val">
                <span className="zktc-cmp-lbl">{r.label}</span>
                <span className="zktc-cmp-txt">{r.bad}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── سؤال متداول ── */}
      <div className="zktc-faq" style={{ marginTop: 22 }}>
        <span className="zktc-ic"><IcHelp size={22} /></span>
        <div>
          <h4>{faqTitle}</h4>
          <p>{faqBody}</p>
        </div>
      </div>

      {/* ── نکات مهم ── */}
      <div className="zktc-notes" style={{ marginTop: 22 }}>
        <div className="zktc-sub" style={{ margin: '0 0 4px' }}>
          <span className="zktc-ic"><IcWarn size={19} /></span>
          <h3>{notesTitle}</h3>
        </div>
        <ul>
          {notes.map((n, i) => (
            <li key={i}><IcCheck size={15} /><span>{n}</span></li>
          ))}
          <li>
            <IcCheck size={15} />
            <span>
              {t('برای ادامه روند درمان یا شارژ دوره، همیشه از ', 'To continue treatment or renew your course, always order through ')}
              {actionLinks}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
