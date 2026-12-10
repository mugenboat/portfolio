export type Lang = "en" | "th";

export const contact = {
  email: "boat.thanate@gmail.com",
  linkedin: "https://www.linkedin.com/in/thanate-janyaswasdi",
  github: "https://github.com/mugenboat",
  lemon8: "https://www.lemon8-app.com/@boattheblur",
  brandFacebook: "https://www.facebook.com/chongnomst",
};

export const marketingSkills = [
  "Content Planning",
  "Content Strategy",
  "Social Media Marketing",
  "Influencer Marketing",
  "Facebook Ads",
  "TikTok Ads",
  "Copywriting",
  "Analytics & Reporting",
];

export const tools = [
  "Meta Ads Manager",
  "TikTok Ads Manager",
  "Canva",
  "CapCut",
  "Excel",
  "Google Sheets",
  "ChatGPT",
  "Notion",
];

export type GalleryTab = "videos" | "designs" | "calendar" | "tracker";

type Card = { title: string; body: string };

type Dict = {
  nav: { work: string; experience: string; caseStudy: string; gallery: string; inventory: string; contact: string };
  hero: {
    tag: string;
    line1: string;
    line2: string;
    lead: string;
    start: string;
    connect: string;
    location: string;
    folders: { campaigns: string; calendar: string; videos: string; designs: string };
  };
  intro: { title: string; p1: string; p2: string };
  work: { title: string; sub: string; cards: Card[] };
  caseStudy: {
    label: string;
    title: string;
    brand: string;
    quest: string;
    questBody: string;
    strategy: string;
    strategyBody: string;
    steps: string[];
  };
  gallery: {
    title: string;
    sub: string;
    tabs: Record<GalleryTab, string>;
    desc: Record<GalleryTab, string>;
    open: string;
    watchOn: string;
  };
  inventory: {
    title: string;
    sub: string;
    skills: string;
    tools: string;
    eduFile: string;
    education: string;
    degree: string;
    languages: string;
  };
  experience: {
    title: string;
    sub: string;
    jobs: { period: string; role: string; company: string; bullets: string[] }[];
  };
  contactSection: { line1: string; line2: string; continue: string; body: string; location: string };
  hubCase: {
    label: string;
    title: string;
    subtitle: string;
    quest: string;
    questBody: string;
    strategy: string;
    strategyBody: string;
    featuresTitle: string;
    features: { title: string; body: string }[];
    lootTitle: string;
    loot: { value: string; label: string }[];
    columns: string[];
    builtWith: string;
    seeData: string;
  };
  seoCase: {
    label: string;
    title: string;
    subtitle: string;
    quest: string;
    questBody: string;
    strategy: string;
    strategyBody: string;
    clicks: string;
    impressions: string;
    topPage: string;
    topPageName: string;
    before: string;
    after: string;
    period: string;
    approx: string;
    screenshot: string;
    screenshot2: string;
    screenshot3: string;
    visitors: string;
    users: string;
    views: string;
    visitorsNote: string;
  };
  hub: {
    month: string;
    weekdays: string[];
    legendPost: string;
    legendAd: string;
    summary: string;
    spend: string;
    impressions: string;
    clicks: string;
    engagements: string;
    ctr: string;
    post: string;
    dates: string;
    objective: string;
    objectives: { traffic: string; video_views: string };
    tableTitle: string;
    audienceTitle: string;
    female: string;
    male: string;
    source: string;
    analyzeTitle: string;
    insights: { tag: string; text: string; next?: string }[];
    nextLabel: string;
    analyzeShot: string;
  };
  dancer: { hi: string; cta: string; hide: string };
  footer: string;
};

