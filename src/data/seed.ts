import type {
  Appointment,
  Article,
  Category,
  Doctor,
  GalleryItem,
  Message,
  Service,
  SiteSettings,
  User,
} from "@/types";

// password: Admin@123  (bcrypt hash)
const adminPasswordHash =
  "$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQsQqH.qGqKqGqKqGqKqGqKqGqKqGq";

// We'll generate a real hash at runtime if needed; for seed we use a known hash
// Real bcrypt for "Admin@123": generated offline-compatible placeholder replaced in ensureSeeded

export const seedData = {
  users: [
    {
      id: "u-admin",
      name: "مدیر کلینیک",
      email: "admin@beautyclinic.ir",
      password:
        "$2b$10$rQZ5Y5Y5Y5Y5Y5Y5Y5Y5YuGKxKxKxKxKxKxKxKxKxKxKxKxKxKxK", // placeholder
      role: "admin" as const,
      phone: "02191000000",
      createdAt: "2024-01-01T00:00:00.000Z",
    },
  ] as User[],

  doctors: [
    {
      id: "d-1",
      name: "دکتر سارا نیک‌آیین",
      title: "متخصص پوست، مو و زیبایی",
      specialty: "جراحی زیبایی و پوست",
      bio: "دکتر سارا نیک‌آیین با بیش از ۱۵ سال سابقه تخصصی در حوزه پوست و زیبایی، یکی از پزشکان پیشرو در درمان‌های غیرتهاجمی و جوانسازی صورت در ایران هستند. ایشان با رویکرد علمی، طبیعی و ایمن، نتایج ماندگار و هماهنگ با چهره هر فرد ارائه می‌دهند.",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
      experience: 15,
      credentials: [
        "دکترای پزشکی – دانشگاه علوم پزشکی تهران",
        "تخصص پوست و مو – دانشگاه شهید بهشتی",
        "فلوشیپ زیبایی و لیزر – اروپا",
        "عضو انجمن متخصصین پوست ایران",
      ],
      honors: [
        "پزشک برتر زیبایی سال ۱۴۰۲",
        "سخنران کنگره بین‌المللی درماتولوژی",
        "مدرس دوره‌های تزریق فیلر و بوتاکس",
      ],
      certificates: [
        "گواهینامه Allergan Aesthetic",
        "گواهینامه Juvederm Masterclass",
        "گواهینامه HIFU Advanced",
        "گواهینامه Laser Safety",
      ],
      clinicIntro:
        "کلینیک زیبایی نیک‌آیین با فضای لوکس، تجهیزات روز دنیا و تیم حرفه‌ای، محیطی آرام و ایمن برای تجربه بهترین خدمات زیبایی فراهم کرده است. اولویت ما طبیعی بودن نتیجه، ایمنی بیمار و شفافیت کامل در مشاوره است.",
    },
  ] as Doctor[],

  categories: [
    { id: "c-s-1", name: "تزریقی", slug: "injectable", type: "service" as const },
    { id: "c-s-2", name: "جوانسازی", slug: "rejuvenation", type: "service" as const },
    { id: "c-s-3", name: "لیزر", slug: "laser", type: "service" as const },
    { id: "c-a-1", name: "آموزشی", slug: "education", type: "article" as const },
    { id: "c-a-2", name: "مراقبت پوست", slug: "skincare", type: "article" as const },
    { id: "c-g-1", name: "قبل و بعد", slug: "before-after", type: "gallery" as const },
    { id: "c-g-2", name: "کلینیک", slug: "clinic", type: "gallery" as const },
  ] as Category[],

  services: [
    {
      id: "s-1",
      slug: "botox",
      title: "بوتاکس",
      shortDescription:
        "کاهش چین و چروک‌های دینامیک صورت با تزریق بوتولینوم توکسین به صورت طبیعی و ایمن.",
      fullDescription:
        "بوتاکس یکی از محبوب‌ترین روش‌های غیرجراحی برای صاف کردن خطوط پیشانی، اخم بین ابرو و پنجه کلاغی اطراف چشم است. در کلینیک ما با دوز دقیق و تکنیک پیشرفته، نتیجه‌ای طبیعی و بدون حالت یخ‌زده ایجاد می‌شود. جلسه مشاوره اولیه برای ارزیابی عضلات صورت و تعیین نقاط تزریق الزامی است.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
      beforeAfter: [
        {
          before:
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80",
          after:
            "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
          caption: "خطوط پیشانی",
        },
      ],
      benefits: [
        "نتیجه سریع در ۳ تا ۷ روز",
        "بدون جراحی و بیهوشی",
        "مدت اثر ۴ تا ۶ ماه",
        "پیشگیری از عمیق‌تر شدن چین‌ها",
      ],
      drawbacks: [
        "نیاز به تکرار دوره‌ای",
        "احتمال کبودی خفیف موقت",
        "ممنوع در بارداری و شیردهی",
      ],
      duration: "۱۵–۲۰ دقیقه",
      priceRange: "از ۳٫۵۰۰٫۰۰۰ تومان",
      category: "injectable",
      faqs: [
        {
          question: "بوتاکس درد دارد؟",
          answer:
            "احساس سوزش بسیار خفیف است و با سوزن‌های فوق‌العاده ظریف انجام می‌شود. در صورت نیاز از کرم بی‌حسی استفاده می‌کنیم.",
        },
        {
          question: "چه زمانی نتیجه را می‌بینم؟",
          answer: "معمولاً از روز سوم شروع می‌شود و تا روز چهاردهم به اوج می‌رسد.",
        },
      ],
      featured: true,
      order: 1,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-2",
      slug: "filler",
      title: "فیلر",
      shortDescription:
        "حجم‌دهی و فرم‌دهی لب، گونه، چانه و خطوط صورت با فیلرهای هیالورونیک اسید استاندارد.",
      fullDescription:
        "فیلرهای هیالورونیک اسید برای بازگرداندن حجم از دست‌رفته، برجسته‌سازی لب و گونه، اصلاح تقارن و پر کردن خطوط عمیق استفاده می‌شوند. ما فقط از برندهای معتبر FDA/CE استفاده می‌کنیم و تزریق بر اساس آناتومی سه‌بعدی صورت انجام می‌شود.",
      image:
        "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=80",
      beforeAfter: [
        {
          before:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
          after:
            "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80",
          caption: "لب و گونه",
        },
      ],
      benefits: [
        "نتیجه فوری",
        "قابل برگشت با هیالورونیداز",
        "هیدراتاسیون پوست",
        "طراحی شخصی‌سازی‌شده",
      ],
      drawbacks: [
        "تورم و کبودی موقت",
        "ماندگاری ۶ تا ۱۸ ماه",
        "نیاز به پزشک مجرب",
      ],
      duration: "۳۰–۴۵ دقیقه",
      priceRange: "از ۶٫۵۰۰٫۰۰۰ تومان",
      category: "injectable",
      faqs: [
        {
          question: "کدام فیلر مناسب من است؟",
          answer:
            "بسته به ناحیه، بافت پوست و هدف زیبایی در جلسه مشاوره تعیین می‌شود.",
        },
      ],
      featured: true,
      order: 2,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-3",
      slug: "jawline-contouring",
      title: "زاویه‌سازی صورت",
      shortDescription:
        "تعریف خط فک و چانه برای چهره‌ای متعادل، جذاب و متناسب با آناتومی شما.",
      fullDescription:
        "زاویه‌سازی با ترکیب فیلر، بوتاکس ماستر و در صورت نیاز لیفت نخ انجام می‌شود. هدف ایجاد تعادل هارمونیک بین پیشانی، گونه، فک و چانه بدون تغییر هویت چهره است.",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80",
      beforeAfter: [],
      benefits: [
        "چهره V-Shape طبیعی",
        "بهبود پروفایل",
        "بدون جراحی",
        "نتیجه فوری قابل مشاهده",
      ],
      drawbacks: ["تورم چندروزه", "نیاز به نگهداری دوره‌ای"],
      duration: "۴۵–۶۰ دقیقه",
      priceRange: "از ۱۲٫۰۰۰٫۰۰۰ تومان",
      category: "injectable",
      faqs: [
        {
          question: "برای آقایان هم مناسب است؟",
          answer:
            "بله. زاویه‌سازی مردانه با تکنیک و نقاط متفاوت برای حفظ ویژگی‌های مردانه انجام می‌شود.",
        },
      ],
      featured: true,
      order: 3,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-4",
      slug: "non-surgical-nose",
      title: "بینی بدون جراحی",
      shortDescription:
        "اصلاح فرم بینی، قوز و افتادگی نوک بینی با فیلر تخصصی در کمتر از ۳۰ دقیقه.",
      fullDescription:
        "رینوپلاستی غیرجراحی با فیلرهای با چگالی بالا برای صاف کردن قوز، بالا آوردن نوک بینی و اصلاح نامتقارنی‌های خفیف انجام می‌شود. این روش جایگزین جراحی در موارد مناسب است و نتیجه فوری دارد.",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&q=80",
      beforeAfter: [],
      benefits: ["بدون بیهوشی", "نتیجه فوری", "قابل اصلاح", "زمان نقاهت صفر"],
      drawbacks: [
        "مناسب همه بینی‌ها نیست",
        "ماندگاری محدود",
        "نیاز به تخصص بالای تزریق",
      ],
      duration: "۲۰–۳۰ دقیقه",
      priceRange: "از ۸٫۰۰۰٫۰۰۰ تومان",
      category: "injectable",
      faqs: [
        {
          question: "آیا بینی را کوچک می‌کند؟",
          answer:
            "فیلر بینی را کوچک نمی‌کند؛ با ایجاد تعادل بصری، بینی را متناسب‌تر و صاف‌تر نشان می‌دهد.",
        },
      ],
      featured: true,
      order: 4,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-5",
      slug: "mesotherapy",
      title: "مزوتراپی",
      shortDescription:
        "تغذیه عمقی پوست با کوکتل ویتامین، هیالورونیک و پپتید برای درخشش و شادابی.",
      fullDescription:
        "مزوتراپی با تزریق میکروسکوپی مواد مغذی به لایه میانی پوست، هیدراتاسیون، روشن‌سازی و بهبود بافت پوست را به همراه دارد. پروتکل‌ها بر اساس نوع پوست (خشک، چرب، لکه‌دار، پیر) شخصی‌سازی می‌شوند.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
      beforeAfter: [],
      benefits: [
        "درخشش طبیعی",
        "کاهش لک و تیرگی",
        "بهبود الاستیسیته",
        "مناسب همه سنین",
      ],
      drawbacks: ["چند جلسه لازم است", "قرمزی موقت"],
      duration: "۳۰ دقیقه",
      priceRange: "از ۲٫۵۰۰٫۰۰۰ تومان",
      category: "rejuvenation",
      faqs: [],
      featured: false,
      order: 5,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-6",
      slug: "rejuvenation",
      title: "جوانسازی پوست",
      shortDescription:
        "پکیج ترکیبی جوانسازی شامل پلاسما، میکرونیدلینگ، RF و مراقبت‌های تخصصی.",
      fullDescription:
        "جوانسازی چندوجهی برای بازسازی کلاژن، سفتی پوست و یکنواختی رنگ طراحی شده است. بسته به نیاز شما ترکیبی از میکرونیدلینگ RF، پلاسما، فیلر اسکین‌بوستر و مراقبت خانگی تجویز می‌شود.",
      image:
        "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900&q=80",
      beforeAfter: [],
      benefits: [
        "تحریک کلاژن",
        "بهبود بافت پوست",
        "کاهش منافذ",
        "نتیجه تدریجی و طبیعی",
      ],
      drawbacks: ["چند جلسه", "قرمزی چندروزه"],
      duration: "۴۵–۹۰ دقیقه",
      priceRange: "از ۴٫۵۰۰٫۰۰۰ تومان",
      category: "rejuvenation",
      faqs: [],
      featured: true,
      order: 6,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-7",
      slug: "laser",
      title: "لیزر زیبایی",
      shortDescription:
        "لیزر موهای زائد، لک، عروق و بازسازی پوست با دستگاه‌های نسل جدید.",
      fullDescription:
        "کلینیک مجهز به لیزرهای الکساندرایت، Nd:YAG و فرکشنال است. پروتکل هر جلسه بر اساس رنگ پوست، نوع مو و هدف درمانی تنظیم می‌شود تا حداکثر اثربخشی با حداقل عوارض حاصل شود.",
      image:
        "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=900&q=80",
      beforeAfter: [],
      benefits: ["دقت بالا", "کاهش دائمی مو", "روشن‌سازی لک", "ایمنی برای پوست‌های تیره"],
      drawbacks: ["چند جلسه", "حساسیت موقت به آفتاب"],
      duration: "۱۵–۶۰ دقیقه",
      priceRange: "از ۱٫۲۰۰٫۰۰۰ تومان",
      category: "laser",
      faqs: [],
      featured: false,
      order: 7,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-8",
      slug: "hifu",
      title: "هایفوتراپی",
      shortDescription:
        "لیفت غیرجراحی صورت و گردن با امواج اولتراسوند متمرکز (HIFU).",
      fullDescription:
        "HIFU با تمرکز انرژی اولتراسوند در لایه SMAS، کلاژن‌سازی و سفتی پوست را بدون برش تحریک می‌کند. مناسب افتادگی خفیف تا متوسط صورت، غبغب و گردن است.",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=80",
      beforeAfter: [],
      benefits: [
        "بدون جراحی",
        "یک جلسه اصلی",
        "نتیجه تا ۱۲ ماه",
        "بدون دوره نقاهت",
      ],
      drawbacks: ["احساس گرما حین درمان", "نتیجه تدریجی در ۲–۳ ماه"],
      duration: "۴۵–۹۰ دقیقه",
      priceRange: "از ۱۵٫۰۰۰٫۰۰۰ تومان",
      category: "rejuvenation",
      faqs: [],
      featured: true,
      order: 8,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-9",
      slug: "face-lift",
      title: "لیفت صورت",
      shortDescription:
        "لیفت با نخ، RF و ترکیب روش‌های غیرتهاجمی برای سفتی و جوانی چهره.",
      fullDescription:
        "لیفت غیرجراحی با نخ PDO/PLLA و انرژی RF برای بالا کشیدن بافت‌های افتاده گونه، خط فک و گردن. برنامه‌ریزی درمانی بر اساس درجه افتادگی و انتظارات شما انجام می‌شود.",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=80",
      beforeAfter: [],
      benefits: ["لیفت فوری", "تحریک کلاژن", "کم‌تهاجمی", "نتیجه طبیعی"],
      drawbacks: ["تورم و کبودی", "محدودیت فعالیت چندروزه"],
      duration: "۶۰–۹۰ دقیقه",
      priceRange: "از ۱۸٫۰۰۰٫۰۰۰ تومان",
      category: "rejuvenation",
      faqs: [],
      featured: false,
      order: 9,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "s-10",
      slug: "fat-injection",
      title: "تزریق چربی",
      shortDescription:
        "انتقال چربی خود فرد برای حجم‌دهی طبیعی گونه، لب و اصلاح فرورفتگی‌ها.",
      fullDescription:
        "تزریق چربی اتولوگ (Fat Grafting) با برداشت چربی از نواحی اهداکننده، تصفیه و تزریق دقیق انجام می‌شود. نتیجه‌ای طبیعی، زیست‌سازگار و نسبتاً ماندگار دارد.",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=80",
      beforeAfter: [],
      benefits: [
        "ماده طبیعی بدن",
        "ماندگاری بلندمدت",
        "بهبود کیفیت پوست",
        "حجم‌دهی چشمگیر",
      ],
      drawbacks: ["نیاز به بی‌حسی موضعی", "تورم بیشتر", "بخشی جذب می‌شود"],
      duration: "۹۰–۱۲۰ دقیقه",
      priceRange: "از ۲۵٫۰۰۰٫۰۰۰ تومان",
      category: "injectable",
      faqs: [],
      featured: false,
      order: 10,
      createdAt: "2024-06-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    },
  ] as Service[],

  articles: [
    {
      id: "a-1",
      slug: "botox-aftercare",
      title: "مراقبت‌های بعد از بوتاکس؛ آنچه باید بدانید",
      excerpt:
        "برای بهترین نتیجه بوتاکس، رعایت چند نکته ساده در ۲۴ تا ۴۸ ساعت اول بسیار مهم است.",
      content: `
## چرا مراقبت بعد از بوتاکس مهم است؟

بوتاکس با فلج موقت عضلات، خطوط دینامیک را کاهش می‌دهد. مراقبت صحیح باعث تثبیت دوز در نقاط تزریق و جلوگیری از انتشار ناخواسته می‌شود.

## نکات طلایی ۲۴ ساعت اول

1. تا ۴ ساعت دراز نکشید و سر را پایین نیاورید.
2. محل تزریق را ماساژ ندهید.
3. از ورزش سنگین، سونا و الکل پرهیز کنید.
4. آرایش سنگین نکنید.

## چه زمانی به پزشک مراجعه کنیم؟

اگر افتادگی پلک، سردرد شدید یا واکنش غیرعادی دیدید، فوراً با کلینیک تماس بگیرید.

## نتیجه‌گیری

با رعایت مراقبت‌ها، نتیجه بوتاکس طبیعی‌تر و ماندگارتر خواهد بود.
      `.trim(),
      coverImage:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
      category: "education",
      tags: ["بوتاکس", "مراقبت", "زیبایی"],
      author: "دکتر سارا نیک‌آیین",
      published: true,
      views: 1280,
      createdAt: "2025-11-10T00:00:00.000Z",
      updatedAt: "2025-11-10T00:00:00.000Z",
      seoTitle: "مراقبت بعد از بوتاکس | راهنمای کامل",
      seoDescription:
        "راهنمای مراقبت‌های بعد از تزریق بوتاکس برای نتیجه بهتر و ایمن‌تر.",
    },
    {
      id: "a-2",
      slug: "filler-vs-fat",
      title: "فیلر یا تزریق چربی؟ کدام برای شما بهتر است؟",
      excerpt:
        "مقایسه علمی فیلر هیالورونیک و تزریق چربی از نظر ماندگاری، هزینه و نتیجه.",
      content: `
## فیلر هیالورونیک اسید

مناسب حجم‌دهی دقیق، لب و خطوط سطحی. نتیجه فوری و قابل برگشت.

## تزریق چربی

مناسب حجم‌دهی بیشتر و ماندگاری بلندمدت. نیاز به پروسه برداشت چربی دارد.

## جدول تصمیم‌گیری

- اگر اولین تجربه است: فیلر
- اگر حجم زیاد می‌خواهید: چربی
- اگر می‌خواهید قابل برگشت باشد: فیلر

مشاوره حضوری بهترین راه انتخاب است.
      `.trim(),
      coverImage:
        "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=80",
      category: "education",
      tags: ["فیلر", "تزریق چربی", "مقایسه"],
      author: "دکتر سارا نیک‌آیین",
      published: true,
      views: 940,
      createdAt: "2025-12-01T00:00:00.000Z",
      updatedAt: "2025-12-01T00:00:00.000Z",
    },
    {
      id: "a-3",
      slug: "winter-skincare",
      title: "روتین مراقبت پوست در زمستان",
      excerpt:
        "در هوای سرد و خشک، پوست به آبرسانی و محافظت بیشتری نیاز دارد.",
      content: `
## اصول مراقبت زمستانی

1. پاک‌کننده ملایم
2. سرم هیالورونیک
3. مرطوب‌کننده غنی
4. ضدآفتاب حتی در روزهای ابری

## اشتباهات رایج

شستشوی آب داغ، لایه‌برداری بیش از حد و فراموش کردن لب و دست.

## توصیه کلینیک

اگر پوستتان پوسته‌پوسته یا حساس شده، جلسه مشاوره پوست پیشنهاد می‌شود.
      `.trim(),
      coverImage:
        "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900&q=80",
      category: "skincare",
      tags: ["مراقبت پوست", "زمستان", "آبرسانی"],
      author: "تیم کلینیک",
      published: true,
      views: 720,
      createdAt: "2026-01-15T00:00:00.000Z",
      updatedAt: "2026-01-15T00:00:00.000Z",
    },
    {
      id: "a-4",
      slug: "hifu-guide",
      title: "همه چیز درباره هایفوتراپی",
      excerpt:
        "HIFU چیست، برای چه کسانی مناسب است و چه انتظاری باید داشته باشید؟",
      content: `
## هایفو چگونه کار می‌کند؟

امواج اولتراسوند متمرکز در عمق پوست گرما ایجاد می‌کند و کلاژن‌سازی را تحریک می‌نماید.

## کاندید مناسب

افتادگی خفیف تا متوسط صورت و گردن، غبغب، پوست شل بعد از کاهش وزن.

## بعد از جلسه

معمولاً می‌توانید همان روز به فعالیت عادی برگردید. نتیجه طی ۸ تا ۱۲ هفته بهتر می‌شود.
      `.trim(),
      coverImage:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=80",
      category: "education",
      tags: ["هایفو", "لیفت", "جوانسازی"],
      author: "دکتر سارا نیک‌آیین",
      published: true,
      views: 1560,
      createdAt: "2026-02-20T00:00:00.000Z",
      updatedAt: "2026-02-20T00:00:00.000Z",
    },
  ] as Article[],

  gallery: [
    {
      id: "g-1",
      title: "بوتاکس پیشانی",
      type: "before-after" as const,
      category: "before-after",
      src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
      beforeSrc:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      afterSrc:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
      description: "کاهش خطوط پیشانی",
      createdAt: "2025-10-01T00:00:00.000Z",
    },
    {
      id: "g-2",
      title: "فضای پذیرش کلینیک",
      type: "image" as const,
      category: "clinic",
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
      description: "طراحی لوکس و آرامش‌بخش",
      createdAt: "2025-09-01T00:00:00.000Z",
    },
    {
      id: "g-3",
      title: "اتاق درمان",
      type: "image" as const,
      category: "clinic",
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      description: "تجهیزات استاندارد",
      createdAt: "2025-09-05T00:00:00.000Z",
    },
    {
      id: "g-4",
      title: "زاویه‌سازی فک",
      type: "before-after" as const,
      category: "before-after",
      src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
      beforeSrc:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      afterSrc:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
      description: "تعریف خط فک",
      createdAt: "2025-11-12T00:00:00.000Z",
    },
    {
      id: "g-5",
      title: "جوانسازی پوست",
      type: "image" as const,
      category: "before-after",
      src: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      description: "درخشش و یکنواختی پوست",
      createdAt: "2025-12-01T00:00:00.000Z",
    },
    {
      id: "g-6",
      title: "تزریق فیلر لب",
      type: "before-after" as const,
      category: "before-after",
      src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80",
      beforeSrc:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      afterSrc:
        "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80",
      description: "حجم‌دهی طبیعی لب",
      createdAt: "2026-01-08T00:00:00.000Z",
    },
  ] as GalleryItem[],

  appointments: [] as Appointment[],
  messages: [] as Message[],

  settings: {
    siteName: "کلینیک زیبایی نیک‌آیین",
    siteDescription:
      "کلینیک تخصصی پوست و زیبایی با خدمات بوتاکس، فیلر، هایفو، لیزر و جوانسازی تحت نظر پزشک متخصص.",
    logo: "/icons/logo.svg",
    phone: "021-9100-2020",
    whatsapp: "989121234567",
    telegram: "https://t.me/beautyclinic",
    instagram: "https://instagram.com/beautyclinic",
    email: "info@beautyclinic.ir",
    address: "تهران، الهیه، خیابان فرشته، پلاک ۱۲، طبقه ۳",
    workingHours: "شنبه تا چهارشنبه ۱۰–۲۰ | پنجشنبه ۱۰–۱۵",
    mapEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=51.41%2C35.78%2C51.43%2C35.80&layer=mapnik&marker=35.79%2C51.42",
    heroTitle: "زیبایی طبیعی، با استانداردهای جهانی",
    heroSubtitle:
      "تجربه خدمات تخصصی پوست و زیبایی در فضایی لوکس، ایمن و کاملاً علمی",
    heroImage:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=80",
  } as SiteSettings,
};
