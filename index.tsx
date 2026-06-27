import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import storyImg from "@/assets/story.jpg";
import ingAloe from "@/assets/ing-aloe.jpg";
import ingRose from "@/assets/ing-rose.jpg";
import ingArgan from "@/assets/ing-argan.jpg";
import ingChamomile from "@/assets/ing-chamomile.jpg";
import pSerum from "@/assets/product-serum.jpg";
import pCream from "@/assets/product-cream.jpg";
import pOil from "@/assets/product-oil.jpg";
import pSoap from "@/assets/product-soap.jpg";
import ritualHands from "@/assets/ritual-hands.jpg";
import oilDrop from "@/assets/oil-drop.jpg";
import apothecary from "@/assets/apothecary.jpg";
import botanicalBg from "@/assets/botanical-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Natura Beauty — Natural Therapeutic Skincare" },
      { name: "description", content: "Premium natural skincare, herbal wellness and organic beauty solutions, carefully selected for healthier skin. From Nature to Your Skin with Confidence." },
      { property: "og:title", content: "Natura Beauty — From Nature to Your Skin with Confidence" },
      { property: "og:description", content: "Premium natural skincare and herbal beauty products carefully selected to help your skin look and feel its best." },
    ],
  }),
  component: Home,
});

type Lang = "en" | "ar";

