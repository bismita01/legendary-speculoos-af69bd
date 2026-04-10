// ===== MULTILINGUAL SUPPORT =====
const translations = {
  en: {
    hero_title: "Bringing Healthcare to Every Village",
    hero_sub: "Voice-powered, multilingual, and offline-ready healthcare support for rural India.",
  },
  hi: {
    hero_title: "हर गाँव तक स्वास्थ्य सेवा पहुँचाना",
    hero_sub: "ग्रामीण भारत के लिए आवाज़-आधारित, बहुभाषी और ऑफलाइन स्वास्थ्य सहायता।",
  },
  ta: {
    hero_title: "ஒவ்வொரு கிராமத்திற்கும் சுகாதாரம்",
    hero_sub: "குரல் அடிப்படையிலான, பன்மொழி மற்றும் ஆஃப்லைன் சுகாதார ஆதரவு.",
  },
  te: {
    hero_title: "ప్రతి గ్రామానికి ఆరోగ్య సేవలు",
    hero_sub: "వాయిస్ ఆధారిత, బహుభాషా మరియు ఆఫ్‌లైన్ ఆరోగ్య మద్దతు.",
  },
  bn: {
    hero_title: "প্রতিটি গ্রামে স্বাস্থ্যসেবা পৌঁছে দেওয়া",
    hero_sub: "ভয়েস-চালিত, বহুভাষিক এবং অফলাইন স্বাস্থ্য সহায়তা।",
  },
  mr: {
    hero_title: "प्रत्येक गावात आरोग्यसेवा पोहोचवणे",
    hero_sub: "आवाज-आधारित, बहुभाषिक आणि ऑफलाइन आरोग्य सहाय्य.",
  },
};

function changeLanguage(lang) {
  const t = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  document.documentElement.lang = lang;
}
