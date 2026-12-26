const FALLBACK_MENU = {
  categories: [
    { id: 'v60', ar: 'قهوة V60', en: 'V60 Coffee' },
    { id: 'hot-coffee', ar: 'القهوة الساخنة', en: 'Hot Coffee' },
    { id: 'jabana', ar: 'الجبنة السودانية', en: 'Sudanese Jabana' },
    { id: 'tea', ar: 'الشاي والأعشاب', en: 'Tea & Herbs' },
    { id: 'warm', ar: 'مشروبات دافئة', en: 'Warm Drinks' },
    { id: 'cold', ar: 'المشروبات الباردة', en: 'Cold Drinks' },
    { id: 'frappuccino', ar: 'فرابتشينو', en: 'Frappuccino' },
    { id: 'juices', ar: 'العصائر', en: 'Fresh Juices' },
    { id: 'mojito', ar: 'الموهيتو', en: 'Mojito' }
  ],
  items: [
    { id: 'v60-hot', category: 'v60', ar: 'ساخن', en: 'Hot V60', price: 14, kcal: 5, descAr: 'قهوة مقطرة يدوياً بقوام خفيف ونكهة صافية.', descEn: 'Hand-poured drip with a light body and clean flavor.' },
    { id: 'v60-iced', category: 'v60', ar: 'بارد', en: 'Iced V60', price: 14, kcal: 5, descAr: 'قهوة مقطرة على الثلج تبرز النكهات الفاكهية والمنعشة.', descEn: 'Flash-chilled pour-over coffee highlighting bright, refreshing notes.' },

    { id: 'espresso', category: 'hot-coffee', ar: 'إسبريسو', en: 'Espresso', price: 8, kcal: 5, descAr: 'جرعة إسبريسو مركزة بكريما ذهبية غنية.', descEn: 'Rich, concentrated espresso shot topped with golden crema.' },
    { id: 'americano', category: 'hot-coffee', ar: 'أمريكانو', en: 'Americano', price: 8, kcal: 5, descAr: 'إسبريسو ممزوج بالماء الساخن لمذاق سلس ومتوازن.', descEn: 'Smooth espresso diluted with hot water for a clean finish.' },
    { id: 'cappuccino', category: 'hot-coffee', ar: 'كابتشينو', en: 'Cappuccino', price: 12, kcal: 95, descAr: 'إسبريسو مع حليب مبخر ورغوة كثيفة ومخملية.', descEn: 'Classic espresso with steamed milk and thick velvety microfoam.' },
    { id: 'cortado', category: 'hot-coffee', ar: 'كورتادو', en: 'Cortado', price: 11, kcal: 65, descAr: 'توازن مثالي بين الإسبريسو وكمية متساوية من الحليب الدافئ.', descEn: 'Equal parts rich espresso and silky warm milk.' },
    { id: 'latte', category: 'hot-coffee', ar: 'لاتيه', en: 'Latte', price: 13, kcal: 180, descAr: 'إسبريسو ناعم مع حليب مبخر وطبقة رغوة خفيفة.', descEn: 'Creamy steamed milk poured over smooth specialty espresso.' },
    { id: 'flat-white', category: 'hot-coffee', ar: 'فلات وايت', en: 'Flat White', price: 12, kcal: 130, descAr: 'إسبريسو مزدوج مع حليب مخملي بقوام غني.', descEn: 'Double ristretto-style espresso with silky microfoam.' },
    { id: 'mocha', category: 'hot-coffee', ar: 'موكا', en: 'Mocha', price: 13, kcal: 260, descAr: 'مزيج فاخر من الإسبريسو والشوكولاتة الداكنة والحليب.', descEn: 'Espresso blended with rich dark chocolate and steamed milk.' },
    { id: 'spanish-latte', category: 'hot-coffee', ar: 'سبانيش لاتيه', en: 'Spanish Latte', price: 13, kcal: 220, featured: true, descAr: 'الأكثر طلباً؛ إسبريسو مع حليب مبخر ولمسة حليب مكثف محلى.', descEn: 'House favorite; espresso with steamed milk and sweet condensed milk.' },
    { id: 'coffee-of-the-day', category: 'hot-coffee', ar: 'قهوة اليوم', en: 'Coffee of the Day', price: 10, kcal: 5, descAr: 'محصول يومي مختار بعناية ومحضر طازجاً.', descEn: 'Freshly brewed daily selection of specialty filter coffee.' },
    { id: 'turkish-coffee', category: 'hot-coffee', ar: 'قهوة تركية', en: 'Turkish Coffee', price: 7, kcal: 5, descAr: 'قهوة تركية أصيلة مطحونة ناعماً برغوة تقليدية.', descEn: 'Traditional finely ground Turkish coffee brewed to perfection.' },

    { id: 'sudanese-jabana', category: 'jabana', ar: 'جبنة سودانية', en: 'Sudanese Jabana', price: 7, kcal: 5, descAr: 'فنجان قهوة سودانية أصيلة محمصة بتوابل عطرية دافئة.', descEn: 'Authentic Sudanese spiced coffee served in a traditional cup.' },
    { id: 'sudanese-jabana-pot', category: 'jabana', ar: 'جبنة سودانية في جبنة', en: 'Sudanese Jabana (Full Pot)', price: 20, kcal: 5, featured: true, descAr: 'تقديم متكامل في إناء الجبنة الفخاري التقليدي للمشاركة والأجواء الدافئة.', descEn: 'Signature full clay Jabana pot brewed with aromatic spices for sharing.' },

    { id: 'red-tea', category: 'tea', ar: 'شاي أحمر', en: 'Red Tea', price: 5, kcal: 2, descAr: 'شاي أحمر فاخر مخدر على الأصول.', descEn: 'Classic full-bodied black tea steeped to perfection.' },
    { id: 'green-tea', category: 'tea', ar: 'شاي أخضر', en: 'Green Tea', price: 5, kcal: 2, descAr: 'شاي أخضر نقي وخفيف بطعم منعش.', descEn: 'Light and refreshing pure green tea leaves.' },
    { id: 'green-tea-mint', category: 'tea', ar: 'شاي أخضر بالنعناع', en: 'Green Tea with Mint', price: 5, kcal: 2, descAr: 'شاي أخضر ممزوج بأوراق النعناع الطازج.', descEn: 'Soothing green tea infused with fresh mint leaves.' },
    { id: 'fresh-mint', category: 'tea', ar: 'نعناع', en: 'Fresh Mint', price: 4, kcal: 2, descAr: 'منقوع أوراق النعناع الطازج المهدئ.', descEn: 'Fragrant infusion of freshly picked mint leaves.' },
    { id: 'hot-karkadeh', category: 'tea', ar: 'كركدي', en: 'Hot Karkadeh', price: 5, kcal: 5, descAr: 'مشروب الكركديه الدافئ بنكهة طبيعية منعشة.', descEn: 'Warm ruby-red hibiscus infusion with tangy floral notes.' },
    { id: 'ginger-lemon', category: 'tea', ar: 'زنجبيل بالليمون', en: 'Ginger Lemon', price: 6, kcal: 10, descAr: 'زنجبيل طازج دافئ مع عصرة ليمون منعشة.', descEn: 'Warm fresh ginger brewed with zesty lemon.' },
    { id: 'ginger-orange', category: 'tea', ar: 'زنجبيل بالبرتقال', en: 'Ginger Orange', price: 7, kcal: 25, descAr: 'مزيج دافئ من الزنجبيل الطازج والبرتقال الطبيعي.', descEn: 'Aromatic fresh ginger paired with sweet citrus orange.' },
    { id: 'milk-tea', category: 'tea', ar: 'شاي حليب', en: 'Milk Tea', price: 6, kcal: 110, descAr: 'شاي أحمر غني ممزوج بالحليب الدافئ.', descEn: 'Smooth, comforting black tea blended with warm milk.' },
    { id: 'spiced-milk-tea', category: 'tea', ar: 'شاي حليب مقنن', en: 'Spiced Milk Tea', price: 6, kcal: 110, descAr: 'شاي حليب على الطريقة الخاصة ببهارات عطرية متوازنة.', descEn: 'Traditional spiced milk tea with warm aromatic cardamom notes.' },
    { id: 'red-tea-pot', category: 'tea', ar: 'براد شاي أحمر', en: 'Red Tea Pot', price: 15, kcal: 5, descAr: 'إبريق شاي أحمر مثالي للجلسات والمشاركة.', descEn: 'Generous pot of freshly brewed red tea for sharing.' },
    { id: 'milk-tea-pot', category: 'tea', ar: 'براد شاي حليب', en: 'Milk Tea Pot', price: 20, kcal: 300, descAr: 'إبريق شاي حليب ساخن وكريمي للجلسات.', descEn: 'Full pot of rich, creamy hot milk tea for the table.' },

    { id: 'hot-chocolate', category: 'warm', ar: 'هوت تشوكليت', en: 'Hot Chocolate', price: 12, kcal: 230, descAr: 'شوكولاتة ساخنة غنية وكريمية لمزاج دافئ.', descEn: 'Velvety, indulgent hot chocolate crafted for cozy moments.' },
    { id: 'sahlab', category: 'warm', ar: 'سحلب', en: 'Sahlab', price: 12, kcal: 280, descAr: 'سحلب تقليدي دافئ بقوام كريمي ورشة قرفة.', descEn: 'Creamy traditional winter sahlab dusted with warm cinnamon.' },
    { id: 'hot-cider', category: 'warm', ar: 'هوت سيدر', en: 'Hot Cider', price: 7, kcal: 95, descAr: 'عصير تفاح دافئ متبل بالقرفة والقرنفل.', descEn: 'Warm spiced apple cider with comforting cinnamon notes.' },

    { id: 'mazaj-fal-iced-tea', category: 'cold', ar: 'آيس تي مزاج فال', en: 'Mazaj Fal Iced Tea', price: 8, kcal: 10, featured: true, descAr: 'خلطة مزاج فال الخاصة للشاي المثلج المنعش.', descEn: 'Our signature house-crafted chilled iced tea blend.' },
    { id: 'peach-iced-tea', category: 'cold', ar: 'آيس تي خوخ', en: 'Peach Iced Tea', price: 8, kcal: 15, descAr: 'شاي مثلج بنكهة الخوخ الناضج والمنعش.', descEn: 'Chilled tea infused with sweet, juicy peach flavor.' },
    { id: 'orange-iced-tea', category: 'cold', ar: 'آيس تي برتقال', en: 'Orange Iced Tea', price: 9, kcal: 20, descAr: 'شاي مثلج بلمسة حمضية منعشة من البرتقال.', descEn: 'Crisp iced tea balanced with bright citrus orange.' },
    { id: 'lemon-iced-tea', category: 'cold', ar: 'آيس تي ليمون', en: 'Lemon Iced Tea', price: 7, kcal: 10, descAr: 'شاي مثلج كلاسيكي مع الليمون المنعش.', descEn: 'Classic chilled iced tea with a refreshing lemon twist.' },
    { id: 'iced-americano', category: 'cold', ar: 'آيس أمريكانو', en: 'Iced Americano', price: 8, kcal: 5, descAr: 'إسبريسو بارد مع الماء والثلج لنكهة نقية.', descEn: 'Crisp espresso poured over cold water and crystal ice.' },
    { id: 'iced-latte', category: 'cold', ar: 'آيس لاتيه', en: 'Iced Latte', price: 13, kcal: 180, descAr: 'إسبريسو ممزوج بالحليب البارد والثلج.', descEn: 'Chilled espresso layered with cold milk over ice.' },
    { id: 'iced-spanish', category: 'cold', ar: 'آيس سبانيش', en: 'Iced Spanish Latte', price: 14, kcal: 220, descAr: 'إسبريسو مثلج مع الحليب البارد والحليب المكثف المحلى.', descEn: 'Iced espresso swirled with cold milk and sweet condensed milk.' },
    { id: 'iced-mocha', category: 'cold', ar: 'آيس موكا', en: 'Iced Mocha', price: 15, kcal: 260, descAr: 'قهوة مثلجة غنية بالشوكولاتة والحليب البارد.', descEn: 'Chilled espresso blended with rich chocolate and milk over ice.' },
    { id: 'iced-matcha', category: 'cold', ar: 'آيس ماتشا', en: 'Iced Matcha', price: 15, kcal: 190, descAr: 'ماتشا يابانية فاخرة مخفوقة مع الحليب البارد والثلج.', descEn: 'Ceremonial-grade matcha whisked with cold milk over ice.' },
    { id: 'freddo', category: 'cold', ar: 'الفريدو', en: 'Freddo', price: 8, kcal: 220, descAr: 'قهوة باردة مخفوقة بقوام رغوي منعش.', descEn: 'Chilled whipped coffee with a smooth, frothy texture.' },
    { id: 'soft-drinks', category: 'cold', ar: 'مشروبات غازية', en: 'Soft Drinks', price: 3, kcal: 140, descAr: 'تشكيلة مشروبات غازية باردة.', descEn: 'Assorted ice-cold carbonated soft drinks.' },
    { id: 'mineral-water', category: 'cold', ar: 'مياه معدنية', en: 'Mineral Water', price: 1, kcal: 0, descAr: 'مياه شرب معدنية نقية ومبردة.', descEn: 'Pure, chilled bottled mineral water.' },
    { id: 'diet-soft-drink', category: 'cold', ar: 'دايت', en: 'Diet Soft Drink', price: 3, kcal: 0, descAr: 'مشروب غازي دايت خالٍ من السعرات الحرارية.', descEn: 'Zero-calorie chilled diet soft drink.' },

    { id: 'chocolate-frappuccino', category: 'frappuccino', ar: 'شوكلاته', en: 'Chocolate Frappuccino', price: 13, kcal: 300, descAr: 'مشروب مثلج كريمي مخفوق بنكهة الشوكولاتة الغنية.', descEn: 'Ice-blended creamy chocolate frappuccino.' },
    { id: 'vanilla-frappuccino', category: 'frappuccino', ar: 'فانيليا', en: 'Vanilla Frappuccino', price: 13, kcal: 240, descAr: 'مشروب مثلج ناعم بنكهة الفانيليا الطبيعية.', descEn: 'Smooth ice-blended vanilla bean frappuccino.' },
    { id: 'oreo-frappuccino', category: 'frappuccino', ar: 'أوريو', en: 'Oreo Frappuccino', price: 13, kcal: 350, descAr: 'مزيج مثلج وكريمي مع قطع بسكويت الأوريو المقرمش.', descEn: 'Creamy ice-blended treat loaded with crushed Oreo cookies.' },

    { id: 'fresh-orange', category: 'juices', ar: 'برتقال', en: 'Fresh Orange', price: 12, kcal: 150, descAr: 'عصير برتقال طبيعي طازج 100%.', descEn: '100% freshly squeezed natural orange juice.' },
    { id: 'fresh-mango', category: 'juices', ar: 'مانجو', en: 'Fresh Mango', price: 12, kcal: 180, descAr: 'عصير مانجو طبيعي كثيف ومنعش.', descEn: 'Rich, velvety fresh mango juice.' },
    { id: 'fresh-strawberry', category: 'juices', ar: 'فراولة', en: 'Fresh Strawberry', price: 12, kcal: 90, descAr: 'عصير فراولة طازج بنكهة طبيعية حلوة.', descEn: 'Vibrant and refreshing freshly blended strawberry juice.' },
    { id: 'lemon-mint', category: 'juices', ar: 'ليمون بالنعناع', en: 'Lemon Mint', price: 9, kcal: 50, descAr: 'ليمون طازج مخفوق مع أوراق النعناع والثلج.', descEn: 'Zesty fresh lemon blended with cool mint leaves.' },
    { id: 'tabaldi', category: 'juices', ar: 'تبلدي', en: 'Tabaldi (Baobab)', price: 9, kcal: 100, descAr: 'عصير التبلدي السوداني الطبيعي المنعش.', descEn: 'Traditional refreshing Sudanese baobab fruit drink.' },
    { id: 'aradeib', category: 'juices', ar: 'عرديب', en: 'Aradeib (Tamarind)', price: 9, kcal: 100, descAr: 'عصير العرديب (التمر هندي) الطبيعي البارد.', descEn: 'Chilled natural tamarind drink with a sweet-tangy balance.' },
    { id: 'cold-karkadeh', category: 'juices', ar: 'كركدي', en: 'Cold Karkadeh', price: 9, kcal: 100, descAr: 'عصير كركديه بارد ومنعش بطعم متوازن.', descEn: 'Chilled ruby hibiscus drink served over ice.' },

    { id: 'mazaj-fal-mojito', category: 'mojito', ar: 'موهيتو مزاج فال', en: 'Mazaj Fal Mojito', price: 11, kcal: 180, featured: true, descAr: 'موهيتو مزاج فال المميز بنكهة فوارة منعشة.', descEn: 'Our signature sparkling Mazaj Fal house mojito.' },
    { id: 'blue-mojito', category: 'mojito', ar: 'موهيتو بلو', en: 'Blue Mojito', price: 11, kcal: 160, descAr: 'موهيتو أزرق فوار مع النعناع وشرائح الليمون.', descEn: 'Vibrant blue citrus mojito with fresh mint and lime.' },
    { id: 'strawberry-mojito', category: 'mojito', ar: 'موهيتو فراولة', en: 'Strawberry Mojito', price: 11, kcal: 175, descAr: 'موهيتو فوار بنكهة الفراولة الطازجة والنعناع.', descEn: 'Sparkling strawberry mojito muddled with fresh mint.' },
    { id: 'peach-mojito', category: 'mojito', ar: 'موهيتو خوخ', en: 'Peach Mojito', price: 11, kcal: 170, descAr: 'موهيتو منعش بنكهة الخوخ والليمون.', descEn: 'Crisp sparkling mojito infused with sweet peach.' },
    { id: 'passion-fruit-mojito', category: 'mojito', ar: 'موهيتو باشن فروت', en: 'Passion Fruit Mojito', price: 11, kcal: 180, descAr: 'موهيتو استوائي بنكهة الباشن فروت المنعشة.', descEn: 'Tropical passion fruit sparkling mojito with lime and mint.' },
    { id: 'mango-mojito', category: 'mojito', ar: 'موهيتو مانجو', en: 'Mango Mojito', price: 12, kcal: 190, descAr: 'موهيتو فوار غني بنكهة المانجو الاستوائية.', descEn: 'Refreshing sparkling mojito blended with juicy mango.' }
  ]
};

