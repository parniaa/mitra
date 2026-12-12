// Service and area pages, one entry per topic, each in English and Persian.
// Every claim here must stay true of Mitra's practice and within CRPO advertising
// rules: no testimonials, no promised outcomes, no "best"/"expert" superlatives.

export type Section = { h: string; p?: string[]; list?: string[]; link?: { label: string; href: string } };
export type TopicCopy = {
  title: string;       // <title>, under ~60 characters
  description: string; // meta description, under ~155 characters
  h1: string;
  nav: string;         // short label for menus and link lists
  intro: string[];
  sections: Section[];
};
export type Topic = { slug: string; kind: 'service' | 'area'; en: TopicCopy; fa: TopicCopy };

const WAYS_EN: Section = {
  h: 'How sessions work',
  list: [
    'Book a free consultation or get in touch with any questions.',
    'Sessions by secure video anywhere in Ontario. In-person availability is limited.',
    'Therapy in English or Persian (Farsi), whichever feels more natural to you.',
    'Many extended health plans cover services from a Registered Psychotherapist (Qualifying). Please check your own plan.',
  ],
};

const WAYS_FA: Section = {
  h: 'جلسات چگونه برگزار می‌شوند',
  list: [
    'برای شروع، یک مشاوره رایگان رزرو کنید یا پرسش‌هایتان را مطرح کنید.',
    'جلسات ویدیویی امن برای ساکنان سراسر انتاریو. امکان جلسه حضوری محدود است.',
    'درمان به زبان فارسی یا انگلیسی، هر کدام که برایتان راحت‌تر است.',
    'بسیاری از بیمه‌های تکمیلی (extended health) هزینه روان‌درمانگر ثبت‌شده (Qualifying) را پوشش می‌دهند. لطفاً پوشش بیمه خود را بررسی کنید.',
  ],
};

type LocationCopy = {
  city: string;
  description: string;
  focus: string;
  resource: string;
  resourceLabel: string;
};

