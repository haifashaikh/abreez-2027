
const products = [
    
   {
    id: 3,
    name: "2-in-1 Eco Wireless Charger & LCD Writing Tablet – 15W Qi Fast Charging Stand with 6\" Digital Memo Board, Bamboo & Wheat Straw",
    ar: "شاحن لاسلكي صديق للبيئة وجهاز كتابة رقمي LCD 2 في 1 – قاعدة شحن سريع Qi بقوة 15 واط مع لوحة ملاحظات رقمية 6 بوصات بتصميم الخيزران وألياف القمح",
    category: "electronics",
    price: 179,
    tag: "ECO SMART TECH",
    image: "images/eco-wireless-charger-lcd-tablet.png",
    desc: "A multifunctional 2-in-1 desk accessory combining a 15W Qi wireless charging stand with a 6-inch LCD writing tablet, featuring bamboo and wheat straw materials.",
    arDesc: "إكسسوار مكتبي متعدد الاستخدامات يجمع بين قاعدة شحن لاسلكي Qi بقوة 15 واط ولوحة كتابة رقمية LCD مقاس 6 بوصات، بتصميم يجمع بين الخيزران وألياف القمح."
},
    {
    id: 4,
    name: "Executive Ring-Binder Organizer with Wireless Charging & USB Flash Drive – Charcoal",
    ar: "منظم تنفيذي بحافظة حلقية مع شحن لاسلكي وذاكرة USB – فحمي",
    category: "electronics",
    price: 229,
    tag: "EXECUTIVE",
    image: "images/executive-organizer.png",
    desc: "A premium charcoal executive ring-binder organizer featuring wireless charging and an integrated USB flash drive.",
    arDesc: "منظم تنفيذي فاخر باللون الفحمي، يتميز بحافظة حلقية وشحن لاسلكي وذاكرة USB مدمجة."
},
    
    {
    id: 5,
    name: "Saudi Heritage Wooden Gift Box Set with Coordinated Accessories",
    ar: "طقم صندوق هدايا خشبي بطابع التراث السعودي مع إكسسوارات متناسقة",
    category: "gifts",
    price: 750,
    tag: "SAUDI HERITAGE",
    image: "images/wooden-gift-set.png",
    desc: "An elegant wooden gift box inspired by Saudi heritage, featuring a coordinated selection of matching accessories.",
    arDesc: "صندوق هدايا خشبي أنيق مستوحى من التراث السعودي، يضم مجموعة من الإكسسوارات المتناسقة."
},
    {
        id: 14,
        name: "Cross Aventura Blue Ballpoint Pen – Sapphire Blue Lacquer Barrel with Polished Chrome Cap, Medium Tip, Lifetime Warranty",
    ar: "قلم كروس أفينتورا أزرق – جسم مطلي باللون الأزرق الياقوتي وغطاء كروم مصقول، سن متوسط، ضمان مدى الحياة",
    category: "stationery",
    price: 249,
    tag: "PREMIUM PEN",
    image: "images/cross-aventura-blue-pen.png",
    desc: "A refined Cross Aventura ballpoint pen featuring a sapphire blue lacquer barrel, polished chrome cap and medium tip, backed by a lifetime warranty.",
    arDesc: "قلم كروس أفينتورا أنيق يتميز بجسم مطلي باللون الأزرق الياقوتي وغطاء من الكروم المصقول وسن متوسط، مع ضمان مدى الحياة."
},
    {
  id: 15,
  name: "CROSS Luxury Executive Gift Set – Black Notebook, Premium Pen & Saudi Heritage Gold Medallion",
  ar: "طقم كروس التنفيذي الفاخر – دفتر أسود وقلم فاخر وميدالية ذهبية بتراث سعودي",
  category: "gifts",
  price: 450,
  tag: "PREMIUM",
  image: "images/cross-executive-gift-set.png",
  desc: "A sophisticated executive gift set featuring a premium black notebook, an elegant CROSS pen and a Saudi heritage gold medallion. A thoughtful choice for corporate gifting and distinguished occasions.",
arDesc: "طقم هدايا تنفيذي فاخر يضم دفتر ملاحظات أسود أنيق، وقلم كروس راقٍ، وميدالية ذهبية بطابع التراث السعودي. خيار مميز للهدايا المؤسسية والمناسبات الخاصة.",
},
{
  id: 16,
  name: "Saudi Palm Tree & Crossed Swords Ornament – Green & Gold",
  ar: "مجسم النخلة والسيفين السعودي – أخضر وذهبي",
  category: "gifts",
  price: 55,
  tag: "GIFT",
  image: "images/saudi-palm-swords-ornament.png",
  desc: "A decorative Saudi heritage ornament featuring the iconic palm tree and crossed swords in elegant green and gold finishes. A distinctive keepsake celebrating Saudi identity.",
arDesc: "قطعة ديكور مستوحاة من التراث السعودي، تجمع بين النخلة والسيفين المتقاطعين باللونين الأخضر والذهبي. تذكار مميز يحتفي بالهوية السعودية.",
},
{
    id: 17,
    name: "Saudi Heritage Document Portfolio A4",
    ar: "حافظة مستندات A4 بطابع التراث السعودي",
    category: "stationery",
    price: 180,
    tag: "SAUDI HERITAGE",
    image: "images/saudi-heritage-portfolio.png",
    desc: "An elegant A4 document portfolio inspired by Saudi heritage, designed to keep important documents organised in style.",
    arDesc: "حافظة مستندات أنيقة بمقاس A4 مستوحاة من التراث السعودي، مصممة لتنظيم المستندات المهمة بأسلوب راقٍ."
},
{
  id: 24,
  name: "LOWE Crescent Shoulder Bag – Ivory with Black Trim",
  ar: "حقيبة لوي كريسنت كتف – عاجي بحواف سوداء",
  category: "bags",
  price: 149,
  tag: "BAG",
  image: "images/lowe-crescent-shoulder-bag.png",
  desc: "A stylish crescent-shaped shoulder bag in ivory with contrasting black trim. Its elegant minimalist design makes it a versatile accessory for everyday outings.",
arDesc: "حقيبة كتف أنيقة بتصميم كريسنت عصري، باللون العاجي مع حواف سوداء. تتميز بتصميم بسيط وراقٍ يناسب الاستخدام اليومي.",
},
{
  id: 25,
  name: "CHASE PLUS Pop-Up Credit Card Holder Wallet – Compact Card Organizer with Snap Closure",
  ar: "محفظة تشيس بلس لحفظ البطاقات بنظام الإخراج السريع وإغلاق كبس",
  category: "bags",
  price: 85,
  tag: "BAG",
  image: "images/chase-plus-card-holder.png",
  desc: "A compact credit card holder featuring a convenient pop-up design for quick card access and a secure snap closure. A practical solution for keeping essential cards organized.",
arDesc: "محفظة بطاقات مدمجة بتصميم عملي وآلية إخراج سريعة للوصول إلى البطاقات بسهولة، مع إغلاق كبس آمن لتنظيم بطاقاتك الأساسية.",
},
{
    id: 26,
    name: "Luxury Bakhoor Burner Gift Set with Black & Gold Bisht-Inspired Box",
    ar: "طقم مبخرة فاخر مع صندوق مستوحى من تصميم البشت باللونين الأسود والذهبي",
    category: "gifts",
    price: 250,
    tag: "LUXURY GIFT",
    image: "images/luxury-bakhoor-burner-gift-set.png",
    desc: "A luxurious bakhoor burner gift set presented in an elegant black and gold box inspired by the traditional Saudi bisht.",
    arDesc: "طقم مبخرة فاخر مقدم في صندوق أنيق باللونين الأسود والذهبي، مستوحى من تصميم البشت السعودي التقليدي."
},

{
    id: 27,
    name: "Hardcover Weekly Planner Notebook – Forest Green",
    ar: "دفتر مخطط أسبوعي بغلاف صلب – أخضر غامق",
    category: "stationery",
    price: 45,
    tag: "NEW YEAR EDIT",
    image: "images/weekly-planner-forest-green.png",
    desc: "A stylish hardcover weekly planner designed to organise your schedule, priorities and everyday goals.",
    arDesc: "مخطط أسبوعي أنيق بغلاف صلب لتنظيم جدولك وأولوياتك وأهدافك اليومية."
},
{
    id: 28,
    name: "Bisht Design Hand Pouch – Saudi Heritage-Inspired Organizer Bag",
    ar: "حقيبة يد بتصميم البشت – حقيبة تنظيم مستوحاة من التراث السعودي",
    category: "bags",
    price: 75,
    tag: "SAUDI HERITAGE",
    image: "images/bisht-design-hand-pouch.png",
    desc: "An elegant hand pouch inspired by the traditional Saudi bisht, designed to keep personal essentials organised with a distinctive heritage-inspired look.",
    arDesc: "حقيبة يد أنيقة مستوحاة من البشت السعودي التقليدي، مصممة لتنظيم الأغراض الشخصية بلمسة تراثية مميزة."
},
{
    id: 29,
    name: "Blue Patterned Notebook with Magnetic Button",
    ar: "دفتر أزرق مزخرف بإغلاق مغناطيسي",
    category: "stationery",
    price: 69,
    tag: "BESTSELLER",
    image: "images/blue-magnetic-notebook.png",
    desc: "A beautifully patterned notebook finished with a magnetic button closure for everyday writing.",
    arDesc: "دفتر بتصميم أزرق مزخرف ولمسة أنيقة مع إغلاق مغناطيسي، مناسب للاستخدام اليومي."
},
{
    id: 30,
    name: "Saudi Heritage Executive Notebook – Tan Brown",
    ar: "دفتر تنفيذي بطابع التراث السعودي – بني",
    category: "stationery",
    price: 75,
    tag: "SAUDI HERITAGE",
    image: "images/saudi-heritage-notebook.png",
    desc: "An executive notebook inspired by Saudi heritage, combining a timeless brown finish with practical everyday use.",
    arDesc: "دفتر تنفيذي مستوحى من التراث السعودي، يجمع بين اللون البني الكلاسيكي والتصميم العملي."
},
{
    id: 31,
    name: "Bisht Travel Bag – Saudi Heritage-Inspired Black Duffel with Gold Embroidery",
    ar: "حقيبة سفر بشت – حقيبة دفل سوداء مستوحاة من التراث السعودي بتطريز ذهبي",
    category: "bags",
    price: 99,
    tag: "SAUDI HERITAGE",
    image: "images/bisht-travel-bag.png",
    desc: "A premium black duffel travel bag inspired by the traditional Saudi bisht, featuring elegant gold embroidery and a distinctive heritage design.",
    arDesc: "حقيبة سفر دفل فاخرة باللون الأسود، مستوحاة من البشت السعودي التقليدي، مع تطريز ذهبي أنيق وتصميم تراثي مميز."
},
{
    id: 32,
    name: "CHASE PLUS Regal Premium Ballpoint Pen",
    ar: "قلم تشيس بلس ريجال فاخر",
    category: "stationery",
    price: 80,
    tag: "PREMIUM",
    image: "images/chase-regal-pen.png",
    desc: "A premium twist-action ballpoint pen featuring elegant chrome trim, smooth blue ink and a presentation gift box.",
    arDesc: "قلم فاخر بآلية فتح باللف، مزين بتفاصيل كروم أنيقة وحبر أزرق سلس، مع علبة هدايا راقية."
},
{
    id: 33,
    name: "Saudi Heritage Sand Art Frame – Palm Trees & Camel",
    ar: "إطار فني بالرمل مستوحى من التراث السعودي – نخيل وجمل",
    category: "gifts",
    price: 149,
    tag: "SAUDI HERITAGE",
    image: "images/saudi-heritage-sand-art.png",
    desc: "A decorative sand art frame featuring traditional Saudi-inspired palm trees and camel imagery, ideal for home and office spaces.",
    arDesc: "إطار فني بالرمل بتصميم مستوحى من التراث السعودي، يجمع بين النخيل والجمل، لإضافة لمسة مميزة للمنزل أو المكتب."
},
{
    id: 34,
    name: "Dusty Blue Linen Pouch with Gold Sadu Embroidery & Tassel – 35 × 28 cm Heritage Zippered Pouch for Quran, Documents & Gifts",
    ar: "حقيبة كتان أزرق مغبر بتطريز السدو الذهبي وشرّابة – 35 × 28 سم، بسحاب لحفظ المصحف والمستندات والهدايا",
    category: "bags",
    price: 75,
    tag: "SAUDI HERITAGE",
    image: "images/dusty-blue-linen-sadu-pouch.png",
    desc: "A heritage-inspired dusty blue linen pouch featuring elegant gold Sadu embroidery, a decorative tassel and a secure zipper. Measuring 35 × 28 cm, ideal for Quran, documents and gifts.",
    arDesc: "حقيبة كتان أنيقة باللون الأزرق المغبر، مزينة بتطريز السدو الذهبي وشرّابة زخرفية وسحاب للإغلاق. بمقاس 35 × 28 سم، مناسبة لحفظ المصحف والمستندات والهدايا."
},
{
    id: 35,
    name: "12-Piece PU Leather Desk Organizer Set – Beige",
    ar: "طقم منظم مكتب من الجلد الصناعي PU – 12 قطعة – بيج",
    category: "stationery",
    price: 799,
    tag: "EXECUTIVE COLLECTION",
    image: "images/beige-desk-organizer-set.png",
    desc: "A complete 12-piece beige PU leather desk organizer collection designed to create an elegant and organised workspace.",
    arDesc: "مجموعة متكاملة لتنظيم المكتب تتكون من 12 قطعة من جلد PU الصناعي باللون البيج، لتوفير مساحة عمل أنيقة ومرتبة."
},

{
    id: 38,
    name: "STEIGENS Bamboo Pen Holder with 15W Wireless Charger",
    ar: "حامل أقلام من الخيزران من شتايغنز مع شاحن لاسلكي بقوة 15 واط",
    category: "electronics",
    price: 149,
    tag: "DESK ESSENTIAL",
    image: "images/steigens-bamboo-charger.png",
    desc: "A multifunctional bamboo desk accessory combining a practical pen holder with a convenient 15W wireless charging pad.",
    arDesc: "إكسسوار مكتبي متعدد الاستخدامات من الخيزران، يجمع بين حامل أقلام عملي وشاحن لاسلكي بقوة 15 واط."
},
{
    id: 39,
    name: "CROSS FURTH A5 Planner Cover – Premium Black Leather-Look Organizer with Card Slots & Document Pockets",
    ar: "غلاف مخطط CROSS FURTH مقاس A5 – منظم فاخر بمظهر الجلد الأسود مع فتحات للبطاقات وجيوب للمستندات",
    category: "stationery",
    price: 0,
    tag: "EXECUTIVE COLLECTION",
    image: "images/cross-furth-a5-planner.png",
    desc: "A premium black leather-look A5 planner cover featuring practical card slots and document pockets, ideal for professional organisation.",
    arDesc: "غلاف مخطط فاخر بمقاس A5 ومظهر جلدي أسود، يتميز بفتحات عملية للبطاقات وجيوب للمستندات، مثالي للتنظيم المهني."
},
{
    id: 40,
    name: "Smart Time Wireless Charger: 15W Fast Charging Station with Digital LED Clock",
    ar: "شاحن لاسلكي ذكي Smart Time – محطة شحن سريع بقدرة 15 واط مع ساعة رقمية LED",
    category: "electronics",
    price: 119,
    tag: "SMART TECH",
    image: "images/smart-time-wireless-charger.png",
    desc: "A smart 15W wireless charging station featuring an integrated digital LED clock, combining convenient charging with a modern desk accessory.",
    arDesc: "محطة شحن لاسلكي ذكية بقدرة 15 واط، مزودة بساعة رقمية LED مدمجة، تجمع بين سهولة الشحن والتصميم العصري للمكتب."
},

];