const UI_TEXT = {
  ar: {
    brandName: 'مزاج فال',
    brandSub: 'الرياض • مقهى مختص',
    vat: '    شاملة ضريبة القيمة المضافة 15%',
    vatShort: 'شامل ضريبة 15%',
    heroTitle: 'مزاجك ببدأ من هِنا',
    heroSubtitleHtml: 'تشكيلة منتقاة من القهوة المختصة، الجبنة السودانية الأصيلة،<br class="sm:hidden" /> والمشروبات المنعشة المحضّرة بعناية لكل لحظة.',
    searchPlaceholder: 'ابحث عن مشروبك المفضل...',
    allCategory: 'الكل',
    currency: 'ريال',
    kcal: 'سعرة',
    signature: 'اختيار مزاج فال',
    emptyTitle: 'لا توجد نتائج مطابقة',
    emptySub: 'جرّب البحث بكلمة أخرى أو تصفّح جميع التصنيفات.',
    resetBtn: 'عرض كل الأصناف',
    footerBrand: 'مزاج فال',
    footerLocation: 'الرياض • مقهى مختص',
    followUs: 'تابعنا على',
    langToggle: 'EN'
  },
  en: {
    brandName: 'Mazaj Fal',
    brandSub: 'Riyadh • Specialty Café',
    vat: ' prices inclusive of 15% VAT',
    vatShort: '15% VAT Included',
    heroTitle: 'Your Mood Starts Here',
    heroSubtitleHtml: 'A curated selection of specialty coffee, authentic Sudanese Jabana,<br class="sm:hidden" /> and refreshing signature drinks crafted for every moment.',
    searchPlaceholder: 'Search your favorite drink...',
    allCategory: 'All',
    currency: 'SAR',
    kcal: 'kcal',
    signature: 'Signature',
    emptyTitle: 'No matching items found',
    emptySub: 'Try another keyword or browse all categories.',
    resetBtn: 'Show All Items',
    footerBrand: 'Mazaj Fal',
    footerLocation: 'Riyadh • Specialty Café',
    followUs: 'Follow Us',
    langToggle: 'عربي'
  }
};

