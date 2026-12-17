const COURSE_BASE = [
  {
    id: 1, slug: "web-development",
    title: { ar: "تطوير تطبيقات الويب", en: "Web Development" },
    description: { ar: "تعلّم بناء تطبيقات ويب حديثة من الواجهة إلى الخلفية.", en: "Learn to build modern web applications from front end to back end." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "web", instructor: "Ahmed Khaled", rating: 4.9, reviews: 128,
    students: 1250, price: 49, oldPrice: 69,
    level: { ar: "متوسط", en: "Intermediate" }, isFeatured: true, status: "available",
  },
  {
    id: 2, slug: "ui-ux-design",
    title: { ar: "تصميم واجهات وتجربة المستخدم", en: "UI/UX Design" },
    description: { ar: "اكتشف أساسيات تصميم واجهات واضحة وتجارب استخدام ممتعة.", en: "Explore the foundations of clear interfaces and delightful user experiences." },
    category: { ar: "التصميم", en: "Design" }, categoryKey: "design",
    technology: "design", instructor: "Sarah Ahmed", rating: 4.8, reviews: 96,
    students: 890, price: 39, oldPrice: 55,
    level: { ar: "مبتدئ", en: "Beginner" }, isFeatured: true, status: "available",
  },
  {
    id: 3, slug: "data-analysis-python",
    title: { ar: "تحليل البيانات باستخدام Python", en: "Data Analysis with Python" },
    description: { ar: "حوّل البيانات إلى رؤى واضحة باستخدام Python وأدوات التحليل.", en: "Turn raw data into clear insights with Python and analytics tools." },
    category: { ar: "تحليل البيانات", en: "Data Analytics" }, categoryKey: "data-analytics",
    technology: "analytics", instructor: "Omar Hassan", rating: 4.9, reviews: 154,
    students: 1430, price: 59, oldPrice: 79,
    level: { ar: "متقدم", en: "Advanced" }, isFeatured: true, status: "available",
  },
  {
    id: 4, slug: "digital-marketing",
    title: { ar: "التسويق الرقمي وصناعة المحتوى", en: "Digital Marketing" },
    description: { ar: "تعلّم بناء الحملات الرقمية وصناعة محتوى يصل إلى جمهورك.", en: "Learn to build digital campaigns and create content that reaches your audience." },
    category: { ar: "التسويق", en: "Marketing" }, categoryKey: "marketing",
    technology: "marketing", instructor: "Lina Mustafa", rating: 4.7, reviews: 82,
    students: 760, price: 29, oldPrice: 45,
    level: { ar: "مبتدئ", en: "Beginner" }, isFeatured: false, status: "available",
  },
  {
    id: 5, slug: "laravel-backend",
    title: { ar: "Laravel من الصفر إلى الاحتراف", en: "Laravel From Zero to Advanced" },
    description: { ar: "ابنِ تطبيقات Backend قوية باستخدام Laravel وممارسات التطوير الحديثة.", en: "Build robust backend applications with Laravel and modern development practices." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "laravel", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "متوسط", en: "Intermediate" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 6, slug: "php-development",
    title: { ar: "تطوير PHP", en: "PHP Development" },
    description: { ar: "تعلّم أساسيات PHP واكتب تطبيقات ويب ديناميكية.", en: "Learn PHP fundamentals and build dynamic web applications." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "php", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 7, slug: "nodejs-backend",
    title: { ar: "تطوير Backend باستخدام Node.js", en: "Backend Development with Node.js" },
    description: { ar: "أنشئ خدمات وواجهات API سريعة باستخدام Node.js.", en: "Create fast services and APIs with Node.js." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "node", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "متوسط", en: "Intermediate" },
    isFeatured: false, status: "coming-soon",
  },
  {
    id: 8, slug: "python-programming",
    title: { ar: "البرمجة باستخدام Python", en: "Python Programming" },
    description: { ar: "ابدأ البرمجة بلغة مرنة واكتشف تطبيقاتها المتنوعة.", en: "Start coding with a versatile language and explore its many applications." },
    category: { ar: "البرمجة", en: "Programming" }, categoryKey: "programming",
    technology: "python", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 9, slug: "artificial-intelligence",
    title: { ar: "الذكاء الاصطناعي وتطبيقاته", en: "Artificial Intelligence & Applications" },
    description: { ar: "تعرّف على مفاهيم الذكاء الاصطناعي واستخداماته العملية.", en: "Explore AI concepts and their practical applications." },
    category: { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" }, categoryKey: "artificial-intelligence",
    technology: "ai", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: true, status: "coming-soon",
  },
  {
    id: 10, slug: "cybersecurity-fundamentals",
    title: { ar: "أساسيات الأمن السيبراني", en: "Cybersecurity Fundamentals" },
    description: { ar: "افهم أساسيات حماية الأنظمة والبيانات والممارسات الأمنية.", en: "Understand the fundamentals of protecting systems and data." },
    category: { ar: "الأمن السيبراني", en: "Cybersecurity" }, categoryKey: "cybersecurity",
    technology: "cybersecurity", instructor: null, rating: null, reviews: null, students: null,
    price: null, oldPrice: null, level: { ar: "مبتدئ", en: "Beginner" },
    isFeatured: false, status: "coming-soon",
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
      role: { ar: "مدرب تطوير ويب", en: "Web Development Instructor" },
      bio: { ar: "يركّز أحمد في هذا المسار على تبسيط مفاهيم تطوير الويب وربط الجانب النظري بالتطبيق العملي خطوة بخطوة.", en: "Ahmed focuses on making web development concepts approachable and connecting theory with guided, practical exercises." },
      expertise: { ar: ["تطوير الويب", "JavaScript", "واجهات API"], en: ["Web development", "JavaScript", "API integration"] },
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
      role: { ar: "مدربة UI/UX Design", en: "UI/UX Design Instructor" },
      bio: { ar: "تقدّم سارة مفاهيم التصميم من منظور عملي، مع التركيز على وضوح الواجهة واتساقها وسهولة استخدامها.", en: "Sarah teaches design through a practical lens, emphasizing interface clarity, consistency, and usability." },
      expertise: { ar: ["UX Research", "تصميم الواجهات", "النماذج الأولية"], en: ["UX research", "Interface design", "Prototyping"] },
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
      role: { ar: "مدرب تحليل بيانات", en: "Data Analytics Instructor" },
      bio: { ar: "يساعد عمر المتعلمين على فهم البيانات عملياً، من تجهيزها وتنظيفها إلى قراءة الأنماط وتقديم النتائج.", en: "Omar guides learners through practical data work, from preparation and cleaning to identifying patterns and presenting findings." },
      expertise: { ar: ["Python", "تحليل البيانات", "تصوير البيانات"], en: ["Python", "Data analysis", "Data visualization"] },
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
      role: { ar: "مدربة تسويق رقمي", en: "Digital Marketing Instructor" },
      bio: { ar: "تركّز لينا على تحويل أفكار التسويق إلى خطط محتوى وحملات قابلة للقياس والتحسين.", en: "Lina focuses on turning marketing ideas into measurable content plans and campaigns." },
      expertise: { ar: ["استراتيجية المحتوى", "الحملات الرقمية", "تحليل الأداء"], en: ["Content strategy", "Digital campaigns", "Performance analysis"] },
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
  },
};

export const COURSES = COURSE_BASE.map((course) => ({
  ...course,
  ...COURSE_DETAILS[course.slug],
}));

export const FEATURED_COURSES = COURSES.filter((course) => course.isFeatured);