const t = {
  en: {
    dir: "ltr",
    nav: { shop: "Shop", concerns: "Skin Concerns", ingredients: "Ingredients", journal: "Journal", about: "Our Story" },
    announce: "Free nationwide delivery on orders above 25,000 YR",
    tagline: "From Nature to Your Skin with Confidence",
    heroEyebrow: "Natural · Therapeutic · Trusted",
    heroTitle: ["Natural therapeutic care", "for healthier skin."],
    heroSub: "Premium natural skincare and herbal beauty products, carefully selected by our experts to help your skin look and feel its best.",
    ctaPrimary: "Explore products",
    ctaSecondary: "Find your skin solution",
    trust: ["Natural ingredients", "Safe formulations", "Expert guidance", "Nationwide delivery"],
    concernEyebrow: "Shop by concern",
    concernTitle: "Solutions, not just products.",
    concernSub: "Tell us what your skin needs. We have a quiet, considered answer for every concern.",
    concerns: [
      { t: "Acne Care", d: "Calm breakouts and restore balance with gentle botanical actives." },
      { t: "Hyperpigmentation", d: "Even tone and fade dark spots with brightening plant extracts." },
      { t: "Dry Skin", d: "Deep nourishment and lasting hydration from oils and butters." },
      { t: "Sensitive Skin", d: "Soothing, fragrance-free formulas that strengthen the skin barrier." },
      { t: "Anti-Aging", d: "Firmness and luminosity from time-honored herbal antioxidants." },
      { t: "Hair Care", d: "Stronger roots, healthier scalp with cold-pressed natural oils." },
    ],
    catEyebrow: "Collections",
    catTitle: "A considered range, made by nature.",
    cats: ["Face Care", "Serums", "Natural Oils", "Herbal Soap", "Hair Care", "Body Care"],
    bestEyebrow: "Best sellers",
    bestTitle: "Quietly loved.",
    bestSub: "Our most cherished formulas, chosen again and again.",
    products: [
      { n: "Rose Glow Serum", c: "Brightening Serum", p: "18,500 YR", img: pSerum },
      { n: "Calm Botanical Cream", c: "Soothing Moisturizer", p: "14,900 YR", img: pCream },
      { n: "Pure Argan Oil", c: "Nourishing Hair Oil", p: "12,000 YR", img: pOil },
      { n: "Lavender Herbal Soap", c: "Gentle Cleansing Bar", p: "4,500 YR", img: pSoap },
    ],
    addToCart: "Add to bag",
    storyEyebrow: "Our story",
    storyTitle: "Born from herbs, grown with care.",
    storyBody: "Natura Beauty began as a quiet promise — that skincare should feel as honest as the plants it comes from. We work with small growers, traditional knowledge, and modern safety standards to bring you formulas you can trust on the most personal canvas of all: your skin.",
    storyCta: "Read our story",
    ingEyebrow: "Ingredients we trust",
    ingTitle: "Selected leaf by leaf, drop by drop.",
    ingredients: [
      { n: "Aloe Vera", d: "Cooling, hydrating, calming.", img: ingAloe },
      { n: "Rose Water", d: "Balancing and gently brightening.", img: ingRose },
      { n: "Argan Oil", d: "Restorative omegas for skin and hair.", img: ingArgan },
      { n: "Chamomile", d: "Soothes sensitivity and redness.", img: ingChamomile },
    ],
    testimonialsEyebrow: "Voices from our community",
    testimonialsTitle: "Real skin. Real results.",
    testimonials: [
      { q: "My skin finally calmed down after years of sensitivity. The rose serum is now part of my morning ritual.", n: "Salma A.", l: "Sana'a" },
      { q: "The argan oil transformed my hair. Lighter, softer, more alive — and it smells like a garden.", n: "Reem H.", l: "Aden" },
      { q: "I love that I can read every ingredient and recognize it. That trust is what I was missing.", n: "Hala M.", l: "Taiz" },
    ],
    journalEyebrow: "Journal",
    journalTitle: "Notes on skin, plants and ritual.",
    journal: [
      { tag: "Skin Science", t: "Understanding your skin barrier", d: "A gentle guide to the body's first line of defense — and how to support it." },
      { tag: "Ritual", t: "Building a 4-step evening routine", d: "Less is more. A quiet evening sequence to undo the day." },
      { tag: "Ingredients", t: "Why we choose cold-pressed oils", d: "How extraction methods change everything about an oil's character." },
    ],
    readMore: "Read",
    newsletterEyebrow: "Stay close",
    newsletterTitle: "Letters from the garden.",
    newsletterSub: "Skincare guidance, ingredient stories and quiet offers. No noise.",
    emailPh: "Your email address",
    subscribe: "Subscribe",
    footerTag: "Premium natural skincare, formulated with respect for skin and nature.",
    footerCols: {
      Shop: ["Face Care", "Serums", "Natural Oils", "Herbal Soap", "Hair Care", "Body Care"],
      Care: ["About", "Journal", "FAQ", "Shipping", "Returns", "Contact"],
      Connect: ["WhatsApp", "Instagram", "TikTok", "Email"],
    },
    rights: "© 2026 Natura Beauty. All rights reserved.",
  },
  ar: {
    dir: "rtl",
    nav: { shop: "المتجر", concerns: "مشاكل البشرة", ingredients: "المكونات", journal: "المجلة", about: "قصتنا" },
    announce: "توصيل مجاني لجميع المحافظات للطلبات فوق 25,000 ر.ي",
    tagline: "من الطبيعة إلى بشرتكِ بثقة",
    heroEyebrow: "طبيعي · علاجي · موثوق",
    heroTitle: ["عناية طبيعية علاجية", "لبشرة أكثر صحة."],
    heroSub: "منتجات عناية طبيعية فاخرة ومستحضرات أعشاب جمالية، مختارة بعناية من خبرائنا لتمنح بشرتكِ أفضل ما تستحق.",
    ctaPrimary: "اكتشفي المنتجات",
    ctaSecondary: "احصلي على حل بشرتكِ",
    trust: ["مكونات طبيعية", "تركيبات آمنة", "إرشاد متخصص", "توصيل لكل المحافظات"],
    concernEyebrow: "تسوقي حسب الحاجة",
    concernTitle: "حلول حقيقية، لا مجرد منتجات.",
    concernSub: "أخبرينا ماذا تحتاج بشرتكِ، ولدينا الإجابة الهادئة المدروسة لكل حالة.",
    concerns: [
      { t: "علاج حب الشباب", d: "تهدئة البثور واستعادة التوازن بمكونات نباتية لطيفة." },
      { t: "التصبغات", d: "توحيد اللون وتفتيح البقع الداكنة بخلاصات نباتية." },
      { t: "البشرة الجافة", d: "تغذية عميقة وترطيب طويل بالزيوت والزبدات الطبيعية." },
      { t: "البشرة الحساسة", d: "تركيبات مهدئة خالية من العطور تقوي حاجز البشرة." },
      { t: "مكافحة التقدم بالعمر", d: "شد ونضارة من مضادات الأكسدة العشبية العريقة." },
      { t: "العناية بالشعر", d: "جذور أقوى وفروة أصح مع زيوت طبيعية معصورة على البارد." },
    ],
    catEyebrow: "المجموعات",
    catTitle: "تشكيلة مدروسة، من صنع الطبيعة.",
    cats: ["عناية الوجه", "السيرومات", "الزيوت الطبيعية", "الصابون العشبي", "العناية بالشعر", "العناية بالجسم"],
    bestEyebrow: "الأكثر مبيعاً",
    bestTitle: "محبوبات بهدوء.",
    bestSub: "أكثر تركيباتنا تفضيلاً، يعود إليها العملاء مرة بعد أخرى.",
    products: [
      { n: "سيروم توهج الورد", c: "سيروم مفتح", p: "18,500 ر.ي", img: pSerum },
      { n: "كريم الأعشاب المهدئ", c: "مرطب مهدئ", p: "14,900 ر.ي", img: pCream },
      { n: "زيت الأرغان النقي", c: "زيت مغذي للشعر", p: "12,000 ر.ي", img: pOil },
      { n: "صابون اللافندر العشبي", c: "صابونة تنظيف لطيفة", p: "4,500 ر.ي", img: pSoap },
    ],
    addToCart: "أضيفي إلى الحقيبة",
    storyEyebrow: "قصتنا",
    storyTitle: "وُلدنا من الأعشاب، ونمونا بعناية.",
    storyBody: "بدأت ناتورا بيوتي وعداً هادئاً، بأن العناية بالبشرة يجب أن تكون صادقة كصدق النباتات التي تأتي منها. نعمل مع المزارعين الصغار والمعرفة التقليدية ومعايير الأمان الحديثة لنقدم لكِ تركيبات تثقين بها على أكثر اللوحات شخصية: بشرتكِ.",
    storyCta: "اقرئي قصتنا",
    ingEyebrow: "مكونات نثق بها",
    ingTitle: "مختارة ورقة بورقة، قطرة بقطرة.",
    ingredients: [
      { n: "الصبار", d: "منعش، مرطب، ومهدئ.", img: ingAloe },
      { n: "ماء الورد", d: "متوازن ومفتح بلطف.", img: ingRose },
      { n: "زيت الأرغان", d: "أوميغا مغذية للبشرة والشعر.", img: ingArgan },
      { n: "البابونج", d: "يهدئ الحساسية والاحمرار.", img: ingChamomile },
    ],
    testimonialsEyebrow: "أصوات من مجتمعنا",
    testimonialsTitle: "بشرة حقيقية. نتائج حقيقية.",
    testimonials: [
      { q: "أخيراً هدأت بشرتي بعد سنوات من الحساسية. أصبح سيروم الورد جزءاً من طقسي الصباحي.", n: "سلمى أ.", l: "صنعاء" },
      { q: "زيت الأرغان غيّر شعري. أخف، أنعم، وأكثر حيوية، ورائحته كحديقة.", n: "ريم ح.", l: "عدن" },
      { q: "أحب أنني أستطيع قراءة كل مكون ومعرفته. هذه الثقة هي ما كان ينقصني.", n: "هالة م.", l: "تعز" },
    ],
    journalEyebrow: "المجلة",
    journalTitle: "ملاحظات عن البشرة والنباتات والطقوس.",
    journal: [
      { tag: "علوم البشرة", t: "افهمي حاجز بشرتكِ", d: "دليل لطيف لخط الدفاع الأول، وكيفية دعمه." },
      { tag: "طقوس", t: "بناء روتين مسائي من 4 خطوات", d: "القليل يكفي. تسلسل مسائي هادئ يمحو إرهاق اليوم." },
      { tag: "المكونات", t: "لماذا نختار الزيوت المعصورة على البارد", d: "كيف تغير طرق الاستخلاص شخصية الزيت بالكامل." },
    ],
    readMore: "اقرئي",
    newsletterEyebrow: "ابقي قريبة",
    newsletterTitle: "رسائل من الحديقة.",
    newsletterSub: "إرشادات للعناية بالبشرة، قصص المكونات وعروض هادئة. بلا ضوضاء.",
    emailPh: "بريدكِ الإلكتروني",
    subscribe: "اشتراك",
    footerTag: "عناية طبيعية فاخرة بالبشرة، صُممت باحترام للبشرة والطبيعة.",
    footerCols: {
      "المتجر": ["عناية الوجه", "السيرومات", "الزيوت الطبيعية", "الصابون العشبي", "العناية بالشعر", "العناية بالجسم"],
      "الخدمة": ["من نحن", "المجلة", "الأسئلة الشائعة", "الشحن", "الإرجاع", "اتصلي بنا"],
      "تواصلي": ["واتساب", "إنستغرام", "تيك توك", "البريد"],
    },
    rights: "© 2026 ناتورا بيوتي. جميع الحقوق محفوظة.",
  },
} as const;

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M20 4 C12 10 8 18 8 24 C8 30 13 34 20 34 C27 34 32 30 32 24 C32 18 28 10 20 4 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M20 12 C17 18 17 24 20 32" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <circle cx="20" cy="27" r="2" fill="currentColor" />
    </svg>
  );
}

