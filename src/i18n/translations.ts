import { AppLanguage } from '../types';

export interface TranslationStrings {
  personaAccess: string;
  commandCenter: string;
  hospitalPortal: string;
  quickAccess: string;
  settings: string;
  ingestLead: string;
  aiCopilot: string;
  notifications: string;
  roles: {
    management: string;
    rep: string;
    customer: string;
  };
  settingsTitle: string;
  settingsSubtitle: string;
  backToDashboard: string;
  appearanceTitle: string;
  appearanceSubtitle: string;
  darkMode: string;
  darkModeDesc: string;
  lightMode: string;
  lightModeDesc: string;
  languageTitle: string;
  languageSubtitle: string;
  profileTitle: string;
  profileSubtitle: string;
  saveProfile: string;
  resetProfile: string;
}

export interface LanguageOption {
  id: AppLanguage;
  label: string;
  nativeName: string;
  region: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'en', label: 'English', nativeName: 'English', region: 'Global / India' },
  { id: 'hi', label: 'Hindi', nativeName: 'हिन्दी', region: 'North & Central India' },
  { id: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ', region: 'Karnataka / Bengaluru' },
  { id: 'ta', label: 'Tamil', nativeName: 'தமிழ்', region: 'Tamil Nadu / Puducherry' },
  { id: 'te', label: 'Telugu', nativeName: 'తెలుగు', region: 'Andhra Pradesh & Telangana' },
  { id: 'ml', label: 'Malayalam', nativeName: 'മലയാളം', region: 'Kerala' },
  { id: 'mr', label: 'Marathi', nativeName: 'मराठी', region: 'Maharashtra' },
  { id: 'gu', label: 'Gujarati', nativeName: 'ગુજરાતી', region: 'Gujarat' },
  { id: 'bn', label: 'Bengali', nativeName: 'বাংলা', region: 'West Bengal & Tripura' },
  { id: 'pa', label: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', region: 'Punjab' },
  { id: 'or', label: 'Odia', nativeName: 'ଓଡ଼ିଆ', region: 'Odisha' },
  { id: 'as', label: 'Assamese', nativeName: 'অসমীয়া', region: 'Assam' },
  { id: 'ur', label: 'Urdu', nativeName: 'اردو', region: 'Pan-India' },
  { id: 'kok', label: 'Konkani', nativeName: 'कोंकणी', region: 'Goa & Coastal Karnataka' },
  { id: 'ks', label: 'Kashmiri', nativeName: 'कॉशुर / کٲشُر', region: 'Jammu & Kashmir' },
  { id: 'mai', label: 'Maithili', nativeName: 'मैथिली', region: 'Bihar & Jharkhand' },
  { id: 'mni', label: 'Manipuri (Meitei)', nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ', region: 'Manipur' },
  { id: 'ne', label: 'Nepali', nativeName: 'नेपाली', region: 'Sikkim & North Bengal' },
  { id: 'brx', label: 'Bodo', nativeName: 'बड़ो', region: 'Bodoland / Assam' },
  { id: 'doi', label: 'Dogri', nativeName: 'डोगरी', region: 'Jammu & Himachal' },
  { id: 'sat', label: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', region: 'Jharkhand & Odisha' },
  { id: 'sd', label: 'Sindhi', nativeName: 'सिन्धी / سنڌي', region: 'Western India' },
  { id: 'sa', label: 'Sanskrit', nativeName: 'संस्कृतम्', region: 'Classical / Pan-India' }
];

const BASE_EN: TranslationStrings = {
  personaAccess: 'Persona Access',
  commandCenter: 'Command Center',
  hospitalPortal: 'Hospital Portal',
  quickAccess: 'Quick Access',
  settings: 'Settings',
  ingestLead: 'Ingest Lead',
  aiCopilot: 'AI Copilot',
  notifications: 'Notifications',
  roles: {
    management: 'Management',
    rep: 'Medical Rep',
    customer: 'Customer (HCP/Hospital)'
  },
  settingsTitle: 'Platform Settings & Profiles',
  settingsSubtitle: 'Configure theme (Dark / Light), 22+ Indian & English languages, and Medical Rep / Customer profile info.',
  backToDashboard: 'Back to Dashboard',
  appearanceTitle: 'Appearance & Theme',
  appearanceSubtitle: 'Switch between clinical dark mode and crisp daylight mode.',
  darkMode: 'Dark Mode',
  darkModeDesc: 'Low-glare slate clinical theme for extended operations.',
  lightMode: 'Light Mode',
  lightModeDesc: 'High-contrast daylight surface for bright hospital environments.',
  languageTitle: 'Interface Language (22 Indian + English)',
  languageSubtitle: 'Choose from all 22 Scheduled Indian languages and English.',
  profileTitle: 'Representative & Customer Profile Info',
  profileSubtitle: 'Inspect and update details for Medical Rep, Customer (HCP/Hospital), or Management.',
  saveProfile: 'Save Profile Changes',
  resetProfile: 'Reset to Default'
};

const OVERRIDES: Partial<Record<AppLanguage, Partial<TranslationStrings>>> = {
  hi: {
    personaAccess: 'भूमिका चुनें',
    commandCenter: 'कमांड सेंटर',
    hospitalPortal: 'अस्पताल पोर्टल',
    quickAccess: 'त्वरित क्रियाएँ',
    settings: 'सेटिंग्स',
    ingestLead: 'लीड जोड़ें',
    aiCopilot: 'एआई कोपायलट',
    notifications: 'सूचनाएँ',
    roles: { management: 'प्रबंधन', rep: 'मेडिकल प्रतिनिधि', customer: 'ग्राहक (डॉक्टर/अस्पताल)' },
    settingsTitle: 'प्लेटफ़ॉर्म सेटिंग्स और प्रोफ़ाइल',
    settingsSubtitle: 'थीम, 22+ भारतीय भाषाएँ और मेडिकल प्रतिनिधि / ग्राहक प्रोफ़ाइल प्रबंधित करें।',
    backToDashboard: 'डैशबोर्ड पर वापस',
    appearanceTitle: 'थीम और दिखावट',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    languageTitle: 'इंटरफ़ेस भाषा (22 भारतीय + अंग्रेज़ी)',
    profileTitle: 'प्रतिनिधि और ग्राहक प्रोफ़ाइल जानकारी',
    saveProfile: 'प्रोफ़ाइल सहेजें',
    resetProfile: 'डिफ़ॉल्ट रीसेट'
  },
  kn: {
    personaAccess: 'ಪಾತ್ರ ಆಯ್ಕೆ',
    commandCenter: 'ಕಮಾಂಡ್ ಸೆಂಟರ್',
    hospitalPortal: 'ಆಸ್ಪತ್ರೆ ಪೋರ್ಟಲ್',
    quickAccess: 'ತ್ವರಿತ ಪ್ರವೇಶ',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    ingestLead: 'ಲೀಡ್ ಸೇರಿಸಿ',
    aiCopilot: 'AI ಕೋಪೈಲಟ್',
    notifications: 'ಸೂಚನೆಗಳು',
    roles: { management: 'ನಿರ್ವಹಣೆ', rep: 'ವೈದ್ಯಕೀಯ ಪ್ರತಿನಿಧಿ', customer: 'ಗ್ರಾಹಕರು (HCP/ಆಸ್ಪತ್ರೆ)' },
    settingsTitle: 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಪ್ರೊಫೈಲ್',
    settingsSubtitle: 'ಥೀಮ್, 22+ ಭಾರತೀಯ ಭಾಷೆಗಳು ಮತ್ತು ಪ್ರತಿನಿಧಿ / ಗ್ರಾಹಕರ ಪ್ರೊಫೈಲ್ ನಿರ್ವಹಿಸಿ.',
    backToDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    appearanceTitle: 'ಥೀಮ್ ಮತ್ತು ವಿನ್ಯಾಸ',
    darkMode: 'ಡಾರ್ಕ್ ಮೋಡ್',
    lightMode: 'ಲೈಟ್ ಮೋಡ್',
    languageTitle: 'ಇಂಟರ್ಫೇಸ್ ಭಾಷೆ (22 ಭಾರತೀಯ + ಇಂಗ್ಲಿಷ್)',
    profileTitle: 'ಪ್ರತಿನಿಧಿ ಮತ್ತು ಗ್ರಾಹಕರ ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿ',
    saveProfile: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
    resetProfile: 'ಮರುಹೊಂದಿಸಿ'
  },
  ta: {
    personaAccess: 'பங்கு அணுகல்',
    commandCenter: 'கட்டுப்பாட்டு மையம்',
    hospitalPortal: 'மருத்துவமனை போர்டல்',
    quickAccess: 'விரைவு அணுகல்',
    settings: 'அமைப்புகள்',
    ingestLead: 'லீட் சேர்',
    aiCopilot: 'AI துணை',
    notifications: 'அறிவிப்புகள்',
    roles: { management: 'மேலாண்மை', rep: 'மருத்துவ பிரதிநிதி', customer: 'வாடிக்கையாளர் (மருத்துவமனை)' },
    settingsTitle: 'தள அமைப்புகள் & சுயவிவரங்கள்',
    backToDashboard: 'டாஷ்போர்டுக்கு திரும்பு',
    appearanceTitle: 'தோற்றம் & தீம்',
    darkMode: 'இருள் பயன்முறை',
    lightMode: 'ஒளி பயன்முறை',
    languageTitle: 'இடைமுக மொழி (22 இந்திய மொழிகள் + ஆங்கிலம்)',
    profileTitle: 'பிரதிநிதி & வாடிக்கையாளர் சுயவிவரம்',
    saveProfile: 'சுயவிவரத்தை சேமி',
    resetProfile: 'இயல்புநிலைக்கு மீட்டமை'
  },
  te: {
    personaAccess: 'పాత్ర ఎంపిక',
    commandCenter: 'కమాండ్ సెంటర్',
    hospitalPortal: 'ఆసుపత్రి పోర్టల్',
    quickAccess: 'త్వరిత చర్యలు',
    settings: 'సెట్టింగులు',
    ingestLead: 'లీడ్ జోడించు',
    aiCopilot: 'AI కోపైలట్',
    notifications: 'నోటిఫికేషన్లు',
    roles: { management: 'నిర్వహణ', rep: 'మెడికల్ ప్రతినిధి', customer: 'కస్టమర్ (ఆసుపత్రి)' },
    settingsTitle: 'ప్లాట్‌ఫారమ్ సెట్టింగులు & ప్రొఫైల్స్',
    backToDashboard: 'డ్యాష్‌బోర్డ్‌కు తిరిగి వెళ్ళు',
    appearanceTitle: 'థీమ్ & రూపం',
    darkMode: 'డార్క్ మోడ్',
    lightMode: 'లైట్ మోడ్',
    languageTitle: 'భాష ఎంపిక (22 భారతీయ భాషలు + ఇంగ్లీష్)',
    profileTitle: 'ప్రతినిధి & కస్టమర్ ప్రొఫైల్ సమాచారం',
    saveProfile: 'ప్రొఫైల్ సేవ్ చేయండి',
    resetProfile: 'రీసెట్ చేయండి'
  },
  ml: {
    personaAccess: 'റോൾ തിരഞ്ഞെടുക്കുക',
    commandCenter: 'കമാൻഡ് സെന്റർ',
    hospitalPortal: 'ആശുപത്രി പോർട്ടൽ',
    quickAccess: 'ദ്രുത ആക്സസ്',
    settings: 'ക്രമീകരണങ്ങൾ',
    ingestLead: 'ലീഡ് ചേർക്കുക',
    aiCopilot: 'AI കോപൈലറ്റ്',
    notifications: 'അറിയിപ്പുകൾ',
    roles: { management: 'മാനേജ്‌മെന്റ്', rep: 'മെഡിക്കൽ പ്രതിനിധി', customer: 'ഉപഭോക്താവ് (ആശുപത്രി)' },
    settingsTitle: 'പ്ലാറ്റ്‌ഫോം ക്രമീകരണങ്ങളും പ്രൊഫൈലും',
    backToDashboard: 'ഡാഷ്‌ബോർഡിലേക്ക് മടങ്ങുക',
    appearanceTitle: 'തീം & രൂപം',
    darkMode: 'ഡാർക്ക് മോഡ്',
    lightMode: 'ലൈറ്റ് മോഡ്',
    languageTitle: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    profileTitle: 'പ്രതിനിധി & ഉപഭോക്തൃ പ്രൊഫൈൽ വിവരം',
    saveProfile: 'പ്രൊഫൈൽ സംരക്ഷിക്കുക',
    resetProfile: 'പുനഃസജ്ജമാക്കുക'
  },
  mr: {
    personaAccess: 'भूमिका निवडा',
    commandCenter: 'कमांड सेंटर',
    hospitalPortal: 'रुग्णालय पोर्टल',
    quickAccess: 'त्वरित प्रवेश',
    settings: 'सेटिंग्ज',
    ingestLead: 'लीड जोडा',
    aiCopilot: 'AI कोपायलट',
    notifications: 'सूचना',
    roles: { management: 'व्यवस्थापन', rep: 'मेडिकल प्रतिनिधी', customer: 'ग्राहक (रुग्णालय)' },
    settingsTitle: 'प्लॅटफॉर्म सेटिंग्ज आणि प्रोफाइल',
    backToDashboard: 'डॅशबोर्डवर परत जा',
    appearanceTitle: 'थीम आणि स्वरूप',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    languageTitle: 'इंटरफेस भाषा (२२ भारतीय + इंग्रजी)',
    profileTitle: 'प्रतिनिधी आणि ग्राहक प्रोफाइल माहिती',
    saveProfile: 'प्रोफाइल जतन करा',
    resetProfile: 'रीसेट करा'
  },
  gu: {
    personaAccess: 'ભૂમિકા પસંદ કરો',
    commandCenter: 'કમાન્ડ સેન્ટર',
    hospitalPortal: 'હોસ્પિટલ પોર્ટલ',
    quickAccess: 'ઝડપી ઍક્સેસ',
    settings: 'સેટિંગ્સ',
    ingestLead: 'લીડ ઉમેરો',
    aiCopilot: 'AI કોપાયલટ',
    notifications: 'સૂચનાઓ',
    roles: { management: 'મેનેજમેન્ટ', rep: 'મેડિકલ પ્રતિનિધિ', customer: 'ગ્રાહક (હોસ્પિટલ)' },
    settingsTitle: 'પ્લેટફોર્મ સેટિંગ્સ અને પ્રોફાઇલ',
    backToDashboard: 'ડેશબોર્ડ પર પાછા જાઓ',
    appearanceTitle: 'થીમ અને દેખાવ',
    darkMode: 'ડાર્ક મોડ',
    lightMode: 'લાઇટ મોડ',
    languageTitle: 'ઇન્ટરફેસ ભાષા',
    profileTitle: 'પ્રતિનિધિ અને ગ્રાહક પ્રોફાઇલ માહિતી',
    saveProfile: 'પ્રોફાઇલ સાચવો',
    resetProfile: 'રીસેટ કરો'
  },
  bn: {
    personaAccess: 'ভূমিকা নির্বাচন',
    commandCenter: 'কমান্ড সেন্টার',
    hospitalPortal: 'হাসপাতাল পোর্টাল',
    quickAccess: 'দ্রুত অ্যাক্সেস',
    settings: 'সেটিংস',
    ingestLead: 'লিড যোগ করুন',
    aiCopilot: 'AI কোপাইলট',
    notifications: 'বিজ্ঞপ্তি',
    roles: { management: 'ম্যানেজমেন্ট', rep: 'মেডিকেল প্রতিনিধি', customer: 'গ্রাহক (হাসপাতাল)' },
    settingsTitle: 'প্ল্যাটফর্ম সেটিংস ও প্রোফাইল',
    backToDashboard: 'ড্যাশবোর্ডে ফিরুন',
    appearanceTitle: 'থিম ও চেহারা',
    darkMode: 'ডার্ক মোড',
    lightMode: 'লাইট মোড',
    languageTitle: 'ইন্টারফেস ভাষা',
    profileTitle: 'প্রতিনিধি ও গ্রাহকের প্রোফাইল তথ্য',
    saveProfile: 'প্রোফাইল সংরক্ষণ করুন',
    resetProfile: 'রিসেট করুন'
  },
  pa: {
    personaAccess: 'ਭੂਮਿਕਾ ਚੁਣੋ',
    commandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ',
    hospitalPortal: 'ਹਸਪਤਾਲ ਪੋਰਟਲ',
    quickAccess: 'ਤੁਰੰਤ ਪਹੁੰਚ',
    settings: 'ਸੈਟਿੰਗਾਂ',
    ingestLead: 'ਲੀਡ ਸ਼ਾਮਲ ਕਰੋ',
    aiCopilot: 'AI ਕੋਪਾਇਲਟ',
    notifications: 'ਸੂਚਨਾਵਾਂ',
    roles: { management: 'ਪ੍ਰਬੰਧਨ', rep: 'ਮੈਡੀਕਲ ਪ੍ਰਤੀਨਿਧੀ', customer: 'ਗਾਹਕ (ਹਸਪਤਾਲ)' },
    settingsTitle: 'ਪਲੇਟਫਾਰਮ ਸੈਟਿੰਗਾਂ ਅਤੇ ਪ੍ਰੋਫਾਈਲ',
    backToDashboard: 'ਡੈਸ਼ਬੋਰਡ ਤੇ ਵਾਪਸ ਜਾਓ',
    appearanceTitle: 'ਥੀਮ ਅਤੇ ਦਿੱਖ',
    darkMode: 'ਡਾਰਕ ਮੋਡ',
    lightMode: 'ਲਾਈਟ ਮੋਡ',
    languageTitle: 'ਇੰਟਰਫੇਸ ਭਾਸ਼ਾ',
    profileTitle: 'ਪ੍ਰਤੀਨਿਧੀ ਅਤੇ ਗਾਹਕ ਪ੍ਰੋਫਾਈਲ ਜਾਣਕਾਰੀ',
    saveProfile: 'ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੋ',
    resetProfile: 'ਰੀਸੈਟ ਕਰੋ'
  },
  or: {
    personaAccess: 'ଭୂମିକା ବାଛନ୍ତୁ',
    commandCenter: 'କମାଣ୍ଡ ସେଣ୍ଟର',
    hospitalPortal: 'ହସ୍ପିଟାଲ ପୋର୍ଟାଲ',
    quickAccess: 'ତ୍ୱରିତ ପ୍ରବେଶ',
    settings: 'ସେଟିଂସ',
    ingestLead: 'ଲିଡ୍ ଯୋଗ କରନ୍ତୁ',
    aiCopilot: 'AI କୋପାଇଲଟ୍',
    notifications: 'ବିଜ୍ଞପ୍ତି',
    roles: { management: 'ପରିଚାଳନା', rep: 'ମେଡିକାଲ ପ୍ରତିନିଧି', customer: 'ଗ୍ରାହକ (ହସ୍ପିଟାଲ)' },
    settingsTitle: 'ପ୍ଲାଟଫର୍ମ ସେଟିଂସ ଏବଂ ପ୍ରୋଫାଇଲ୍',
    backToDashboard: 'ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ',
    appearanceTitle: 'ଥିମ୍ ଏବଂ ଦୃଶ୍ୟ',
    darkMode: 'ଡାର୍କ ମୋଡ୍',
    lightMode: 'ଲାଇଟ୍ ମୋଡ୍',
    languageTitle: 'ଇଣ୍ଟରଫେସ୍ ଭାଷା',
    profileTitle: 'ପ୍ରତିନିଧି ଏବଂ ଗ୍ରାହକ ପ୍ରୋଫାଇଲ୍ ସୂଚନା',
    saveProfile: 'ପ୍ରୋଫାଇଲ୍ ସେଭ୍ କରନ୍ତୁ',
    resetProfile: 'ରିସେଟ୍ କରନ୍ତୁ'
  },
  as: {
    personaAccess: 'ভূমিকা নিৰ্বাচন',
    commandCenter: 'কমাণ্ড চেণ্টাৰ',
    hospitalPortal: 'হস্পিটেল পৰ্টেল',
    quickAccess: 'দ্ৰুত প্ৰৱেশ',
    settings: 'ছেটিংছ',
    ingestLead: 'লীড যোগ কৰক',
    aiCopilot: 'AI কপাইলট',
    notifications: 'জাননী',
    roles: { management: 'পৰিচালনা', rep: 'মেডিকেল প্ৰতিনিধি', customer: 'গ্ৰাহক (হস্পিটেল)' },
    settingsTitle: 'প্লেটফৰ্ম ছেটিংছ আৰু প্ৰফাইল',
    backToDashboard: 'ডেছবৰ্ডলৈ উভতি যাওক',
    appearanceTitle: 'থিম আৰু ৰূপ',
    darkMode: 'ডাৰ্ক মোড',
    lightMode: 'লাইট মোড',
    languageTitle: 'ইণ্টাৰফেচ ভাষা',
    profileTitle: 'প্ৰতিনিধি আৰু গ্ৰাহকৰ প্ৰফাইল তথ্য',
    saveProfile: 'প্ৰফাইল সংৰক্ষণ কৰক',
    resetProfile: 'ৰিছেট কৰক'
  },
  ur: {
    personaAccess: 'کردار منتخب کریں',
    commandCenter: 'کمانڈ سینٹر',
    hospitalPortal: 'ہسپتال پورٹل',
    quickAccess: 'فوری رسائی',
    settings: 'سیٹنگز',
    ingestLead: 'لیڈ شامل کریں',
    aiCopilot: 'AI کوپائلٹ',
    notifications: 'اطلاعات',
    roles: { management: 'انتظامیہ', rep: 'میڈیکل نمائندہ', customer: 'کسٹمر (ہسپتال)' },
    settingsTitle: 'پلیٹ فارم سیٹنگز اور پروفائلز',
    backToDashboard: 'ڈیش بورڈ پر واپس جائیں',
    appearanceTitle: 'تھیم اور ظاہری شکل',
    darkMode: 'ڈارک موڈ',
    lightMode: 'لائٹ موڈ',
    languageTitle: 'زبان منتخب کریں',
    profileTitle: 'نمائندہ اور کسٹمر پروفائل کی معلومات',
    saveProfile: 'پروفائل محفوظ کریں',
    resetProfile: 'ری سیٹ کریں'
  },
  kok: {
    personaAccess: 'भूमिका निवडात',
    settings: 'सेटिंग्ज',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    saveProfile: 'प्रोफाइल सांबाळात'
  },
  ks: {
    personaAccess: 'کردار ژٔنیو',
    settings: 'سیٹنگز',
    darkMode: 'ڈارک موڈ',
    lightMode: 'لائٹ موڈ',
    saveProfile: 'پروفائل محفوظ کٔریو'
  },
  mai: {
    personaAccess: 'भूमिका चुनू',
    settings: 'सेटिंग्स',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    saveProfile: 'प्रोफाइल सहेजू'
  },
  mni: {
    personaAccess: 'ꯊꯧꯗꯥꯡ ꯈꯟꯕ',
    settings: 'ꯁꯦꯇꯤꯡꯁ',
    darkMode: 'ꯗꯥꯔꯛ ꯃꯣꯗ',
    lightMode: 'ꯂꯥꯏꯠ ꯃꯣꯗ',
    saveProfile: 'ꯄ꯭ꯔꯣꯐꯥꯏꯜ ꯁꯦꯚ ꯇꯧꯕ'
  },
  ne: {
    personaAccess: 'भूमिका छान्नुहोस्',
    commandCenter: 'कमान्ड सेन्टर',
    hospitalPortal: 'अस्पताल पोर्टल',
    quickAccess: 'द्रुत पहुँच',
    settings: 'सेटिङ्स',
    ingestLead: 'लिड थप्नुहोस्',
    aiCopilot: 'AI कोपाइलट',
    notifications: 'सूचनाहरू',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    saveProfile: 'प्रोफाइल बचत गर्नुहोस्'
  },
  brx: {
    personaAccess: 'बाहागो सायख',
    settings: 'सेटिंस',
    darkMode: 'डार्क मड',
    lightMode: 'लाइट मड',
    saveProfile: 'प्रफाइल थुमना दोन'
  },
  doi: {
    personaAccess: 'भूमिका चुनो',
    settings: 'सेटिंग्स',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    saveProfile: 'प्रोफाइल सहेजो'
  },
  sat: {
    personaAccess: 'ᱯᱟᱴ ᱵᱟᱪᱷᱟᱣ',
    settings: 'ᱥᱮᱴᱤᱝᱥ',
    darkMode: 'ᱰᱟᱨᱠ ᱢᱳᱰ',
    lightMode: 'ᱞᱟᱭᱤᱴ ᱢᱳᱰ',
    saveProfile: 'ᱯᱨᱳᱯᱷᱟᱭᱤᱞ ᱥᱟᱧᱪᱟᱣ'
  },
  sd: {
    personaAccess: 'भूमिका चुंडियो',
    settings: 'सेटिंग्ज',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    saveProfile: 'प्रोफाइल सेव करियो'
  },
  sa: {
    personaAccess: 'भूमिकाचयनम्',
    commandCenter: 'नियन्त्रणकेन्द्रम्',
    hospitalPortal: 'चिकित्सालयद्वारम्',
    quickAccess: 'शीघ्रप्रवेशः',
    settings: 'विन्यासाः',
    ingestLead: 'नूतनं योजयतु',
    aiCopilot: 'AI सहायकः',
    notifications: 'सूचनाः',
    roles: { management: 'प्रबन्धनम्', rep: 'चिकित्साप्रतिनिधिः', customer: 'ग्राहकः (चिकित्सालयः)' },
    settingsTitle: 'मञ्चविन्यासाः च व्यक्तिविवरणम्',
    backToDashboard: 'मुख्यपृष्ठं प्रति गच्छतु',
    appearanceTitle: 'रूपं च विषयवस्तु',
    darkMode: 'कृष्णपक्षः (Dark)',
    lightMode: 'शुक्लपक्षः (Light)',
    languageTitle: 'भाषाचयनम् (२२ भारतीयाः + आङ्ग्ला)',
    profileTitle: 'प्रतिनिधि-ग्राहक-परिचयः',
    saveProfile: 'परिचयं रक्षतु',
    resetProfile: 'पुनः स्थापयतु'
  }
};

export const TRANSLATIONS: Record<AppLanguage, TranslationStrings> = LANGUAGE_OPTIONS.reduce(
  (acc, opt) => {
    const ov = OVERRIDES[opt.id] || {};
    acc[opt.id] = {
      ...BASE_EN,
      ...ov,
      roles: {
        ...BASE_EN.roles,
        ...(ov.roles || {})
      }
    };
    return acc;
  },
  {} as Record<AppLanguage, TranslationStrings>
);
