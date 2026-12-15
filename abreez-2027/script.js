const products = [
 {id:1,name:"The Daily Planner",ar:"مخطط يومي",category:"stationery",price:89,tag:"2027 edit",image:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",desc:"A considered space for plans, priorities and the little things worth remembering.",arDesc:"مساحة أنيقة لتنظيم الخطط والأولويات والتفاصيل اليومية."},
 {id:2,name:"Signature Notebook",ar:"دفتر سيجنتشر",category:"stationery",price:65,tag:"Bestseller",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",desc:"A timeless notebook for ideas, notes and new beginnings.",arDesc:"دفتر أنيق للأفكار والملاحظات والبدايات الجديدة."},
 {id:3,name:"Insulated Bottle",ar:"قارورة حرارية",category:"drinkware",price:119,tag:"Everyday essential",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",desc:"A practical hydration companion for workdays and weekends.",arDesc:"رفيق عملي للترطيب في أيام العمل وعطلات نهاية الأسبوع."},
 {id:4,name:"Travel Tumbler",ar:"كوب سفر حراري",category:"drinkware",price:99,tag:"On the go",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",desc:"Take your favourite drink along, wherever the day leads.",arDesc:"اصطحب مشروبك المفضل معك أينما يأخذك يومك."},
 {id:5,name:"Wireless Desk Charger",ar:"شاحن مكتبي لاسلكي",category:"electronics",price:149,tag:"Smart living",image:"https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80",desc:"A clean, convenient addition to a more organised workspace.",arDesc:"إضافة عملية وأنيقة لمساحة عمل أكثر ترتيباً."},
 {id:6,name:"Tech Organiser",ar:"منظم ملحقات تقنية",category:"bags",price:79,tag:"Travel ready",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",desc:"Keep everyday tech accessories together at home or on the move.",arDesc:"اجمع ملحقاتك التقنية اليومية في مكان واحد، في المنزل أو أثناء التنقل."},
 {id:7,name:"Corporate Gift Set",ar:"مجموعة هدايا للشركات",category:"gifts",price:249,tag:"Gift thoughtfully",image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",desc:"A polished gift idea for teams, clients and meaningful occasions.",arDesc:"فكرة هدية راقية للفرق والعملاء والمناسبات المميزة."},
 {id:8,name:"Everyday Tote",ar:"حقيبة يومية",category:"bags",price:95,tag:"Easy carry",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",desc:"A versatile carry-all for daily essentials.",arDesc:"حقيبة عملية ومتعددة الاستخدامات لاحتياجاتك اليومية."}

,
{id:9,name:"Saudi Heritage Artwork",ar:"لوحة تراث المملكة",category:"gifts",price:249,tag:"Saudi Heritage",image:"images/heritage-box.jpg",desc:"A framed artwork inspired by Saudi heritage, presented in an elegant gift box.",arDesc:"عمل فني مستوحى من التراث السعودي داخل صندوق هدايا أنيق."},
{id:10,name:"Golden Horse Sculpture",ar:"مجسم الحصان الذهبي",category:"gifts",price:399,tag:"Luxury Decor",image:"images/gold-horse.webp",desc:"A distinctive decorative sculpture with a luxurious gold finish.",arDesc:"مجسم ديكوري مميز بلمسة ذهبية فاخرة."},
{id:11,name:"Luxury Perfume",ar:"عطر فاخر",category:"gifts",price:299,tag:"Luxury Collection",image:"images/luxury-perfume.webp",desc:"An elegant perfume presentation for a memorable gifting moment.",arDesc:"عطر أنيق لتجربة إهداء مميزة."},
{id:12,name:"Islamic Calligraphy Piece",ar:"تحفة بالخط الإسلامي",category:"gifts",price:189,tag:"Islamic Souvenirs",image:"images/islamic-souvenir.webp",desc:"A decorative Islamic-inspired piece featuring intricate golden calligraphy.",arDesc:"قطعة ديكورية مستوحاة من الفن الإسلامي بتفاصيل خطية ذهبية."}

];
// Replace any unavailable photography with a reliable editorial product image.
products[7].image="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80";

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
function money(n){return "SAR "+n.toLocaleString("en-US")}
function renderProducts(){
 let list=products.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&(`${p.name} ${p.ar} ${p.category}`).toLowerCase().includes($("#productSearch").value.toLowerCase()));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image" data-open="${p.id}"><img src="${p.image}" alt="${lang==="ar"?p.ar:p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="quick-add" data-add="${p.id}">${t("add")} +</button></div><div class="product-info"><span class="product-category">${t("categoryLabels")[p.category]}</span><h3 class="product-name">${lang==="ar"?p.ar:p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="details-link" data-open="${p.id}">${t("details")}</button></div></div></article>`).join(""):`<div class="empty-state">${t("noResults")}</div>`;
}
function setFilter(f){activeFilter=f;$$(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));renderProducts();$("#shop").scrollIntoView({behavior:"smooth",block:"start"})}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});updateCart();showToast(t("added"))}
function updateCart(){
 $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 const items=cart.map(x=>({...products.find(p=>p.id===x.id),qty:x.qty}));
 $("#cartItems").innerHTML=items.length?items.map(p=>`<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${lang==="ar"?p.ar:p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-change="-1">−</button><span>${p.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><strong>${money(p.price*p.qty)}</strong></div>`).join(""):`<div class="empty-state">${t("empty")}</div>`;
 $("#subtotal").textContent=money(items.reduce((s,p)=>s+p.price*p.qty,0));
}
function openCart(){$("#overlay").classList.add("show");$("#cartDrawer").classList.add("open")}
function closePanels(){$("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open");$("#productModal").classList.remove("open")}
function openProduct(id){const p=products.find(x=>x.id===id);$("#modalContent").innerHTML=`<div class="modal-layout"><img src="${p.image}" alt=""><div><span class="product-category">${t("categoryLabels")[p.category]}</span><h2>${lang==="ar"?p.ar:p.name}</h2><strong>${money(p.price)}</strong><p>${lang==="ar"?p.arDesc:p.desc}</p><button class="button button-dark" data-add="${p.id}">${t("add")} +</button><p class="demo-note">${t("demoNote")}</p></div></div>`;$("#overlay").classList.add("show");$("#productModal").classList.add("open")}
function showToast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),1800)}
function applyLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.classList.toggle("rtl",lang==="ar");
 $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
 $$("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
 $("#languageToggle").textContent=lang==="en"?"العربية":"English";
 renderProducts();updateCart();
}
document.addEventListener("click",e=>{
 const filter=e.target.closest("[data-filter]");if(filter){setFilter(filter.dataset.filter);return}
 const add=e.target.closest("[data-add]");if(add){e.stopPropagation();addToCart(Number(add.dataset.add));return}
 const open=e.target.closest("[data-open]");if(open){openProduct(Number(open.dataset.open));return}
 const qty=e.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);updateCart()}
});
$("#languageToggle").addEventListener("click",()=>{lang=lang==="en"?"ar":"en";applyLanguage()});
$("#cartButton").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closePanels);$("#overlay").addEventListener("click",closePanels);$("#closeModal").addEventListener("click",closePanels);
$("#productSearch").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
$("#searchToggle").addEventListener("click",()=>{$("#searchBox").scrollIntoView({behavior:"smooth",block:"center"});$("#productSearch").focus()});
$("#mobileMenu").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
applyLanguage();


/* ABREEZ 2027 — Cinematic Hero Animation */


/* ABREEZ 2027 — CINEMATIC SCROLL EXPERIENCE */

gsap.registerPlugin(ScrollTrigger);

// Opening animation
const intro = gsap.timeline({
  defaults: { ease: "power4.out" }
});

intro
  .from(".hero-visual", {
    clipPath: "inset(0 0 100% 0)",
    duration: 1.5
  })
  .from(".hero-copy .eyebrow", {
    y: 35,
    opacity: 0,
    duration: 0.8
  }, "-=0.8")
  .from(".hero h1", {
    y: 100,
    opacity: 0,
    duration: 1.2
  }, "-=0.55")
  .from(".hero-description", {
    y: 30,
    opacity: 0,
    duration: 0.8
  }, "-=0.7")
  .from(".hero-actions > *", {
    y: 25,
    opacity: 0,
    stagger: 0.18,
    duration: 0.7
  }, "-=0.4")
  .from(".hero-stamp", {
    scale: 0,
    rotation: -35,
    duration: 1
  }, "-=0.8");

// Pinned cinematic hero scroll
const heroScroll = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=110%",
    scrub: 1,
    pin: true,
    anticipatePin: 1
  }
});

heroScroll
  .to(".hero-image", {
    scale: 1.35,
    ease: "none"
  }, 0)
  .to(".hero-visual", {
    scale: 1.06,
    borderRadius: "0px",
    ease: "none"
  }, 0)
  .to(".hero-copy", {
    x: -100,
    opacity: 0,
    ease: "none"
  }, 0.15)
  .to(".hero-stamp", {
    scale: 1.4,
    rotation: 25,
    ease: "none"
  }, 0.2)
  .to(".hero::before", {
    opacity: 0,
    ease: "none"
  }, 0);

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

      // Slow cinematic image movement
      gsap.to(".hero-product-card img", {
        scale: 1.12,
        duration: 8,
        ease: "none",
        stagger: 0.3
      });

      // Layered scroll movement
      gsap.to(".hero-copy", {
        y: -100,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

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