function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const L = t[lang];

  useEffect(() => {
    document.documentElement.dir = L.dir;
    document.documentElement.lang = lang;
  }, [lang, L.dir]);

  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  // Smooth anchor navigation with sticky-header offset
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div key={lang} className="min-h-screen bg-background text-foreground lang-fade">

      {/* Announcement */}
      <div className="bg-foreground text-background text-[0.7rem] tracking-[0.22em] uppercase">
        <div className="max-w-[1400px] mx-auto px-6 py-2.5 text-center">{L.announce}</div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <nav className="hidden lg:flex items-center gap-9 text-[0.78rem] tracking-[0.18em] uppercase">
            <a href="#shop" className="hover:text-primary transition-colors">{L.nav.shop}</a>
            <a href="#concerns" className="hover:text-primary transition-colors">{L.nav.concerns}</a>
            <a href="#ingredients" className="hover:text-primary transition-colors">{L.nav.ingredients}</a>
            <a href="#journal" className="hover:text-primary transition-colors">{L.nav.journal}</a>
            <a href="#story" className="hover:text-primary transition-colors">{L.nav.about}</a>
          </nav>

          <a href="#top" className="flex items-center gap-2 text-foreground">
            <Logo className="w-7 h-7 text-primary" />
            <span className="font-display text-[1.55rem] leading-none">
              {lang === "ar" ? "ناتورا بيوتي" : "Natura Beauty"}
            </span>
          </a>

          <div className="flex items-center gap-5 text-[0.78rem] tracking-[0.18em] uppercase">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="border border-border px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <a href="#" className="hidden md:inline hover:text-primary">{lang === "ar" ? "بحث" : "Search"}</a>
            <a href="#" className="hover:text-primary">{lang === "ar" ? "السلة (0)" : "Bag (0)"}</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative">
        <div className="grid lg:grid-cols-12 gap-0 max-w-[1400px] mx-auto">
          <div className="lg:col-span-6 px-6 lg:px-12 py-20 lg:py-32 flex flex-col justify-center fade-up">
            <span className="eyebrow mb-8">{L.heroEyebrow}</span>
            <h1 className="font-display text-[2.6rem] sm:text-[3.4rem] lg:text-[4.4rem] leading-[1.04] text-foreground">
              {L.heroTitle[0]}<br />
              <em className="italic text-primary font-normal">{L.heroTitle[1]}</em>
            </h1>
            <p className="mt-8 max-w-md text-muted-foreground text-[1.02rem] leading-[1.8]">
              {L.heroSub}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#shop" className="btn-primary">{L.ctaPrimary}</a>
              <a href="#concerns" className="btn-ghost">{L.ctaSecondary}</a>
            </div>
            <div className="mt-12 flex items-center gap-3 text-[0.72rem] tracking-[0.22em] uppercase text-muted-foreground">
              <span className="hairline" /> {L.tagline}
            </div>
          </div>
          <div className="lg:col-span-6 relative bg-ivory">
            <img
              src={heroImg}
              alt="Woman with healthy glowing skin among botanicals"
              width={1024}
              height={1536}
              className="w-full h-[60vh] lg:h-[88vh] object-cover"
            />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-ivory border-y border-border/60">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {L.trust.map((t) => (
            <div key={t} className="flex items-center justify-center gap-3 text-[0.78rem] tracking-[0.2em] uppercase text-foreground/80">
              <Leaf /> {t}
            </div>
          ))}
        </div>
      </section>

      {/* CONCERNS */}
      <section id="concerns" className="py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="reveal">
            <Header eyebrow={L.concernEyebrow} title={L.concernTitle} sub={L.concernSub} />
          </div>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border reveal">
            {L.concerns.map((c, i) => (
              <a
                key={i}
                href="#shop"
                className="group bg-background p-10 lg:p-12 transition-colors hover:bg-ivory"
              >
                <div className="text-[0.7rem] tracking-[0.3em] uppercase text-primary mb-6">0{i + 1}</div>
                <h3 className="font-display text-[1.9rem] leading-tight">{c.t}</h3>
                <p className="mt-4 text-muted-foreground leading-[1.75] text-[0.96rem]">{c.d}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[0.74rem] tracking-[0.22em] uppercase text-foreground group-hover:text-primary transition-colors">
                  {lang === "ar" ? "اكتشفي" : "Discover"} <Arrow rtl={lang === "ar"} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* RITUAL BANNER */}
      <section className="relative h-[42vh] lg:h-[58vh] overflow-hidden">
        <img
          src={ritualHands}
          alt="Hands holding fresh herbs in a stone bowl"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/35" />
        <div className="relative h-full max-w-[1400px] mx-auto px-6 lg:px-10 flex items-end pb-14 lg:pb-20">
          <div className="text-background max-w-xl reveal">
            <span className="text-[0.7rem] tracking-[0.3em] uppercase text-accent">
              {lang === "ar" ? "طقس يومي" : "Daily Ritual"}
            </span>
            <h2 className="font-display text-[2.2rem] lg:text-[3rem] leading-[1.1] mt-5">
              {lang === "ar"
                ? "بضع دقائق من العناية، تغير يوماً بأكمله."
                : "A few quiet minutes of care, that change the whole day."}
            </h2>
          </div>
        </div>
      </section>


      {/* CATEGORIES */}
      <section id="shop" className="py-28 lg:py-36 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <Header eyebrow={L.catEyebrow} title={L.catTitle} />
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {L.cats.map((c, i) => (
              <a key={c} href="#" className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-background">
                  <img
                    src={[pSerum, pCream, pOil, pSoap, pSerum, pCream][i]}
                    alt={c}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <h3 className="font-display text-[1.5rem]">{c}</h3>
                  <span className="text-[0.72rem] tracking-[0.22em] uppercase text-muted-foreground group-hover:text-primary transition-colors">
                    {lang === "ar" ? "تسوقي" : "Shop"}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <Header eyebrow={L.bestEyebrow} title={L.bestTitle} sub={L.bestSub} />
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-14">
            {L.products.map((p) => (
              <article key={p.n} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                  <img
                    src={p.img}
                    alt={p.n}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <button className="absolute inset-x-4 bottom-4 bg-background/95 backdrop-blur text-foreground text-[0.72rem] tracking-[0.22em] uppercase py-3.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-foreground hover:text-background">
                    {L.addToCart}
                  </button>
                </div>
                <div className="mt-5">
                  <div className="text-[0.7rem] tracking-[0.22em] uppercase text-primary">{p.c}</div>
                  <h3 className="font-display text-[1.35rem] mt-2">{p.n}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">{p.p}</span>
                    <Stars />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-28 lg:py-36 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 reveal">
            <div className="relative">
              <img
                src={storyImg}
                alt="Hands holding herbs and a natural oil bottle"
                width={1400}
                height={1000}
                loading="lazy"
                className="w-full h-[60vh] lg:h-[78vh] object-cover"
              />
              <img
                src={apothecary}
                alt="Apothecary with herbs and oils"
                width={500}
                height={500}
                loading="lazy"
                className="hidden lg:block absolute -bottom-10 -right-10 w-[42%] aspect-square object-cover border-8 border-ivory shadow-[var(--shadow-card)]"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pr-10 reveal">
            <span className="eyebrow">{L.storyEyebrow}</span>
            <h2 className="font-display text-[2.4rem] lg:text-[3.2rem] leading-[1.08] mt-6">
              {L.storyTitle}
            </h2>
            <p className="mt-8 text-muted-foreground leading-[1.9] text-[1.02rem] max-w-xl">
              {L.storyBody}
            </p>
            <a href="#" className="btn-ghost mt-10">{L.storyCta}</a>
          </div>
        </div>
      </section>

      {/* INGREDIENTS */}
      <section id="ingredients" className="py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="reveal">
            <Header eyebrow={L.ingEyebrow} title={L.ingTitle} />
          </div>
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 reveal">
            {L.ingredients.map((ing) => (
              <div key={ing.n} className="text-center">
                <div className="aspect-square overflow-hidden rounded-full bg-ivory">
                  <img
                    src={ing.img}
                    alt={ing.n}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.05]"
                  />
                </div>
                <h3 className="font-display text-[1.5rem] mt-6">{ing.n}</h3>
                <p className="mt-2 text-muted-foreground text-[0.92rem]">{ing.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OIL FEATURE */}
      <section className="bg-ivory">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 items-center">
          <div className="relative h-[55vh] lg:h-[70vh]">
            <img
              src={oilDrop}
              alt="Golden botanical oil droplet meeting water"
              width={1200}
              height={1200}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="px-6 lg:px-16 py-20 lg:py-0 reveal">
            <span className="eyebrow">
              {lang === "ar" ? "علم نقي" : "Pure Science"}
            </span>
            <h2 className="font-display text-[2.2rem] lg:text-[3rem] leading-[1.08] mt-6">
              {lang === "ar"
                ? "كل قطرة، مدروسة. كل تركيبة، موثوقة."
                : "Every drop, considered. Every formula, trusted."}
            </h2>
            <p className="mt-8 text-muted-foreground leading-[1.9] max-w-md">
              {lang === "ar"
                ? "نختار زيوتنا معصورة على البارد، ونوازنها بدقة علمية لتغذي البشرة بلا ثقل."
                : "Our oils are cold-pressed and balanced with scientific precision — deeply nourishing, never heavy."}
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 lg:py-36 bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto reveal">
            <span className="text-[0.7rem] tracking-[0.22em] uppercase text-accent">{L.testimonialsEyebrow}</span>
            <h2 className="font-display text-[2.4rem] lg:text-[3rem] leading-tight mt-5">{L.testimonialsTitle}</h2>
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-10 lg:gap-14 reveal">
            {L.testimonials.map((tt, i) => (
              <figure key={i} className="border-t border-background/20 pt-8">
                <div className="text-accent text-2xl font-display leading-none mb-6">"</div>
                <blockquote className="font-display text-[1.25rem] leading-[1.65] text-background/95">
                  {tt.q}
                </blockquote>
                <figcaption className="mt-8 text-[0.72rem] tracking-[0.22em] uppercase text-background/70">
                  {tt.n} <span className="text-accent">— {tt.l}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section id="journal" className="py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="reveal">
            <Header eyebrow={L.journalEyebrow} title={L.journalTitle} />
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-px bg-border reveal">
            {L.journal.map((j, i) => (
              <article key={i} className="bg-background p-10 lg:p-12 group hover:bg-ivory transition-colors">
                <div className="text-[0.7rem] tracking-[0.22em] uppercase text-primary">{j.tag}</div>
                <h3 className="font-display text-[1.7rem] leading-snug mt-5">{j.t}</h3>
                <p className="mt-4 text-muted-foreground leading-[1.8] text-[0.96rem]">{j.d}</p>
                <a href="#" className="mt-8 inline-flex items-center gap-2 text-[0.74rem] tracking-[0.22em] uppercase group-hover:text-primary transition-colors">
                  {L.readMore} <Arrow rtl={lang === "ar"} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative py-28 lg:py-36 overflow-hidden">
        <img
          src={botanicalBg}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
        <div className="relative max-w-2xl mx-auto px-6 text-center reveal">
          <span className="eyebrow">{L.newsletterEyebrow}</span>
          <h2 className="font-display text-[2.4rem] lg:text-[3rem] leading-tight mt-5">{L.newsletterTitle}</h2>
          <p className="mt-5 text-muted-foreground">{L.newsletterSub}</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              placeholder={L.emailPh}
              className="flex-1 bg-background border border-border px-5 py-4 text-sm focus:outline-none focus:border-primary"
            />
            <button type="submit" className="btn-primary">{L.subscribe}</button>
          </form>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-ivory border-t border-border/60 pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <Logo className="w-7 h-7 text-primary" />
              <span className="font-display text-[1.5rem]">
                {lang === "ar" ? "ناتورا بيوتي" : "Natura Beauty"}
              </span>
            </div>
            <p className="mt-5 text-muted-foreground text-[0.95rem] leading-[1.8] max-w-sm">
              {L.footerTag}
            </p>
            <p className="mt-6 text-[0.72rem] tracking-[0.22em] uppercase text-primary">{L.tagline}</p>
          </div>
          {Object.entries(L.footerCols).map(([k, v]) => (
            <div key={k} className="lg:col-span-2">
              <h4 className="text-[0.72rem] tracking-[0.22em] uppercase mb-5">{k}</h4>
              <ul className="space-y-3 text-muted-foreground text-[0.92rem]">
                {v.map((i: string) => (
                  <li key={i}><a href="#" className="hover:text-primary transition-colors">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h4 className="text-[0.72rem] tracking-[0.22em] uppercase mb-5">{lang === "ar" ? "العملاء" : "Customers"}</h4>
            <p className="text-muted-foreground text-[0.92rem] leading-[1.8]">
              {lang === "ar" ? "خدمة العملاء" : "Customer care"}<br />
              support@naturabeauty.ye<br />
              +967 770 000 000
            </p>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mt-16 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-[0.72rem] tracking-[0.22em] uppercase text-muted-foreground">
          <p>{L.rights}</p>
          <p>{lang === "ar" ? "صُنع بحب في اليمن" : "Made with care in Yemen"}</p>
        </div>
      </footer>
    </div>
  );
}

function Header({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display text-[2.4rem] lg:text-[3.2rem] leading-[1.08] mt-6">{title}</h2>
      {sub && <p className="mt-6 text-muted-foreground text-[1.02rem] leading-[1.8] max-w-xl">{sub}</p>}
    </div>
  );
}

function Leaf() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary" aria-hidden>
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 19c4-4 8-8 14-14" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Arrow({ rtl }: { rtl?: boolean }) {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className={rtl ? "rotate-180" : ""} aria-hidden>
      <path d="M1 5h12m0 0L9 1m4 4L9 9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-primary">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
          <path d="M5 0l1.2 3.5H10L7 5.6 8.2 9 5 7l-3.2 2L3 5.6 0 3.5h3.8z" />
        </svg>
      ))}
    </div>
  );
}
