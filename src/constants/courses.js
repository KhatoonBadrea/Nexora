const COURSE_BASE = [
  {
    id: 1, slug: "web-development",
    title: { ar: "تطوير تطبيقات الويب", en: "Web Development" },
    description: { ar: "تعلّم بناء تطبيقات ويب حديثة من الواجهة إلى الخلفية.", en: "Learn to build modern web applications from front end to back end." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "web", instructor: { ar: "أحمد خالد", en: "Ahmed Khaled" }, rating: 4.9, reviews: 128,
    students: 1250, price: 49, oldPrice: 69,
    level: { ar: "متوسط", en: "Intermediate" }, isFeatured: true, status: "available",
  },
  {
    id: 2, slug: "ui-ux-design",
    title: { ar: "تصميم واجهات وتجربة المستخدم", en: "UI/UX Design" },
    description: { ar: "اكتشف أساسيات تصميم واجهات واضحة وتجارب استخدام ممتعة.", en: "Explore the foundations of clear interfaces and delightful user experiences." },
    category: { ar: "التصميم", en: "Design" }, categoryKey: "design",
    technology: "design", instructor: { ar: "سارة أحمد", en: "Sarah Ahmed" }, rating: 4.8, reviews: 96,
    students: 890, price: 39, oldPrice: 55,
    level: { ar: "مبتدئ", en: "Beginner" }, isFeatured: true, status: "available",
  },
  {
    id: 3, slug: "data-analysis-python",
    title: { ar: "تحليل البيانات باستخدام Python", en: "Data Analysis with Python" },
    description: { ar: "حوّل البيانات إلى رؤى واضحة باستخدام Python وأدوات التحليل.", en: "Turn raw data into clear insights with Python and analytics tools." },
    category: { ar: "تحليل البيانات", en: "Data Analytics" }, categoryKey: "data-analytics",
    technology: "analytics", instructor: { ar: "عمر حسن", en: "Omar Hassan" }, rating: 4.9, reviews: 154,
    students: 1430, price: 59, oldPrice: 79,
    level: { ar: "متقدم", en: "Advanced" }, isFeatured: true, status: "available",
  },
  {
    id: 4, slug: "digital-marketing",
    title: { ar: "التسويق الرقمي وصناعة المحتوى", en: "Digital Marketing" },
    description: { ar: "تعلّم بناء الحملات الرقمية وصناعة محتوى يصل إلى جمهورك.", en: "Learn to build digital campaigns and create content that reaches your audience." },
    category: { ar: "التسويق", en: "Marketing" }, categoryKey: "marketing",
    technology: "marketing", instructor: { ar: "لينا مصطفى", en: "Lina Mustafa" }, rating: 4.7, reviews: 82,
    students: 760, price: 29, oldPrice: 45,
    level: { ar: "مبتدئ", en: "Beginner" }, isFeatured: false, status: "available",
  },
  {
    id: 5, slug: "laravel-backend",
    title: { ar: "Laravel من الصفر إلى الاحتراف", en: "Laravel From Zero to Advanced" },
    description: { ar: "ابنِ تطبيقات Backend قوية باستخدام Laravel وممارسات التطوير الحديثة.", en: "Build robust backend applications with Laravel and modern development practices." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "laravel", instructor: { ar: "كريم سامي", en: "Karim Sami" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "متوسط", en: "Intermediate" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 6, slug: "php-development",
    title: { ar: "تطوير PHP", en: "PHP Development" },
    description: { ar: "تعلّم أساسيات PHP واكتب تطبيقات ويب ديناميكية.", en: "Learn PHP fundamentals and build dynamic web applications." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "php", instructor: { ar: "هبة منصور", en: "Heba Mansour" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 7, slug: "nodejs-backend",
    title: { ar: "تطوير Backend باستخدام Node.js", en: "Backend Development with Node.js" },
    description: { ar: "أنشئ خدمات وواجهات API سريعة باستخدام Node.js.", en: "Create fast services and APIs with Node.js." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "node", instructor: { ar: "زياد عادل", en: "Ziad Adel" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "متوسط", en: "Intermediate" },
    isFeatured: false, status: "coming-soon",
  },
  {
    id: 8, slug: "python-programming",
    title: { ar: "البرمجة باستخدام Python", en: "Python Programming" },
    description: { ar: "ابدأ البرمجة بلغة مرنة واكتشف تطبيقاتها المتنوعة.", en: "Start coding with a versatile language and explore its many applications." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "python", instructor: { ar: "نور الشامي", en: "Noor Al-Shami" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 9, slug: "artificial-intelligence",
    title: { ar: "الذكاء الاصطناعي وتطبيقاته", en: "Artificial Intelligence & Applications" },
    description: { ar: "تعرّف على مفاهيم الذكاء الاصطناعي واستخداماته العملية.", en: "Explore AI concepts and their practical applications." },
    category: { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" }, categoryKey: "artificial-intelligence",
    technology: "ai", instructor: { ar: "دانا فؤاد", en: "Dana Fouad" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 10, slug: "cybersecurity-fundamentals",
    title: { ar: "أساسيات الأمن السيبراني", en: "Cybersecurity Fundamentals" },
    description: { ar: "افهم أساسيات حماية الأنظمة والبيانات والممارسات الأمنية.", en: "Understand the fundamentals of protecting systems and data." },
    category: { ar: "الأمن السيبراني", en: "Cybersecurity" }, categoryKey: "cybersecurity",
    technology: "cybersecurity", instructor: { ar: "طارق ناصر", en: "Tarek Nasser" }, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: false, status: "coming-soon",
  },
  {
    id: 11, slug: "english-for-beginners",
    title: { ar: "الإنجليزية A1, A2", en: "English A1, A2 " },
    description: { ar: "ابدأ من الصفر وتعلّم أساسيات اللغة الإنجليزية خطوة بخطوة.", en: "Start from scratch and learn the foundations of English step by step." },
    category: { ar: "تعليم الإنجليزية", en: "English Learning" }, categoryKey: "english-learning",
    technology: "english", instructor: { ar: "مريم عادل", en: "Mariam Adel" }, rating: 4.8, reviews: 72,
    students: 980, price: 29, oldPrice: 45,
    level: { ar: "مبتدئ", en: "Beginner" }, isFeatured: false, status: "available",
  },
  {
    id: 12, slug: "intermediate-english",
    title: { ar: "الإنجليزية B1, B2", en: " English B1, B2" },
    description: { ar: "طوّر مهاراتك في المحادثة والقواعد والقراءة للمستوى المتوسط بثقة.", en: "Strengthen your speaking, grammar, and reading skills at the intermediate level with confidence." },
    category: { ar: "تعليم الإنجليزية", en: "English Learning" }, categoryKey: "english-learning",
    technology: "english", instructor: { ar: "مريم عادل", en: "Mariam Adel" }, rating: 4.7, reviews: 51,
    students: 620, price: 39, oldPrice: 55,
    level: { ar: "متوسط", en: "Intermediate" }, isFeatured: false, status: "available",
  },
];

const COURSE_DETAILS = {
  "web-development": {
    longDescription: {
      ar: "مسار عملي يأخذك في رحلة بناء تطبيقات الويب الحديثة، من فهم بنية صفحات الويب وتجربة المستخدم إلى التعامل مع البيانات وربط الواجهات بالخدمات الخلفية. ستتعرف على طريقة تنظيم المشروع وتحويل الفكرة إلى تطبيق قابل للتطوير.",
      en: "A practical path through modern web application development, from understanding web structure and user experience to working with data and connecting interfaces to backend services. Learn to organize a project and turn an idea into a maintainable application.",
    },
    outcomes: {
      ar: ["فهم بنية تطبيقات الويب وآلية عملها.", "بناء واجهات متجاوبة ومنظمة.", "التعامل مع البيانات وواجهات API.", "تنظيم ملفات المشروع وكتابة كود قابل للصيانة."],
      en: ["Understand how modern web applications are structured.", "Build responsive and well-organized interfaces.", "Work with data and API integrations.", "Structure projects and write maintainable code."],
    },
    curriculum: [
      { title: { ar: "أساسيات الويب", en: "Web Foundations" }, lessons: { ar: ["كيف يعمل الويب والمتصفح", "HTML الدلالي وبنية الصفحة", "أساسيات CSS والتخطيط"], en: ["How the web and browser work", "Semantic HTML and page structure", "CSS fundamentals and layout"] } },
      { title: { ar: "بناء واجهات تفاعلية", en: "Building Interactive Interfaces" }, lessons: { ar: ["مبادئ JavaScript", "إدارة الأحداث والحالة", "التصميم المتجاوب"], en: ["JavaScript fundamentals", "Events and state", "Responsive design"] } },
      { title: { ar: "التكامل مع الخدمات", en: "Working with Services" }, lessons: { ar: ["مفاهيم REST API", "جلب البيانات ومعالجة الأخطاء", "تنظيم المشروع وتجهيزه للنشر"], en: ["REST API concepts", "Fetching data and handling errors", "Project structure and deployment preparation"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندس ويب أول ومدرّب Full-Stack", en: "Senior Web Engineer & Full-Stack Instructor" },
      bio: {
        ar: "أحمد مهندس ويب أول بخبرة تتجاوز 8 سنوات في بناء تطبيقات ويب متكاملة، عمل خلالها مع فرق منتجات مختلفة على تطوير واجهات حديثة وخدمات خلفية وربطها بواجهات API. يقدّم في هذا المسار خبرته العملية بأسلوب مبسّط يربط كل مفهوم بمشروع حقيقي.",
        en: "Ahmed is a senior web engineer with over 8 years of experience building full-stack applications. He has worked with product teams on modern interfaces, backend services, and API integration, and teaches this path by connecting each concept to real project work.",
      },
      experience: {
        ar: [
          "8+ سنوات في تطوير تطبيقات ويب باستخدام JavaScript وReact وNode.js.",
          "يقود حالياً فريقاً هندسياً مسؤولاً عن بناء منصات ويب قابلة للتوسع ومراجعتها.",
          "أشرف على تدريب مئات المتدربين في أساسيات الويب وتنظيم المشاريع خطوة بخطوة.",
        ],
        en: [
          "8+ years building web applications with JavaScript, React, and Node.js.",
          "Currently leads an engineering team building and reviewing scalable web platforms.",
          "Mentored hundreds of learners through web foundations and project structure step by step.",
        ],
      },
      expertise: { ar: ["تطوير الويب المتكامل", "JavaScript وReact", "تصميم وبناء APIs"], en: ["Full-stack web development", "JavaScript & React", "API design & integration"] },
    },
  },
  "ui-ux-design": {
    longDescription: {
      ar: "تعرّف على منهجية تصميم المنتجات الرقمية التي تبدأ بفهم المستخدم وتنتهي بواجهة واضحة وسهلة الاستخدام. ستتعلم كيف تبحث عن احتياجات المستخدمين، وتنظم المحتوى، وتبني نماذج أولية، ثم تطوّر واجهات متناسقة.",
      en: "Explore a user-centered approach to digital product design, from understanding users to creating clear and usable interfaces. Learn to research needs, organize content, build prototypes, and refine consistent UI systems.",
    },
    outcomes: {
      ar: ["فهم الفرق بين UI وUX.", "تحليل احتياجات المستخدم وبناء شخصيات استخدام.", "إنشاء User Flows وWireframes.", "تصميم واجهات ونماذج أولية متناسقة."],
      en: ["Understand the difference between UI and UX.", "Analyze user needs and create user personas.", "Create user flows and wireframes.", "Design consistent interfaces and interactive prototypes."],
    },
    curriculum: [
      { title: { ar: "مدخل إلى تجربة المستخدم", en: "Introduction to UX" }, lessons: { ar: ["مبادئ UX وUI", "بحث المستخدم وتحليل الاحتياجات", "بناء User Persona"], en: ["UX and UI principles", "User research and needs analysis", "Creating user personas"] } },
      { title: { ar: "هيكلة التجربة", en: "Structuring the Experience" }, lessons: { ar: ["Information Architecture", "User Flows", "Wireframes منخفضة الدقة"], en: ["Information architecture", "User flows", "Low-fidelity wireframes"] } },
      { title: { ar: "تصميم الواجهة", en: "Interface Design" }, lessons: { ar: ["الألوان والطباعة والمسافات", "بناء Design System", "النماذج الأولية واختبار الاستخدام"], en: ["Color, typography, and spacing", "Building a design system", "Prototyping and usability testing"] } },
    ],
    instructorProfile: {
      role: { ar: "مصمّمة منتجات رقمية ومدرّبة UI/UX", en: "Digital Product Designer & UI/UX Instructor" },
      bio: {
        ar: "سارة مصمّمة منتجات رقمية بخبرة 7 سنوات في تصميم واجهات وتجارب استخدام لمنصات ويب وتطبيقات. تعمل على تحويل احتياجات المستخدمين إلى تدفقات واضحة وأنظمة تصميم قابلة للتطبيق، وتشرح في المسار العملية التصميمية من البحث حتى النموذج الأولي.",
        en: "Sarah is a digital product designer with 7 years of experience designing interfaces and user experiences for web and mobile products. She turns user needs into clear flows and practical design systems, guiding learners through the design process from research to prototype.",
      },
      experience: {
        ar: [
          "7 سنوات في تصميم المنتجات الرقمية لقطاعات التعليم والتجارة والخدمات.",
          "تبني أنظمة تصميم (Design Systems) ومكتبات مكونات متناسقة مع فرق التطوير.",
          "تقود جلسات بحث المستخدم واختبارات الاستخدام لتحسين تجربة المنتجات.",
        ],
        en: [
          "7 years designing digital products across education, commerce, and services.",
          "Builds design systems and component libraries aligned with development teams.",
          "Leads user research and usability testing sessions to improve product experiences.",
        ],
      },
      expertise: { ar: ["بحث المستخدم واختبار الاستخدام", "تصميم الواجهات وDesign Systems", "النماذج الأولية وWireframing"], en: ["User research & usability testing", "UI design & design systems", "Prototyping & wireframing"] },
    },
  },
  "data-analysis-python": {
    longDescription: {
      ar: "تعلّم التعامل مع البيانات وتحويلها من جداول خام إلى معلومات قابلة للفهم واتخاذ القرار. يبدأ المسار بأساسيات Python والعمل مع البيانات، ثم ينتقل إلى تنظيفها وتحليلها وعرض النتائج بصرياً.",
      en: "Learn to turn raw datasets into understandable insights that support better decisions. Start with Python and data handling, then move into cleaning, analysis, and visual communication.",
    },
    outcomes: {
      ar: ["قراءة البيانات وتنظيمها باستخدام Python.", "تنظيف البيانات ومعالجة القيم الناقصة.", "إجراء تحليلات وصفية أساسية.", "عرض النتائج باستخدام الرسوم البيانية."],
      en: ["Load and organize data with Python.", "Clean datasets and handle missing values.", "Perform foundational descriptive analysis.", "Communicate findings through visualizations."],
    },
    curriculum: [
      { title: { ar: "Python للبيانات", en: "Python for Data" }, lessons: { ar: ["مراجعة أساسيات Python", "القوائم والقواميس والتكرار", "قراءة ملفات البيانات"], en: ["Python fundamentals review", "Lists, dictionaries, and iteration", "Reading data files"] } },
      { title: { ar: "تنظيف وتحليل البيانات", en: "Data Cleaning and Analysis" }, lessons: { ar: ["التعرّف على Pandas", "تنظيف البيانات وتحويلها", "الإحصاء الوصفي"], en: ["Introduction to Pandas", "Cleaning and transforming data", "Descriptive statistics"] } },
      { title: { ar: "تصوير البيانات واستخلاص النتائج", en: "Visualization and Insights" }, lessons: { ar: ["اختيار الرسم المناسب", "إنشاء مخططات واضحة", "تلخيص النتائج ومشاركتها"], en: ["Choosing the right chart", "Creating clear visualizations", "Summarizing and presenting findings"] } },
    ],
    instructorProfile: {
      role: { ar: "محلّل بيانات أول ومدرّب Python", en: "Senior Data Analyst & Python Instructor" },
      bio: {
        ar: "عمر محلّل بيانات أول بخبرة 9 سنوات في تحليل البيانات وبناء لوحات المعلومات ودعم القرار. يستخدم Python وPandas وSQL يومياً لتنظيف البيانات واكتشاف الأنماط وتقديم رؤى عملية، وينقل هذه الخبرة في المسار عبر تمارين على بيانات واقعية.",
        en: "Omar is a senior data analyst with 9 years of experience in data analysis, dashboarding, and decision support. He uses Python, Pandas, and SQL daily to clean data, uncover patterns, and deliver practical insights, bringing that experience into the course through real-world exercises.",
      },
      experience: {
        ar: [
          "9 سنوات في تحليل البيانات وبناء تقارير ولوحات مؤشرات لفرق الأعمال.",
          "يستخدم Python وPandas وSQL في تجهيز البيانات وتحليلها ونمذجة المؤشرات.",
          "قدّم ورشاً تطبيقية لمئات المحللين والمبتدئين في مجال البيانات.",
        ],
        en: [
          "9 years in data analysis, reporting, and KPI dashboards for business teams.",
          "Uses Python, Pandas, and SQL for data preparation, analysis, and metric modeling.",
          "Delivered hands-on workshops to hundreds of analysts and beginners in data.",
        ],
      },
      expertise: { ar: ["Python وPandas", "تنظيف وتحليل البيانات", "تصوير البيانات ولوحات المعلومات"], en: ["Python & Pandas", "Data cleaning & analysis", "Data visualization & dashboards"] },
    },
  },
  "digital-marketing": {
    longDescription: {
      ar: "اكتشف أساسيات التسويق الرقمي وكيفية التخطيط لحملة واضحة الأهداف، واختيار القنوات المناسبة، وصناعة محتوى يخاطب الجمهور، ثم قراءة مؤشرات الأداء لتحسين النتائج.",
      en: "Learn the foundations of digital marketing: plan goal-oriented campaigns, choose suitable channels, create audience-focused content, and use performance indicators to improve results.",
    },
    outcomes: {
      ar: ["فهم قنوات التسويق الرقمي.", "تحديد الجمهور والأهداف التسويقية.", "بناء خطة محتوى وحملة رقمية.", "قراءة مؤشرات الأداء الأساسية."],
      en: ["Understand key digital marketing channels.", "Define audiences and marketing goals.", "Build a content plan and digital campaign.", "Interpret essential performance metrics."],
    },
    curriculum: [
      { title: { ar: "أساسيات التسويق الرقمي", en: "Digital Marketing Foundations" }, lessons: { ar: ["رحلة العميل", "القنوات الرقمية", "تحديد الجمهور المستهدف"], en: ["The customer journey", "Digital channels", "Defining target audiences"] } },
      { title: { ar: "المحتوى والحملات", en: "Content and Campaigns" }, lessons: { ar: ["استراتيجية المحتوى", "كتابة الرسائل التسويقية", "تخطيط الحملة وإطلاقها"], en: ["Content strategy", "Writing marketing messages", "Planning and launching campaigns"] } },
      { title: { ar: "القياس والتحسين", en: "Measurement and Optimization" }, lessons: { ar: ["مؤشرات الأداء KPI", "قراءة نتائج الحملة", "اختبار وتحسين الأداء"], en: ["Key performance indicators", "Reading campaign results", "Testing and optimization"] } },
    ],
    instructorProfile: {
      role: { ar: "استشارية تسويق رقمي ومدرّبة", en: "Digital Marketing Strategist & Instructor" },
      bio: {
        ar: "لينا استشارية تسويق رقمي بخبرة 7 سنوات في تخطيط الحملات وإدارة المحتوى وتحليل الأداء لعلامات في قطاعات متعددة. تساعد الفرق على ربط أهداف العمل بخطة محتوى وقنوات قابلة للقياس، وتشارك في المسار منهجية عملية من الفكرة إلى قياس النتائج.",
        en: "Lina is a digital marketing consultant with 7 years of experience planning campaigns, managing content, and analyzing performance for brands across sectors. She helps teams connect business goals to measurable content and channel plans, sharing a practical from-idea-to-results process in the course.",
      },
      experience: {
        ar: [
          "7 سنوات في تخطيط وتنفيذ حملات تسويق رقمي عبر مختلف القنوات.",
          "تطوّر استراتيجيات محتوى وتدير تقاويم نشر وتحليل أداء الحملات.",
          "تدرّب فرقاً تسويقية على قراءة المؤشرات وتحسين الحملات بناءً على البيانات.",
        ],
        en: [
          "7 years planning and executing digital marketing campaigns across channels.",
          "Develops content strategies and manages publishing calendars and campaign performance analysis.",
          "Trains marketing teams to read metrics and optimize campaigns using data.",
        ],
      },
      expertise: { ar: ["استراتيجية المحتوى", "إدارة الحملات الرقمية", "تحليل الأداء وROI"], en: ["Content strategy", "Digital campaign management", "Performance analytics & ROI"] },
    },
  },
  "laravel-backend": {
    longDescription: {
      ar: "مسار Backend يعرّفك على بناء تطبيقات ويب باستخدام Laravel، بدءاً من بنية المشروع والتوجيه وقواعد البيانات، وصولاً إلى تصميم REST APIs وتنظيم منطق العمل بأسلوب قابل للصيانة والتوسع.",
      en: "A backend path covering application development with Laravel, from project structure, routing, and databases to REST APIs and maintainable, scalable business logic.",
    },
    outcomes: {
      ar: ["إنشاء مشروع Laravel وفهم بنيته.", "تصميم قواعد البيانات والعلاقات.", "بناء RESTful APIs والتحقق من المدخلات.", "تنظيم منطق التطبيق باستخدام Service Layer وممارسات واضحة."],
      en: ["Create a Laravel project and understand its structure.", "Design databases and model relationships.", "Build RESTful APIs and validate requests.", "Organize application logic with a service layer and clear practices."],
    },
    curriculum: [
      { title: { ar: "Laravel وبنية المشروع", en: "Laravel and Project Structure" }, lessons: { ar: ["إعداد المشروع وملفات Laravel", "Routing وControllers", "Blade وواجهات العرض"], en: ["Project setup and Laravel structure", "Routing and controllers", "Blade and views"] } },
      { title: { ar: "قواعد البيانات وEloquent", en: "Databases and Eloquent" }, lessons: { ar: ["Migrations وSeeders", "Models والعلاقات", "Validation وForm Requests"], en: ["Migrations and seeders", "Models and relationships", "Validation and form requests"] } },
      { title: { ar: "بناء APIs وتنظيم الكود", en: "APIs and Clean Architecture" }, lessons: { ar: ["REST API وAPI Resources", "Service Layer ومعالجة الأخطاء", "Authentication والاختبار"], en: ["REST APIs and API resources", "Service layer and error handling", "Authentication and testing"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندس Backend أول ومدرّب Laravel", en: "Senior Backend Engineer & Laravel Instructor" },
      bio: {
        ar: "كريم مهندس Backend أول بخبرة 8 سنوات في بناء أنظمة خلفية وواجهات API باستخدام Laravel وPHP. عمل على منصات وتطبيقات مؤسسية تحتاج بنية قابلة للصيانة والتوسع، ويشرح في المسار كيفية تصميم قواعد البيانات وتنظيم منطق العمل بأسلوب عملي.",
        en: "Karim is a senior backend engineer with 8 years of experience building backend systems and APIs with Laravel and PHP. He has worked on platforms and enterprise applications that require maintainable, scalable architecture, and teaches database design and clean business-logic organization through practical examples.",
      },
      experience: {
        ar: [
          "8 سنوات في تطوير أنظمة خلفية باستخدام Laravel وMySQL وRedis.",
          "قاد بناء REST APIs وخدمات خلفية لتطبيقات ويب وتطبيقات جوال.",
          "يعمل على مراجعة الشيفرة وتحسين الأداء وإرساء ممارسات تطوير قابلة للصيانة.",
        ],
        en: [
          "8 years building backend systems with Laravel, MySQL, and Redis.",
          "Led the delivery of REST APIs and backend services for web and mobile apps.",
          "Conducts code reviews, performance tuning, and maintainable development practices.",
        ],
      },
      expertise: { ar: ["Laravel وPHP", "قواعد البيانات وEloquent", "تصميم REST APIs"], en: ["Laravel & PHP", "Databases & Eloquent", "REST API design"] },
    },
  },
  "php-development": {
    longDescription: {
      ar: "ابدأ من أساسيات PHP، وتعلّم بناء منطق التطبيقات والتعامل مع النماذج والملفات وقواعد البيانات، مع تطبيق مفاهيم البرمجة الكائنية التي تمهّد للعمل على أطر PHP الحديثة.",
      en: "Start with PHP fundamentals and learn to build application logic, handle forms and files, work with databases, and apply object-oriented programming concepts used by modern PHP frameworks.",
    },
    outcomes: {
      ar: ["كتابة شيفرات PHP واضحة.", "استخدام المتغيرات والدوال وهياكل التحكم.", "فهم OOP في PHP.", "التعامل مع قواعد البيانات ومدخلات المستخدم."],
      en: ["Write clear PHP code.", "Use variables, functions, and control structures.", "Understand object-oriented PHP.", "Work with databases and user input."],
    },
    curriculum: [
      { title: { ar: "أساسيات PHP", en: "PHP Fundamentals" }, lessons: { ar: ["إعداد بيئة PHP", "المتغيرات وأنواع البيانات", "الشروط والحلقات والدوال"], en: ["Setting up PHP", "Variables and data types", "Conditions, loops, and functions"] } },
      { title: { ar: "PHP والويب", en: "PHP for the Web" }, lessons: { ar: ["التعامل مع Forms", "Sessions وCookies", "التحقق من المدخلات"], en: ["Working with forms", "Sessions and cookies", "Input validation"] } },
      { title: { ar: "البرمجة الكائنية والبيانات", en: "OOP and Data" }, lessons: { ar: ["Classes وObjects", "مبادئ OOP", "الاتصال بقواعد البيانات"], en: ["Classes and objects", "OOP principles", "Database connectivity"] } },
    ],
    instructorProfile: {
      role: { ar: "مطوّرة PHP ومدرّبة برمجة", en: "PHP Developer & Programming Instructor" },
      bio: {
        ar: "هبة مطوّرة PHP بخبرة 6 سنوات في بناء مواقع وتطبيقات ويب ديناميكية والتعامل مع قواعد البيانات. تهتم بتبسيط أساسيات البرمجة ومساعدة المبتدئين على كتابة كود واضح والتفكير بطريقة منهجية، وتشرح في المسار من أساسيات PHP إلى تطبيقها على مشروع ويب.",
        en: "Heba is a PHP developer with 6 years of experience building dynamic websites and web applications with databases. She focuses on simplifying programming fundamentals and helping beginners write clear code and think methodically, guiding learners from PHP basics to a practical web project.",
      },
      experience: {
        ar: [
          "6 سنوات في تطوير مواقع وتطبيقات ويب بلغة PHP.",
          "تبني وحدات إدارة محتوى ونماذج بيانات وتكاملات مع قواعد بيانات MySQL.",
          "درّبت مبتدئين على أساسيات البرمجة وكتابة كود PHP منظّم وآمن.",
        ],
        en: [
          "6 years building websites and web applications with PHP.",
          "Builds content-management modules, data models, and MySQL integrations.",
          "Mentors beginners in programming fundamentals and clean, secure PHP code.",
        ],
      },
      expertise: { ar: ["PHP وقواعد البيانات", "تطوير تطبيقات الويب", "أساسيات البرمجة والـ OOP"], en: ["PHP & databases", "Web application development", "Programming fundamentals & OOP"] },
    },
  },
  "nodejs-backend": {
    longDescription: {
      ar: "تعرّف على بيئة Node.js واستخدام JavaScript لبناء خدمات خلفية، وإنشاء واجهات API، والتعامل مع الطلبات والبيانات والأخطاء بطريقة منظمة.",
      en: "Explore Node.js and use JavaScript to build backend services, create APIs, and handle requests, data, and errors in a structured way.",
    },
    outcomes: {
      ar: ["فهم بيئة Node.js وطبيعتها غير المتزامنة.", "إنشاء خادم HTTP بسيط.", "بناء REST APIs وتنظيم المسارات.", "التعامل مع قواعد البيانات والتحقق من المدخلات."],
      en: ["Understand Node.js and its asynchronous model.", "Create a basic HTTP server.", "Build REST APIs and organize routes.", "Work with databases and validate input."],
    },
    curriculum: [
      { title: { ar: "مدخل إلى Node.js", en: "Node.js Foundations" }, lessons: { ar: ["بيئة التشغيل وNPM", "Modules وملفات المشروع", "Asynchronous JavaScript"], en: ["Runtime and NPM", "Modules and project files", "Asynchronous JavaScript"] } },
      { title: { ar: "بناء الخادم وواجهات API", en: "Servers and APIs" }, lessons: { ar: ["HTTP Server", "Routing وMiddleware", "REST API وتصميم الاستجابات"], en: ["HTTP server", "Routing and middleware", "REST APIs and response design"] } },
      { title: { ar: "البيانات وجودة التطبيق", en: "Data and Application Quality" }, lessons: { ar: ["الاتصال بقاعدة البيانات", "التحقق ومعالجة الأخطاء", "اختبار API"], en: ["Database connectivity", "Validation and error handling", "API testing"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندس Backend ومدرّب Node.js", en: "Node.js Backend Engineer & Instructor" },
      bio: {
        ar: "زياد مهندس Backend بخبرة 7 سنوات في بناء خدمات وواجهات API باستخدام Node.js وJavaScript. عمل على أنظمة تخدم آلاف الطلبات وتحتاج أداءً عالياً، ويشرح في المسار البرمجة غير المتزامنة وتنظيم الخدمات ومعالجة البيانات والأخطاء بطريقة عملية.",
        en: "Ziad is a backend engineer with 7 years of experience building services and APIs with Node.js and JavaScript. He has worked on high-traffic systems where performance matters, and teaches asynchronous programming, service organization, and practical data and error handling.",
      },
      experience: {
        ar: [
          "7 سنوات في بناء خدمات خلفية وREST APIs باستخدام Node.js وExpress.",
          "صمّم أنظمة قابلة للتوسع وتكاملات مع قواعد بيانات SQL وNoSQL.",
          "يهتم بتحسين الأداء وكتابة اختبارات للـ APIs ومراجعة جودة الكود.",
        ],
        en: [
          "7 years building backend services and REST APIs with Node.js and Express.",
          "Designed scalable systems and integrations with SQL and NoSQL databases.",
          "Focuses on performance tuning, API testing, and code quality reviews.",
        ],
      },
      expertise: { ar: ["Node.js وJavaScript", "تصميم REST APIs", "قواعد البيانات والأداء"], en: ["Node.js & JavaScript", "REST API design", "Databases & performance"] },
    },
  },
  "python-programming": {
    longDescription: {
      ar: "مسار مناسب لبناء أساس برمجي متين باستخدام Python. ستتدرّب على كتابة الشيفرات، وتنظيمها إلى دوال ووحدات، والتعامل مع البيانات والملفات، ثم تطبيق ما تعلمته في مشروع صغير.",
      en: "Build a solid programming foundation with Python. Practice writing code, organizing it into functions and modules, working with data and files, and applying your skills in a small project.",
    },
    outcomes: {
      ar: ["فهم صياغة Python وأنواع البيانات.", "استخدام الشروط والحلقات والدوال.", "تنظيم البرامج باستخدام Modules.", "بناء تطبيق تدريبي صغير."],
      en: ["Understand Python syntax and data types.", "Use conditions, loops, and functions.", "Organize programs with modules.", "Build a small practice application."],
    },
    curriculum: [
      { title: { ar: "الانطلاق مع Python", en: "Getting Started with Python" }, lessons: { ar: ["تجهيز بيئة العمل", "المتغيرات وأنواع البيانات", "الإدخال والإخراج"], en: ["Setting up the environment", "Variables and data types", "Input and output"] } },
      { title: { ar: "منطق البرمجة", en: "Programming Logic" }, lessons: { ar: ["الشروط والحلقات", "الدوال ونطاق المتغيرات", "القوائم والقواميس"], en: ["Conditions and loops", "Functions and scope", "Lists and dictionaries"] } },
      { title: { ar: "تنظيم وبناء مشروع", en: "Structuring a Project" }, lessons: { ar: ["التعامل مع الملفات", "Modules والاستيراد", "مشروع تطبيقي مصغّر"], en: ["Working with files", "Modules and imports", "A small practical project"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندسة برمجيات ومدرّبة Python", en: "Software Engineer & Python Instructor" },
      bio: {
        ar: "نور مهندسة برمجيات بخبرة 6 سنوات في تطوير الأدوات والأتمتة والخدمات باستخدام Python. تحبّ تفكيك المشكلات إلى خطوات واضحة وتعليم المبتدئين كيف يفكّرون كالمبرمجين، وتقدّم في المسار أساسيات اللغة ثم تنظيم المشاريع وبناء تطبيق صغير.",
        en: "Noor is a software engineer with 6 years of experience building tools, automation, and services with Python. She enjoys breaking problems into clear steps and teaching beginners to think like programmers, guiding learners from language fundamentals to project structure and a small application.",
      },
      experience: {
        ar: [
          "6 سنوات في تطوير سكربتات الأتمتة وأدوات داخلية وخدمات خلفية بـ Python.",
          "تعمل على معالجة البيانات وتكامل الأنظمة وبناء واجهات برمجية داخلية.",
          "درّبت متدربين جدداً على أساسيات Python وحل المشكلات وتنظيم الكود.",
        ],
        en: [
          "6 years developing automation scripts, internal tools, and backend services in Python.",
          "Works on data processing, system integration, and internal APIs.",
          "Mentors junior developers in Python fundamentals, problem solving, and clean code.",
        ],
      },
      expertise: { ar: ["أساسيات Python", "الأتمتة ومعالجة البيانات", "حل المشكلات وتنظيم الكود"], en: ["Python fundamentals", "Automation & data processing", "Problem solving & clean code"] },
    },
  },
  "artificial-intelligence": {
    longDescription: {
      ar: "مدخل مبسّط إلى الذكاء الاصطناعي ومفاهيم تعلم الآلة، يوضح كيف تُستخدم البيانات لبناء نماذج تتعلم الأنماط، وكيف يمكن تقييم النتائج وفهم حدود الاستخدام المسؤول لهذه التقنيات.",
      en: "An accessible introduction to artificial intelligence and machine learning, explaining how data helps models learn patterns, how results are evaluated, and how to understand responsible-use limitations.",
    },
    outcomes: {
      ar: ["التمييز بين AI وMachine Learning وDeep Learning.", "فهم دورة عمل مشروع تعلم آلة.", "التعرّف على تجهيز البيانات وتقييم النماذج.", "فهم مبادئ الاستخدام المسؤول للذكاء الاصطناعي."],
      en: ["Differentiate AI, machine learning, and deep learning.", "Understand a machine learning project lifecycle.", "Explore data preparation and model evaluation.", "Understand responsible AI principles."],
    },
    curriculum: [
      { title: { ar: "مفاهيم الذكاء الاصطناعي", en: "AI Concepts" }, lessons: { ar: ["ما هو الذكاء الاصطناعي؟", "AI مقابل ML وDL", "أمثلة من التطبيقات اليومية"], en: ["What is artificial intelligence?", "AI vs. ML vs. DL", "Everyday AI applications"] } },
      { title: { ar: "مدخل إلى تعلم الآلة", en: "Introduction to Machine Learning" }, lessons: { ar: ["البيانات والميزات", "التدريب والاختبار", "مفاهيم التقييم"], en: ["Data and features", "Training and testing", "Evaluation concepts"] } },
      { title: { ar: "التطبيق والمسؤولية", en: "Applications and Responsibility" }, lessons: { ar: ["حالات استخدام عملية", "حدود النماذج والتحيز", "الخصوصية والاستخدام المسؤول"], en: ["Practical use cases", "Model limitations and bias", "Privacy and responsible use"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندسة تعلّم آلة ومدرّبة ذكاء اصطناعي", en: "Machine Learning Engineer & AI Instructor" },
      bio: {
        ar: "دانا مهندسة تعلّم آلة بخبرة 7 سنوات في بناء وتقييم نماذج تعلم الآلة ومعالجة البيانات النصية والصور. تشرح مفاهيم الذكاء الاصطناعي بلغة مبسّطة وتركّز على الجانب التطبيقي والأخلاقي، من تجهيز البيانات إلى تقييم النتائج وفهم حدود النماذج.",
        en: "Dana is a machine learning engineer with 7 years of experience building and evaluating ML models across text and image data. She explains AI concepts in plain language with a focus on practical and ethical application, from data preparation to model evaluation and limitations.",
      },
      experience: {
        ar: [
          "7 سنوات في تطوير نماذج تعلم الآلة ومعالجة اللغة الطبيعية.",
          "عملت على مشاريع تصنيف وتوصية وتحليل بيانات في بيئات إنتاجية.",
          "تدرّب فرقاً ومبتدئين على مفاهيم AI المسؤولة وتقييم النماذج.",
        ],
        en: [
          "7 years developing machine learning models and natural language processing solutions.",
          "Worked on classification, recommendation, and data analysis projects in production environments.",
          "Trains teams and beginners in responsible AI concepts and model evaluation.",
        ],
      },
      expertise: { ar: ["تعلم الآلة", "معالجة اللغة الطبيعية", "تقييم النماذج وAI المسؤول"], en: ["Machine learning", "Natural language processing", "Model evaluation & responsible AI"] },
    },
  },
  "cybersecurity-fundamentals": {
    longDescription: {
      ar: "تعرّف على المبادئ الأساسية للأمن السيبراني، وأنواع التهديدات الشائعة، ومفاهيم حماية الحسابات والأنظمة والبيانات، مع التركيز على الوعي الأمني والممارسات الدفاعية الأساسية.",
      en: "Learn cybersecurity fundamentals, common threat types, and core concepts for protecting accounts, systems, and data, with an emphasis on security awareness and defensive practices.",
    },
    outcomes: {
      ar: ["فهم مبادئ السرية والسلامة والتوافر.", "التعرّف على التهديدات والثغرات الشائعة.", "تطبيق ممارسات حماية الحسابات.", "فهم أساسيات أمن الشبكات والاستجابة الأولية للحوادث."],
      en: ["Understand confidentiality, integrity, and availability.", "Recognize common threats and vulnerabilities.", "Apply account-protection practices.", "Understand network security basics and initial incident response."],
    },
    curriculum: [
      { title: { ar: "مبادئ الأمن السيبراني", en: "Cybersecurity Principles" }, lessons: { ar: ["مفهوم الأمن السيبراني", "CIA Triad", "الأصول والمخاطر والتهديدات"], en: ["Cybersecurity overview", "The CIA triad", "Assets, risks, and threats"] } },
      { title: { ar: "الحماية والوقاية", en: "Protection and Prevention" }, lessons: { ar: ["إدارة كلمات المرور والمصادقة", "مبادئ أمن الشبكات", "التحديثات والنسخ الاحتياطي"], en: ["Passwords and authentication", "Network security principles", "Updates and backups"] } },
      { title: { ar: "الوعي والاستجابة", en: "Awareness and Response" }, lessons: { ar: ["التصيد والهندسة الاجتماعية", "مقدمة إلى الاستجابة للحوادث", "ممارسات الاستخدام الآمن"], en: ["Phishing and social engineering", "Introduction to incident response", "Safe-use practices"] } },
    ],
    instructorProfile: {
      role: { ar: "مهندس أمن سيبراني ومدرّب", en: "Cybersecurity Engineer & Instructor" },
      bio: {
        ar: "طارق مهندس أمن سيبراني بخبرة 8 سنوات في حماية الشبكات والأنظمة والتعرّف على التهديدات الشائعة. عمل في مراقبة الأحداث وتحليل المخاطر وتطبيق ضوابط الحماية، ويشرح في المسار المبادئ الأساسية والوعي الأمني والممارسات العملية لحماية الحسابات والبيانات.",
        en: "Tarek is a cybersecurity engineer with 8 years of experience securing networks and systems and identifying common threats. He has worked in monitoring, risk analysis, and applying protective controls, and teaches core principles, security awareness, and practical steps to protect accounts and data.",
      },
      experience: {
        ar: [
          "8 سنوات في أمن الشبكات ومراقبة الأنظمة وتحليل التنبيهات الأمنية.",
          "شارك في تقييم المخاطر وتطبيق ضوابط الحماية وإدارة الثغرات.",
          "يقود جلسات توعية أمنية ويشرح أساسيات الاستجابة للحوادث للمبتدئين.",
        ],
        en: [
          "8 years in network security, system monitoring, and security alert analysis.",
          "Contributed to risk assessments, protective controls, and vulnerability management.",
          "Leads security awareness sessions and teaches incident response basics to beginners.",
        ],
      },
      expertise: { ar: ["أمن الشبكات", "إدارة المخاطر والثغرات", "الوعي الأمني والاستجابة للحوادث"], en: ["Network security", "Risk & vulnerability management", "Security awareness & incident response"] },
    },
  },
  "english-for-beginners": {
    longDescription: {
      ar: "مسار تمهيدي مصمّم للمبتدئين الذين يرغبون ببناء أساس واضح في اللغة الإنجليزية. يبدأ المسار بالأصوات والحروف ونطق الكلمات، ثم ينتقل إلى المفردات والعبارات اليومية وبناء الجمل البسيطة، مع تدريبات قصيرة تساعدك على استخدام اللغة في مواقف الحياة اليومية بثقة.",
      en: "An introductory path for beginners who want to build a clear foundation in English. Start with letters, sounds, and pronunciation, then move into everyday vocabulary and simple sentences through short exercises that help you use English in daily situations with confidence.",
    },
    outcomes: {
      ar: ["نطق الحروف والأصوات الإنجليزية بشكل صحيح.", "بناء جمل بسيطة للتعريف عن نفسك والآخرين.", "استخدام مفردات وعبارات يومية في المحادثات الأساسية.", "فهم الأسئلة والتعليمات البسيطة والرد عليها."],
      en: ["Pronounce English letters and sounds correctly.", "Build simple sentences to introduce yourself and others.", "Use everyday vocabulary and phrases in basic conversations.", "Understand and respond to simple questions and instructions."],
    },
    curriculum: [
      { title: { ar: "البداية مع الحروف والأصوات", en: "Letters and Sounds" }, lessons: { ar: ["الحروف الإنجليزية والأصوات الأساسية", "النطق والتهجئة الصحيحة", "الأرقام والأيام والألوان"], en: ["English letters and basic sounds", "Pronunciation and spelling", "Numbers, days, and colors"] } },
      { title: { ar: "أساسيات المحادثة اليومية", en: "Everyday Conversation Basics" }, lessons: { ar: ["التعريف بالنفس والتحية", "الأسرة والعادات اليومية", "السؤال عن الوقت والمكان"], en: ["Introducing yourself and greetings", "Family and daily routines", "Asking about time and places"] } },
      { title: { ar: "بناء جمل بسيطة", en: "Building Simple Sentences" }, lessons: { ar: ["الضمائر والفعل to be", "الأزمنة البسيطة: المضارع والماضي", "تدريب عملي على محادثة قصيرة"], en: ["Pronouns and the verb to be", "Simple present and past tenses", "Guided practice: a short conversation"] } },
    ],
    instructorProfile: {
      role: { ar: "مدرّبة لغة إنجليزية ومدربة محادثة", en: "English Language Instructor & Communication Coach" },
      bio: {
        ar: "مريم مدرّبة لغة إنجليزية بخبرة 7 سنوات في تدريس المهارات الأساسية والمحادثة للمتعلمين من مختلف الأعمار. صمّمت مسارات متدرّجة تجمع بين النطق والمفردات والقواعد والتطبيق العملي، وتركّز على بناء ثقة المتعلم واستخدام اللغة في مواقف الحياة اليومية.",
        en: "Mariam is an English language instructor with 7 years of experience teaching core skills and conversation to learners of different ages. She designs step-by-step paths combining pronunciation, vocabulary, grammar, and practice, with a focus on building confidence and using English in everyday situations.",
      },
      experience: {
        ar: [
          "7 سنوات في تدريس اللغة الإنجليزية للمبتدئين والمستويات المتوسطة.",
          "تصميم مناهج ومحتوى تدريبي يرتكز على المحادثة والمواقف اليومية.",
          "تقديم جلسات محادثة وتدريبات نطق ومتابعة فردية لتطوير التعبير والطلاقة.",
        ],
        en: [
          "7 years teaching English to beginners and intermediate learners.",
          "Designs curricula and learning content centered on conversation and everyday situations.",
          "Runs conversation sessions, pronunciation practice, and one-to-one follow-up to build fluency.",
        ],
      },
      expertise: { ar: ["تدريس المبتدئين", "النطق والمحادثة", "بناء المفردات"], en: ["Beginner instruction", "Pronunciation & conversation", "Vocabulary building"] },
    },
  },
  "intermediate-english": {
    longDescription: {
      ar: "مسار موجّه لمن لديه أساسيات اللغة ويرغب بالانتقال إلى مستوى أكثر طلاقة واستقلالية. يعمل على توسيع المفردات وبناء الجمل المركبة، وتطوير مهارات المحادثة والاستماع والقراءة، مع مراجعة القواعد الأكثر استخداماً والتدرّب على التعبير عن الأفكار والآراء بجمل أوضح.",
      en: "A path for learners who have the basics and want to move toward greater fluency and independence. Expand vocabulary, build complex sentences, and develop speaking, listening, and reading skills while reviewing essential grammar and practicing how to express ideas and opinions clearly.",
    },
    outcomes: {
      ar: ["التحدث بجمل مركبة عن مواضيع مألوفة.", "فهم المحادثات والنصوص متوسطة الطول.", "استخدام الأزمنة والقواعد الأساسية بدقة أكبر.", "كتابة فقرة قصيرة مترابطة والتعبير عن رأيك."],
      en: ["Speak in complex sentences about familiar topics.", "Understand medium-length conversations and texts.", "Use core tenses and grammar with greater accuracy.", "Write a short connected paragraph and express your opinion."],
    },
    curriculum: [
      { title: { ar: "توسيع المفردات والتعبيرات", en: "Expanding Vocabulary and Expressions" }, lessons: { ar: ["المفردات حسب المواقف", "التعبيرات الشائعة والمتشابهات", "الاستماع وتمييز الكلمات"], en: ["Topic-based vocabulary", "Common expressions and word pairs", "Listening and distinguishing words"] } },
      { title: { ar: "القواعد للمستوى المتوسط", en: "Intermediate Grammar" }, lessons: { ar: ["الأزمنة الماضية والمستقبلية", "الجمل الشرطية والأفعال المساعدة", "بناء الجمل المركبة"], en: ["Past and future tenses", "Conditionals and modal verbs", "Building complex sentences"] } },
      { title: { ar: "المحادثة والقراءة", en: "Speaking and Reading" }, lessons: { ar: ["محادثة: السفر والعمل والدراسة", "قراءة نصوص قصيرة واستخراج الأفكار", "تدريب على التعبير عن الرأي"], en: ["Conversations: travel, work, and study", "Reading short texts for main ideas", "Practice expressing opinions"] } },
    ],
    instructorProfile: {
      role: { ar: "مدرّبة لغة إنجليزية ومدربة محادثة", en: "English Language Instructor & Communication Coach" },
      bio: {
        ar: "مريم مدرّبة لغة إنجليزية بخبرة 7 سنوات في تدريس المهارات الأساسية والمحادثة للمتعلمين من مختلف الأعمار. صمّمت مسارات متدرّجة تجمع بين النطق والمفردات والقواعد والتطبيق العملي، وتركّز على بناء ثقة المتعلم واستخدام اللغة في مواقف الحياة اليومية.",
        en: "Mariam is an English language instructor with 7 years of experience teaching core skills and conversation to learners of different ages. She designs step-by-step paths combining pronunciation, vocabulary, grammar, and practice, with a focus on building confidence and using English in everyday situations.",
      },
      experience: {
        ar: [
          "7 سنوات في تدريس اللغة الإنجليزية للمبتدئين والمستويات المتوسطة.",
          "تصميم مناهج ومحتوى تدريبي يرتكز على المحادثة والمواقف اليومية.",
          "تقديم جلسات محادثة وتدريبات نطق ومتابعة فردية لتطوير التعبير والطلاقة.",
        ],
        en: [
          "7 years teaching English to beginners and intermediate learners.",
          "Designs curricula and learning content centered on conversation and everyday situations.",
          "Runs conversation sessions, pronunciation practice, and one-to-one follow-up to build fluency.",
        ],
      },
      expertise: { ar: ["المحادثة للمستوى المتوسط", "القواعد التطبيقية", "القراءة والاستماع"], en: ["Intermediate conversation", "Applied grammar", "Reading & listening"] },
    },
  },
};

export const COURSES = COURSE_BASE.map((course) => ({
  ...course,
  ...COURSE_DETAILS[course.slug],
}));

export const FEATURED_COURSES = COURSES.filter((course) => course.isFeatured);