// Replace any unavailable photography with a reliable editorial product image.



const translations = {
 en:{
 announcement:"A fresh start, thoughtfully organised. Discover the 2027 edit.",navShop:"Shop",navCategories:"Categories",navCorporate:"Corporate Gifts",navAbout:"Our Story",
 heroEyebrow:"THE 2027 COLLECTION",heroTitle:"A new year.<br><em>A clearer way.</em>",heroText:"Make room for better routines, thoughtful details and gifts that mean more. Meet your 2027 essentials.",shopCollection:"Shop the collection",corporateEnquiries:"Corporate enquiries",heroNote:"Considered gifts. Everyday inspiration.",
 benefit1:"Free delivery across Saudi Arabia",benefit2:"Personalisation & engraving",benefit3:"Thoughtful gifts, beautifully chosen",categoryEyebrow:"FIND YOUR EVERYDAY",categoryTitle:"Shop by category",viewAll:"View all products ↗",catStationery:"Office & Stationery",catDrinkware:"Drinkware",catElectronics:"Electronics",catBags:"Bags & Travel",catGifts:"Gifts & Giveaways",editEyebrow:"THE ABREEZ EDIT",productsTitle:"Made for a fresh start",productsSubtitle:"Useful pieces. Beautiful details. A little inspiration for every day.",searchPlaceholder:"Search products...",sortFeatured:"Featured",sortLow:"Price: low to high",sortHigh:"Price: high to low",filterAll:"All products",demoNote:"Concept preview: product selection and prices are illustrative. Visit the official store for live availability and checkout.",personalEyebrow:"MAKE IT YOURS",personalTitle:"A personal touch<br>makes it memorable.",personalText:"Add a name, a message or your brand. Abreez offers printing and engraving on a wide range of products, subject to item availability.",askPersonal:"Ask about personalisation ↗",corporateEyebrow:"FOR TEAMS & BUSINESSES",corporateTitle:"Make your next<br>business gift count.",corporateText:"From thoughtful employee gifts to branded client sets, discover corporate gifting with a considered point of view.",exploreCorporate:"Explore corporate orders ↗",corporateSide:"A thoughtful gesture can build a lasting connection.",serviceOneTitle:"Thoughtful selection",serviceOneText:"A considered range of useful gifts and everyday essentials.",serviceTwoTitle:"Personalised details",serviceTwoText:"Printing and engraving options on selected products.",serviceThreeTitle:"Across Saudi Arabia",serviceThreeText:"Free delivery across the Kingdom; typical delivery is 5–7 business days.",faqEyebrow:"GOOD TO KNOW",faqTitle:"A few helpful<br>details.",faq1Q:"Can I personalise my gift?",faq1A:"Yes. Printing and engraving are available on a wide range of products. Contact Abreez to confirm options for your selected item.",faq2Q:"Where do you deliver?",faq2A:"The parent store states free delivery across Saudi Arabia, typically within 5–7 business days. Large or urgent orders may need special arrangements.",faq3Q:"What is the return policy?",faq3A:"The parent store states a 14-day return or exchange window for unused items in original condition. Custom-branded or engraved items are excluded. Please confirm the current policy before ordering.",footerLine:"Premium, thoughtful gifts for every occasion.",visitStore:"Visit the official store ↗",footerLocation:"MADE FOR GIFTING IN SAUDI ARABIA",bagTitle:"Your bag",subtotal:"Estimated subtotal",cartNote:"This is a campaign demo. Complete your purchase on the official Abreez store.",officialCheckout:"Continue to official store ↗",add:"Add to bag",added:"Added to your bag",details:"View details",empty:"Your bag is currently empty.",noResults:"No products found. Try another search.",categoryLabels:{stationery:"Office & Stationery",drinkware:"Drinkware",electronics:"Electronics",bags:"Bags & Travel",gifts:"Gifts & Giveaways"}
 },
 ar:{
 announcement:"بداية جديدة بتنظيم أجمل. اكتشفوا تشكيلة 2027.",navShop:"تسوق",navCategories:"التصنيفات",navCorporate:"هدايا الشركات",navAbout:"من نحن",
 heroEyebrow:"مجموعة 2027",heroTitle:"عام جديد.<br><em>بداية أكثر ترتيباً.</em>",heroText:"مساحة لعادات أفضل وتفاصيل مدروسة وهدايا تحمل معنى. اكتشفوا أساسياتكم لعام 2027.",shopCollection:"تسوق المجموعة",corporateEnquiries:"طلبات الشركات",heroNote:"هدايا مختارة بعناية. إلهام لكل يوم.",
 benefit1:"توصيل مجاني لجميع مناطق السعودية",benefit2:"خيارات الطباعة والحفر",benefit3:"هدايا مدروسة بتفاصيل جميلة",categoryEyebrow:"اكتشف احتياجاتك اليومية",categoryTitle:"تسوق حسب التصنيف",viewAll:"عرض جميع المنتجات ↗",catStationery:"المكتب والقرطاسية",catDrinkware:"أدوات الشرب",catElectronics:"الإلكترونيات",catBags:"الحقائب والسفر",catGifts:"الهدايا والتوزيعات",editEyebrow:"اختيارات أبريز",productsTitle:"لبداية جديدة",productsSubtitle:"قطع عملية، تفاصيل جميلة، وإلهام بسيط لكل يوم.",searchPlaceholder:"ابحث عن المنتجات...",sortFeatured:"الأكثر تميزاً",sortLow:"السعر: من الأقل للأعلى",sortHigh:"السعر: من الأعلى للأقل",filterAll:"جميع المنتجات",demoNote:"هذه معاينة تجريبية؛ المنتجات والأسعار توضيحية. يرجى زيارة المتجر الرسمي لمعرفة التوفر وإتمام الطلب.",personalEyebrow:"أضف لمستك الخاصة",personalTitle:"لمسة شخصية<br>تصنع ذكرى.",personalText:"أضف اسماً أو رسالة أو شعار علامتك التجارية. توفر أبريز خيارات الطباعة والحفر على مجموعة واسعة من المنتجات حسب التوفر.",askPersonal:"استفسر عن التخصيص ↗",corporateEyebrow:"للشركات وفرق العمل",corporateTitle:"اجعل هديتك<br>القادمة أكثر تميزاً.",corporateText:"من هدايا الموظفين إلى مجموعات الهدايا المخصصة للعملاء، اكتشف حلول هدايا الشركات من أبريز.",exploreCorporate:"اكتشف طلبات الشركات ↗",corporateSide:"لفتة مدروسة قد تصنع علاقة تدوم.",serviceOneTitle:"اختيارات بعناية",serviceOneText:"تشكيلة مدروسة من الهدايا العملية والاحتياجات اليومية.",serviceTwoTitle:"تفاصيل مخصصة",serviceTwoText:"خيارات الطباعة والحفر على منتجات مختارة.",serviceThreeTitle:"في جميع أنحاء السعودية",serviceThreeText:"توصيل مجاني لجميع مناطق المملكة، والمدة المعتادة 5–7 أيام عمل.",faqEyebrow:"معلومات تهمك",faqTitle:"تفاصيل<br>مفيدة.",faq1Q:"هل يمكنني تخصيص الهدية؟",faq1A:"نعم، تتوفر خدمات الطباعة والحفر على مجموعة واسعة من المنتجات. تواصل مع أبريز للتأكد من الخيارات المتاحة للمنتج الذي اخترته.",faq2Q:"إلى أين يتم التوصيل؟",faq2A:"يوضح المتجر الرئيسي أن التوصيل مجاني لجميع مناطق السعودية، والمدة المعتادة 5–7 أيام عمل. قد تتطلب الطلبات الكبيرة أو العاجلة ترتيبات خاصة.",faq3Q:"ما سياسة الاستبدال والاسترجاع؟",faq3A:"يوضح المتجر الرئيسي إمكانية الاسترجاع أو الاستبدال خلال 14 يوماً للمنتجات غير المستخدمة وبحالتها الأصلية. لا تشمل السياسة المنتجات المخصصة أو المحفورة. يرجى تأكيد السياسة الحالية قبل الطلب.",footerLine:"هدايا راقية ومدروسة لكل مناسبة.",visitStore:"زيارة المتجر الرسمي ↗",footerLocation:"هدايا مختارة لكم في المملكة العربية السعودية",bagTitle:"حقيبتك",subtotal:"المجموع التقديري",cartNote:"هذه معاينة للحملة. لإتمام الشراء، يرجى زيارة متجر أبريز الرسمي.",officialCheckout:"المتابعة إلى المتجر الرسمي ↗",add:"أضف إلى الحقيبة",added:"تمت الإضافة إلى حقيبتك",details:"عرض التفاصيل",empty:"حقيبتك فارغة حالياً.",noResults:"لم يتم العثور على منتجات. جرّب البحث مجدداً.",categoryLabels:{stationery:"المكتب والقرطاسية",drinkware:"أدوات الشرب",electronics:"الإلكترونيات",bags:"الحقائب والسفر",gifts:"الهدايا والتوزيعات"}
 }
};
let lang="en",activeFilter="all",cart=[];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function t(key){return translations[lang][key]||key}
function money(n) {
    return "⃁ " + n.toLocaleString("en-US");
}
function translateProductTag(tag) {
    if (lang !== "ar") return tag;

    const tags = {
        // Product highlights
        "SMART TECHNOLOGY": "تقنية ذكية",
        "NATURAL WOOD": "خشب طبيعي",
        "EVERYDAY ESSENTIAL": "أساسيات يومية",
        "ECO-FRIENDLY": "صديق للبيئة",
        "SMART LIVING": "حياة ذكية",
        "TRAVEL READY": "جاهز للسفر",

        // Product types
        "BAG": "حقائب",
        "GIFT": "هدايا",
        "PREMIUM": "فاخر",
        "ECO": "صديق للبيئة",

        // Collection labels
        "2027 EDIT": "إصدار 2027",
        "NEW YEAR EDIT": "إصدار العام الجديد",
        "BESTSELLER": "الأكثر مبيعاً",
        "NEW": "جديد"
    };

    return tags[tag.trim().toUpperCase()] || tag;
}

