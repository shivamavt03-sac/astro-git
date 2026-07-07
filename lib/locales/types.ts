/** Translation dictionary shape shared by every language. */
export type Faq = { q: string; a: string };

export type LocaleDict = {
  code: string;          // URL prefix, e.g. 'ta'
  name: string;          // native name, e.g. 'தமிழ்'
  langTag: string;       // BCP47 for date formatting, e.g. 'ta-IN'
  signs: string[];       // 12 zodiac names, Aries..Pisces
  weekdays: string[];    // Sunday..Saturday
  planets: Record<string, string>;
  shukla: string;
  krishna: string;

  home: {
    title: string; description: string;
    eyebrow: string; heroTitle: string; heroAccent: string; heroSub: string;
    glance: { tithi: string; nakshatra: string; rahu: string };
    servicesTitle: string;
    services: { panchang: { title: string; desc: string }; rashifal: { title: string; desc: string }; kundli: { title: string; desc: string } };
    open: string;
    rashiGridTitle: string;
    faqTitle: string; faqs: Faq[];
  };

  panchang: {
    title: string; description: string; h1: string; sub: string;
    labels: { tithi: string; vaara: string; nakshatra: string; yoga: string; karana: string; moonRasi: string; sunrise: string; sunset: string };
    remaining: string; pada: string; lord: string; sunPrefix: string;
    timingsTitle: string;
    rahu: string; yamaganda: string; gulikai: string; abhijit: string;
    avoidNote: string; auspiciousNote: string;
    contentTitle: string; contentP1: string; contentP2: string;
    faqTitle: string; faqs: Faq[];
  };

  rashifal: {
    title: string; description: string; h1: string; sub: string;
    rashiWord: string; luckyNumber: string; luckyColor: string;
    contentTitle: string; contentP: string;
    faqTitle: string; faqs: Faq[];
    fragments: { openers: string[]; themes: string[]; middles: string[]; advice: string[] };
  };

  kundli: {
    title: string; description: string; h1: string; sub: string;
    contentTitle: string; contentP: string;
    faqTitle: string; faqs: Faq[];
  };
};