let state = {
  lang: 'ar',
  activeCategory: 'all',
  searchQuery: '',
  menuData: FALLBACK_MENU
};

function getCategorySVG(category) {
  const svgs = {
    'v60': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14h32L36 32v6h-8v-6L16 14z"/><path d="M22 38h20l4 14a4 4 0 01-4 4H22a4 4 0 01-4-4l4-14z"/><path d="M32 38v6"/></svg>`,
    'hot-coffee': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26h28v14a12 12 0 01-12 12h-4a12 12 0 01-12-12V26z"/><path d="M42 29h4a6 6 0 010 12h-4"/><path d="M22 18c0-3 2-4 2-7M30 18c0-3 2-4 2-7"/></svg>`,
    'jabana': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="40" r="14"/><path d="M28 26l1-12h6l1 12"/><path d="M44 35c5-2 7 3 5 8-1 3-4 4-6 4"/><path d="M26 14h12"/></svg>`,
    'tea': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 24h28v16a10 10 0 01-10 10h-8a10 10 0 01-10-10V24z"/><path d="M44 28h4a5 5 0 010 10h-4"/><path d="M28 24v12"/><rect x="24" y="36" width="8" height="8" rx="1.5"/></svg>`,
    'warm': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28h32l-3 20a6 6 0 01-6 5H25a6 6 0 01-6-5l-3-20z"/><path d="M22 20c0-3 2-4 2-7M32 19c0-3 2-4 2-7M42 20c0-3 2-4 2-7"/></svg>`,
    'cold': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20h24l-3 32a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-32z"/><path d="M18 20h28"/><path d="M35 8l-3 12"/><rect x="26" y="30" width="7" height="7" rx="1.5" transform="rotate(12 26 30)"/><rect x="33" y="40" width="6" height="6" rx="1.5" transform="rotate(-10 33 40)"/></svg>`,
    'frappuccino': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 26h24l-3 26a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-26z"/><path d="M20 26a12 12 0 0124 0"/><path d="M34 8l-2 10"/></svg>`,
    'juices': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 20h22l-3 32a4 4 0 01-4 4h-8a4 4 0 01-4-4l-3-32z"/><circle cx="43" cy="20" r="6"/><path d="M30 10l2 10"/></svg>`,
    'mojito': `<svg class="w-16 h-16 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 18h24l-3 34a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-34z"/><path d="M26 32c3-4 8-4 10 0-3 4-8 4-10 0z"/><circle cx="36" cy="43" r="2"/><circle cx="29" cy="46" r="1.5"/><path d="M38 10l-3 8"/></svg>`
  };
  return svgs[category] || svgs['hot-coffee'];
}

