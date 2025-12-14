"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  ar: {
    // Header
    home: 'الرئيسية',
    services: 'الخدمات',
    pricing: 'الأسعار',
    trackOrder: 'تتبع الطلب',
    forBusinesses: 'للشركات',
    faq: 'الأسئلة الشائعة',
    contactUs: 'تواصل معنا',
    orderNow: 'اطلب الآن',
    
    // Hero
    heroTitle: 'توصيلك  أسرع، في أي مكان في مصر',
    heroSubtitle: 'خدمة توصيل سريعة وآمنة لجميع أنحاء مصر مع أسعار تنافسية وخدمة عملاء ممتازة على مدار الساعة',
    trackYourOrder: 'تتبع شحنتك',
    
    // Features
    whyChooseUs: 'لماذا تختارنا؟',
    fastDelivery: 'توصيل سريع',
    fastDeliveryDesc: 'توصيل في نفس اليوم داخل القاهرة والجيزة',
    affordablePricing: 'أسعار تنافسية',
    affordablePricingDesc: 'أفضل الأسعار في السوق مع جودة عالية',
    nationwideCoverage: 'تغطية شاملة',
    nationwideCoverageDesc: 'نصل إلى جميع المحافظات في مصر',
    support24: 'دعم 24/7',
    support24Desc: 'خدمة عملاء متاحة على مدار الساعة',
    
    // Services
    ourServices: 'خدماتنا',
    localDelivery: 'التوصيل المحلي',
    localDeliveryDesc: 'توصيل سريع داخل القاهرة والمحافظات',
    ecommerceShipping: 'شحن التجارة الإلكترونية',
    ecommerceShippingDesc: 'حلول شحن متكاملة للمتاجر الإلكترونية',
    sameDayDelivery: 'توصيل في نفس اليوم',
    sameDayDeliveryDesc: 'توصيل فوري للطلبات العاجلة',
    cashOnDelivery: 'الدفع عند الاستلام',
    cashOnDeliveryDesc: 'إمكانية الدفع عند استلام الطلب',
    
    // Pricing
    pricingPlans: 'خطط الأسعار',
    calculateCost: 'احسب تكلفة الشحن',
    basic: 'الأساسية',
    standard: 'المعيارية',
    premium: 'المميزة',
    egp: 'جنيه',
    perOrder: 'للطلب الواحد',
    upTo5kg: 'حتى 5 كيلو',
    upTo10kg: 'حتى 10 كيلو',
    unlimited: 'بلا حدود',
    
    // Tracking
    trackOrderTitle: 'تتبع طلبك',
    enterTrackingNumber: 'أدخل رقم التتبع',
    trackNow: 'تتبع الآن',
    trackingPlaceholder: 'رقم التتبع...',
    
    // Business
    forBusinessesTitle: 'للشركات والمتاجر',
    forBusinessesDesc: 'حلول شحن متخصصة للشركات مع أسعار مخفضة وخدمات مميزة',
    getBusinessPlan: 'احصل على خطة الشركات',
    
    // FAQ
    faqTitle: 'الأسئلة الشائعة',
    faq1Q: 'كم يستغرق التوصيل؟',
    faq1A: 'التوصيل داخل القاهرة والجيزة خلال 24 ساعة، والمحافظات خلال 2-3 أيام عمل.',
    faq2Q: 'ما هي طرق الدفع المتاحة؟',
    faq2A: 'نقبل الدفع النقدي عند الاستلام، التحويل البنكي، والدفع الإلكتروني.',
    faq3Q: 'هل يمكنني تتبع طلبي؟',
    faq3A: 'نعم، ستحصل على رقم تتبع لمراقبة طلبك من لحظة الاستلام حتى التسليم.',
    faq4Q: 'ما هي المناطق التي تغطونها؟',
    faq4A: 'نغطي جميع محافظات مصر مع خدمة توصيل سريع في القاهرة الكبرى.',
    faq5Q: 'كيف يمكنني إلغاء الطلب؟',
    faq5A: 'يمكنك إلغاء الطلب خلال ساعة من الطلب عبر الاتصال بخدمة العملاء.',
    
    // Testimonials
    testimonials: 'آراء عملائنا',
    testimonial1: 'خدمة ممتازة وتوصيل سريع جداً. أنصح بها بشدة!',
    testimonial2: 'أسعار معقولة وخدمة عملاء رائعة. شكراً لكم.',
    testimonial3: 'أفضل شركة توصيل جربتها في مصر. احترافية عالية.',
    customer1: 'أحمد محمد',
    customer2: 'فاطمة علي',
    customer3: 'محمود حسن',
    
    // Contact
    contactTitle: 'تواصل معنا',
    contactDesc: 'نحن هنا لمساعدتك. تواصل معنا عبر الهاتف، البريد الإلكتروني أو الواتساب',
    name: 'الاسم',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    message: 'الرسالة',
    sendMessage: 'إرسال الرسالة',
    contactInfo: 'معلومات التواصل',
    address: 'العنوان',
    addressValue: 'القاهرة، مصر',
    phoneNumber: 'الهاتف',
    emailAddress: 'البريد الإلكتروني',
    whatsapp: 'واتساب',
    
    // Footer
    quickLinks: 'روابط سريعة',
    followUs: 'تابعنا',
    copyright: '© 2025 شركة التوصيل مصر. جميع الحقوق محفوظة.',
  },
  
  en: {
    // Header
    home: 'Home',
    services: 'Services',
    pricing: 'Pricing',
    trackOrder: 'Track Order',
    forBusinesses: 'For Businesses',
    faq: 'FAQ',
    contactUs: 'Contact Us',
    orderNow: 'Order Now',
    
    // Hero
    heroTitle: 'Fast Delivery Anywhere in Egypt',
    heroSubtitle: 'Quick and secure delivery service across Egypt with competitive prices and excellent 24/7 customer support',
    trackYourOrder: 'Track Your Order',
    
    // Features
    whyChooseUs: 'Why Choose Us?',
    fastDelivery: 'Fast Delivery',
    fastDeliveryDesc: 'Same-day delivery in Cairo and Giza',
    affordablePricing: 'Affordable Pricing',
    affordablePricingDesc: 'Best market prices with high quality service',
    nationwideCoverage: 'Nationwide Coverage',
    nationwideCoverageDesc: 'We reach all governorates in Egypt',
    support24: '24/7 Support',
    support24Desc: 'Customer service available around the clock',
    
    // Services
    ourServices: 'Our Services',
    localDelivery: 'Local Delivery',
    localDeliveryDesc: 'Fast delivery within Cairo and governorates',
    ecommerceShipping: 'E-commerce Shipping',
    ecommerceShippingDesc: 'Complete shipping solutions for online stores',
    sameDayDelivery: 'Same-day Delivery',
    sameDayDeliveryDesc: 'Instant delivery for urgent orders',
    cashOnDelivery: 'Cash on Delivery',
    cashOnDeliveryDesc: 'Pay when you receive your order',
    
    // Pricing
    pricingPlans: 'Pricing Plans',
    calculateCost: 'Calculate Shipping Cost',
    basic: 'Basic',
    standard: 'Standard',
    premium: 'Premium',
    egp: 'EGP',
    perOrder: 'per order',
    upTo5kg: 'Up to 5kg',
    upTo10kg: 'Up to 10kg',
    unlimited: 'Unlimited',
    
    // Tracking
    trackOrderTitle: 'Track Your Order',
    enterTrackingNumber: 'Enter tracking number',
    trackNow: 'Track Now',
    trackingPlaceholder: 'Tracking number...',
    
    // Business
    forBusinessesTitle: 'For Businesses & Stores',
    forBusinessesDesc: 'Specialized shipping solutions for businesses with discounted rates and premium services',
    getBusinessPlan: 'Get Business Plan',
    
    // FAQ
    faqTitle: 'Frequently Asked Questions',
    faq1Q: 'How long does delivery take?',
    faq1A: 'Delivery within Cairo and Giza takes 24 hours, governorates take 2-3 business days.',
    faq2Q: 'What payment methods do you accept?',
    faq2A: 'We accept cash on delivery, bank transfer, and electronic payment.',
    faq3Q: 'Can I track my order?',
    faq3A: 'Yes, you will receive a tracking number to monitor your order from pickup to delivery.',
    faq4Q: 'Which areas do you cover?',
    faq4A: 'We cover all governorates in Egypt with fast delivery in Greater Cairo.',
    faq5Q: 'How can I cancel my order?',
    faq5A: 'You can cancel your order within one hour by calling customer service.',
    
    // Testimonials
    testimonials: 'Customer Reviews',
    testimonial1: 'Excellent service and very fast delivery. Highly recommended!',
    testimonial2: 'Reasonable prices and great customer service. Thank you.',
    testimonial3: 'Best delivery company I have tried in Egypt. Highly professional.',
    customer1: 'Ahmed Mohamed',
    customer2: 'Fatma Ali',
    customer3: 'Mahmoud Hassan',
    
    // Contact
    contactTitle: 'Contact Us',
    contactDesc: 'We are here to help you. Contact us via phone, email or WhatsApp',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    message: 'Message',
    sendMessage: 'Send Message',
    contactInfo: 'Contact Information',
    address: 'Address',
    addressValue: 'Cairo, Egypt',
    phoneNumber: 'Phone',
    emailAddress: 'Email',
    whatsapp: 'WhatsApp',
    
    // Footer
    quickLinks: 'Quick Links',
    followUs: 'Follow Us',
    copyright: '© 2025 Delivery Company Egypt. All rights reserved.',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const value = {
    language,
    setLanguage,
    t,
    isRTL,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}