let showAllProducts = false;
const INITIAL_PRODUCT_COUNT = 8;

function renderProducts() {
    let list = products.filter(p =>
        (activeFilter === "all" || p.category === activeFilter) &&
        (`${p.name} ${p.ar} ${p.category}`)
            .toLowerCase()
            .includes($("#productSearch").value.toLowerCase())
    );

    const totalProducts = list.length;
    const visibleProducts = showAllProducts
        ? list
        : list.slice(0, INITIAL_PRODUCT_COUNT);

    $("#productGrid").innerHTML = visibleProducts.length
        ? visibleProducts.map((p, index) => `
            <article class="product-card" style="--card-index:${index}">
                <div class="product-image">
                    <div class="product-spotlight"></div>

                    <img
                        src="${p.image}"
                        alt="${lang === "ar" ? p.ar : p.name}"
                        loading="lazy"
                    >

                    <span class="product-tag">
                        ${translateProductTag(p.tag)}
                    </span>

                    ${p.url ? `
                        <a
                            class="product-shop-link"
                            href="${p.url}"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="${lang === "ar" ? "تسوق المنتج" : "Shop on Abreez"}"
                        >
                            <span>${lang === "ar" ? "تسوق عبر أبريز" : "Shop on Abreez"}</span>
                            <span class="shop-arrow">↗</span>
                        </a>
                    ` : ""}
                </div>

                <div class="product-info">
                    <span class="product-category">
                        ${t("categoryLabels")[p.category]}
                    </span>

                    <h3 class="product-name">
                        ${lang === "ar" ? p.ar : p.name}
                    </h3>

                    <div class="product-bottom">
                        <span class="product-price">${money(p.price)}</span>
                    </div>
                </div>
            </article>
        `).join("")
        : `<div class="empty-state">${t("noResults")}</div>`;

    // Show All Products control
    let showAllButton = $("#showAllProducts");

    if (!showAllButton) {
    showAllButton = document.createElement("button");
    showAllButton.id = "showAllProducts";
    showAllButton.type = "button";
    showAllButton.className = "show-all-products";

    $("#productGrid").insertAdjacentElement("afterend", showAllButton);
}

    const hasMore = totalProducts > INITIAL_PRODUCT_COUNT;

    showAllButton.style.display = hasMore ? "inline-flex" : "none";

    showAllButton.innerHTML = showAllProducts
        ? (lang === "ar" ? "عرض منتجات أقل ↑" : "Show Less ↑")
        : (lang === "ar" ? "عرض جميع المنتجات ↓" : "Show All Products ↓");

   
showAllButton.onclick = () => {
    showAllProducts = !showAllProducts;
let productAnimFrame = 0;

function scheduleProductCardAnimations() {
  cancelAnimationFrame(productAnimFrame);
  productAnimFrame = requestAnimationFrame(() => {
    productAnimFrame = requestAnimationFrame(() => {
      if (typeof setupProductCardAnimations === "function") {
        try {
          setupProductCardAnimations();
        } catch (err) {
          console.warn("Product animation refresh skipped:", err);
        }
      }
    });
  });
}
    renderProducts();

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            setupProductCardAnimations();

            if (!showAllProducts) {
                document.querySelector(".products-section").scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
};
requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            setupProductCardAnimations();
        });
    });
}