function initTheme() {
  const saved = localStorage.getItem('mazajfal_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('mazajfal_theme', isDark ? 'dark' : 'light');
}

function initSplash() {
  const splash = document.getElementById('splashScreen');
  if (!splash) return;
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    splash.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => splash.remove(), 500);
  };

  const timer = setTimeout(dismiss, 3000);
  splash.addEventListener('click', () => { clearTimeout(timer); dismiss(); });

}

function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  const muteBtn = document.getElementById('videoMuteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const unmuteIcon = document.getElementById('unmuteIcon');

  if (!video || !muteBtn) return;

  const hideVideo = () => {
    video.classList.add('hidden');
    muteBtn.classList.add('hidden');
  };

  video.addEventListener('error', hideVideo);
  const source = video.querySelector('source');
  if (source) source.addEventListener('error', hideVideo);

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteIcon.classList.toggle('hidden', !video.muted);
    unmuteIcon.classList.toggle('hidden', video.muted);
  });
}

async function loadMenuData() {
  try {
    const res = await fetch('./menu.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('menu.json not found');
    const json = await res.json();
    if (json && Array.isArray(json.categories) && Array.isArray(json.items)) {
      state.menuData = json;
    }
  } catch (err) {
    state.menuData = FALLBACK_MENU;
  }
  renderAll();
}

function applyLanguage() {
  const t = UI_TEXT[state.lang];
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

  document.getElementById('headerVatText').textContent = t.vat;
  document.getElementById('brandNameHeader').textContent = t.brandName;
  document.getElementById('brandSubHeader').textContent = t.brandSub;
  document.getElementById('langToggleBtn').textContent = t.langToggle;

  document.getElementById('heroTitle').textContent = t.heroTitle;
  document.getElementById('heroSubtitle').innerHTML = t.heroSubtitleHtml;
  document.getElementById('searchInput').placeholder = t.searchPlaceholder;
  document.getElementById('emptyTitle').textContent = t.emptyTitle;
  document.getElementById('emptySub').textContent = t.emptySub;
  document.getElementById('resetFilterBtn').textContent = t.resetBtn;
  document.getElementById('footerBrand').textContent = t.footerBrand;
  document.getElementById('footerLocation').textContent = t.footerLocation;
  document.getElementById('footerVatText').textContent = t.vat;
  document.getElementById('followUsLabel').textContent = t.followUs;
}

function renderCategories() {
  const t = UI_TEXT[state.lang];
  const bar = document.getElementById('categoryBar');
  const heroQuick = document.getElementById('heroQuickLinks');

  const allCats = [{ id: 'all', ar: t.allCategory, en: t.allCategory }, ...state.menuData.categories];

  bar.innerHTML = allCats.map(cat => {
    const active = state.activeCategory === cat.id;
    const label = state.lang === 'ar' ? cat.ar : cat.en;
    return `
      <button type="button"
              data-cat="${cat.id}"
              role="tab"
              aria-selected="${active}"
              class="shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-brand text-brand-light shadow-md shadow-brand/20'
                  : 'bg-white dark:bg-brand-card text-brand/80 dark:text-brand-light/80 border border-brand/10 dark:border-brand-border hover:border-brand/40'
              }">
        ${label}
      </button>
    `;
  }).join('');

  const quickIds = ['v60', 'hot-coffee', 'jabana', 'cold', 'mojito'];
  heroQuick.innerHTML = state.menuData.categories
    .filter(c => quickIds.includes(c.id))
    .map(cat => {
      const label = state.lang === 'ar' ? cat.ar : cat.en;
      return `
        <button type="button" data-jump="${cat.id}"
                class="px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-light/15 hover:bg-brand-light hover:text-brand border border-brand-light/25 backdrop-blur-md transition">
          ${label}
        </button>
      `;
    }).join('');

  bar.querySelectorAll('button[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      renderCategories();
      renderMenu();
    });
  });

  heroQuick.querySelectorAll('button[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.jump;
      state.searchQuery = '';
      document.getElementById('searchInput').value = '';
      renderCategories();
      renderMenu();
      document.getElementById('menuContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderMenu() {
  const container = document.getElementById('menuContainer');
  const emptyState = document.getElementById('emptyState');
  const t = UI_TEXT[state.lang];
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.menuData.items.filter(item => {
    const matchCat = state.activeCategory === 'all' || item.category === state.activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      item.ar.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q) ||
      (item.descAr && item.descAr.toLowerCase().includes(q)) ||
      (item.descEn && item.descEn.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  const visibleCategories = state.menuData.categories.filter(cat =>
    filtered.some(item => item.category === cat.id)
  );

  container.innerHTML = visibleCategories.map(cat => {
    const catItems = filtered.filter(i => i.category === cat.id);
    const catTitle = state.lang === 'ar' ? cat.ar : cat.en;

    const cardsHtml = catItems.map((item, idx) => {
      const name = state.lang === 'ar' ? item.ar : item.en;
      const desc = state.lang === 'ar' ? item.descAr : item.descEn;
      const isFeatured = Boolean(item.featured);
      const imgPath = `./assets/items/${item.id}.webp`;
      const imgBoxClass = isFeatured
        ? 'w-28 h-28 sm:w-36 sm:h-36 shrink-0'
        : 'w-full h-40 sm:h-44 shrink-0';

      return `
        <article data-item-id="${item.id}"
                 tabindex="0"
                 role="button"
                 class="card-enter group cursor-pointer rounded-3xl p-4 sm:p-5 bg-white dark:bg-brand-card border ${
                   isFeatured
                     ? 'md:col-span-2 border-brand/25 dark:border-brand-mint/30 bg-gradient-to-br from-white via-white to-brand-light/45 dark:from-brand-card dark:via-brand-card dark:to-brand/25'
                     : 'border-brand/10 dark:border-brand-border'
                 } hover:shadow-xl hover:shadow-brand/10 dark:hover:shadow-black/30 hover:-translate-y-0.5 transition-all duration-300 flex ${
                   isFeatured ? 'flex-row items-center gap-4 sm:gap-6' : 'flex-col justify-between gap-4'
                 }"
                 style="animation-delay: ${Math.min(idx * 35, 250)}ms">

          <div class="relative ${imgBoxClass} rounded-2xl bg-brand-light/50 dark:bg-brand-surface/70 overflow-hidden">
            <img src="${imgPath}"
                 alt="${name}"
                 loading="lazy"
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                 onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
            <div class="hidden flex items-center justify-center w-full h-full p-3">
              ${getCategorySVG(item.category)}
            </div>
            ${isFeatured ? `
              <span class="absolute top-2 rtl:right-2 ltr:left-2 px-2.5 py-0.5 rounded-full bg-brand text-brand-light text-[10px] font-semibold shadow-sm">
                ${t.signature}
              </span>
            ` : ''}
          </div>

          <div class="flex-1 flex flex-col justify-between min-w-0">
            <div>
              <div class="flex items-start justify-between gap-2">
                <h3 class="font-bold text-base sm:text-lg text-[#122623] dark:text-brand-light group-hover:text-brand dark:group-hover:text-brand-mint transition-colors leading-snug">
                  ${name}
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-brand/65 dark:text-brand-light/65 mt-1 line-clamp-2 leading-relaxed">
                ${desc}
              </p>
            </div>

            <div class="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-brand/8 dark:border-brand-border/80">
              <div class="flex items-baseline gap-1 text-brand dark:text-brand-mint">
                <span class="text-lg sm:text-xl font-bold">${item.price}</span>
                <span class="text-xs font-semibold opacity-80">${t.currency}</span>
              </div>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-light/70 dark:bg-brand-surface text-[11px] font-medium text-brand/80 dark:text-brand-light/75">
                ${item.kcal} ${t.kcal}
              </span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="scroll-mt-40" id="cat-${cat.id}">
        <div class="flex items-center gap-3 mb-4">
          <h2 class="text-xl sm:text-2xl font-bold text-brand dark:text-brand-light shrink-0">${catTitle}</h2>
          <div class="h-px flex-1 bg-gradient-to-r from-brand/25 via-brand/10 to-transparent dark:from-brand-mint/25 dark:via-brand-border dark:to-transparent"></div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-light dark:bg-brand-card text-brand dark:text-brand-mint">
            ${catItems.length}
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('article[data-item-id]').forEach(card => {
    const openHandler = () => {
      const item = state.menuData.items.find(i => i.id === card.dataset.itemId);
      if (item) openModal(item);
    };
    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });
  });
}

function openModal(item) {
  const t = UI_TEXT[state.lang];
  const modal = document.getElementById('itemModal');
  const panel = document.getElementById('modalPanel');
  const cat = state.menuData.categories.find(c => c.id === item.category);

  const name = state.lang === 'ar' ? item.ar : item.en;
  const desc = state.lang === 'ar' ? item.descAr : item.descEn;
  const catLabel = cat ? (state.lang === 'ar' ? cat.ar : cat.en) : '';

  document.getElementById('modalCategory').textContent = catLabel;
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalPrice').textContent = `${item.price} ${t.currency}`;
  document.getElementById('modalCalories').textContent = `${item.kcal} ${t.kcal}`;
  document.getElementById('modalVatNote').textContent = t.vatShort;

  const badge = document.getElementById('modalFeaturedBadge');
  if (item.featured) {
    badge.textContent = t.signature;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  const media = document.getElementById('modalMediaContainer');
  media.innerHTML = `
    <img src="assets/items/${item.id}.webp"
         alt="${name}"
         class="w-full h-full object-cover object-center"
         onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
    <div class="hidden flex items-center justify-center w-full h-full scale-125">
      ${getCategorySVG(item.category)}
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    panel.classList.remove('scale-95', 'opacity-0');
    panel.classList.add('scale-100', 'opacity-100');
  });
}

function closeModal() {
  const modal = document.getElementById('itemModal');
  const panel = document.getElementById('modalPanel');
  modal.classList.add('opacity-0');
  panel.classList.remove('scale-100', 'opacity-100');
  panel.classList.add('scale-95', 'opacity-0');

  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }, 220);
}

function renderAll() {
  applyLanguage();
  renderCategories();
  renderMenu();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSplash();
  initHeroVideo();
  loadMenuData();

  document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);

  document.getElementById('langToggleBtn').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    renderAll();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  document.getElementById('resetFilterBtn').addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderCategories();
    renderMenu();
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('itemModal').addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
