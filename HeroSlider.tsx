import { useState, createContext, useContext, ReactNode, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HeroSlider from './components/HeroSlider';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Coverage from './components/Coverage';
import Contact from './components/Contact';
import SEOHead from './components/SEOHead';
import CityPage from './pages/CityPage';
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';
import CoveragePage from './pages/CoveragePage';

// Language Context
type Language = 'en' | 'ar';
const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
  getPageMeta: (page: string) => { title: string; description: string; keywords: string };
}>({
  lang: 'en',
  setLang: () => {},
  t: () => '',
  dir: 'ltr',
  getPageMeta: () => ({ title: '', description: '', keywords: '' })
});

// Page Meta Data for SEO
const pageMetaData: Record<string, Record<Language, { title: string; description: string; keywords: string }>> = {
  '/': {
    en: {
      title: 'Recovery Car UAE | 24/7 Car Recovery & Towing Services - Starting 50 AED',
      description: 'Professional car recovery and towing services across all UAE Emirates. 24/7 availability, fast response under 30 min, transparent pricing. Call +971507245242',
      keywords: 'car recovery UAE, towing service Dubai, flatbed tow truck, car transport UAE, recovery car, car towing Abu Dhabi, vehicle recovery Sharjah, 24/7 towing'
    },
    ar: {
      title: 'ريكفري كار الإمارات | خدمات إنقاذ السيارات والسحب على مدار الساعة - يبدأ من 50 درهم',
      description: 'خدمات إنقاذ السيارات والسحب الاحترافية في جميع إمارات الإمارات. متاح 24/7، استجابة سريعة أقل من 30 دقيقة، أسعار واضحة. اتصل +971507245242',
      keywords: 'ريكفري سيارات الإمارات، خدمة السحب دبي، ونش مسطح، نقل سيارات، ريكفري، سحب سيارات أبوظبي، إنقاذ مركبات الشارقة'
    }
  },
  '/dubai': {
    en: {
      title: 'Car Recovery Dubai | 24/7 Towing Service Dubai - +971507245242',
      description: 'Fast and reliable car recovery and towing services in Dubai. 24/7 availability, flatbed trucks, accident recovery. Starting 50 AED. Call now!',
      keywords: 'car recovery Dubai, towing service Dubai, flatbed Dubai, car breakdown Dubai, accident recovery Dubai, 24/7 tow Dubai'
    },
    ar: {
      title: 'إنقاذ سيارات دبي | خدمة السحب في دبي على مدار الساعة - +971507245242',
      description: 'خدمات إنقاذ السيارات والسحب السريعة والموثوقة في دبي. متاح 24/7، شاحنات مسطحة، إنقاذ حوادث. يبدأ من 50 درهم. اتصل الآن!',
      keywords: 'إنقاذ سيارات دبي، خدمة السحب دبي، ونش مسطح دبي، أعطال سيارات دبي، إنقاذ حوادث دبي، سحب 24 ساعة دبي'
    }
  },
  '/abudhabi': {
    en: {
      title: 'Car Recovery Abu Dhabi | 24/7 Towing Service Abu Dhabi - +971507245242',
      description: 'Professional car recovery and towing services in Abu Dhabi. Emergency response, flatbed trucks, long-distance transport. Starting 50 AED.',
      keywords: 'car recovery Abu Dhabi, towing service Abu Dhabi, flatbed Abu Dhabi, accident recovery Abu Dhabi, emergency tow Abu Dhabi'
    },
    ar: {
      title: 'إنقاذ سيارات أبوظبي | خدمة السحب في أبوظبي على مدار الساعة - +971507245242',
      description: 'خدمات إنقاذ السيارات والسحب الاحترافية في أبوظبي. استجابة طوارئ، شاحنات مسطحة، نقل لمسافات طويلة. يبدأ من 50 درهم.',
      keywords: 'إنقاذ سيارات أبوظبي، خدمة السحب أبوظبي، ونش مسطح أبوظبي، إنقاذ حوادث أبوظبي، سحب طوارئ أبوظبي'
    }
  }
};

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About Us',
    'nav.coverage': 'Coverage',
    'nav.contact': 'Contact',
    'nav.getQuote': 'Get Quote',
    'nav.faq': 'FAQ',
    'nav.emirates': 'Emirates',

    // Hero
    'hero.title': '24/7 Car Recovery & Towing Services',
    'hero.subtitle': 'Fast, Reliable Vehicle Recovery Across All UAE',
    'hero.description': 'Professional towing and car recovery services available round the clock. We serve all emirates with experienced teams and modern equipment.',
    'hero.cta': 'Call Now',
    'hero.whatsapp': 'WhatsApp Us',
    'hero.slide1.title': '24/7 Recovery Service',
    'hero.slide1.desc': 'Always available when you need us most',
    'hero.slide2.title': 'Fast Response Time',
    'hero.slide2.desc': 'Average arrival in under 30 minutes',
    'hero.slide3.title': 'Professional Equipment',
    'hero.slide3.desc': 'Modern flatbed trucks & specialized tools',
    'hero.slide4.title': 'All Emirates Covered',
    'hero.slide4.desc': 'Serving Dubai, Abu Dhabi, Sharjah & more',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive Vehicle Recovery Solutions',
    'services.towing.title': 'Towing Service',
    'services.towing.desc': 'Safe and secure towing for all vehicle types using modern flatbed and hook trucks.',
    'services.recovery.title': 'Car Recovery',
    'services.recovery.desc': 'Emergency vehicle recovery from accidents, breakdowns, or difficult locations.',
    'services.roadside.title': 'Roadside Assistance',
    'services.roadside.desc': 'Battery jump-start, tire change, fuel delivery, and lockout services.',
    'services.accident.title': 'Accident Recovery',
    'services.accident.desc': 'Professional accident scene clearing and vehicle transport to repair facilities.',
    'services.transport.title': 'Vehicle Transport',
    'services.transport.desc': 'Long-distance vehicle transport between any UAE cities.',
    'services.junk.title': 'Junk Car Removal',
    'services.junk.desc': 'Free junk car pickup and environmentally responsible disposal.',
    'services.ev.title': 'EV & Hybrid Recovery',
    'services.ev.desc': 'Specialized transport for electric and hybrid vehicles with proper handling.',
    'services.winch.title': 'Winch-Out Service',
    'services.winch.desc': 'Rescue vehicles stuck in sand, mud, or difficult terrain.',
    'services.fleet.title': 'Fleet Services',
    'services.fleet.desc': 'Corporate accounts and fleet management solutions for businesses.',

    // Why Choose Us
    'why.title': 'Why Choose Us',
    'why.subtitle': 'Your Trusted Partner in Vehicle Recovery',
    'why.fast.title': 'Fast Response',
    'why.fast.desc': 'Average response time under 30 minutes across all UAE locations.',
    'why.available.title': '24/7 Availability',
    'why.available.desc': 'Round-the-clock service, 365 days a year, including holidays.',
    'why.professional.title': 'Professional Team',
    'why.professional.desc': 'Trained operators with years of experience in vehicle recovery.',
    'why.pricing.title': 'Fair Pricing',
    'why.pricing.desc': 'Transparent pricing with no hidden fees or surprises.',
    'why.equipment.title': 'Modern Equipment',
    'why.equipment.desc': 'Latest recovery equipment and well-maintained fleet of tow trucks.',
    'why.insured.title': 'Fully Insured',
    'why.insured.desc': 'Complete insurance coverage for your peace of mind.',

    // Coverage
    'coverage.title': 'Coverage Area',
    'coverage.subtitle': 'Serving All Emirates Across UAE',
    'coverage.description': 'We provide comprehensive car recovery and towing services throughout the United Arab Emirates. Our strategic locations ensure quick response times no matter where you are.',
    'coverage.dubai': 'Dubai',
    'coverage.abudhabi': 'Abu Dhabi',
    'coverage.sharjah': 'Sharjah',
    'coverage.ajman': 'Ajman',
    'coverage.fujairah': 'Fujairah',
    'coverage.rak': 'Ras Al Khaimah',
    'coverage.umaqran': 'Umm Al Quwain',

    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': "We're Here to Help 24/7",
    'contact.name': 'Your Name',
    'contact.phone': 'Phone Number',
    'contact.email': 'Email Address',
    'contact.service': 'Select Service',
    'contact.location': 'Your Location',
    'contact.message': 'Additional Details',
    'contact.submit': 'Send Request',
    'contact.call': 'Call Us Directly',
    'contact.whatsapp': 'WhatsApp',
    'contact.hours': 'Working Hours',
    'contact.hoursValue': '24 Hours / 7 Days',

    // Footer
    'footer.description': 'Leading car recovery and towing service provider in UAE. Available 24/7 for all your vehicle recovery needs.',
    'footer.quickLinks': 'Quick Links',
    'footer.ourServices': 'Our Services',
    'footer.contactInfo': 'Contact Info',
    'footer.copyright': 'All Rights Reserved.',

    // Form Options
    'form.selectService': 'Select a service',
    'form.towing': 'Towing Service',
    'form.recovery': 'Car Recovery',
    'form.roadside': 'Roadside Assistance',
    'form.accident': 'Accident Recovery',
    'form.transport': 'Vehicle Transport',
    'form.other': 'Other',

    // Placeholders
    'placeholder.name': 'Enter your full name',
    'placeholder.phone': 'Enter your phone number',
    'placeholder.email': 'Enter your email',
    'placeholder.location': 'Where are you located?',
    'placeholder.message': 'Describe your situation...',

    // SEO Keywords for content
    'seo.recoveryKeywords': 'Recovery, Winch, Flatbed, Tow, Transport, Rescue, Salvage',
    'seo.serviceAreas': 'Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Umm Al Quwain, Fujairah',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.services': 'خدماتنا',
    'nav.about': 'من نحن',
    'nav.coverage': 'تغطية المناطق',
    'nav.contact': 'اتصل بنا',
    'nav.getQuote': 'احصل على عرض سعر',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.emirates': 'الإمارات',

    // Hero
    'hero.title': 'خدمات إنقاذ السيارات و السحب على مدار الساعة',
    'hero.subtitle': 'إنقاذ سريع وموثوق للمركبات في جميع أنحاء الإمارات',
    'hero.description': 'خدمات السحب وإنقاذ السيارات المهنية متاحة على مدار الساعة. نخدم جميع الإمارات بفرق ذات خبرة ومعدات حديثة.',
    'hero.cta': 'اتصل الآن',
    'hero.whatsapp': 'تواصل عبر واتساب',
    'hero.slide1.title': 'خدمة إنقاذ 24/7',
    'hero.slide1.desc': 'متاحون دائمًا عندما تحتاجنا',
    'hero.slide2.title': 'استجابة سريعة',
    'hero.slide2.desc': 'الوصول خلال أقل من 30 دقيقة',
    'hero.slide3.title': 'معدات احترافية',
    'hero.slide3.desc': 'شاحنات مسطحة حديثة وأدوات متخصصة',
    'hero.slide4.title': 'تغطية جميع الإمارات',
    'hero.slide4.desc': 'نخدم دبي وأبوظبي والشارقة وأكثر',

    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول شاملة لإنقاذ المركبات',
    'services.towing.title': 'خدمة السحب',
    'services.towing.desc': 'سحب آمن لجميع أنواع المركبات باستخدام شاحنات السحب المسطحة والخطافية الحديثة.',
    'services.recovery.title': 'إنقاذ السيارات',
    'services.recovery.desc': 'إنقاذ طوارئ للمركبات من الحوادث أو الأعطال أو المواقع الصعبة.',
    'services.roadside.title': 'المساعدة على الطريق',
    'services.roadside.desc': 'بدء البطارية، تغيير الإطارات، توصيل الوقود، وخدمات فتح الأقفال.',
    'services.accident.title': 'إنقاذ الحوادث',
    'services.accident.desc': 'تنظيف مواقع الحوادث ونقل المركبات إلى مرافق الإصلاح.',
    'services.transport.title': 'نقل المركبات',
    'services.transport.desc': 'نقل المركبات لمسافات طويلة بين أي مدن في الإمارات.',
    'services.junk.title': 'إزالة السيارات التالفة',
    'services.junk.desc': 'استلام مجاني للسيارات التالفة والتخلص منها بطريقة صديقة للبيئة.',
    'services.ev.title': 'إنقاذ السيارات الكهربائية',
    'services.ev.desc': 'نقل متخصص للسيارات الكهربائية والهجينة مع التعامل الصحيح.',
    'services.winch.title': 'خدمة الإنسحاب',
    'services.winch.desc': 'إنقاذ المركبات العالقة في الرمال أو الطين أو التضاريس الصعبة.',
    'services.fleet.title': 'خدمات الأسطول',
    'services.fleet.desc': 'حسابات الشركات وحلول إدارة الأسطول للشركات.',

    // Why Choose Us
    'why.title': 'لماذا تختارنا',
    'why.subtitle': 'شريكك الموثوق في إنقاذ المركبات',
    'why.fast.title': 'استجابة سريعة',
    'why.fast.desc': 'متوسط وقت الاستجابة أقل من 30 دقيقة في جميع أنحاء الإمارات.',
    'why.available.title': 'متاح على مدار الساعة',
    'why.available.desc': 'خدمة على مدار الساعة، 365 يومًا في السنة، بما في ذلك العطلات.',
    'why.professional.title': 'فريق محترف',
    'why.professional.desc': 'مشغلون مدربون مع سنوات من الخبرة في إنقاذ المركبات.',
    'why.pricing.title': 'أسعار عادلة',
    'why.pricing.desc': 'تسعير شفاف بدون رسوم خفية أو مفاجآت.',
    'why.equipment.title': 'معدات حديثة',
    'why.equipment.desc': 'أحدث معدات الإنقاذ وأسطول جيد الصيانة من شاحنات السحب.',
    'why.insured.title': 'مؤمن عليه بالكامل',
    'why.insured.desc': 'تغطية تأمينية كاملة لراحة بالك.',

    // Coverage
    'coverage.title': 'منطقة التغطية',
    'coverage.subtitle': 'نخدم جميع إمارات الدولة',
    'coverage.description': 'نقدم خدمات شاملة لإنقاذ السيارات والسحب في جميع أنحاء الإمارات العربية المتحدة. تضمن مواقعنا الاستراتيجية أوقات استجابة سريعة أينما كنت.',
    'coverage.dubai': 'دبي',
    'coverage.abudhabi': 'أبوظبي',
    'coverage.sharjah': 'الشارقة',
    'coverage.ajman': 'عجمان',
    'coverage.fujairah': 'الفجيرة',
    'coverage.rak': 'رأس الخيمة',
    'coverage.umaqran': 'أم القيوين',

    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'نحن هنا لمساعدتك على مدار الساعة',
    'contact.name': 'اسمك',
    'contact.phone': 'رقم الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.service': 'اختر الخدمة',
    'contact.location': 'موقعك',
    'contact.message': 'تفاصيل إضافية',
    'contact.submit': 'إرسال الطلب',
    'contact.call': 'اتصل بنا مباشرة',
    'contact.whatsapp': 'واتساب',
    'contact.hours': 'ساعات العمل',
    'contact.hoursValue': '24 ساعة / 7 أيام',

    // Footer
    'footer.description': 'مزود رائد لخدمات إنقاذ السيارات والسحب في الإمارات. متاح على مدار الساعة لجميع احتياجات إنقاذ المركبات الخاصة بك.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.ourServices': 'خدماتنا',
    'footer.contactInfo': 'معلومات الاتصال',
    'footer.copyright': 'جميع الحقوق محفوظة.',

    // Form Options
    'form.selectService': 'اختر خدمة',
    'form.towing': 'خدمة السحب',
    'form.recovery': 'إنقاذ السيارات',
    'form.roadside': 'المساعدة على الطريق',
    'form.accident': 'إنقاذ الحوادث',
    'form.transport': 'نقل المركبات',
    'form.other': 'أخرى',

    // Placeholders
    'placeholder.name': 'أدخل اسمك الكامل',
    'placeholder.phone': 'أدخل رقم هاتفك',
    'placeholder.email': 'أدخل بريدك الإلكتروني',
    'placeholder.location': 'أين أنت موجود؟',
    'placeholder.message': 'صف موقفك...',

    // SEO Keywords for content
    'seo.recoveryKeywords': 'إنقاذ، ونش، مسطح، سحب، نقل، إنقاذ، تخريد',
    'seo.serviceAreas': 'دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، أم القيوين، الفجيرة',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  const location = useLocation();

  const t = (key: string) => translations[lang][key] || key;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const getPageMeta = (path: string) => {
    const pathLower = path.toLowerCase();
    for (const key of Object.keys(pageMetaData)) {
      if (pathLower === key || pathLower.startsWith(key + '/')) {
        return pageMetaData[key][lang];
      }
    }
    return pageMetaData['/'][lang];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, getPageMeta }}>
      <div dir={dir} lang={lang} className={lang === 'ar' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
export type { Language };

// Home Page Component
function HomePage() {
  const { getPageMeta } = useLanguage();
  const meta = getPageMeta('/');

  return (
    <>
      <SEOHead {...meta} />
      <HeroSlider />
      <Services />
      <WhyChoose />
      <Coverage />
      <Contact />
    </>
  );
}

// Main App Component with Router
function App() {
  return (
    <HashRouter>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dubai" element={<CityPage city="dubai" />} />
              <Route path="/abudhabi" element={<CityPage city="abudhabi" />} />
              <Route path="/sharjah" element={<CityPage city="sharjah" />} />
              <Route path="/ajman" element={<CityPage city="ajman" />} />
              <Route path="/rak" element={<CityPage city="rak" />} />
              <Route path="/uaq" element={<CityPage city="uaq" />} />
              <Route path="/fujairah" element={<CityPage city="fujairah" />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/coverage" element={<CoveragePage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </LanguageProvider>
    </HashRouter>
  );
}

export default App;