function setFilter(f) {
    activeFilter = f;
    showAllProducts = false;

    $$(".filter-chip").forEach(b =>
        b.classList.toggle("active", b.dataset.filter === f)
    );

    renderProducts();

    $("#shop").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function addToCart(id) {
    const item = cart.find(x => x.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({ id, qty: 1 });
    }

    updateCart();

    const product = products.find(p => p.id === id);

    if (product) {
        showToast(product);
    }
}

function updateCart() {
    $("#cartCount").textContent = cart.reduce((s, x) => s + x.qty, 0);
    const heroCartCount = $("#heroCartCount");

if (heroCartCount) {
    heroCartCount.textContent = cart.reduce((s, x) => s + x.qty, 0);
}

    const items = cart.map(x => ({
        ...products.find(p => p.id === x.id),
        qty: x.qty
    }));

    $("#cartItems").innerHTML = items.length
        ? items.map(p => `
            <div class="cart-item">
                <img src="${p.image}" alt="">
                <div>
                    <h4>${lang === "ar" ? p.ar : p.name}</h4>
                    <p>${money(p.price)}</p>
                    <div class="qty-controls">
                        <button data-qty="${p.id}" data-change="-1">−</button>
                        <span>${p.qty}</span>
                        <button data-qty="${p.id}" data-change="1">+</button>
                    </div>
                </div>
                <strong>${money(p.price * p.qty)}</strong>
            </div>
        `).join("")
        : `<div class="empty-state">${t("empty")}</div>`;

    $("#subtotal").textContent = money(
        items.reduce((s, p) => s + p.price * p.qty, 0)
    );
}

function openCart() {
    $("#overlay").classList.add("show");
    $("#cartDrawer").classList.add("open");
}

function closePanels() {
    $("#overlay").classList.remove("show");
    $("#cartDrawer").classList.remove("open");
    $("#productModal").classList.remove("open");
}

function openProduct(id) {
    const p = products.find(x => x.id === id);

    $("#modalContent").innerHTML = `
        <div class="modal-layout">
            <img src="${p.image}" alt="">
            <div>
                <span class="product-category">${t("categoryLabels")[p.category]}</span>
                <h2>${lang === "ar" ? p.ar : p.name}</h2>
                <strong>${money(p.price)}</strong>
                <p>${(lang==="ar"?p.arDesc:p.desc)||""}</p>
                <button class="button button-dark" data-add="${p.id}">
                    ${t("add")}
                </button>
            </div>
        </div>
    `;

    $("#overlay").classList.add("show");
    $("#productModal").classList.add("open");
}

function showToast(product) {
    const toast = $("#toast");

    if (!toast) return;

    $("#toastImage").src = product.image;
    $("#toastImage").alt = lang === "ar" ? product.ar : product.name;
    $("#toastName").textContent = lang === "ar" ? product.ar : product.name;
    $("#toastPrice").textContent = money(product.price);

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}
function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", lang === "ar");

    // Translate existing elements
    $$("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    $$("[data-i18n-placeholder]").forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    // Update both language buttons
    const languageLabel = lang === "en" ? "العربية" : "English";

    if ($("#languageToggle")) {
        $("#languageToggle").textContent = languageLabel;
    }

    if ($("#heroLanguageToggle")) {
        $("#heroLanguageToggle").textContent = languageLabel;
    }

    // Hero translations
    const heroText = {
        en: {
            eyebrow: "ABREEZ PRESENTS · 2027",
            title: 'Start the Year<br><em>with a Gift.</em>',
            description: "New beginnings deserve thoughtful gifts. Discover distinctive pieces made to make 2027 special.",
            selection: "THE ABREEZ SELECTION",
            selectionTitle: "Thoughtful gifts. Timeless details.",
            engraving: "Arabic engraving",
            engravingText: "On orders from 200 SAR. Ready in two working days.",
            delivery: "Riyadh delivery",
            deliveryText: "Within 45 km, order by 5 pm.",
            countdown: "COUNTDOWN TO 2027",
            days: "DAYS",
            hours: "HOURS",
            minutes: "MINUTES",
            seconds: "SECONDS",
            caption: "Until midnight, 1 January 2027 · Riyadh time",
            explore: "EXPLORE THE COLLECTION",
            note: "A NEW CHAPTER BEGINS",
           wooden: "2027 A5 English Planner with Monthly Tabs – Purple",
woodenDesc: "A stylish A5 English planner with monthly tabs to organise your plans throughout 2027.",heritage: "Saudi Heritage Hourglass – Old Najd to Modern Skyline Sand Timer",
            add: "ADD TO BAG",
            dispatch: "THE 2027 DISPATCH EDITION",
            outside: "OUTSIDE RIYADH",
            inside: "INSIDE RIYADH",
            lastOrder: "Last day to place your order",
            engravingTime: "2 days for engraving · 3–5 days shipping",
            lastDay: "31 December · Last working day",
            plan: "PLAN AHEAD. MAKE IT PERSONAL.",
            bulk: "ABREEZ CORPORATE SERVICES",
            bulkTitle: "Make every gift<br><em>mean more.</em>",
            bulkText: "Planning gifts for your employees, clients or business partners? Discover exclusive bulk order options, personalised details and thoughtful gifting solutions by Abreez.",
            feature1: "✓ Personalised gifts",
            feature2: "✓ Individual names & branding",
            feature3: "✓ Special bulk pricing",
            bulkButton: "Ask about bulk orders",
            bulkCaption: "THOUGHTFUL GIFTING.<br>LASTING IMPRESSIONS."
        },
        ar: {
            eyebrow: "أبريز تقدم لكم · 2027",
            title: "ابدأ العام<br><em>بهدية مميزة.</em>",
            description: "البدايات الجديدة تستحق هدايا مدروسة. اكتشفوا قطعاً مميزة تجعل عام 2027 أكثر جمالاً.",
            selection: "مختارات أبريز",
            selectionTitle: "هدايا مختارة بعناية. تفاصيل تدوم.",
            engraving: "الحفر باللغة العربية",
            engravingText: "مجاناً للطلبات ابتداءً من 200 ريال. جاهزة خلال يومي عمل.",
            delivery: "التوصيل داخل الرياض",
            deliveryText: "ضمن نطاق 45 كم، عند الطلب قبل الساعة 5 مساءً.",
            countdown: "العد التنازلي لعام 2027",
            days: "يوم",
            hours: "ساعة",
            minutes: "دقيقة",
            seconds: "ثانية",
            caption: "حتى منتصف ليل 1 يناير 2027 · بتوقيت الرياض",
            explore: "اكتشف المجموعة",
            note: "فصل جديد يبدأ",
            wooden: "مخطط 2027 إنجليزي مقاس A5 مع فواصل شهرية – بنفسجي",
woodenDesc: "مخطط أنيق لتنظيم عامك وترتيب مواعيدك وخططك شهراً بعد شهر.",heritage: "ساعة رملية بتراث سعودي – من نجد القديمة إلى أفق المدن الحديثة",
            add: "أضف إلى الحقيبة",
            dispatch: "مواعيد تجهيز وشحن طلبات 2027",
            outside: "خارج الرياض",
            inside: "داخل الرياض",
            lastOrder: "آخر موعد لاستقبال الطلبات",
            engravingTime: "يومان للحفر · من 3 إلى 5 أيام للشحن",
            lastDay: "31 ديسمبر · آخر يوم عمل",
            plan: "خطط مسبقاً. واجعل هديتك شخصية.",
            bulk: "خدمات أبريز للشركات",
            bulkTitle: "اجعل كل هدية<br><em>تحمل معنى أكبر.</em>",
            bulkText: "هل تخطط لتقديم هدايا لموظفيك أو عملائك أو شركائك؟ اكتشف خيارات الطلبات بالجملة والتخصيص وحلول الهدايا المميزة من أبريز.",
            feature1: "✓ هدايا مخصصة",
            feature2: "✓ أسماء فردية وشعارات",
            feature3: "✓ أسعار خاصة للطلبات الكبيرة",
            bulkButton: "استفسر عن طلبات الشركات",
            bulkCaption: "هدايا تحمل معنى.<br>وانطباعات تدوم."
        }
    };

    const h = heroText[lang];

    const setText = (selector, value, html = false) => {
        const el = $(selector);
        if (el) {
            if (html) el.innerHTML = value;
            else el.textContent = value;
        }
    };

    setText(".hero-copy .eyebrow", h.eyebrow);
    setText(".hero-copy h1", h.title, true);
    setText(".hero-description", h.description);
    setText(".hero-products-heading > div > span", h.selection);
    setText(".hero-products-heading h2", h.selectionTitle);

    const benefits = $$(".hero-benefit-card");
    if (benefits[0]) {
        setText(".hero-benefit-card:nth-of-type(1) h3", h.engraving);
        benefits[0].querySelector("p").textContent = h.engravingText;
    }
    if (benefits[1]) {
        benefits[1].querySelector("h3").textContent = h.delivery;
        benefits[1].querySelector("p").textContent = h.deliveryText;
    }

    setText(".countdown-label", h.countdown);
    setText(".countdown-caption", h.caption);
    setText(".hero-note span:last-child", h.note);

    $$(".countdown-unit").forEach((unit, i) => {
        const labels = [h.days, h.hours, h.minutes, h.seconds];
        const label = unit.querySelector("span");
        if (label) label.textContent = labels[i];
    });

    setText(".hero-shop-button", h.explore + " ↗");
    setText(".hero-product-featured h3", h.heritage);
    setText(".hero-product-wide h3", h.wooden);
    setText(".hero-product-wide .hero-product-info p", h.woodenDesc);

    $$(".hero-add-button").forEach(button => {
        button.textContent = h.add;
    });

    setText(".dispatch-heading span:first-child", h.dispatch);
    setText(".dispatch-route:nth-of-type(1) .dispatch-location", h.outside);
    setText(".dispatch-route:nth-of-type(2) .dispatch-location", h.inside);

    $$(".dispatch-info > p").forEach(p => {
        p.textContent = h.lastOrder;
    });

    setText(".dispatch-route:nth-of-type(1) .dispatch-detail", h.engravingTime);
    setText(".dispatch-route:nth-of-type(2) .dispatch-detail", h.lastDay);
    setText(".dispatch-footer", h.plan);

    setText(".bulk-orders-eyebrow", h.bulk);
    setText(".bulk-orders-content h2", h.bulkTitle, true);
    setText(".bulk-orders-content > p", h.bulkText);
    setText(".bulk-orders-caption", h.bulkCaption, true);

    const features = $$(".bulk-orders-features span");
    [h.feature1, h.feature2, h.feature3].forEach((value, i) => {
        if (features[i]) features[i].textContent = value;
    });

    setText(".bulk-order-button", h.bulkButton);

   // REMAINING ARABIC / ENGLISH TRANSLATIONS

const isArabic = lang === "ar";

// Hero controls
setText(".hero-cart-button span:first-child", isArabic ? "عرض الحقيبة" : "VIEW CART");
setText(".hero-scroll span:first-child", isArabic ? "مرر لاكتشاف المزيد" : "SCROLL TO DISCOVER");

// Product category filters
const filterTranslations = {
    all: isArabic ? "جميع المنتجات" : "All products",
    stationery: isArabic ? "المكتب والقرطاسية" : "Office & Stationery",
    drinkware: isArabic ? "أدوات الشرب" : "Drinkware",
    electronics: isArabic ? "التقنية والمكتب" : "Tech & Desk",
    bags: isArabic ? "الحقائب والسفر" : "Bags & Travel",
    gifts: isArabic ? "الهدايا والتوزيعات" : "Gifts & Giveaways"
};

$$(".filter-chip").forEach(button => {
    const key = button.dataset.filter;
    if (filterTranslations[key]) {
        button.textContent = filterTranslations[key];
    }
});

// Personalisation button
setText(
    ".personal-copy .button-light",
    isArabic ? "استفسر عن التخصيص ↗" : "Ask about personalisation ↗"
);

// WhatsApp floating button
setText(
    ".whatsapp-float span",
    isArabic ? "تواصل معنا" : "Chat with us"
);

// Bulk orders operating hours
setText(
    ".bulk-orders-note",
    isArabic ? "السبت – الخميس · 10 صباحاً – 7 مساءً" : "Saturday – Thursday · 10 AM – 7 PM"
);

// Footer
setText(
    ".footer-top p",
    isArabic ? "عام جديد، وهدايا تحمل معنى." : "A NEW YEAR. A MORE THOUGHTFUL GIFT."
);

setText(
    ".footer-cta",
    isArabic ? "زيارة المتجر الرسمي ↗" : "Visit the official store ↗"
);

const footerBottom = $$(".footer-bottom > span");

if (footerBottom[0]) {
    footerBottom[0].textContent = isArabic
        ? "© 2027 أبريز للهدايا"
        : "© 2027 ABREEZ GIFT STORE";
}

if (footerBottom[1]) {
    footerBottom[1].textContent = isArabic
        ? "صُممت لتقديم الهدايا في المملكة العربية السعودية"
        : "MADE FOR GIFTING IN SAUDI ARABIA";
}

setText(
    ".footer-bottom a",
    isArabic ? "اتصل بنا" : "Contact"
);

// Render updated products and cart
renderProducts();
updateCart();

if (window.ScrollTrigger && typeof setupHeroCopyScroll === "function") {
    setupHeroCopyScroll();
    ScrollTrigger.refresh();
}
}
document.addEventListener("click",e=>{
 const filter=e.target.closest("[data-filter]");if(filter){setFilter(filter.dataset.filter);return}
 const add=e.target.closest("[data-add]");if(add){e.stopPropagation();addToCart(Number(add.dataset.add));return}
 const open=e.target.closest("[data-open]");if(open){openProduct(Number(open.dataset.open));return}
 const qty=e.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);updateCart()}
});
$("#languageToggle").addEventListener("click",()=>{lang=lang==="en"?"ar":"en";applyLanguage()});