const yorkRegionLocations = [
  {
    slug: 'newmarket',
    resourceUrl: 'https://www.newmarketpl.ca/community/newcomers',
    en: {
      city: 'Newmarket',
      description: 'Online psychotherapy for Newmarket residents in Farsi or English. Support for anxiety, life changes, and immigration stress.',
      focus: 'If you’re adjusting to life in Newmarket after a move, therapy can give you space to talk about what you miss, the pressure to settle in quickly, or changes in your sense of identity.',
      resource: 'Newmarket Public Library lists settlement and language-learning services if you’re looking for practical support as you settle in.',
      resourceLabel: 'Newmarket Public Library newcomer resources',
    },
    fa: {
      city: 'نیومارکت',
      description: 'روان‌درمانی آنلاین به فارسی یا انگلیسی برای ساکنان نیومارکت، با تمرکز بر اضطراب، تغییرات زندگی و فشارهای مهاجرت.',
      focus: 'اگر تازه به نیومارکت آمده‌اید، در جلسات می‌توانید درباره دلتنگی، فشار برای جا افتادن در محیط جدید یا تغییر حس هویتتان صحبت کنید.',
      resource: 'کتابخانه عمومی نیومارکت فهرستی از خدمات اسکان و یادگیری زبان برای تازه‌واردان دارد.',
      resourceLabel: 'منابع تازه‌واردان در کتابخانه عمومی نیومارکت',
    },
  },
  {
    slug: 'richmond-hill',
    resourceUrl: 'https://www.rhpl.ca/browse-the-library/resources-for/newcomers-to-canada',
    en: {
      city: 'Richmond Hill',
      description: 'Online psychotherapy for Richmond Hill residents. Speak Farsi, English, or both for support with relationships, anxiety, and life transitions.',
      focus: 'It may feel easier to speak about family expectations, boundaries, or grief in Persian. You can speak Farsi for the full session or switch to English when a phrase fits better.',
      resource: 'Richmond Hill Public Library offers information about language resources and local settlement programs for people new to Canada.',
      resourceLabel: 'Richmond Hill Public Library resources for newcomers',
    },
    fa: {
      city: 'ریچموندهیل',
      description: 'روان‌درمانی آنلاین به فارسی، انگلیسی یا هر دو برای ساکنان ریچموندهیل، برای مسائل رابطه، اضطراب و تغییرات زندگی.',
      focus: 'گاهی حرف زدن درباره انتظارهای خانواده، حد و مرزها یا سوگ به فارسی راحت‌تر است. می‌توانید تمام جلسه را به فارسی صحبت کنید و هر جا بیان منظورتان به انگلیسی راحت‌تر است، زبان را عوض کنید.',
      resource: 'کتابخانه عمومی ریچموندهیل اطلاعاتی درباره منابع یادگیری زبان و برنامه‌های محلی اسکان تازه‌واردان دارد.',
      resourceLabel: 'منابع تازه‌واردان در کتابخانه عمومی ریچموندهیل',
    },
  },
  {
    slug: 'aurora',
    resourceUrl: 'https://aurorapl.ca/teens/',
    en: {
      city: 'Aurora',
      description: 'Online psychotherapy for Aurora residents in Farsi or English, including support for teens and families navigating school and life changes.',
      focus: 'For teens and families in Aurora, sessions can make room to talk through school pressure, communication at home, or changes in routines. During a consultation, parents and teens can ask how appointments would work for them.',
      resource: 'Aurora Public Library lists local programs and activities for teens.',
      resourceLabel: 'Aurora Public Library teen programs',
    },
    fa: {
      city: 'آرورا',
      description: 'روان‌درمانی آنلاین به فارسی یا انگلیسی برای ساکنان آرورا، از جمله حمایت از نوجوانان و خانواده‌ها در تغییرات مدرسه و زندگی.',
      focus: 'نوجوانان و خانواده‌های ساکن آرورا می‌توانند در جلسات درباره فشار مدرسه، گفت‌وگو در خانه یا تغییر برنامه‌های روزمره صحبت کنند. والدین و نوجوانان می‌توانند در مشاوره اولیه درباره شیوه جلسات پرسش‌هایشان را مطرح کنند.',
      resource: 'کتابخانه عمومی آرورا برنامه‌ها و فعالیت‌های محلی ویژه نوجوانان را معرفی می‌کند.',
      resourceLabel: 'برنامه‌های نوجوانان در کتابخانه عمومی آرورا',
    },
  },
  {
    slug: 'markham',
    resourceUrl: 'https://markhampubliclibrary.ca/job-seekers/',
    en: {
      city: 'Markham',
      description: 'Online psychotherapy for Markham residents in Farsi or English. Discuss work stress, anxiety, and relationship concerns with Mitra Behboudi.',
      focus: 'A change at work or a job search can affect routines and relationships at home. If you live in Markham, you can discuss those changes, work stress, or questions about identity by secure video in Farsi or English.',
      resource: 'Markham Public Library offers a guide to job-search resources and employment support.',
      resourceLabel: 'Markham Public Library resources for job seekers',
    },
    fa: {
      city: 'مارکهام',
      description: 'روان‌درمانی آنلاین به فارسی یا انگلیسی برای ساکنان مارکهام، برای فشار کاری، اضطراب و مسائل رابطه با میترا بهبودی.',
      focus: 'تغییر شغل یا جست‌وجوی کار می‌تواند بر روال زندگی و روابط در خانه اثر بگذارد. اگر ساکن مارکهام هستید، می‌توانید در جلسات ویدیویی امن به فارسی یا انگلیسی درباره این تغییرها، فشار کاری یا پرسش‌های هویتی صحبت کنید.',
      resource: 'کتابخانه عمومی مارکهام راهنمایی برای یافتن منابع کاریابی و خدمات پشتیبانی شغلی دارد.',
      resourceLabel: 'منابع کاریابی کتابخانه عمومی مارکهام',
    },
  },
] satisfies { slug: string; resourceUrl: string; en: LocationCopy; fa: LocationCopy }[];

const yorkRegionTopics = yorkRegionLocations.map(({ slug, resourceUrl, en, fa }): Topic => ({
  slug,
  kind: 'area',
  en: {
    title: `Online Therapy in ${en.city} | English & Farsi`,
    description: en.description,
    h1: `Online Psychotherapy for ${en.city} Residents`,
    nav: en.city,
    intro: [
      `I’m Mitra Behboudi, a Registered Psychotherapist (Qualifying) based in North York. I offer secure video therapy to adults, teens, couples and families in ${en.city}. Sessions can be in English, Persian (Farsi), or both.`,
      en.focus,
    ],
    sections: [
      {
        h: 'What we can work on',
        p: ['I offer individual, couples and family therapy for concerns such as anxiety, low mood, relationship difficulties and life transitions.'],
      },
      {
        h: 'Booking and insurance',
        p: ['Start with a free 15-minute video consultation. You can ask about the session fee, length and receipts. If you plan to use insurance, check whether your plan covers a Registered Psychotherapist (Qualifying). For limited in-person appointments in Toronto, contact me about the location and availability.'],
      },
      { h: 'Local resource', p: [en.resource], link: { label: en.resourceLabel, href: resourceUrl } },
    ],
  },
  fa: {
    title: `روان‌درمانی آنلاین به فارسی در ${fa.city}`,
    description: fa.description,
    h1: `روان‌درمانی آنلاین برای ساکنان ${fa.city}`,
    nav: fa.city,
    intro: [
      `من میترا بهبودی هستم، روان‌درمانگر ثبت‌شده (Qualifying) در نورث یورک. برای بزرگسالان، نوجوانان، زوج‌ها و خانواده‌های ساکن ${fa.city} جلسات ویدیویی امن به فارسی، انگلیسی یا ترکیبی از هر دو زبان برگزار می‌کنم.`,
      fa.focus,
    ],
    sections: [
      {
        h: 'در جلسات به چه موضوع‌هایی می‌پردازیم؟',
        p: ['درمان فردی، زوج‌درمانی و خانواده‌درمانی ارائه می‌دهم. می‌توانیم درباره اضطراب، افت خلق، دشواری‌های رابطه یا تغییرات زندگی صحبت کنیم.'],
      },
      {
        h: 'رزرو و پوشش بیمه',
        p: ['می‌توانید با یک مشاوره ویدیویی رایگان ۱۵ دقیقه‌ای شروع کنید و درباره مدت و هزینه جلسات و رسید بپرسید. اگر بیمه دارید، بررسی کنید که خدمات روان‌درمانگر ثبت‌شده در رده Qualifying را پوشش می‌دهد یا نه. برای اطلاع از مکان و زمان جلسات حضوری محدود در تورنتو تماس بگیرید.'],
      },
      { h: 'منبع محلی', p: [fa.resource], link: { label: fa.resourceLabel, href: resourceUrl } },
    ],
  },
}));