export const content: Record<Lang, Dict> = {
  en: {
    nav: {
      work: "My work",
      experience: "Experience",
      caseStudy: "Case study",
      gallery: "Gallery",
      inventory: "Toolkit",
      contact: "Contact",
    },
    hero: {
      tag: "Player 1 : Content Marketer",
      line1: "Content",
      line2: "Portfolio",
      lead: "Content & digital marketing portfolio — content planning, social campaigns, influencer collaborations and short-form video.",
      start: "Press start",
      connect: "Let's connect",
      location: "Chonburi, Thailand",
      folders: { campaigns: "Campaigns", calendar: "Calendar", videos: "Videos", designs: "Designs" },
    },
    intro: {
      title: "Hi, I'm Boat!",
      p1: "I create content with both creativity and data — from strategy and producing photos and short-form videos, to working with influencers and running Facebook & TikTok Ads that put content in front of the right people.",
      p2: "With a 4-year background as a frontend developer, I understand both the content side and the technical side — so I can measure, improve and work with other teams faster.",
    },
    work: {
      title: "My work includes",
      sub: "Choose your skill",
      cards: [
        { title: "Short-form video", body: "Plan, shoot and edit reels with a phone, CapCut and Canva — ideas, hooks and scripts from current trends." },
        { title: "Content calendar", body: "Monthly plans for posts and videos: format, pillar, audience and ad budget for each day." },
        { title: "Tracker & Analyze", body: "Tracking ad results and analyzing what worked — spend, clicks, engagement and audience — to plan the next posts." },
        { title: "Content design", body: "On-brand visuals created for monthly content plans and campaigns." },
        { title: "Influencer collab", body: "End to end: outreach, briefing, negotiation, product seeding, content review and post tracking." },
        { title: "Paid social ads", body: "Facebook Ads and TikTok Ads campaigns that grow reach, engagement and website traffic." },
      ],
    },
    caseStudy: {
      label: "Stage 1-1 : Case study 01",
      title: "Grow Together",
      brand: "Sirichai 25 · Goat milk",
      quest: "Quest",
      questBody: "Make goat milk feel like an everyday family choice, with one consistent message across Facebook, Instagram and TikTok.",
      strategy: "Strategy",
      strategyBody: "A monthly content plan built on a \"Grow Together\" family theme — single photos, albums, influencer posts and short videos, boosted by targeted ads.",
      steps: ["Plan", "Create", "Influence", "Boost"],
    },
    gallery: {
      title: "Videos & designs",
      sub: "← swipe to play →",
      tabs: { videos: "Videos", designs: "Designs", calendar: "Calendar", tracker: "Tracker & Analyze" },
      desc: {
        videos: "Promotional ads, social reels and campaign content — planned, shot and edited by me.",
        designs: "Selected visuals from monthly content planning and campaign execution.",
        calendar: "My content calendar for November 2026 — every post day across Facebook and Instagram, plus when each boosted post was running.",
        tracker: "Real results of the posts I boosted on Facebook in November 2026 — spend, impressions, clicks and engagement, and who saw them.",
      },
      open: "Click to view full size",
      watchOn: "More on the brand's page",
    },
    inventory: {
      title: "Inventory",
      sub: "Skills, tools & experience unlocked",
      skills: "skills.txt",
      tools: "tools.txt",
      eduFile: "education.txt",
      education: "Education",
      degree: "BS Business / Technology · Thai-Nichi Institute of Technology",
      languages: "Languages: Thai, English",
    },
    experience: {
      title: "Quest log",
      sub: "Work experience — every level cleared so far",
      jobs: [
        {
          period: "2026 – Present",
          role: "Content & Digital Marketing",
          company: "Mah Boonkhrong Sirichai 25 Marketing Co., Ltd.",
          bullets: [
            "Plan monthly content calendars and create content for Facebook, TikTok, Instagram, Instagram Reels and other social media platforms. Manage Facebook Ads and TikTok Ads campaigns to increase reach, engagement and website traffic.",
            "Manage influencer collaborations from outreach and briefing to negotiation, product seeding, content review, follow-up and post tracking.",
            "Analyze campaign performance and optimize content based on data insights.",
            "Plan, shoot and edit short-form video content using mobile devices, CapCut and Canva.",
            "Develop content ideas, hooks and scripts for short-form social media videos.",
            "Research social media trends, formats and trending content to develop relevant short-form videos.",
          ],
        },
        {
          period: "2025",
          role: "Production Planner",
          company: "Siam Carton Packaging Co., Ltd.",
          bullets: [
            "Planned and scheduled production to ensure on-time delivery.",
            "Maintained and updated production data and reports.",
            "Coordinated with sales and production teams to resolve issues and improve workflow.",
            "Monitored inventory and raw material availability.",
            "Created a planning system guide manual to improve operational workflow.",
            "Ensured material accuracy by validating substitute materials in orders.",
            "Organized and prioritized production schedules based on urgency and deadlines.",
            "Collaborated with sales to align manufacturing timelines and batch details.",
          ],
        },
        {
          period: "2024 – 2025",
          role: "Digital Marketing Project (Self-employed)",
          company: "Affiliate marketing",
          bullets: [
            "Built and managed Facebook pages for affiliate marketing.",
            "Created content strategy and social media content.",
            "Learned and practiced Meta Ads and TikTok Ads.",
            "Analyzed content performance using platform analytics.",
          ],
        },
        {
          period: "2019 – 2023",
          role: "Frontend Developer",
          company: "Geekstart Co., Ltd.",
          bullets: [
            "Developed and maintained responsive, user-friendly web applications using HTML, CSS and JavaScript.",
            "Designed and implemented clean, scalable front-end architecture.",
            "Ensured cross-browser compatibility and optimized performance across desktop, tablet and mobile devices.",
            "Collaborated with UI/UX designers to improve user experience.",
            "Followed accessibility standards and front-end best practices to improve usability and maintainability.",
          ],
        },
      ],
    },
    contactSection: {
      line1: "New party",
      line2: "member?",
      continue: "> Invite to company? ▶ YES / NO",
      body: "Interested in Digital Marketing and Content Marketing roles.",
      location: "Based in Chonburi, Thailand",
    },
    hubCase: {
      label: "Stage 1-2 : Case study 02",
      title: "Creative Hub",
      subtitle: "My content workflow app",
      quest: "Quest",
      questBody: "Content plans, files, approvals and ad results were scattered across chats, spreadsheets and Ads Manager exports — hard to see what was in progress and which post actually worked.",
      strategy: "Strategy",
      strategyBody: "I designed and built a web app, with AI as my coding partner, that takes every post from idea to results in one place — and connects each ad back to the content it promoted.",
      featuresTitle: "Creative Hub · Features",
      features: [
        { title: "Idea studio", body: "17 content angles as ready formulas, plus AI-generated ideas (Gemini)." },
        { title: "Kanban board", body: "Drag & drop from idea to published, live for the whole team, with creator / manager permissions." },
        { title: "Content calendar", body: "Every post by date, with Thai marketing days built in — paydays, 11.11, festivals." },
        { title: "Campaign briefs", body: "Objective, audience, key message, CTA and budget, linked to every piece of content." },
        { title: "Review & approval", body: "Comments pinned to a spot or video timestamp, plus approve / request changes." },
        { title: "Influencer deals", body: "Track each deal from agreed to posted — fees, deadlines and ad rights." },
        { title: "Ads results", body: "Import Meta & TikTok Ads Manager CSVs; ads auto-match to their posts by date and caption." },
        { title: "SEO articles", body: "Write articles with focus keyword, meta title, description and slug." },
      ],
      lootTitle: "Example",
      loot: [
        { value: "14", label: "posts planned" },
        { value: "6", label: "ads linked to posts" },
        { value: "357", label: "daily ad-metric rows" },
      ],
      columns: ["Idea", "In progress", "Review", "Approved", "Published"],
      builtWith: "Built with",
      seeData: "See its data: Calendar & Tracker",
    },
    seoCase: {
      label: "Stage 1-3 : Case study 03",
      title: "Found on Google",
      subtitle: "SEO · Brand website (WordPress)",
      quest: "Quest",
      questBody: "The brand's website was barely showing up on Google, so customers searching for goat milk were finding other sites instead.",
      strategy: "Strategy",
      strategyBody: "I improved the site for search — a clearer page structure, product pages built around what Thai customers actually search for, and content written for both Google and AI answers (SEO, AEO, GEO).",
      clicks: "Clicks from Google",
      impressions: "Impressions on Google",
      topPage: "Top page",
      topPageName: "Goat milk page",
      before: "Before",
      after: "After",
      period: "Last 28 days vs the previous 28 days · Google Search Console",
      approx: "Before values are calculated from the % change shown in Search Console.",
      screenshot: "Google Search Console · clicks and impressions",
      screenshot2: "Google Rich Results Test · 2 valid structured-data items (Article, Organization)",
      screenshot3: "Google Analytics 4 · last 30 days. GA4 started tracking on 9 Nov 2026, so the % vs the previous period isn't a like-for-like comparison.",
      visitors: "Website visitors · GA4, 30 days",
      users: "active users",
      views: "page views",
      visitorsNote: "Tracking set up from day one (9 Nov 2026) to measure the redesign.",
    },
    hub: {
      month: "November 2026",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      legendPost: "Post day (Facebook + Instagram)",
      legendAd: "Boosted post running",
      summary: "7 posting days · 14 posts · 6 boosted posts",
      spend: "Ad spend",
      impressions: "Impressions",
      clicks: "Clicks",
      engagements: "Engagements",
      ctr: "Avg. CTR",
      post: "Post",
      dates: "Dates",
      objective: "Objective",
      objectives: { traffic: "Traffic", video_views: "Video views" },
      tableTitle: "Boosted posts · Facebook",
      audienceTitle: "Impressions by age & gender",
      female: "Female",
      male: "Male",
      source: "Data from Creative Hub, the content app I built · updated",
      analyzeTitle: "Analysis · what the numbers say",
      insights: [
        { tag: "Best value", text: "The goat-milk video post “Morning, noon or before bed…” — ฿0.06 per engagement, about 16× cheaper than the most expensive ad." },
        { tag: "Most expensive", text: "“💙 Love… something good to pass on every day” — ฿0.94 per engagement.", next: "Change the creative or lower its budget." },
        { tag: "Best audience", text: "Men aged 25–34 responded at the lowest cost, yet most impressions went to people aged 55+.", next: "Test an audience focused on 25–34." },
      ],
      nextLabel: "Next step",
      analyzeShot: "Summary card from Creative Hub (ads results page)",
    },
    dancer: { hi: "Hi! I'm Boat", cta: "Let's work together ▶", hide: "Hide character" },
    footer: "Built by Thanate Janyaswasdi",
  },

  th: {
    nav: {
      work: "ผลงาน",
      experience: "ประสบการณ์",
      caseStudy: "เคสตัวอย่าง",
      gallery: "แกลเลอรี",
      inventory: "ทักษะ",
      contact: "ติดต่อ",
    },
    hero: {
      tag: "Player 1 : นักการตลาดคอนเทนต์",
      line1: "Content",
      line2: "Portfolio",
      lead: "พอร์ตโฟลิโอสายคอนเทนต์และดิจิทัลมาร์เก็ตติ้ง ทั้งวางแผนคอนเทนต์ แคมเปญโซเชียล งานอินฟลูเอนเซอร์ และวิดีโอสั้น",
      start: "Press start",
      connect: "ติดต่อผม",
      location: "ชลบุรี ประเทศไทย",
      folders: { campaigns: "แคมเปญ", calendar: "แผนคอนเทนต์", videos: "วิดีโอ", designs: "งานดีไซน์" },
    },
    intro: {
      title: "สวัสดีครับ ผมโบ๊ท!",
      p1: "ผมทำคอนเทนต์โดยใช้ทั้งความคิดสร้างสรรค์และข้อมูล ตั้งแต่วางกลยุทธ์ ผลิตภาพและวิดีโอสั้น ทำงานร่วมกับอินฟลูเอนเซอร์ ไปจนถึงยิงโฆษณา Facebook และ TikTok ให้คอนเทนต์ไปถึงคนที่ใช่",
      p2: "ด้วยพื้นฐาน Frontend Developer 4 ปี ผมจึงเข้าใจทั้งฝั่งคอนเทนต์และฝั่งเทคนิค ช่วยให้วัดผล ปรับปรุง และทำงานกับทีมอื่นได้ไวขึ้น",
    },
    work: {
      title: "My work includes",
      sub: "เลือกสกิลที่อยากดู",
      cards: [
        { title: "วิดีโอสั้น", body: "วางแผน ถ่าย และตัดต่อรีลด้วยมือถือ CapCut และ Canva รวมถึงคิดไอเดีย hook และสคริปต์จากเทรนด์" },
        { title: "Content calendar", body: "แผนโพสต์และวิดีโอรายเดือน ระบุรูปแบบ หมวดคอนเทนต์ กลุ่มเป้าหมาย และงบโฆษณาของแต่ละวัน" },
        { title: "ติดตามและวิเคราะห์ผล", body: "ติดตามผลโฆษณาและวิเคราะห์ว่าอะไรได้ผล ทั้งงบ คลิก engagement และกลุ่มคนที่เห็น เพื่อวางแผนโพสต์ต่อไป" },
        { title: "ออกแบบคอนเทนต์", body: "ภาพคอนเทนต์ตามแผนรายเดือนและแคมเปญ ให้ตรงกับแบรนด์" },
        { title: "งานอินฟลูเอนเซอร์", body: "ครบวงจร ตั้งแต่ติดต่อ บรีฟ ต่อรอง ส่งสินค้า ตรวจคอนเทนต์ จนถึงติดตามโพสต์" },
        { title: "โฆษณาโซเชียล", body: "ดูแลแคมเปญ Facebook Ads และ TikTok Ads เพื่อเพิ่ม reach, engagement และทราฟฟิกเข้าเว็บไซต์" },
      ],
    },
    caseStudy: {
      label: "Stage 1-1 : เคสตัวอย่าง 01",
      title: "Grow Together",
      brand: "ศิริชัย 25 · นมแพะ",
      quest: "โจทย์",
      questBody: "ทำให้นมแพะเป็นตัวเลือกประจำวันของครอบครัว และสื่อสารข้อความเดียวกันบน Facebook, Instagram และ TikTok",
      strategy: "กลยุทธ์",
      strategyBody: "วางแผนคอนเทนต์รายเดือนภายใต้ธีมครอบครัว \"Grow Together\" ทั้งภาพเดี่ยว อัลบั้ม โพสต์อินฟลูเอนเซอร์ และวิดีโอสั้น พร้อมยิงโฆษณาไปยังกลุ่มเป้าหมาย",
      steps: ["วางแผน", "ผลิต", "อินฟลูฯ", "บูสต์"],
    },
    gallery: {
      title: "Videos & designs",
      sub: "← ปัดเพื่อดูเพิ่ม →",
      tabs: { videos: "วิดีโอ", designs: "งานดีไซน์", calendar: "แผนคอนเทนต์", tracker: "ติดตามและวิเคราะห์ผล" },
      desc: {
        videos: "โฆษณา รีลโซเชียล และคอนเทนต์แคมเปญ ที่ผมวางแผน ถ่าย และตัดต่อเอง",
        designs: "ตัวอย่างภาพจากแผนคอนเทนต์รายเดือนและแคมเปญ",
        calendar: "แผนคอนเทนต์เดือนพฤศจิกายน 2569 แสดงทุกวันที่โพสต์บน Facebook และ Instagram และช่วงที่ยิงโฆษณาแต่ละโพสต์",
        tracker: "ผลจริงของโพสต์ที่ผมยิงโฆษณาบน Facebook เดือนพฤศจิกายน 2569 ทั้งงบ impressions คลิก engagement และกลุ่มคนที่เห็น",
      },
      open: "คลิกเพื่อดูภาพเต็ม",
      watchOn: "ดูเพิ่มเติมที่เพจของแบรนด์",
    },
    inventory: {
      title: "Inventory",
      sub: "ทักษะ เครื่องมือ และประสบการณ์ที่ปลดล็อกแล้ว",
      skills: "skills.txt",
      tools: "tools.txt",
      eduFile: "education.txt",
      education: "การศึกษา",
      degree: "วิทยาศาสตรบัณฑิต Business / Technology · สถาบันเทคโนโลยีไทย-ญี่ปุ่น",
      languages: "ภาษา: ไทย, อังกฤษ",
    },
    experience: {
      title: "Quest log",
      sub: "ประสบการณ์ทำงาน ทุกด่านที่ผ่านมา",
      jobs: [
        {
          period: "2026 – ปัจจุบัน",
          role: "Content & Digital Marketing",
          company: "Mah Boonkhrong Sirichai 25 Marketing Co., Ltd.",
          bullets: [
            "วางแผน content calendar รายเดือน และผลิตคอนเทนต์สำหรับ Facebook, TikTok, Instagram, Instagram Reels และแพลตฟอร์มโซเชียลอื่น ๆ พร้อมดูแลแคมเปญ Facebook Ads และ TikTok Ads เพื่อเพิ่ม reach, engagement และทราฟฟิกเข้าเว็บไซต์",
            "ดูแลงานอินฟลูเอนเซอร์ ตั้งแต่ติดต่อ บรีฟ ต่อรอง ส่งสินค้า ตรวจคอนเทนต์ ติดตามงาน จนถึงติดตามโพสต์",
            "วิเคราะห์ผลแคมเปญ และปรับคอนเทนต์จาก insight ของข้อมูล",
            "วางแผน ถ่าย และตัดต่อวิดีโอสั้นด้วยมือถือ CapCut และ Canva",
            "คิดไอเดียคอนเทนต์ hook และสคริปต์สำหรับวิดีโอสั้นบนโซเชียล",
            "ศึกษาเทรนด์ รูปแบบ และคอนเทนต์ที่กำลังมาแรง เพื่อนำมาทำวิดีโอสั้นที่ตรงกระแส",
          ],
        },
        {
          period: "2025",
          role: "Production Planner",
          company: "Siam Carton Packaging Co., Ltd.",
          bullets: [
            "วางแผนและจัดตารางการผลิตเพื่อให้ส่งงานได้ตรงเวลา",
            "ดูแลและอัปเดตข้อมูลการผลิตและรายงาน",
            "ประสานงานกับทีมขายและทีมผลิตเพื่อแก้ปัญหาและปรับปรุงขั้นตอนการทำงาน",
            "ติดตามสต็อกและความพร้อมของวัตถุดิบ",
            "จัดทำคู่มือการใช้ระบบวางแผน เพื่อให้การทำงานราบรื่นขึ้น",
            "ตรวจสอบวัตถุดิบทดแทนในออเดอร์ให้ถูกต้อง",
            "จัดลำดับตารางการผลิตตามความเร่งด่วนและกำหนดส่ง",
            "ทำงานร่วมกับทีมขายเพื่อวางไทม์ไลน์การผลิตและรายละเอียดแต่ละล็อต",
          ],
        },
        {
          period: "2024 – 2025",
          role: "Digital Marketing Project (ทำเอง)",
          company: "Affiliate marketing",
          bullets: [
            "สร้างและดูแลเพจ Facebook สำหรับทำ affiliate marketing",
            "วางกลยุทธ์คอนเทนต์และผลิตคอนเทนต์โซเชียลมีเดีย",
            "ศึกษาและฝึกยิงโฆษณา Meta Ads และ TikTok Ads",
            "วิเคราะห์ผลคอนเทนต์ด้วย analytics ของแพลตฟอร์ม",
          ],
        },
        {
          period: "2019 – 2023",
          role: "Frontend Developer",
          company: "Geekstart Co., Ltd.",
          bullets: [
            "พัฒนาและดูแลเว็บแอปพลิเคชันแบบ responsive ที่ใช้งานง่าย ด้วย HTML, CSS และ JavaScript",
            "ออกแบบและวางโครงสร้าง front-end ให้เป็นระเบียบและขยายต่อได้",
            "ทำให้เว็บใช้งานได้ทุกเบราว์เซอร์ และทำงานเร็วทั้งบนคอม แท็บเล็ต และมือถือ",
            "ทำงานร่วมกับ UI/UX designer เพื่อปรับประสบการณ์ผู้ใช้",
            "ทำตามมาตรฐาน accessibility และแนวปฏิบัติที่ดีของ front-end เพื่อให้ใช้งานง่ายและดูแลต่อได้",
          ],
        },
      ],
    },
    contactSection: {
      line1: "New party",
      line2: "member?",
      continue: "> Invite to company? ▶ YES / NO",
      body: "สนใจตำแหน่ง Digital Marketing และ Content Marketing",
      location: "อยู่ที่ชลบุรี ประเทศไทย",
    },
    hubCase: {
      label: "Stage 1-2 : เคสตัวอย่าง 02",
      title: "Creative Hub",
      subtitle: "เว็บแอปจัดการงานคอนเทนต์ที่ผมสร้างเอง",
      quest: "โจทย์",
      questBody: "แผนคอนเทนต์ ไฟล์งาน การอนุมัติ และผลโฆษณา กระจายอยู่ทั้งในแชต สเปรดชีต และไฟล์จาก Ads Manager ทำให้ดูยากว่างานไหนถึงไหนแล้ว และโพสต์ไหนได้ผลจริง",
      strategy: "กลยุทธ์",
      strategyBody: "ผมออกแบบและสร้างเว็บแอปขึ้นมาเอง โดยใช้ AI ช่วยเขียนโค้ด ให้ทุกโพสต์อยู่ในที่เดียวตั้งแต่ไอเดียจนถึงผลลัพธ์ และเชื่อมผลโฆษณาแต่ละตัวกลับไปที่โพสต์ต้นทาง",
      featuresTitle: "ฟีเจอร์ของ Creative Hub",
      features: [
        { title: "คลังไอเดีย", body: "สูตรคอนเทนต์ 17 มุมพร้อมใช้ และให้ AI (Gemini) ช่วยคิดไอเดีย" },
        { title: "บอร์ดงาน Kanban", body: "ลากวางตั้งแต่ไอเดียจนเผยแพร่ ทั้งทีมเห็นพร้อมกัน แยกสิทธิ์ Creator / Manager" },
        { title: "ปฏิทินคอนเทนต์", body: "ดูทุกโพสต์ตามวัน พร้อมวันสำคัญทางการตลาดของไทย เช่น วันเงินเดือนออก 11.11 และเทศกาล" },
        { title: "บรีฟแคมเปญ", body: "วัตถุประสงค์ กลุ่มเป้าหมาย ข้อความหลัก CTA และงบ เชื่อมกับทุกชิ้นงาน" },
        { title: "รีวิวและอนุมัติ", body: "คอมเมนต์ปักหมุดบนภาพหรือวินาทีในวิดีโอ พร้อมปุ่มอนุมัติหรือขอแก้" },
        { title: "ดีลอินฟลูเอนเซอร์", body: "ติดตามดีลตั้งแต่ตกลงจนโพสต์ ทั้งค่าจ้าง กำหนดส่ง และสิทธิ์นำไปยิงแอด" },
        { title: "ผลโฆษณา", body: "นำเข้าไฟล์ CSV จาก Meta และ TikTok Ads Manager แล้วจับคู่แอดกับโพสต์ให้อัตโนมัติจากวันที่และแคปชัน" },
        { title: "บทความ SEO", body: "เขียนบทความพร้อม focus keyword, meta title, description และ slug" },
      ],
      lootTitle: "ตัวอย่าง",
      loot: [
        { value: "14", label: "โพสต์ในแผน" },
        { value: "6", label: "แอดที่จับคู่กับโพสต์" },
        { value: "357", label: "แถวข้อมูลโฆษณารายวัน" },
      ],
      columns: ["ไอเดีย", "กำลังผลิต", "รอตรวจ", "อนุมัติ", "เผยแพร่"],
      builtWith: "สร้างด้วย",
      seeData: "ดูข้อมูลจากระบบ: Calendar และ Tracker",
    },
    seoCase: {
      label: "Stage 1-3 : เคสตัวอย่าง 03",
      title: "Found on Google",
      subtitle: "SEO · เว็บไซต์แบรนด์ (WordPress)",
      quest: "โจทย์",
      questBody: "เว็บไซต์ของแบรนด์แทบไม่ขึ้นบน Google คนที่ค้นหานมแพะจึงไปเจอเว็บอื่นแทน",
      strategy: "กลยุทธ์",
      strategyBody: "ผมปรับเว็บให้รองรับการค้นหา ทั้งจัดโครงสร้างหน้าให้ชัดเจน ทำหน้าสินค้าตามคำที่ลูกค้าไทยค้นหาจริง และเขียนเนื้อหาให้เหมาะทั้งกับ Google และคำตอบของ AI (SEO, AEO, GEO)",
      clicks: "คลิกจาก Google",
      impressions: "การแสดงผลบน Google",
      topPage: "หน้าที่ดีที่สุด",
      topPageName: "หน้านมแพะ",
      before: "ก่อน",
      after: "หลัง",
      period: "28 วันล่าสุด เทียบกับ 28 วันก่อนหน้า · Google Search Console",
      approx: "ค่า \"ก่อน\" คำนวณจาก % ที่เพิ่มขึ้นใน Search Console",
      screenshot: "Google Search Console · คลิกและการแสดงผล",
      screenshot2: "Google Rich Results Test · พบ structured data ถูกต้อง 2 รายการ (บทความ, องค์กร)",
      screenshot3: "Google Analytics 4 · 30 วันล่าสุด GA4 เริ่มเก็บข้อมูล 9 พ.ย. 2569 จึงใช้ % เทียบกับช่วงก่อนหน้าไม่ได้",
      visitors: "คนเข้าเว็บ · GA4, 30 วัน",
      users: "ผู้ใช้",
      views: "การดูหน้า",
      visitorsNote: "ติดตั้งระบบวัดผลตั้งแต่วันแรก (9 พ.ย. 2569) เพื่อวัดผลการปรับเว็บ",
    },
    hub: {
      month: "พฤศจิกายน 2569",
      weekdays: ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"],
      legendPost: "วันโพสต์ (Facebook + Instagram)",
      legendAd: "ช่วงที่ยิงโฆษณา",
      summary: "โพสต์ 7 วัน · 14 โพสต์ · ยิงโฆษณา 6 โพสต์",
      spend: "งบโฆษณา",
      impressions: "Impressions",
      clicks: "คลิก",
      engagements: "Engagements",
      ctr: "CTR เฉลี่ย",
      post: "โพสต์",
      dates: "ช่วงวันที่",
      objective: "วัตถุประสงค์",
      objectives: { traffic: "Traffic", video_views: "Video views" },
      tableTitle: "โพสต์ที่ยิงโฆษณา · Facebook",
      audienceTitle: "Impressions แยกตามอายุและเพศ",
      female: "หญิง",
      male: "ชาย",
      source: "ข้อมูลจาก Creative Hub เว็บแอปที่ผมสร้างเอง · อัปเดต",
      analyzeTitle: "วิเคราะห์ · ตัวเลขบอกอะไร",
      insights: [
        { tag: "คุ้มที่สุด", text: "โพสต์วิดีโอนมแพะ “เช้า กลางวัน หรือก่อนนอน…” ฿0.06 ต่อ engagement ถูกกว่าแอดที่แพงที่สุดประมาณ 16 เท่า" },
        { tag: "แพงที่สุด", text: "“💙 ความรัก…คือสิ่งดี ๆ ที่ส่งต่อได้ในทุกวัน” ฿0.94 ต่อ engagement", next: "เปลี่ยนชิ้นงานใหม่ หรือลดงบ" },
        { tag: "กลุ่มที่ตอบสนองดีที่สุด", text: "ผู้ชายอายุ 25–34 ต้นทุนต่ำที่สุด แต่ impressions ส่วนใหญ่ไปอยู่ที่กลุ่มอายุ 55 ขึ้นไป", next: "ทดลองยิงกลุ่ม 25–34 โดยเฉพาะ" },
      ],
      nextLabel: "ทำต่อ",
      analyzeShot: "การ์ดสรุปจาก Creative Hub (หน้าผลโฆษณา)",
    },
    dancer: { hi: "สวัสดีครับ ผมโบ๊ท!", cta: "มาร่วมงานกัน ▶", hide: "ซ่อนตัวละคร" },
    footer: "สร้างโดย Thanate Janyaswasdi",
  },
};