const heroLanguageToggle = $("#heroLanguageToggle");

if (heroLanguageToggle) {
    heroLanguageToggle.addEventListener("click", () => {
        lang = lang === "en" ? "ar" : "en";
        applyLanguage();
    });
}

$("#cartButton").addEventListener("click",openCart);
$("#cartButton").addEventListener("click",openCart);

// HERO VIEW CART BUTTON
$("#heroCartButton")?.addEventListener("click", () => {
    updateCart();
    openCart();
});
$("#closeCart").addEventListener("click",closePanels);$("#overlay").addEventListener("click",closePanels);$("#closeModal").addEventListener("click",closePanels);
$("#productSearch").addEventListener("input",renderProducts);
$("#searchToggle").addEventListener("click",()=>{$("#searchBox").scrollIntoView({behavior:"smooth",block:"center"});$("#productSearch").focus()});
$("#mobileMenu").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
applyLanguage();


/* ABREEZ 2027 — Cinematic Hero Animation */



/* =========================================
   ABREEZ 2027 — CINEMATIC LUXURY EXPERIENCE
========================================= */

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  const hero = document.querySelector(".hero-2027");

  if (hero) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {

      // Initial cinematic states
      gsap.set(".hero-2027 .calendar-cell", {
        opacity: 0,
        scale: 1.35,
        rotationX: 12
      });

      gsap.set(".hero-2027 .hero-shade", {
        opacity: 0
      });

      gsap.set(".hero-2027 .hero-copy > *", {
        opacity: 0,
        y: 65,
        filter: "blur(12px)"
      });

      gsap.set(".hero-products-heading", {
        opacity: 0,
        y: 40
      });

      gsap.set(".hero-product-card", {
        opacity: 0,
        y: 100,
        scale: 0.82,
        rotationY: 12,
        transformPerspective: 1000
      });
      gsap.set(".hero-benefit-card", {
  opacity: 0,
  y: 45,
  scale: 0.94,
  filter: "blur(8px)"
});

      // Main entrance film
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" }
      });

      intro
        .to(".hero-2027 .calendar-cell", {
          opacity: 1,
          scale: 1,
          rotationX: 0,
          duration: 1.5,
          stagger: {
            each: 0.07,
            from: "random"
          }
        })
        .to(".hero-2027 .hero-shade", {
          opacity: 1,
          duration: 1.4
        }, "-=1.1")
        .to(".hero-2027 .eyebrow", {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9
        }, "-=0.7")
        .to(".hero-2027 h1", {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.35,
          ease: "expo.out"
        }, "-=0.35")
        .to(".hero-2027 .hero-description", {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9
        }, "-=0.75")
        .to(".hero-countdown", {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
  duration: 1,
  ease: "power3.out"
}, "-=0.45")
        .to(".hero-2027 .hero-actions", {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8
        }, "-=0.55")
        .to(".hero-2027 .hero-note", {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7
        }, "-=0.5")
        .to(".hero-products-heading", {
          opacity: 1,
          y: 0,
          duration: 0.9
        }, "-=1.1")
        .to(".hero-product-card", {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.15,
          stagger: 0.16,
          ease: "expo.out"
        }, "-=0.65");
        intro.to(".hero-benefit-card", {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
}, "-=0.5");

      // Slow cinematic image movement
      gsap.to(".hero-product-card img", {
        scale: 1.12,
        duration: 8,
        ease: "none",
        stagger: 0.3
      });

 let heroCopyScrollTween = null;

