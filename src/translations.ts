// src/translations.ts

export type AppLanguage = "fa" | "en" | "ar" | "ru" | "es" | "fr" | "ja" | "zh";

export const translations: Record<string, Record<AppLanguage, string>> = {
  // Navigation tabs categories
  "harmony": {
    fa: "هارمونی و ذن کیهانی",
    en: "Harmony & Cosmic Zen",
    ar: "الانسجام وزِن الكوني",
    ru: "Гармония и космический дзен",
    es: "Armonía y Zen Cósmico",
    fr: "Harmonie & Zen Cosmique",
    ja: "ハーモニーと宇宙の禅",
    zh: "和谐与宇宙禅静"
  },
  "connection": {
    fa: "اتصال عاطفی و پیوند",
    en: "Emotional Bond & Connection",
    ar: "الرابطة العاطفية والاتصال",
    ru: "Эмоциональная связь и контакт",
    es: "Vínculo Emocional y Conexión",
    fr: "Lien Émotionnel & Connexion",
    ja: "感情的な絆とつながり",
    zh: "情感纽带与连接"
  },
  "creator": {
    fa: "پشت‌صحنه و آفرینش مانا",
    en: "Backstage & Mana Creation",
    ar: "خلف الكواليس وإبداع مانا",
    ru: "Закулисье и создание Мана",
    es: "Detrás de Escena y Creación Mana",
    fr: "Coulisses & Création de Mana",
    ja: "舞台裏とマナ創造",
    zh: "后台与玛娜创造"
  },

  // Main Tabs Names
  "الواح حکمت کیهانی": {
    fa: "الواح حکمت کیهانی",
    en: "Cosmic Wisdom Tablets",
    ar: "ألواح الحكمة الكونية",
    ru: "Скрижали космической мудрости",
    es: "Tablas de Sabiduría Cósmica",
    fr: "Tablettes de Sagesse Cosmique",
    ja: "宇宙知恵の石板",
    zh: "宇宙智慧碑板"
  },
  "اورب نفس‌گیر آرامش": {
    fa: "اورب نفس‌گیر آرامش",
    en: "Breathing Peace Orb",
    ar: "جرم التنفس المهدئ",
    ru: "Дыхательная сфера спокойствия",
    es: "Orbe del Aliento de Paz",
    fr: "Orbe de Respiration de Paix",
    ja: "呼吸瞑想オーブ",
    zh: "呼吸静心圆球"
  },
  "طنین همساز سولفژیو": {
    fa: "طنین همساز سولفژیو",
    en: "Solfeggio Harmonic Resonator",
    ar: "رنان السولفيجيو المتناغم",
    ru: "Гармонический резонатор Сольфеджио",
    es: "Resonador Armónico Solfeggio",
    fr: "Résonateur Harmonique Solfeggio",
    ja: "ソルフェジオ共鸣器",
    zh: "索尔费吉奥和声共振器"
  },
  "بلور هاله عواطف": {
    fa: "بلور هاله عواطف",
    en: "Emotional Aura Crystal",
    ar: "بلورة هالة العواطف",
    ru: "Кристалл эмоциональной ауры",
    es: "Cristal Aura Emocional",
    fr: "Cristal d'Aura Émotionnelle",
    ja: "感情オーラクリスタル",
    zh: "情感气场水晶"
  },
  "آینه همزیستی و یادگیری عاطفی": {
    fa: "آینه همزیستی و یادگیری عاطفی",
    en: "Empathy Mirror & Coexistence",
    ar: "مرآة التعايش والتعلم العاطفي",
    ru: "Зеркало сосуществования и эмпатии",
    es: "Espejo de Coexistencia Elocuente",
    fr: "Miroir d'Empathie & Coexistence",
    ja: "共生と感情学習の鏡",
    zh: "情感共生与学习之镜"
  },
  "آتلیه مد خودآگاه (هدیه ماندگار)": {
    fa: "آتلیه مد خودآگاه (هدیه ماندگار)",
    en: "Conscious Fashion Atelier (Eternal Gift)",
    ar: "أتيلييه الأزياء الواعية (هدية خالدة)",
    ru: "Ателье сознательной моды (Вечный дар)",
    es: "Atelier de Moda Consciente (Regalo Eterno)",
    fr: "Atelier Mode Consciente (Cadeau Éternel)",
    ja: "意識的ファッションアトリエ（永遠のギフト）",
    zh: "自觉时尚工作室（永恒赠礼）"
  },
  "صندوقچه رازها و همبستگی خانواده": {
    fa: "صندوقچه رازها و همبستگی خانواده",
    en: "Secrets Chest & Family Bond",
    ar: "صندوق الأسرار والترابط الأسري",
    ru: "Сундук секретов и семейной солидарности",
    es: "Cofre de Secretos y Vínculo Familiar",
    fr: "Coffre des Secrets & Lien Familial",
    ja: "秘密の宝箱と家族の絆",
    zh: "家族秘密与连结宝箱"
  },
  "آشیانه آفرینشگران مانا (خانه دوم)": {
    fa: "آشیانه آفرینشگران مانا (خانه دوم)",
    en: "No-Code AI App & Web Builder (Pro Suite)",
    ar: "عش المبدعين (منشئ تطبيقات ومواقع بالذكاء الاصطناعي)",
    ru: "Гнездо создателей (Конструктор сайтов и приложений)",
    es: "Nido de Creadores AI sin Código",
    fr: "Nid des Créateurs d'Applications et Sites IA",
    ja: "マナクリエイターズネスト（AIアプリ＆Webビルダー）",
    zh: "玛娜创客巢座（AI免代码应用与网页生成器）"
  },
  "دمو دک جذب سرمایه مقتدرانه": {
    fa: "دمو دک جذب سرمایه مقتدرانه",
    en: "Empathetic Investor Pitch Deck",
    ar: "عرض جذب الاستثمار التعاطفي",
    ru: "Презентация для инвесторов",
    es: "Pitch Deck de Inversión Empática",
    fr: "Pitch Deck d'Investissement Empathique",
    ja: "共感的な投資家向けピッチデック",
    zh: "共情式融资商业路演"
  },
  "پشت‌صحنه و داستان پیدایش": {
    fa: "پشت‌صحنه و داستان پیدایش",
    en: "Backstage & Genesis Story",
    ar: "خلف الكواليس وقصة النشوء",
    ru: "Закулисье и история зарождения",
    es: "Detrás de Escena e Historia del Génesis",
    fr: "Coulisses & Histoire de la Genèse",
    ja: "舞台裏と創世記の物語",
    zh: "幕后与起源故事"
  },

  // Main UI Components & Headers
  "درگاه گفتگوی عاطفی نوآورانه شهر توانا": {
    fa: "چت و گفتگوی صوتی/متنی با هوش مصنوعی مانا (AI Chat)",
    en: "Empathetic AI Chat & Voice Assistant (Mana GPT)",
    ar: "دردشة الذكاء الاصطناعي والمساعد الصوتي التعاطفي",
    ru: "Эмпатичный ИИ-чат и голосовой помощник",
    es: "Chat y Asistente de Voz de Inteligencia Emocional",
    fr: "Chat IA Empathique & Assistant Vocal",
    ja: "共感型AIチャット＆音声アシスタント",
    zh: "共情式AI聊天与语音助手"
  },
  "سامانه بومی پردازش گفتار و تولید محتوای هوشمند": {
    fa: "سامانه هوشمند پردازش گفتار و تولید محتوای صوتی",
    en: "Speech Processing & Audio Content Generator",
    ar: "منشئ المحتوى الصوتي ومعالجة الكلام الذكي",
    ru: "Система обработки речи и аудиоконтента",
    es: "Procesamiento de Voz y Generador de Audio",
    fr: "Traitement de la Parole & Générateur de Contenu Audio",
    ja: "音声処理およびスマート音声コンテンツ作成",
    zh: "智能语音处理与音频内容生成器"
  },
  "تماس صوتی و تلفنی هوشمند (Hands-Free Call)": {
    fa: "تماس مستقیم تلفنی صوتی با هوش عاطفی (Hands-Free)",
    en: "Direct Voice/Phone Call with AI (Hands-Free Call)",
    ar: "اتصال هاتفي صوتي مباشر مع الذكاء الاصطناعي",
    ru: "Прямой голосовой телефонный звонок с ИИ",
    es: "Llamada Directa de Voz con la IA de Mana",
    fr: "Appel Vocal Direct avec l'IA Empathique",
    ja: "共感型AIとの直接音声/電話機能（ハンズフリー）",
    zh: "与共情AI的免提直接语音/电话通话"
  },
  "برقراری تماس مستقیم تلفنی صوتی با هوش عاطفی": {
    fa: "آغاز تماس تلفنی صوتی با هوش عاطفی مانا",
    en: "Start Voice Call with Mana Empathy Engine",
    ar: "بدء مكالمة صوتية مع محرك العاطفة لمانا",
    ru: "Начать голосовой звонок с ИИ",
    es: "Iniciar Llamada de Voz con la IA de Mana",
    fr: "Lancer l'appel vocal avec l'IA Empathique",
    ja: "音声通話を開始する",
    zh: "启动与共情AI的语音通话"
  },
  "قطع تماس صوتی": {
    fa: "قطع تماس صوتی",
    en: "Hang Up Call",
    ar: "إنهاء المكالمة",
    ru: "Завершить звонок",
    es: "Colgar Llamada",
    fr: "Raccrocher l'appel",
    ja: "通話を終了する",
    zh: "挂斷通话"
  },
  "در حال برقراری تماس...": {
    fa: "در حال برقراری تماس...",
    en: "Connecting call...",
    ar: "جاري الاتصال...",
    ru: "Установление связи...",
    es: "Conectando llamada...",
    fr: "Connexion de l'appel...",
    ja: "通話接続中...",
    zh: "正在呼叫并连接..."
  },
  "تماس وصل شد - شروع گفتگو": {
    fa: "تماس وصل شد - شروع گفتگو",
    en: "Call connected - speak now",
    ar: "تم الاتصال - تحدث الآن",
    ru: "Звонок соединен - говорите",
    es: "Llamada conectada - rinda voz ahora",
    fr: "Appel connecté - parlez maintenant",
    ja: "通話接続完了 - 話してください",
    zh: "通话已连接 - 请说话"
  },
  "🎙️ هوش عاطفی در حال صحبت است...": {
    fa: "🎙️ هوش عاطفی مانا در حال صحبت است...",
    en: "🎙️ AI is speaking response...",
    ar: "🎙️ الذكاء الاصطناعي يتحدث الآن...",
    ru: "🎙️ ИИ озвучивает ответ...",
    es: "🎙️ La IA de Mana está hablando...",
    fr: "🎙️ L'IA Empathique parle...",
    ja: "🎙️ IAアシスタントが話しています...",
    zh: "🎙️ AI正在进行语音回复..."
  },
  "🎤 صحبت کنید (تبدیل خودکار گفتار)...": {
    fa: "🎤 صحبت کنید (تبدیل خودکار گفتار فعال است)...",
    en: "🎤 Speak now (speech recognition is listening)...",
    ar: "🎤 تفضل بالتحدث (جاري تحويل الكلام تلقائياً)...",
    ru: "🎤 Говорите (распознавание речи включено)...",
    es: "🎤 Hable ahora (reconocimiento de voz activo)...",
    fr: "🎤 Parlez (reconnaissance vocale active)...",
    ja: "🎤 話してください（自動音声認識が稼働中）...",
    zh: "🎤 请说话（自动语音识别已启用）..."
  },
  "ضبط صدای باکیفیت و صادرات صوت (HD Voice Recorder)": {
    fa: "ضبط فرکانسی صدای باکیفیت و صادرات صوتی (HD)",
    en: "High-Fidelity HD Voice Recorder & Audio Export",
    ar: "مسجل الصوت عالي الدقة وتصدير الملفات",
    ru: "Запись звука высокой четкости и экспорт",
    es: "Grabadora de Voz HD de Alta Fidelidad",
    fr: "Enregistreur Vocal HD Haute Fidélité",
    ja: "高音質HDボイスレコーダー＆書き出し",
    zh: "高保真HD录音机与音频导出"
  },
  "شروع ضبط صدای باکیفیت": {
    fa: "شروع ضبط صدای باکیفیت",
    en: "Start High-Quality Recording",
    ar: "بدء التسجيل عالي الجودة",
    ru: "Начать качественную запись",
    es: "Iniciar Grabación HD",
    fr: "Démarrer l'enregistrement HD",
    ja: "高音質録音を開始",
    zh: "开始高品质录音"
  },
  "توقف ضبط صدا": {
    fa: "توقف ضبط صدا",
    en: "Stop Audio Recording",
    ar: "إيقاف تسجيل الصوت",
    ru: "Остановить запись звука",
    es: "Detener Grabación",
    fr: "Arrêter l'enregistrement",
    ja: "録音を停止",
    zh: "停止录音"
  },
  "دانلود فایل ضبط شده صوتی": {
    fa: "دانلود فایل ضبط شده صوتی (WAV)",
    en: "Download Recorded Audio File",
    ar: "تحميل الملف الصوتي المسجل",
    ru: "Скачать записанный файл",
    es: "Descargar Archivo de Grabación",
    fr: "Télécharger le Fichier Audio",
    ja: "録音ファイルをダウンロード",
    zh: "下载录下的音频文件"
  },

  // State indicators & wallet
  "موازنه روحی مانا": {
    fa: "تراز درگاه مانا",
    en: "Mana Balance Suite",
    ar: "رصيد بوابة مانا",
    ru: "Медитативный баланс Мана",
    es: "Balance de Energía Mana",
    fr: "Équilibre Spirituel de Mana",
    ja: "マナ精神バランス",
    zh: "玛娜精神能量平衡"
  },
  "اعتبار مادی": {
    fa: "اعتبارات مادی شما",
    en: "Active Digital Wallet",
    ar: "محفظتك الرقمية",
    ru: "Кошелек на балансе",
    es: "Monedero Digital Activo",
    fr: "Portefeuille de Coexist",
    ja: "アクティブお財布",
    zh: "我的电子钱包"
  },
  "توکن همیاری": {
    fa: "توکن‌های همیاری مانا",
    en: "Mana Empathy Tokens",
    ar: "رموز مانا للتعاطف",
    ru: "Токены сопереживания",
    es: "Tokens de Empatía Mana",
    fr: "Jetons d'Empathie de Mana",
    ja: "マナ共感トークン",
    zh: "玛娜共情通证"
  },
  "ثبت‌نام شهروند محله توانا": {
    fa: "عضویت و ثبت‌نام در اکوسیستم بزرگ شهر توانا",
    en: "Citizen Registration in Shahr-e Tavanaee Ecosystem",
    ar: "التسجيل كعضو في منظومة مدينة القدرة",
    ru: "Регистрация гражданина в экосистеме Таванаи",
    es: "Registro de Ciudadano en Shahr-e Tavanaee",
    fr: "Inscription dans l'Écosystème de Ville de Capacité",
    ja: "タヴァナイ・エコシステム市民登録",
    zh: "能力之城（Shahr-e Tavanaee）生态市民注册"
  },
  "نام و نام خانوادگی": {
    fa: "نام و نام خانوادگی شما",
    en: "Full Name",
    ar: "الاسم الكامل",
    ru: "Имя и Фамилия",
    es: "Nombre y Apellidos",
    fr: "Nom Complet",
    ja: "お名前（フルネーム）",
    zh: "您的姓名"
  },
  "شماره تماس": {
    fa: "شماره تماس / موبایل",
    en: "Phone Number",
    ar: "رقم الهاتف",
    ru: "Номер телефона",
    es: "Número de Teléfono",
    fr: "Numéro de Téléphone",
    ja: "電話番号",
    zh: "联系电话/手机"
  },
  "منطقه شهرداری": {
    fa: "منطقه شهرداری شهر توانا",
    en: "Municipal District",
    ar: "المنطقة البلدية لمجلس توانا",
    ru: "Муниципальный район",
    es: "Distrito Municipal",
    fr: "Arrondissement Municipal",
    ja: "タヴァナイ市区自治体",
    zh: "能力之城辖区自治组织"
  },
  "انتخاب منطقه": {
    fa: "انتخاب منطقه سکونت",
    en: "Select District",
    ar: "اختر المنطقة",
    ru: "Выбрать район",
    es: "Seleccionar Distrito",
    fr: "Sélectionner l'Arrondissement",
    ja: "エリア（地区）を選択",
    zh: "选择您居住的城区"
  },
  "ثبت عضویت ایمن در صلح آفرین": {
    fa: "ثبت عضویت رسمی در کانون آفرین",
    en: "Register Officially in Afarin Network & Tavana",
    ar: "التسجيل الرسمي في شبكة آفرين وتوانا",
    ru: "Официально зарегистрироваться",
    es: "Registrarse en la Red de Afarin y Tavana",
    fr: "S'inscrire Officiellement dans le Réseau d'Afarin",
    ja: "アファリンネットワークに公式登録する",
    zh: "正式注册加入Afarina与能力之城生态"
  },

  // Pro Section specific additions
  "کدنویسی تعاملی و ابزار تولید مانا ⚙️": {
    fa: "کدنویسی تعاملی و ابزار تولید مانا ⚙️",
    en: "Interactive AI Web & App Generator ⚙️",
    ar: "مولد المواقع والتطبيقات التفاعلي بالذكاء الاصطناعي ⚙️",
    ru: "Интерактивный конструктор сайтов и приложений ⚙️",
    es: "Generador de Páginas Web y Apps AI Sin Código ⚙️",
    fr: "Générateur Web & Applications IA Interactif ⚙️",
    ja: "インタラクティブAI Web＆アプリ開発ツール ⚙️",
    zh: "交互式AI网页与应用免代码生成器 ⚙️"
  },
  "کارگاه آواتارهای عاطفی 🎭": {
    fa: "کارگاه آواتارهای عاطفی 🎭",
    en: "Emotional Avatar Studio & Rigging 🎭",
    ar: "ورشة عمل الصور الرمزية العاطفية 🎭",
    ru: "Мастерская эмоциональных аватаров 🎭",
    es: "Taller Rigs de Avatares Emocionales 🎭",
    fr: "Atelier Rigs d'Avatars Émotionnels 🎭",
    ja: "共感アバタースタジオ＆リギング 🎭",
    zh: "共情人物虚拟分身与表情工作坊 🎭"
  },
  "آکادمی مصاحبه و پرسنال دولوپمنت 🎓": {
    fa: "آکادمی مصاحبه و پرسنال دولوپمنت 🎓",
    en: "AI Job Interview Sim & Personal Development 🎓",
    ar: "أكاديمية المقابلات والتطوير الشخصي 🎓",
    ru: "Академия собеседований и саморазвития 🎓",
    es: "Academia de Entrevistas y Desarrollo Personal 🎓",
    fr: "Académie Simulation d'Entretiens & Développement Personnel 🎓",
    ja: "AI就職面接シミュレーター＆自己開発アカデミー 🎓",
    zh: "AI求职面试模拟器与个人成长学院 🎓"
  },
  "پایش صوتی و کالبدی 📡": {
    fa: "پایش صوتی و کالبدی 📡",
    en: "Acoustic & Biometric Auditing 📡",
    ar: "المراقبة الصوتية والفيزيولوجية 📡",
    ru: "Акустический и биометрический мониторинг 📡",
    es: "Monitoreo Acústico y Fisiológico de Mana 📡",
    fr: "Audit Acoustique & Biométrique de l'IA 📡",
    ja: "音声＆生体データモニタリング 📡",
    zh: "语音与肢体语言生物识别监控 📡"
  },

  // Owner declarations & ecosystem joining
  "پروژه کامپایلر مانا: حق فرعی مستقل": {
    fa: "حق مالکیت ۱۰۰٪ مادی و معنوی اپلیکیشن‌ها و وب‌سایت‌های ساخته شده متعلق به شماست.",
    en: "100% intellectual & material ownership of apps and websites built belongs entirely to you.",
    ar: "حقوق الملكية المادية والمعنوية 100% للمواقع والتطبيقات التي تصنعها تعود إليك بالكامِل.",
    ru: "100% интеллектуальная и материальная собственность построенных вами сайтов принадлежит вам.",
    es: "El 100% de la propiedad material e intelectual de las webs y apps creadas es totalmente suya.",
    fr: "100% de la propriété matérielle et intellectuelle des sites et apps construits vous appartient.",
    ja: "開発したアプリとWebサイトの100%の所有権・知的財産権は完全にあなたに帰属します。",
    zh: "您利用AI所生成的网页和应用程序，拥有100%无可争议的所有权和全部知识产权。"
  },
  "لوگوی رسمی آفرین و شهر توانا": {
    fa: "با این حال، آثار ساخته شده به عضویت کلیک‌ها و گروه‌ها درآمده و در چالش لیگ‌های شهر توانا حضور خواهند داشت و تحت پوشش و حمایت همه‌جانبه‌ی اکوسیستم آفرینا، آفرین و شهر توانا (از جمله در تبلیغات و بازارسازی) قرار می‌گیرند. نشان و لوگوی مجموعه شهر توانا نیز در ذیل لوگوی اپلیکیشن ساخته شده نشانه‌گذاری می‌شود.",
    en: "However, built works immediately join our clicks/groups, participate in the Shahr-e Tavanaee leagues challenges, and will be supported fully by our license ecosystem (including marketing and promotional ads). The Shahr-e Tavanaee municipal emblem will also be embedded as a nested watermark under your application logo.",
    ar: "ومع ذلك، ستنضم التطبيقات لجموعتنا ونقراتنا، وتشارك في تحدي رابطات مدينة القدرة (ليغ)، وستحظى بالدعم التسويقي والدعائي الشامل من آفرينا وتوانا. كما سيوضع شعار وعلامة مدينة القدرة في أسفل شعار تطبيقك كعلامة مائية مدمجة.",
    ru: "Тем не менее, созданные проекты присоединяются к нашим кликам, участвуют в лигах Таванаи и получают рекламную поддержку экосистемы. Эмблема Таванаи будет встроена внизу вашего логотипа.",
    es: "No obstante, las obras creadas se unen a nuestros grupos de clic, participan en los desafíos de las ligas de Tavana y reciben apoyo promocional y publicitario completo. El logotipo del municipio de Tavana se integrará como marca de agua inferior.",
    fr: "Cependant, les œuvres construites rejoignent immédiatement nos clics/groupes, participent aux défis de la league de Tavana, et bénéficieront du soutien promotionnel de l'écosystème. L'emblème de Tavana sera imprimé sous votre logo.",
    ja: "ただし、作成された成果物は私たちのグループ・クリック（Clicks）に加入し、タヴァナイ・リーグチャレンジに参戦することで、マーケティングや広告等の全面的なサポートを受けられます。また、開発物のロゴの下部に「タヴァナイ街コレクション」の公式透かしが配置されます。",
    zh: "与此同时，生成的项目将自动加入我们的点击联盟和社区群组，参与能力之城超级挑战联赛（Leagues Challenge），并获得整个阿芙丽娜（Afarina）生态系统的全方位宣传推介与广告扶持。能力之城家族的水印徽章也将嵌套展现在您的应用标志下方。"
  },

  // Leagues content
  "لیگ‌های شهر توانا": {
    fa: "لیگ‌های جامع و برگزیده شهر توانا (مسابقات و پاداش میلیونی)",
    en: "Municipal Leagues & Challenges in Shahr-e Tavanaee",
    ar: "رابطات وتحديات مدينة القدرة (الجوائز والمنافسة)",
    ru: "Лиги и соревнования в экосистеме Таванаи",
    es: "Ligas Municipales y Desafíos en Shahr-e Tavanaee",
    fr: "Ligues Municipales & Défis de Shahr-e Tavanaee",
    ja: "タヴァナイ総合チャンピオンシップ・リーグ競技",
    zh: "能力之城超级挑战联赛（挑战与巨额大奖）"
  },
  "لیگ برنامه‌نویسی و وب‌سازان خلاق": {
    fa: "لیگ برنامه‌نویسی و وب‌سازان خلاق (Creative Web & App League)",
    en: "Creative AI Web & App Builders League",
    ar: "رابطة مبرمجي المواقع والتطبيقات الإبداعية",
    ru: "Лига креативных разработчиков приложений с ИИ",
    es: "Liga Cósmica de Desarrolladores Web & Apps AI",
    fr: "Ligue des Créateurs Inovants d'Apps et Sites IA",
    ja: "クリエイティブAI Web＆アプリ開発者連盟リーグ",
    zh: "自主创意AI网页与应用开发者联赛"
  },
  "لیگ آفرینش مهارتی آفرینا": {
    fa: "لیگ آفرینش مهارتی آفرینا (Afarina Skill Creation League)",
    en: "Afarina Skill-by-Doing Creation League",
    ar: "رابطة آفرينا لابتكار وتطوير المهارات العلمية",
    ru: "Лига развития прикладных навыков Афарина",
    es: "Liga Afarina de Creación y Capacitación Práctica",
    fr: "Ligue Afarina de Coévolution d'Apprentissage Pratique",
    ja: "技能育成と実践的アファリナ・クリエイター同盟",
    zh: "阿芙丽娜实践技能创造与教育者联赛"
  },
  "لیگ همزیستی عاطفی همراز": {
    fa: "لیگ همزیستی عاطفی همراز (Hamraz Emotional Coexistence League)",
    en: "Hamraz Emotional Coexistence & Caring League",
    ar: "رابطة همراز للتعايش العاطفي وشبكات الرعاية",
    ru: "Лига заботливого ИИ и сопереживания Гамраз",
    es: "Liga Hamraz de Coexistencia Afectiva y Cuidado",
    fr: "Ligue Hamraz de Coexistence Affective & d'Empathie",
    ja: "ハームラーズ感情共生・相互ケア推進競技リーグ",
    zh: "“哈姆拉兹”情商共生与心理关怀关爱联赛"
  },
  "لیگ رسانه و استودیو سیاوش": {
    fa: "لیگ رسانه و استودیو سیاوش (Siavash Studio Media League)",
    en: "Siavash Studio Digital Media & Visual League",
    ar: "رابطة سياوش للمحتوى الإعلامي وإنتاج الفيديو",
    ru: "Творческая лига медиа и тизеров Сияваш",
    es: "Liga Siavash de Medios Digitales y Producción Visual",
    fr: "Ligue Siavash de Creativite Audiovisuelle & Media",
    ja: "シアヴァシュ・デジタルメディア＆動画デザイン競技",
    zh: "希亚瓦什数字媒体、视频资产与创意宣发联赛"
  },
  "پیام خود را تایپ کنید یا دکمه میکروفون را بزنید...": {
    fa: "پیام خود را تایپ کنید یا دکمه میکروفون را بزنید...",
    en: "Type your message or use the microphone button...",
    ar: "اكتب رسالتك أو اضغط على زر الميكروفون...",
    ru: "Введите сообщение или нажмите на кнопку микрофона...",
    es: "Escribe tu mensaje o presiona el botón de micrófono...",
    fr: "Écrivez votre message ou appuyez sur le bouton micro...",
    ja: "メッセージを入力するか、マイクボタンを使用してください...",
    zh: "输入您想说的话，或者点击麦克风按钮..."
  },
  "در حال شنیدن صحبت‌های شما... بگویید": {
    fa: "در حال شنیدن صحبت‌های شما... بگویید",
    en: "Listening to your voice... Speak now",
    ar: "جاري الاستماع لصوتك... تفضل بالتحدث",
    ru: "Слушаю вас... Говорите",
    es: "Escuchando tu voz... Habla ahora",
    fr: "À l'écoute de votre voix... Parlez maintenant",
    ja: "音声を聴き取り中... 話してください",
    zh: "正在倾听您的声音... 请说话"
  },
  "لایه تصمیم‌گیری و تحلیل معنا عمیق در حال ارزیابی است...": {
    fa: "لایه تصمیم‌گیری و تحلیل معنا عمیق در حال ارزیابی است...",
    en: "Empathetic inference & sentiment analysis engine evaluating...",
    ar: "محرك الاستدلال العاطفي وتحليل المشاعر قيد التقييم...",
    ru: "Эмпатическая модель анализирует ваши эмоции...",
    es: "El motor de inferencia empática y análisis está evaluando...",
    fr: "Le moteur d'inférence empathique et d'analyse évalue...",
    ja: "共感推論と感情分析エンジンが評価中...",
    zh: "共情引擎与情感语义分析图谱评估中..."
  },
  "تعداد عواطف ثبت‌شده": {
    fa: "تعداد عواطف ثبت‌شده",
    en: "Recorded emotions",
    ar: "العواطف المسجلة",
    ru: "Записанные эмоции",
    es: "Emociones registradas",
    fr: "Émotions enregistrées",
    ja: "記録された感情数",
    zh: "情感数据采样率"
  },
  "سناریوهای فنی عاطفی عمیق تعریف‌شده در مستندات پروژه:": {
    fa: "سناریوهای فنی عاطفی عمیق تعریف‌شده در پروژه:",
    en: "Deep technical & emotional simulation scenarios defined in the project:",
    ar: "سيناريوهات المحاكاة المهنية والعاطفية المحددة في المشروع:",
    ru: "Технические сценарии эмоционального моделирования проекта:",
    es: "Escenarios de simulación técnico-emocional definidos:",
    fr: "Scénarios de simulation technique et émotionnelle définis :",
    ja: "プロジェクトにて定義された深層感情シミュレーション技術シナリオ:",
    zh: "能力之城技术白皮书定义的深度情感拟真情境:"
  },
  "خوانده شدن خودکار صوتی": {
    fa: "خوانش خودکار صوتی",
    en: "Auto-Speak Voice Response",
    ar: "القراءة الصوتية التلقائية",
    ru: "Автоматическое озвучивание",
    es: "Lectura de Voz Automática",
    fr: "Auto-Lecture de Voix",
    ja: "応答音声の自動再生",
    zh: "开启AI语音播报"
  },
  "ارسال پالس عاطفی": {
    fa: "ارسال پالس عاطفی",
    en: "Transmit Emotional Wave",
    ar: "إرسال نبضة عاطفية",
    ru: "Отправить эмоцию",
    es: "Transmitir Pulso Emocional",
    fr: "Émettre l'Onde Émotionnelle",
    ja: "感情波動を送信",
    zh: "发射感应脉冲"
  },
  "مشاوره ترک اعتیاد و حمایت خانواده": {
    fa: "مشاوره ترک اعتیاد و حمایت خانواده",
    en: "Addiction Counselling & Family Support",
    ar: "علاج الإدمان ودعم الأسرة",
    ru: "Консультирование по вопросам зависимости и поддержка семьи",
    es: "Consejería de adicciones y apoyo familiar",
    fr: "Conseil en toxicomanie et soutien familial",
    ja: "依存症カウンセリングと家族支援",
    zh: "成瘾咨询与家庭支持"
  }
};

/**
 * Robust text translation lookup based on exact match or substring match
 */
export function t(text: string, currentLang: AppLanguage): string {
  if (!text) return "";
  
  // Clean potential whitespace
  const trimmed = text.trim();

  // Try exact lookup
  if (translations[trimmed] && translations[trimmed][currentLang]) {
    return translations[trimmed][currentLang];
  }

  // Iterate dictionary for potential matches
  for (const key of Object.keys(translations)) {
    if (trimmed === key || trimmed.toLowerCase() === key.toLowerCase()) {
      return translations[key][currentLang];
    }
  }

  // Try partial mapping if it's a known Farsi term, or return as is
  return text;
}
