'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'English' | 'Odia' | 'Hindi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  English: {
    find_bus: 'Find Your Bus. Instantly.',
    accurate_schedules: 'Accurate schedules for Odisha state and intercity routes.',
    no_login: 'No login required',
    from_placeholder: 'From: Pincode, Village, Town, or Area',
    to_placeholder: 'To: Pincode, Village, Town, or Area',
    search_button: 'Find Bus',
    popular_destinations: 'Popular Destinations',
    contribute: 'Contribute',
    help_improve: 'Help Us Improve',
    help_improve_desc: 'Know a bus that isn\'t listed? Share the details to help daily commuters across Odisha.',
    bus_name: 'Bus Name / Provider',
    from: 'From',
    to: 'To',
    departure_time: 'Departure Time',
    arrival_time: 'Arrival Time (Optional)',
    ticket_price: 'Ticket Price (₹)',
    submit_contribution: 'Submit Contribution',
    filters: 'Filters:',
    early_morning: 'Early Morning',
    afternoon: 'Afternoon',
    night: 'Night',
    osrtc_only: 'OSRTC Only',
    route_info: 'Route Info',
    help_community: 'Help the Community',
  },
  Odia: {
    find_bus: 'ଆପଣଙ୍କର ବସ୍ ଖୋଜନ୍ତୁ | ତୁରନ୍ତ |',
    accurate_schedules: 'ଓଡ଼ିଶା ଏବଂ ଆନ୍ତଃରାଜ୍ୟ ବସ୍ ପାଇଁ ସଠିକ୍ ସମୟସାରଣୀ |',
    no_login: 'ଲଗ୍ ଇନ୍ ଦରକାର ନାହିଁ',
    from_placeholder: 'କେଉଁଠାରୁ: ପିନକୋଡ୍, ଗାଁ, ସହର',
    to_placeholder: 'କେଉଁଠାକୁ: ପିନକୋଡ୍, ଗାଁ, ସହର',
    search_button: 'ବସ୍ ଖୋଜନ୍ତୁ',
    popular_destinations: 'ଲୋକପ୍ରିୟ ଗନ୍ତବ୍ୟ ସ୍ଥଳ',
    contribute: 'ଯୋଗଦାନ କରନ୍ତୁ',
    help_improve: 'ଆମକୁ ଉନ୍ନତ କରିବାରେ ସାହାଯ୍ୟ କରନ୍ତୁ',
    help_improve_desc: 'କୌଣସି ବସ୍ ତାଲିକାରେ ନାହିଁ କି? ଦୈନନ୍ଦିନ ଯାତ୍ରୀଙ୍କୁ ସାହାଯ୍ୟ କରିବାକୁ ବିବରଣୀ ଦିଅନ୍ତୁ |',
    bus_name: 'ବସ୍ ର ନାମ / ଅପରେଟର୍',
    from: 'କେଉଁଠାରୁ',
    to: 'କେଉଁଠାକୁ',
    departure_time: 'ବାହାରିବା ସମୟ',
    arrival_time: 'ପହଞ୍ଚିବା ସମୟ (ଇଚ୍ଛାଧୀନ)',
    ticket_price: 'ଟିକେଟ୍ ମୂଲ୍ୟ (₹)',
    submit_contribution: 'ଯୋଗଦାନ ଦାଖଲ କରନ୍ତୁ',
    filters: 'ଫିଲ୍ଟର୍:',
    early_morning: 'ସକାଳ',
    afternoon: 'ଦ୍ୱିପ୍ରହର',
    night: 'ରାତି',
    osrtc_only: 'କେବଳ OSRTC',
    route_info: 'ରୁଟ୍ ସୂଚନା',
    help_community: 'ସମ୍ପ୍ରଦାୟକୁ ସାହାଯ୍ୟ କରନ୍ତୁ',
  },
  Hindi: {
    find_bus: 'अपनी बस खोजें। तुरंत।',
    accurate_schedules: 'ओडिशा राज्य और इंटरसिटी मार्गों के लिए सटीक कार्यक्रम।',
    no_login: 'लॉगिन की आवश्यकता नहीं',
    from_placeholder: 'कहाँ से: पिनकोड, गांव, शहर',
    to_placeholder: 'कहाँ तक: पिनकोड, गांव, शहर',
    search_button: 'बस खोजें',
    popular_destinations: 'लोकप्रिय गंतव्य',
    contribute: 'योगदान करें',
    help_improve: 'सुधारने में हमारी मदद करें',
    help_improve_desc: 'क्या कोई बस सूचीबद्ध नहीं है? दैनिक यात्रियों की मदद करने के लिए विवरण साझा करें।',
    bus_name: 'बस का नाम / प्रदाता',
    from: 'कहाँ से',
    to: 'कहाँ तक',
    departure_time: 'प्रस्थान का समय',
    arrival_time: 'आगमन का समय (वैकल्पिक)',
    ticket_price: 'टिकट की कीमत (₹)',
    submit_contribution: 'योगदान सबमिट करें',
    filters: 'फ़िल्टर:',
    early_morning: 'सुबह',
    afternoon: 'दोपहर',
    night: 'रात',
    osrtc_only: 'केवल OSRTC',
    route_info: 'मार्ग की जानकारी',
    help_community: 'समुदाय की मदद करें',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('English');

  useEffect(() => {
    const savedLang = localStorage.getItem('bus_language') as Language;
    if (savedLang && ['English', 'Odia', 'Hindi'].includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('bus_language', lang);
  };

  const t = (key: string) => {
    // @ts-ignore
    return translations[language][key] || translations['English'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