function setupHeroCopyScroll() {
    if (!window.gsap || !window.ScrollTrigger) return;

    const heroEl = document.querySelector(".hero-2027");
    const copyEl = document.querySelector(".hero-2027 .hero-copy");
    if (!heroEl || !copyEl) return;

    if (heroCopyScrollTween) {
        heroCopyScrollTween.scrollTrigger?.kill();
        heroCopyScrollTween.kill();
        heroCopyScrollTween = null;
    }

    const isArabic = lang === "ar" || document.documentElement.dir === "rtl";
    const targetX = isArabic ? 300 : -300;

    gsap.set(copyEl, { x: 0, opacity: 1 });

    heroCopyScrollTween = gsap.to(copyEl, {
        x: targetX,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "+=160%",
            scrub: 2,
            invalidateOnRefresh: true
        }
    });
}
setupHeroCopyScroll();
      gsap.to(".hero-products-area", {
        y: -45,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.3
        }
      });

      gsap.to(".hero-2027 .calendar-background", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.5
        }
      });
    }
  }
}

/* =========================================
   ABREEZ 2027 — SCROLL STORY: SECTION 01
========================================= */

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reduceMotion) {

    // Store benefits — elegant staggered entrance
    gsap.fromTo(
      ".trust-strip > div",
      {
        y: 35,
        opacity: 0,
        filter: "blur(8px)"
      },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".trust-strip",
          start: "top 85%",
          once: true
        }
      }
    );

    // Category heading — cinematic reveal
    gsap.fromTo(
      ".categories-section .section-heading",
      {
        y: 55,
        opacity: 0,
        clipPath: "inset(0 0 35% 0)"
      },
      {
        y: 0,
        opacity: 1,
        clipPath: "inset(0 0 0% 0)",
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".categories-section",
          start: "top 78%",
          once: true
        }
      }
    );

    // Category cards — premium staggered entrance
    gsap.fromTo(
      ".categories-section .category-card",
      {
        y: 85,
        opacity: 0,
        scale: 0.92
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".category-grid",
          start: "top 82%",
          once: true
        }
      }
    );
  }
}

/* =========================================
   ABREEZ 2027 — LIVE NEW YEAR COUNTDOWN
   Riyadh Time (UTC+3)
========================================= */

(() => {
  const targetDate = new Date("2027-01-01T00:00:00+03:00").getTime();

  const daysEl = document.getElementById("countDays");
  const hoursEl = document.getElementById("countHours");
  const minutesEl = document.getElementById("countMinutes");
  const secondsEl = document.getElementById("countSeconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function updateCountdown() {
    const now = Date.now();
    const distance = Math.max(0, targetDate - now);

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    if (distance === 0) {
      const label = document.querySelector(".countdown-label");
      const caption = document.querySelector(".countdown-caption");

      if (label) label.textContent = "HAPPY NEW YEAR 2027";
      if (caption) caption.textContent = "A new chapter begins. Celebrate with Abreez.";
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
// REMOVE THE PLUS SIGN FROM ALL ADD TO BAG BUTTONS

function cleanAddToBagButtons() {
    document.querySelectorAll("button").forEach(button => {
        const text = button.textContent.trim();

        if (/^ADD TO BAG\s*\+$/i.test(text)) {
            button.textContent = text.replace(/\s*\+$/, "");
        }
    });
}

// Run once when the page loads
cleanAddToBagButtons();

// Also clean buttons whenever products are rendered
const addToBagObserver = new MutationObserver(() => {
    cleanAddToBagButtons();
});

addToBagObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
});
// ABREEZ NOTIFICATION ACTIONS

$("#toastClose")?.addEventListener("click", () => {
    $("#toast").classList.remove("show");
});

$("#toastContinue")?.addEventListener("click", () => {
    $("#toast").classList.remove("show");
});

$("#toastViewBag")?.addEventListener("click", () => {
    $("#toast").classList.remove("show");
    openCart();
});
// OPEN CART BUTTONS

$("#cartButton")?.addEventListener("click", () => {
    updateCart();
    openCart();
});

$("#toastViewBag")?.addEventListener("click", () => {
    $("#toast").classList.remove("show");
    updateCart();
    openCart();
});

/* =========================================
   ABREEZ 2027 — REMOVE ALL CART & ADD TO BAG UI
========================================= */

function removeCartInterface() {

    // Remove Add to Bag buttons
    document.querySelectorAll(
        ".quick-add, .hero-add-button, [data-add]"
    ).forEach(button => button.remove());

    // Remove View Cart buttons
    document.querySelectorAll(
        ".hero-cart-button, #heroCartButton, #cartButton"
    ).forEach(button => button.remove());

    // Remove cart count indicators
    document.querySelectorAll(
        "#cartCount, #heroCartCount"
    ).forEach(element => element.remove());

    // Remove cart drawer and overlay
    document.querySelectorAll(
        "#cartDrawer, #overlay"
    ).forEach(element => element.remove());

    // Remove cart-related toast actions
    document.querySelectorAll(
        "#toastViewBag"
    ).forEach(button => button.remove());
}

// Run after page loads
removeCartInterface();

// Keep removed elements hidden if dynamically rendered
const cartCleanupObserver = new MutationObserver(() => {
    removeCartInterface();
});

cartCleanupObserver.observe(document.body, {
    childList: true,
    subtree: true
});
/* EXPLORE COLLECTION — SCROLL TO PRODUCTS */

document.querySelector(".hero-shop-button")?.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector("#shop")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
/* =========================================
   STANDALONE FIX: HERO COPY SCROLL DIRECTION
   English -> left (-300px), Arabic -> right (+300px)
========================================= */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroEl = document.querySelector(".hero-2027");
  const copyEl = document.querySelector(".hero-2027 .hero-copy");
  if (!heroEl || !copyEl) return;

  // Kill any existing ScrollTriggers attached to .hero-copy (e.g., from earlier code)
  ScrollTrigger.getAll().forEach((st) => {
    if (st.trigger === copyEl || (st.vars && st.vars.id === "heroCopyDirFix")) {
      st.kill();
    }
  });

  const isArabic = () =>
    document.documentElement.dir === "rtl" ||
    document.documentElement.lang === "ar" ||
    document.body.classList.contains("rtl");

  const setX = gsap.quickSetter(copyEl, "x", "px");
  const setOpacity = gsap.quickSetter(copyEl, "opacity");

  const dirTrigger = ScrollTrigger.create({
    id: "heroCopyDirFix",
    trigger: heroEl,
    start: "top top",
    end: "+=160%",
    scrub: 2,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const p = self.progress; // 0 -> 1 as you scroll
      const dir = isArabic() ? 1 : -1;
      setX(dir * 300 * p);
      setOpacity(1 - p);
    }
  });

  // Re-sync direction whenever the language toggle is clicked
  const syncOnToggle = () => {
    requestAnimationFrame(() => {
      dirTrigger.refresh();
      const p = dirTrigger.progress;
      const dir = isArabic() ? 1 : -1;
      setX(dir * 300 * p);
      setOpacity(1 - p);
    });
  };

  document.getElementById("languageToggle")?.addEventListener("click", syncOnToggle);
  document.getElementById("heroLanguageToggle")?.addEventListener("click", syncOnToggle);
})();
(() => {
  const heroEl = document.querySelector(".hero-2027");
  const copyEl = document.querySelector(".hero-2027 .hero-copy");
  if (!heroEl || !copyEl) return;

  if (window.gsap) {
    gsap.killTweensOf(copyEl);
    if (window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars && st.vars.animation && st.vars.animation.targets?.().includes(copyEl)) {
          st.kill();
        }
      });
    }
  }

  let targetX = 0;
  let targetOpacity = 1;
  let currentX = 0;
  let currentOpacity = 1;
  let rafId = null;

  const computeTargets = () => {
    const rect = heroEl.getBoundingClientRect();
    const scrollable = Math.max(1, heroEl.offsetHeight * 1.6);
    const p = Math.min(1, Math.max(0, -rect.top / scrollable));
    const isArabic =
      document.documentElement.dir === "rtl" ||
      document.documentElement.lang === "ar" ||
      document.body.classList.contains("rtl");

    const dir = isArabic ? 1 : -1;
    targetX = dir * 300 * p;
    targetOpacity = 1 - p;
  };

  const tick = () => {
    const ease = 0.14; // lower = silkier, higher = snappier
    currentX += (targetX - currentX) * ease;
    currentOpacity += (targetOpacity - currentOpacity) * ease;

    if (Math.abs(targetX - currentX) < 0.05) currentX = targetX;
    if (Math.abs(targetOpacity - currentOpacity) < 0.002) currentOpacity = targetOpacity;

    copyEl.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    copyEl.style.opacity = currentOpacity.toFixed(3);

    if (currentX !== targetX || currentOpacity !== targetOpacity) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const schedule = () => {
    computeTargets();
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  document.getElementById("languageToggle")?.addEventListener("click", () => setTimeout(schedule, 0));
  document.getElementById("heroLanguageToggle")?.addEventListener("click", () => setTimeout(schedule, 0));

  computeTargets();
  currentX = targetX;
  currentOpacity = targetOpacity;
  copyEl.style.transform = `translate3d(${currentX}px, 0, 0)`;
  copyEl.style.opacity = String(currentOpacity);
})();