export const topics: Topic[] = [
  {
    slug: 'anxiety-therapy',
    kind: 'service',
    en: {
      title: 'Anxiety Therapy in Toronto & Online in Ontario',
      description: 'Therapy for anxiety, worry and panic in English or Persian with Mitra Behboudi, Registered Psychotherapist (Qualifying). Virtual across Ontario.',
      h1: 'Therapy for Anxiety in Toronto and Across Ontario',
      nav: 'Anxiety',
      intro: [
        'Anxiety can show up as constant worry, a racing mind at night, tension in the body, panic, or avoiding situations that used to feel manageable. It often makes sense once we understand where it comes from, and it can change.',
        'I work with adults, youth and families who want to understand their anxiety and respond to it differently, in English or in Persian.',
      ],
      sections: [
        {
          h: 'What we might work on',
          list: [
            'Understanding what triggers your anxiety and what keeps it going',
            'Practical tools to calm the body and settle racing thoughts',
            'Worry about health, work, relationships or the future',
            'Panic and the fear of having another panic attack',
            'Anxiety linked to immigration, settling in, or being far from family',
          ],
        },
        {
          h: 'My approach',
          p: [
            'I draw on Cognitive Behavioural Therapy (CBT), Acceptance and Commitment Therapy (ACT), Dialectical Behaviour Therapy (DBT) skills, Internal Family Systems (IFS) and mindfulness. When it helps, I also use art-based and expressive work for feelings that are hard to put into words.',
            'We go at your pace. Together we decide what to focus on and check regularly whether therapy is helping.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'درمان اضطراب به زبان فارسی در تورنتو و انتاریو',
      description: 'روان‌درمانی اضطراب، نگرانی و حملات پانیک به زبان فارسی با میترا بهبودی، روان‌درمانگر ثبت‌شده در انتاریو. جلسات آنلاین در سراسر انتاریو.',
      h1: 'درمان اضطراب به زبان فارسی در تورنتو و انتاریو',
      nav: 'اضطراب',
      intro: [
        'اضطراب می‌تواند به شکل نگرانی مداوم، ذهن شلوغ در شب، تنش در بدن، حملات پانیک یا دوری از موقعیت‌هایی که قبلاً ساده بودند خودش را نشان دهد. وقتی ریشه آن را بهتر بشناسیم، معمولاً معنا پیدا می‌کند و قابل تغییر است.',
        'من با بزرگسالان، نوجوانان و خانواده‌هایی کار می‌کنم که می‌خواهند اضطراب خود را بهتر بفهمند و راه تازه‌ای برای برخورد با آن پیدا کنند؛ به زبان فارسی یا انگلیسی.',
      ],
      sections: [
        {
          h: 'روی چه چیزهایی کار می‌کنیم',
          list: [
            'شناختن عواملی که اضطراب را شروع می‌کنند و ادامه می‌دهند',
            'ابزارهای عملی برای آرام کردن بدن و ذهن',
            'نگرانی درباره سلامتی، کار، رابطه یا آینده',
            'حملات پانیک و ترس از تکرار آن',
            'اضطراب مربوط به مهاجرت، جاافتادن در کشور جدید یا دوری از خانواده',
          ],
        },
        {
          h: 'رویکرد من',
          p: [
            'از درمان شناختی‌رفتاری (CBT)، درمان مبتنی بر پذیرش و تعهد (ACT)، مهارت‌های رفتاردرمانی دیالکتیکی (DBT)، سیستم‌های خانواده درونی (IFS) و ذهن‌آگاهی استفاده می‌کنم. هر جا مفید باشد، از کار هنری و بیانگر هم برای احساساتی که در قالب کلمات نمی‌گنجند کمک می‌گیرم.',
            'با سرعت شما پیش می‌رویم. با هم تصمیم می‌گیریم روی چه چیزی تمرکز کنیم و مرتب بررسی می‌کنیم که درمان به شما کمک می‌کند یا نه.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'depression-therapy',
    kind: 'service',
    en: {
      title: 'Depression Therapy in Toronto & Online in Ontario',
      description: 'Support for low mood, depression, grief and loss in English or Persian with Mitra Behboudi, Registered Psychotherapist (Qualifying), Toronto.',
      h1: 'Therapy for Depression and Low Mood',
      nav: 'Depression',
      intro: [
        'Depression can feel like heaviness, numbness, exhaustion, or losing interest in things that used to matter. It can follow a loss or a big change, or arrive without a clear reason.',
        'Therapy offers a steady space to make sense of what you are carrying and to find small, realistic steps back toward energy and connection.',
      ],
      sections: [
        {
          h: 'What we might work on',
          list: [
            'Low mood, low motivation and withdrawing from others',
            'Grief and loss, including losses that come with migration',
            'Harsh self-criticism and low self-esteem',
            'Rebuilding routines, rest and meaningful activity',
            'Life transitions such as a new country, career change or becoming a parent',
          ],
        },
        {
          h: 'My approach',
          p: [
            'I combine CBT, ACT, IFS and mindfulness-based practices with a warm, strengths-based stance. Creative and art-based work can help when words feel out of reach.',
            'If you are in crisis or thinking about ending your life, please call or text 9-8-8 (Suicide Crisis Helpline, available 24/7 across Canada) or go to your nearest emergency department. Therapy is not an emergency service.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'درمان افسردگی به زبان فارسی در تورنتو و انتاریو',
      description: 'حمایت برای افسردگی، خلق پایین، سوگ و فقدان به زبان فارسی با میترا بهبودی، روان‌درمانگر ثبت‌شده در تورنتو. جلسات آنلاین در انتاریو.',
      h1: 'درمان افسردگی و خلق پایین به زبان فارسی',
      nav: 'افسردگی',
      intro: [
        'افسردگی ممکن است مثل سنگینی، بی‌حسی، خستگی یا از دست دادن علاقه به چیزهایی باشد که قبلاً برایتان مهم بودند. گاهی بعد از یک فقدان یا تغییر بزرگ می‌آید و گاهی بی‌دلیلِ روشن.',
        'روان‌درمانی فضایی امن و پایدار است تا آنچه را با خود حمل می‌کنید بفهمید و قدم‌های کوچک و واقع‌بینانه‌ای به سوی انرژی و ارتباط دوباره بردارید.',
      ],
      sections: [
        {
          h: 'روی چه چیزهایی کار می‌کنیم',
          list: [
            'خلق پایین، بی‌انگیزگی و کناره‌گیری از دیگران',
            'سوگ و فقدان، از جمله فقدان‌هایی که با مهاجرت همراه است',
            'خودانتقادی شدید و عزت نفس پایین',
            'بازسازی روال روزانه، استراحت و فعالیت‌های معنادار',
            'گذارهای زندگی مثل مهاجرت، تغییر شغل یا والد شدن',
          ],
        },
        {
          h: 'رویکرد من',
          p: [
            'از CBT، ACT، IFS و تمرین‌های ذهن‌آگاهی در کنار نگاهی گرم و مبتنی بر نقاط قوت استفاده می‌کنم. وقتی کلمات کافی نیستند، کار خلاق و هنری می‌تواند کمک کند.',
            'اگر در بحران هستید یا به پایان دادن به زندگی خود فکر می‌کنید، با شماره ۹-۸-۸ تماس بگیرید یا پیامک بزنید (خط کمک بحران خودکشی، ۲۴ ساعته در سراسر کانادا) یا به نزدیک‌ترین اورژانس بروید. روان‌درمانی خدمات اورژانسی نیست.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'trauma-therapy',
    kind: 'service',
    en: {
      title: 'Trauma-Informed Therapy in Toronto | Mitra Behboudi',
      description: 'Trauma-informed psychotherapy in English or Persian for difficult experiences, loss and displacement. Virtual across Ontario, based in Toronto.',
      h1: 'Trauma-Informed Therapy in Toronto and Online',
      nav: 'Trauma',
      intro: [
        'Difficult experiences can stay with us long after they end: in our sleep, our relationships, our sense of safety, or our body. Trauma-informed therapy starts with safety and choice, so you stay in control of what we explore and when.',
        'Part of my experience is supporting refugees and newcomers through displacement and complex life transitions, and I understand how migration can add layers to trauma.',
      ],
      sections: [
        {
          h: 'What we might work on',
          list: [
            'Feeling on edge, unsafe or disconnected',
            'Painful memories and the reactions they bring',
            'Loss, displacement and the experience of leaving home',
            'Rebuilding trust in yourself and others',
            'Grounding skills to manage overwhelming feelings',
          ],
        },
        {
          h: 'My approach',
          p: [
            'I use a collaborative, trauma-informed approach that draws on IFS, DBT skills, mindfulness and art therapy. Art and expressive work can offer a gentler way in when talking directly feels like too much.',
            'We build stability and coping first. There is no pressure to share more than you are ready to.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'درمان تروما به زبان فارسی در تورنتو و انتاریو',
      description: 'روان‌درمانی آگاه به تروما به زبان فارسی برای تجربه‌های دشوار، فقدان و مهاجرت اجباری. جلسات آنلاین در سراسر انتاریو.',
      h1: 'روان‌درمانی آگاه به تروما به زبان فارسی',
      nav: 'تروما',
      intro: [
        'تجربه‌های دشوار ممکن است مدت‌ها بعد از تمام شدنشان با ما بمانند: در خواب، در رابطه‌ها، در احساس امنیت یا در بدن. درمان آگاه به تروما با امنیت و حق انتخاب شروع می‌شود؛ یعنی اختیار اینکه چه چیزی و چه زمانی را بررسی کنیم با شماست.',
        'بخشی از تجربه کاری من حمایت از پناهندگان و تازه‌واردان در دوره‌های جابه‌جایی و گذارهای پیچیده زندگی بوده است و می‌دانم مهاجرت چگونه می‌تواند لایه‌های تازه‌ای به تروما اضافه کند.',
      ],
      sections: [
        {
          h: 'روی چه چیزهایی کار می‌کنیم',
          list: [
            'احساس گوش‌به‌زنگی، ناامنی یا جدا افتادن',
            'خاطرات دردناک و واکنش‌هایی که به همراه دارند',
            'فقدان، آوارگی و تجربه ترک وطن',
            'بازسازی اعتماد به خود و دیگران',
            'مهارت‌های آرام‌سازی برای مدیریت احساسات شدید',
          ],
        },
        {
          h: 'رویکرد من',
          p: [
            'رویکرد من مشارکتی و آگاه به تروماست و از IFS، مهارت‌های DBT، ذهن‌آگاهی و هنردرمانی بهره می‌گیرد. وقتی صحبت مستقیم سخت است، کار هنری و بیانگر می‌تواند راه ملایم‌تری باشد.',
            'ابتدا ثبات و مهارت‌های کنار آمدن را می‌سازیم. هیچ فشاری برای گفتن بیش از آنچه آماده‌اید وجود ندارد.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'couples-therapy',
    kind: 'service',
    en: {
      title: 'Couples & Relationship Therapy in Toronto (English/Farsi)',
      description: 'Couples and relationship therapy in English or Persian: communication, conflict, trust and infidelity. Virtual across Ontario, based in Toronto.',
      h1: 'Couples and Relationship Therapy',
      nav: 'Couples',
      intro: [
        'Relationships can get stuck in the same arguments, distance or hurt. Couples therapy gives both partners a structured, fair space to understand what is happening between you and try new ways of connecting.',
        'For couples who share a Persian background, or where partners come from different cultures, I can work in English, Persian, or both.',
      ],
      sections: [
        {
          h: 'What we might work on',
          list: [
            'Communication and recurring conflict',
            'Rebuilding trust, including after infidelity',
            'Emotional distance and intimacy',
            'Stress from immigration, family expectations or cultural differences',
            'Parenting together and family changes',
          ],
        },
        {
          h: 'My approach',
          p: [
            'I help each partner feel heard, slow down reactive patterns, and practise new ways of responding to each other. Sessions are collaborative and practical, and I do not take sides.',
            'I also offer individual therapy for relationship concerns, and family therapy.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'زوج‌درمانی به زبان فارسی در تورنتو و انتاریو',
      description: 'زوج‌درمانی و مشاوره رابطه به زبان فارسی: ارتباط، دعوا و تعارض، اعتماد و خیانت. جلسات آنلاین در سراسر انتاریو، مستقر در تورنتو.',
      h1: 'زوج‌درمانی و مشاوره رابطه به زبان فارسی',
      nav: 'زوج‌درمانی',
      intro: [
        'گاهی رابطه در همان دعواهای تکراری، فاصله یا دلخوری گیر می‌کند. زوج‌درمانی فضایی منظم و منصفانه به هر دو نفر می‌دهد تا بفهمید میان شما چه می‌گذرد و راه‌های تازه‌ای برای ارتباط امتحان کنید.',
        'برای زوج‌های ایرانی، یا زوج‌هایی که از دو فرهنگ متفاوت می‌آیند، می‌توانم به فارسی، انگلیسی یا هر دو کار کنم.',
      ],
      sections: [
        {
          h: 'روی چه چیزهایی کار می‌کنیم',
          list: [
            'ارتباط و دعواهای تکراری',
            'بازسازی اعتماد، از جمله بعد از خیانت',
            'فاصله عاطفی و صمیمیت',
            'فشارهای مهاجرت، انتظارات خانواده یا تفاوت‌های فرهنگی',
            'فرزندپروری مشترک و تغییرات خانوادگی',
          ],
        },
        {
          h: 'رویکرد من',
          p: [
            'کمک می‌کنم هر دو نفر شنیده شوند، الگوهای واکنشی را آهسته کنید و شیوه‌های تازه پاسخ دادن به یکدیگر را تمرین کنید. جلسات مشارکتی و کاربردی است و من طرف هیچ‌کس را نمی‌گیرم.',
            'برای مسائل رابطه، درمان فردی و خانواده‌درمانی هم ارائه می‌دهم.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'art-therapy',
    kind: 'service',
    en: {
      title: 'Art Therapy in Toronto & Online | Mitra Behboudi',
      description: 'Art therapy and expressive psychotherapy in English or Persian with Mitra Behboudi, trained through the Canadian Art Therapy Association.',
      h1: 'Art Therapy and Expressive Psychotherapy',
      nav: 'Art therapy',
      intro: [
        'Some feelings are hard to say out loud. Art therapy uses simple creative processes such as drawing, colour, collage or images, alongside talking, to explore emotions and experiences in a different way.',
        'I am an Art Therapist trained through the Canadian Art Therapy Association (CATA). No artistic skill is needed: the focus is on the process and what it brings up, not on making something beautiful.',
      ],
      sections: [
        {
          h: 'Who it can help',
          list: [
            'People who find it hard to put feelings into words',
            'Trauma, grief and loss',
            'Anxiety and stress',
            'Youth and adolescents',
            'Anyone curious about a more creative way of doing therapy',
          ],
        },
        {
          h: 'How it fits into sessions',
          p: [
            'Art-based work is always optional. Some clients use it in most sessions, others now and then, and some not at all. It can also be done online with simple materials you have at home.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'هنردرمانی به زبان فارسی در تورنتو و آنلاین',
      description: 'هنردرمانی و روان‌درمانی بیانگر به زبان فارسی با میترا بهبودی، آموزش‌دیده انجمن هنردرمانی کانادا (CATA). جلسات آنلاین در انتاریو.',
      h1: 'هنردرمانی و روان‌درمانی بیانگر به زبان فارسی',
      nav: 'هنردرمانی',
      intro: [
        'بعضی احساس‌ها را سخت می‌شود به زبان آورد. هنردرمانی از فرایندهای ساده خلاقانه مثل طراحی، رنگ، کلاژ یا تصویر، در کنار گفت‌وگو، استفاده می‌کند تا احساسات و تجربه‌ها را از راهی دیگر بررسی کنیم.',
        'من هنردرمانگر آموزش‌دیده از طریق انجمن هنردرمانی کانادا (CATA) هستم. به هیچ مهارت هنری نیاز نیست؛ تمرکز روی فرایند و آن چیزی است که برمی‌انگیزد، نه روی ساختن اثری زیبا.',
      ],
      sections: [
        {
          h: 'برای چه کسانی مفید است',
          list: [
            'کسانی که بیان احساسات در قالب کلمات برایشان سخت است',
            'تروما، سوگ و فقدان',
            'اضطراب و استرس',
            'نوجوانان و جوانان',
            'هر کسی که به شیوه خلاقانه‌تری از درمان علاقه دارد',
          ],
        },
        {
          h: 'جایگاه آن در جلسات',
          p: [
            'کار هنری همیشه اختیاری است. بعضی مراجعان در بیشتر جلسات از آن استفاده می‌کنند، بعضی گاهی و بعضی هرگز. با وسایل ساده‌ای که در خانه دارید، به‌صورت آنلاین هم امکان‌پذیر است.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'newcomer-therapy',
    kind: 'service',
    en: {
      title: 'Therapy for Newcomers & Immigrants in Toronto (Farsi)',
      description: 'Culturally attuned therapy for immigration stress, acculturation and identity, in English or Persian. For newcomers in Toronto and across Ontario.',
      h1: 'Therapy for Newcomers and Immigration Stress',
      nav: 'Newcomers',
      intro: [
        'Moving to a new country brings opportunity and loss at the same time: language, work, family, status, and the sense of who you are can all shift at once. Many people carry this quietly while trying to hold everything together.',
        'I have supported refugees and newcomers through complex life transitions, and I offer culturally attuned therapy in Persian and English.',
      ],
      sections: [
        {
          h: 'What we might work on',
          list: [
            'Stress, loneliness and homesickness after immigrating',
            'Identity and belonging between two cultures',
            'Changes in roles within the couple or family',
            'Grief for people and places left behind',
            'Career setbacks and starting over',
          ],
        },
        {
          h: 'Why language and culture matter',
          p: [
            'Being able to speak in your first language, with someone who understands the cultural context, can make it easier to say what you really feel. You can also switch between Persian and English within a session.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'مشاوره مهاجرت و استرس مهاجرت به زبان فارسی، تورنتو',
      description: 'روان‌درمانی برای استرس مهاجرت، دلتنگی، هویت و تعلق، به زبان فارسی، برای تازه‌واردان و ایرانیان تورنتو و سراسر انتاریو.',
      h1: 'روان‌درمانی برای مهاجران و استرس مهاجرت',
      nav: 'مهاجرت',
      intro: [
        'مهاجرت هم فرصت است و هم فقدان: زبان، کار، خانواده، جایگاه اجتماعی و حتی تصویری که از خودمان داریم، همه ممکن است هم‌زمان تغییر کنند. خیلی‌ها این بار را بی‌صدا حمل می‌کنند و سعی می‌کنند همه چیز را سرپا نگه دارند.',
        'من در کنار پناهندگان و تازه‌واردان در گذارهای پیچیده زندگی کار کرده‌ام و روان‌درمانی متناسب با فرهنگ را به زبان فارسی و انگلیسی ارائه می‌دهم.',
      ],
      sections: [
        {
          h: 'روی چه چیزهایی کار می‌کنیم',
          list: [
            'استرس، تنهایی و دلتنگی بعد از مهاجرت',
            'هویت و احساس تعلق میان دو فرهنگ',
            'تغییر نقش‌ها در رابطه زوجی یا خانواده',
            'سوگ برای آدم‌ها و جاهایی که پشت سر گذاشته‌اید',
            'افت شغلی و شروع دوباره',
          ],
        },
        {
          h: 'چرا زبان و فرهنگ مهم است',
          p: [
            'صحبت به زبان مادری، با کسی که بستر فرهنگی شما را می‌فهمد، گفتن احساسات واقعی را آسان‌تر می‌کند. در طول جلسه هم می‌توانید میان فارسی و انگلیسی جابه‌جا شوید.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'toronto',
    kind: 'area',
    en: {
      title: 'Psychotherapist in Toronto & North York | Mitra Behboudi',
      description: 'Registered Psychotherapist (Qualifying) serving Toronto, North York, Richmond Hill and Vaughan. Therapy in English and Persian.',
      h1: 'Psychotherapy in Toronto and North York',
      nav: 'Toronto & North York',
      intro: [
        'I’m Mitra Behboudi, a Registered Psychotherapist (Qualifying) based in North York. I work with adults, teens, couples and families. You can speak Persian (Farsi) for the entire session, speak English, or switch between the two.',
        'Most sessions are by secure video across Ontario. Contact me to confirm the location and availability of limited in-person sessions in Toronto. In a free 15-minute video consultation we can discuss what brings you to therapy, how I work, and whether we’re a good fit.',
      ],
      sections: [
        {
          h: 'Services',
          list: [
            'Individual therapy for anxiety, depression, trauma and life transitions',
            'Couples and relationship therapy',
            'Family therapy and support for adolescents',
            'Art therapy and expressive approaches',
            'Therapy for newcomers and immigration stress',
          ],
        },
        {
          h: 'Therapy in English and Persian (Farsi)',
          p: [
            "Toronto and North York are home to one of Canada's largest Persian-speaking communities. If you would rather speak in Farsi, or move between Farsi and English, you can.",
          ],
        },
        {
          h: 'Session format, fees and insurance',
          p: [
            'Most appointments are by secure video. Contact me before booking to confirm in-person availability, the session fee, and whether you can receive an insurance receipt. Ask your insurer whether your plan covers a Registered Psychotherapist (Qualifying).',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'روان‌درمانگر و مشاور فارسی‌زبان در تورنتو و نورث یورک',
      description: 'دنبال روانشناس یا مشاور ایرانی در تورنتو هستید؟ روان‌درمانی به زبان فارسی در تورنتو، نورث یورک، ریچموندهیل و وان.',
      h1: 'روان‌درمانی به زبان فارسی در تورنتو و نورث یورک',
      nav: 'تورنتو و نورث یورک',
      intro: [
        'من میترا بهبودی هستم، روان‌درمانگر ثبت‌شده (Qualifying) در نورث یورک. با بزرگسالان، نوجوانان، زوج‌ها و خانواده‌ها کار می‌کنم. می‌توانید تمام جلسه را به فارسی یا انگلیسی صحبت کنید، یا بین دو زبان جابه‌جا شوید.',
        'بیشتر جلسات در سراسر انتاریو به‌صورت ویدیویی امن برگزار می‌شوند. برای اطلاع از مکان و زمان جلسات حضوری محدود در تورنتو تماس بگیرید. در مشاوره ویدیویی رایگان ۱۵ دقیقه‌ای می‌توانیم درباره دلیل مراجعه و شیوه کارم صحبت کنیم و ببینیم آیا همکاری ما برایتان مناسب است.',
        'توجه: عنوان «روانشناس» (Psychologist) در انتاریو عنوانی جداگانه و حمایت‌شده است. من روان‌درمانگر هستم و خدمات روان‌درمانی و مشاوره ارائه می‌دهم.',
      ],
      sections: [
        {
          h: 'خدمات',
          list: [
            'درمان فردی برای اضطراب، افسردگی، تروما و گذارهای زندگی',
            'زوج‌درمانی و مشاوره رابطه',
            'خانواده‌درمانی و حمایت از نوجوانان',
            'هنردرمانی و روش‌های بیانگر',
            'روان‌درمانی برای مهاجران و استرس مهاجرت',
          ],
        },
        {
          h: 'به زبان مادری خودتان',
          p: [
            'تورنتو و نورث یورک خانه یکی از بزرگ‌ترین جوامع فارسی‌زبان کاناداست. اگر راحت‌ترید به فارسی صحبت کنید، یا میان فارسی و انگلیسی جابه‌جا شوید، این امکان وجود دارد.',
          ],
        },
        {
          h: 'شیوه برگزاری، هزینه و بیمه',
          p: [
            'بیشتر جلسات به‌صورت ویدیویی امن برگزار می‌شوند. پیش از رزرو، درباره امکان جلسه حضوری، هزینه و صدور رسید بیمه تماس بگیرید. از شرکت بیمه بپرسید آیا طرح شما هزینه خدمات روان‌درمانگر ثبت‌شده در رده Qualifying را پوشش می‌دهد.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  {
    slug: 'online-therapy-ontario',
    kind: 'area',
    en: {
      title: 'Online Therapy in Ontario in English or Farsi',
      description: 'Secure online video therapy anywhere in Ontario, in English or Persian, with Mitra Behboudi, Registered Psychotherapist (Qualifying).',
      h1: 'Online Therapy Anywhere in Ontario',
      nav: 'Online in Ontario',
      intro: [
        'I offer secure video therapy to adults, teens, couples and families across Ontario. You can speak Persian (Farsi) for the entire session, speak English, or switch between the two.',
        'In a free 15-minute video consultation we can talk about what you’re looking for, how online sessions work, and whether my approach fits your needs.',
      ],
      sections: [
        {
          h: 'What you need',
          list: [
            'A private, quiet space for the session',
            'A phone, tablet or computer with a camera',
            'A stable internet connection',
          ],
        },
        {
          h: 'Who I work with online',
          p: [
            'Adults, youth, couples and families, for anxiety, depression, trauma, relationship concerns, life transitions and immigration stress. Art-based work can also be done online with simple materials.',
            'Online sessions are for clients who are in Ontario at the time of the session.',
          ],
        },
        {
          h: 'Before booking an online session',
          p: [
            'You can attend in English, Persian or both. Contact me to confirm the session length, fee and receipt details. If you plan to use extended health insurance, check your coverage with your insurer first.',
          ],
        },
        WAYS_EN,
      ],
    },
    fa: {
      title: 'مشاوره و روان‌درمانی آنلاین به زبان فارسی در انتاریو',
      description: 'روان‌درمانی آنلاین و ویدیویی امن به زبان فارسی برای ساکنان سراسر انتاریو، با میترا بهبودی، روان‌درمانگر ثبت‌شده.',
      h1: 'روان‌درمانی آنلاین به زبان فارسی در سراسر انتاریو',
      nav: 'آنلاین در انتاریو',
      intro: [
        'برای بزرگسالان، نوجوانان، زوج‌ها و خانواده‌ها در سراسر انتاریو جلسات ویدیویی امن برگزار می‌کنم. می‌توانید تمام جلسه را به فارسی یا انگلیسی صحبت کنید، یا بین دو زبان جابه‌جا شوید.',
        'در مشاوره ویدیویی رایگان ۱۵ دقیقه‌ای می‌توانیم درباره نیازهایتان، شیوه برگزاری جلسات آنلاین و تناسب رویکرد درمانی‌ام با آنچه می‌خواهید صحبت کنیم.',
      ],
      sections: [
        {
          h: 'چه چیزهایی لازم است',
          list: [
            'یک فضای خصوصی و آرام برای جلسه',
            'گوشی، تبلت یا کامپیوتر با دوربین',
            'اینترنت پایدار',
          ],
        },
        {
          h: 'با چه کسانی آنلاین کار می‌کنم',
          p: [
            'بزرگسالان، نوجوانان، زوج‌ها و خانواده‌ها، برای اضطراب، افسردگی، تروما، مسائل رابطه، گذارهای زندگی و استرس مهاجرت. کار هنری هم با وسایل ساده به‌صورت آنلاین شدنی است.',
            'جلسات آنلاین برای مراجعانی است که هنگام جلسه در انتاریو هستند.',
          ],
        },
        {
          h: 'پیش از رزرو جلسه آنلاین',
          p: [
            'می‌توانید جلسه را به فارسی، انگلیسی یا ترکیبی از هر دو زبان برگزار کنید. برای آگاهی از مدت و هزینه جلسه و جزئیات رسید تماس بگیرید. اگر از بیمه تکمیلی استفاده می‌کنید، پیش از رزرو پوشش طرح خود را بررسی کنید.',
          ],
        },
        WAYS_FA,
      ],
    },
  },
  ...yorkRegionTopics,
];

export const services = topics.filter((t) => t.kind === 'service');
export const areas = topics.filter((t) => t.kind === 'area');