/* ==========================================
   ABREEZ 2027 — PRODUCT INTERACTIONS
========================================== */

/* ==========================================
   ABREEZ 2027 — PREMIUM PRODUCT INTERACTIONS
========================================== */
function setupProductCardAnimations() {
    if (!window.gsap || !window.ScrollTrigger) return;

    const grid = document.querySelector(".products-section .product-grid");
    const cards = [...document.querySelectorAll(".products-section .product-card")];
    if (!grid || !cards.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        gsap.set(cards, { clearProps: "opacity,transform,visibility" });
        return;
    }

    // Kill previous product row/card triggers
    ScrollTrigger.getAll().forEach(trigger => {
        const id = trigger.vars && trigger.vars.id;
        if (
            typeof id === "string" &&
            (id.startsWith("product-row-") || id.startsWith("product-card-"))
        ) {
            trigger.kill();
        }
    });

    // Group cards into visual rows (works for 4-col, 3-col, 2-col, and RTL)
    const rows = [];
    const rowTolerance = 12;

    cards.forEach(card => {
        gsap.set(card, { clearProps: "opacity,transform,visibility" });
        const top = card.offsetTop;
        let row = rows.find(r => Math.abs(r.top - top) <= rowTolerance);
        if (!row) {
            row = { top, cards: [] };
            rows.push(row);
        }
        row.cards.push(card);
    });

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    rows.forEach((row, rowIndex) => {
        const rect = row.cards[0].getBoundingClientRect();
        const alreadyVisible = rect.top < viewportHeight * 0.92;

        gsap.set(row.cards, { opacity: 0, y: 42 });

        if (alreadyVisible) {
            // Immediate row-by-row stagger for rows already in view (e.g. right after "Show All")
            gsap.to(row.cards, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                delay: Math.min(rowIndex * 0.08, 0.35),
                ease: "power3.out",
                clearProps: "transform,opacity"
            });
        } else {
            gsap.to(row.cards, {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                    id: `product-row-${rowIndex}`,
                    trigger: row.cards[0],
                    start: "top 88%",
                    once: true
                }
            });
        }
    });

    ScrollTrigger.refresh();
}
/* =========================================
   ABREEZ 2027 — SITEWIDE MOTION & INTERACTION POLISH
========================================= */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // 1. Scroll progress hairline (gold accent under viewport top)
  let progressBar = document.getElementById("abreezScrollProgress");
  if (!progressBar) {
    progressBar = document.createElement("div");
    progressBar.id = "abreezScrollProgress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.prepend(progressBar);
  }

  let rafProgress = null;
  const updateProgress = () => {
    rafProgress = null;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };
  const onScrollProgress = () => {
    if (!rafProgress) rafProgress = requestAnimationFrame(updateProgress);
  };
  window.addEventListener("scroll", onScrollProgress, { passive: true });
  window.addEventListener("resize", onScrollProgress, { passive: true });
  updateProgress();

  // 2. Subtle magnetic pull on primary CTAs & Shop pills (desktop mouse only)
  if (!prefersReduced && !isTouch) {
    const magneticSelector = ".hero-shop-button, .bulk-order-button, .product-shop-link, .show-all-products";
    document.addEventListener("mousemove", (e) => {
      const el = e.target.closest(magneticSelector);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      el.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
      el.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
    });

    document.addEventListener("mouseleave", (e) => {
      const el = e.target.closest?.(magneticSelector);
      if (el) {
        el.style.setProperty("--mag-x", "0px");
        el.style.setProperty("--mag-y", "0px");
      }
    }, true);
  }

  // 3. GSAP section choreography (Personalisation, Dispatch, Bulk Orders, Footer)
  if (!window.gsap || !window.ScrollTrigger || prefersReduced) return;
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.getAll().forEach((st) => {
    if (typeof st.vars?.id === "string" && st.vars.id.startsWith("abreez-polish-")) {
      st.kill();
    }
  });

  const revealSection = (id, triggerSelector, targetsSelector, yOffset = 36, stagger = 0.1) => {
    const trigger = document.querySelector(triggerSelector);
    const targets = document.querySelectorAll(targetsSelector);
    if (!trigger || !targets.length) return;

    gsap.fromTo(
      targets,
      { opacity: 0, y: yOffset },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          id,
          trigger,
          start: "top 84%",
          once: true
        }
      }
    );
  };

  revealSection(
    "abreez-polish-personal",
    ".personalisation",
    ".personal-copy > *, .dispatch-route",
    32,
    0.09
  );

  revealSection(
    "abreez-polish-bulk",
    ".bulk-orders-section",
    ".bulk-orders-content > *, .bulk-orders-visual",
    36,
    0.1
  );

  revealSection(
    "abreez-polish-footer",
    ".footer",
    ".footer-top > *, .footer-bottom",
    24,
    0.08
  );

  // 4. Gentle parallax on the personalisation editorial photo
  const personalImg = document.querySelector(".personal-image");
  if (personalImg) {
    gsap.fromTo(
      personalImg,
      { backgroundPosition: "50% 35%" },
      {
        backgroundPosition: "50% 65%",
        ease: "none",
        scrollTrigger: {
          id: "abreez-polish-personal-parallax",
          trigger: ".personalisation",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2
        }
      }
    );
  }
})();
/* =========================================
   ABREEZ 2027 — EXTRA LUXURY MOTION PACK
========================================= */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (prefersReduced) return;

  // 1. Activate cursor-following gold sheen on product images (--mouse-x / --mouse-y)
  if (!isTouch) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".products-section .product-image");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x.toFixed(1)}%`);
      card.style.setProperty("--mouse-y", `${y.toFixed(1)}%`);
    });
  }

  // 2. Subtle mouse-tilt depth on Hero editorial cards (desktop only)
  if (!isTouch) {
    document.querySelectorAll(".hero-editorial-grid .hero-product-card, .hero-editorial-grid .hero-benefit-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 6).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 3. Countdown digit pulse when value changes
  ["countDays", "countHours", "countMinutes", "countSeconds"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    let last = el.textContent;
    const obs = new MutationObserver(() => {
      if (el.textContent !== last) {
        last = el.textContent;
        el.classList.remove("digit-tick");
        void el.offsetWidth; // trigger reflow
        el.classList.add("digit-tick");
      }
    });
    obs.observe(el, { childList: true, characterData: true, subtree: true });
  });

  // 4. Ambient floating gold dust particles in Hero
  const hero = document.querySelector(".hero-2027");
  if (hero && !document.querySelector(".abreez-particles")) {
    const layer = document.createElement("div");
    layer.className = "abreez-particles";
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement("span");
      dot.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.top = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.animationDuration = `${(6 + Math.random() * 8).toFixed(1)}s`;
      dot.style.animationDelay = `${(-Math.random() * 10).toFixed(1)}s`;
      const size = (2 + Math.random() * 3).toFixed(1);
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      layer.appendChild(dot);
    }
    hero.appendChild(layer);
  }

  // 5. Scroll-scrubbed drift on the big "2027" visual in Bulk Orders
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const bulkNum = document.querySelector(".bulk-orders-number");
    if (bulkNum) {
      gsap.fromTo(
        bulkNum,
        { y: 45, opacity: 0.08, scale: 0.92 },
        {
          y: -45,
          opacity: 0.24,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            id: "abreez-extra-bulk-num",
            trigger: ".bulk-orders-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2
          }
        }
      );
    }
  }
})();
/* =========================================
   ABREEZ 2027 — POP IN/OUT + INFINITE MARQUEE
========================================= */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isArabic = () =>
    document.documentElement.dir === "rtl" ||
    document.documentElement.lang === "ar" ||
    document.body.classList.contains("rtl");

  // 1. Create the luxury gold marquee right after the Hero section
  const hero = document.querySelector(".hero-2027");
  if (hero && !document.getElementById("abreezMarquee")) {
    const marquee = document.createElement("div");
    marquee.id = "abreezMarquee";
    marquee.className = "abreez-marquee";
    marquee.setAttribute("aria-hidden", "true");
    marquee.innerHTML = `<div class="abreez-marquee-track" id="abreezMarqueeTrack"></div>`;
    hero.insertAdjacentElement("afterend", marquee);
  }

  const updateMarqueeText = () => {
    const track = document.getElementById("abreezMarqueeTrack");
    if (!track) return;

    const items = isArabic()
      ? [
          "مجموعة أبريز 2027",
          "حفر عربي مجاني للطلبات من 200 ريال",
          "توصيل داخل الرياض خلال ساعتين",
          "هدايا الشركات والطلبات بالجملة",
          "بداية جديدة بتفاصيل تدوم"
        ]
      : [
          "ABREEZ 2027 EDIT",
          "FREE ARABIC ENGRAVING FROM 200 SAR",
          "2-HOUR RIYADH DELIVERY",
          "CORPORATE & BULK GIFTING",
          "START THE YEAR WITH A GIFT"
        ];

    const chunk = items
      .map((text) => `<span class="abreez-marquee-item">${text}</span><span class="abreez-marquee-dot">◆</span>`)
      .join("");

    // Duplicate twice for a seamless infinite loop
    track.innerHTML = `<div class="abreez-marquee-group">${chunk}</div><div class="abreez-marquee-group">${chunk}</div>`;
  };

  updateMarqueeText();
  document.getElementById("languageToggle")?.addEventListener("click", () => setTimeout(updateMarqueeText, 0));
  document.getElementById("heroLanguageToggle")?.addEventListener("click", () => setTimeout(updateMarqueeText, 0));

  // 2. Pop-In & Pop-Back Scroll Animation for sections, headings & cards
  if (!window.gsap || !window.ScrollTrigger || prefersReduced) return;
  gsap.registerPlugin(ScrollTrigger);

  // Kill previous pop triggers if re-run
  ScrollTrigger.getAll().forEach((st) => {
    if (typeof st.vars?.id === "string" && st.vars.id.startsWith("abreez-pop-")) {
      st.kill();
    }
  });

  const popSelectors = [
    ".products-section .section-heading",
    ".products-section .product-card",
    ".personal-copy > *",
    ".dispatch-route",
    ".bulk-orders-content > *",
    ".bulk-orders-visual",
    ".footer-top > *"
  ];

  const targets = document.querySelectorAll(popSelectors.join(", "));
  targets.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 36, scale: 0.92 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: "back.out(1.4)",
        scrollTrigger: {
          id: `abreez-pop-${i}`,
          trigger: el,
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse"
        }
      }
    );
  });

  ScrollTrigger.refresh();
})();
/* =========================================
   ABREEZ 2027 — RESTORE ALL POP ANIMATIONS
========================================= */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Clear leftover inline visibility locks from earlier debugging
  document
    .querySelectorAll(
      ".products-section .section-heading, .products-section .section-heading *, .products-section .product-tools, .products-section .product-tools *, .personalisation, .personalisation *, .bulk-orders-section, .bulk-orders-section *, .footer, .footer *, .product-card"
    )
    .forEach((el) => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("visibility");
      el.style.removeProperty("transform");
      el.style.removeProperty("animation");
      el.style.removeProperty("transition");
    });

  if (!window.gsap || !window.ScrollTrigger || prefersReduced) return;
  gsap.registerPlugin(ScrollTrigger);

  // Kill prior pop triggers before rebuilding
  ScrollTrigger.getAll().forEach((st) => {
    const id = st?.vars?.id || "";
    if (
      typeof id === "string" &&
      (id.startsWith("abreez-pop-") ||
        id.startsWith("abreez-last-pop-") ||
        id.startsWith("abreez-unlock-"))
    ) {
      st.kill();
    }
  });

  const selectors = [
    ".products-section .section-heading",
    ".products-section .product-tools",
    ".products-section .product-card",
    ".personal-copy > *",
    ".dispatch-route",
    ".bulk-orders-content > *",
    ".bulk-orders-visual",
    ".footer-top > *"
  ];

  const targets = document.querySelectorAll(selectors.join(", "));
  targets.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 32, scale: 0.94 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: "back.out(1.35)",
        clearProps: "transform",
        scrollTrigger: {
          id: `abreez-pop-${i}`,
          trigger: el,
          start: "top 92%",
          end: "bottom 6%",
          toggleActions: "play reverse play reverse"
        }
      }
    );
  });

  // Refresh row animations if your existing helper is present
  if (typeof window.setupProductCardAnimations === "function") {
    try {
      window.setupProductCardAnimations();
    } catch (_) {}
  }

  ScrollTrigger.refresh();
})();
(() => {
  const roots = Array.from(
    document.querySelectorAll(".products-section .section-heading, .products-section .product-tools")
  );
  if (!roots.length) return;

  const isInsideRoot = (el) =>
    Boolean(el && el.nodeType === 1 && roots.some((root) => root === el || root.contains(el)));

  const targets = roots.flatMap((root) => [root, ...root.querySelectorAll("*")]);

  const lockRootsOnly = () => {
    if (window.gsap) {
      try {
        gsap.killTweensOf(targets);
      } catch (_) {}
    }

    if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === "function") {
      window.ScrollTrigger.getAll().forEach((st) => {
        // Only kill triggers whose trigger element is inside the header/tools roots
        if (isInsideRoot(st?.trigger)) {
          st.kill();
        }
      });
    }

    targets.forEach((el) => {
      el.style.setProperty("opacity", "1", "important");
      el.style.setProperty("visibility", "visible", "important");
      el.style.setProperty("transform", "none", "important");
      el.style.setProperty("animation", "none", "important");
      el.style.setProperty("transition", "none", "important");
    });
  };

  lockRootsOnly();

  // Observe ONLY the header/tools roots themselves (never #productGrid or cards)
  if (window.MutationObserver) {
    const observer = new MutationObserver(() => lockRootsOnly());
    roots.forEach((root) => {
      observer.observe(root, { childList: true, subtree: true });
    });
  }
})();
(() => {
  const bulkSelector = ".bulk-orders-section, .bulk-orders-card, .bulk-orders-content, .bulk-orders-content *";

  if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === "function") {
    ScrollTrigger.getAll().forEach((st) => {
      const trigger = st?.trigger;
      if (trigger && trigger.matches?.(".bulk-orders-section, .bulk-orders-card, .bulk-orders-content")) {
        st.kill();
      }
    });
  }

  if (window.gsap) {
    try {
      gsap.killTweensOf(document.querySelectorAll(bulkSelector));
    } catch (_) {}
  }

  document.querySelectorAll(bulkSelector).forEach((el) => {
    el.style.opacity = "1";
    el.style.visibility = "visible";
    el.style.transform = "none";
  });
})();
(() => {
  const fixBulkCard = () => {
    const targets = document.querySelectorAll(
      ".bulk-orders-section .bulk-orders-card, .bulk-orders-section .bulk-orders-content, .bulk-orders-section .bulk-orders-content *"
    );
    if (!targets.length) return;

    if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === "function") {
      ScrollTrigger.getAll().forEach((st) => {
        const trigger = st?.trigger;
        if (
          trigger &&
          (trigger.matches?.(".bulk-orders-section, .bulk-orders-card, .bulk-orders-content") ||
            trigger.closest?.(".bulk-orders-content"))
        ) {
          st.kill();
        }
      });
    }

    if (window.gsap) {
      try {
        gsap.killTweensOf(targets);
      } catch (_) {}
    }

    targets.forEach((el) => {
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.transform = "none";
    });
  };

  fixBulkCard();
  window.addEventListener("load", () => setTimeout(fixBulkCard, 80));
})();