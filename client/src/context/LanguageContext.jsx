import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    // Nav
    messages: "Messages",
    logout: "Logout",
    // Bottom nav
    feed: "Feed",
    cropHelp: "Crop help",
    experts: "Experts",
    profile: "Profile",
    // Feed
    communityFeed: "Community Feed",
    feedSubtitle: "Ask questions & share farming experiences",
    newPost: "+ New post",
    cancel: "Cancel",
    allCategories: "All",
    loadingFeed: "Loading feed...",
    noPostsYet: "No posts yet. Be the first to ask a question!",
    postTitle: "Title — e.g. Tomato leaves drying",
    postDescription: "Describe your question or experience...",
    sharePost: "Share post",
    posting: "Posting...",
    // Crop
    cropAdvisory: "Crop Advisory",
    cropSubtitle: "Upload crop photo, detect possible disease & get seasonal advice",
    bestCropsBySeason: "Best crops by season",
    analyzeCrop: "Analyze your crop",
    cropNamePlaceholder: "Crop name — e.g. Tomato, Cotton, Wheat",
    symptomsPlaceholder: "Symptoms — yellow leaves, spots, wilting...",
    cropPhoto: "Crop photo (optional)",
    analyzing: "Analyzing...",
    getCropAdvice: "Get crop advice",
    likelyIssue: "Likely issue",
    treatment: "Treatment",
    bestSeason: "Best season",
    preventionTips: "Prevention tips",
    // Experts
    agricultureExperts: "Agriculture Experts",
    expertsSubtitle: "Message verified experts for personal advice",
    loadingExperts: "Loading experts...",
    noExperts: "No experts listed yet.",
    noExpertsHint: "Ask admin to set a user role to \"expert\" in the database.",
    verified: "Verified",
    messageBtn: "Message",
    // Messages
    messagesTitle: "Messages",
    findExperts: "Find experts",
    loading: "Loading...",
    noConversations: "No conversations yet. Message an expert from the Experts page.",
    // Chat
    loadingChat: "Loading chat...",
    back: "← Back",
    verifiedExpert: "Verified expert",
    typeMessage: "Type your message...",
    send: "Send",
    // Dashboard
    myProfile: "My Profile",
    profileDetails: "Profile details",
    fullName: "Full name",
    village: "Village",
    mobileNumber: "Mobile number",
    crops: "Crops (comma separated)",
    farmingExperience: "Farming experience",
    saveProfile: "Save profile",
    saving: "Saving...",
    uploadPhoto: "Upload photo",
    photoHint: "JPG/PNG, max 5MB",
    verifyEmail: "Verify email",
    verifyMobile: "Verify mobile",
    verifiedStatus: "Verified",
    notVerified: "Not verified",
    sendOtpEmail: "Send OTP to email",
    sendOtpMobile: "Send OTP to mobile",
    enterOtp: "Enter 6-digit OTP",
    verify: "Verify",
    addMobileFirst: "Add mobile number in profile and save first",
    // Chatbot
    chatbotTitle: "KhedutBot",
    chatbotSubtitle: "AI Farming Assistant",
    chatbotPlaceholder: "Ask about crops, diseases, weather...",
    chatbotWelcome: "Hello! I'm KhedutBot 🌾 Ask me anything about farming, crop diseases, irrigation, or fertilizers.",
    chatbotSend: "Send",
    analysis: "Analysis",
    // Categories
    cropProblem: "Crop problem",
    farmingTip: "Farming tip",
    pestIssue: "Pest issue",
    irrigationAdvice: "Irrigation advice",
  },
  gu: {
    // Nav
    messages: "સંદેશા",
    logout: "લૉગ આઉટ",
    // Bottom nav
    feed: "ફીડ",
    cropHelp: "પાક સહાય",
    experts: "નિષ્ણાત",
    profile: "પ્રોફાઇલ",
    // Feed
    communityFeed: "સામુદાયિક ફીડ",
    feedSubtitle: "પ્રશ્નો પૂછો & ખેતીના અનુભવ શેર કરો",
    newPost: "+ નવી પોસ્ટ",
    cancel: "રદ કરો",
    allCategories: "બધા",
    loadingFeed: "ફીડ લોડ થઈ રહ્યું છે...",
    noPostsYet: "હજી કોઈ પોસ્ટ નથી. પ્રથમ પ્રશ્ન પૂછો!",
    postTitle: "શીર્ષક — દા.ત. ટામેટાના પાન સૂકાઈ રહ્યા છે",
    postDescription: "તમારો પ્રશ્ન અથવા અનુભવ વર્ણવો...",
    sharePost: "પોસ્ટ શેર કરો",
    posting: "પોસ્ટ કરી રહ્યા છીએ...",
    // Crop
    cropAdvisory: "પાક સલાહ",
    cropSubtitle: "પાકનો ફોટો અપલોડ કરો, સંભવિત રોગ શોધો & મોસમી સલાહ મેળવો",
    bestCropsBySeason: "મોસમ પ્રમાણે શ્રેષ્ઠ પાક",
    analyzeCrop: "તમારા પાકનું વિશ્લેષણ કરો",
    cropNamePlaceholder: "પાકનું નામ — દા.ત. ટામેટું, કપાસ, ઘઉં",
    symptomsPlaceholder: "લક્ષણો — પીળા પાન, ડાઘ, સૂકાઈ જવું...",
    cropPhoto: "પાકનો ફોટો (વૈકલ્પિક)",
    analyzing: "વિશ્લેષણ ચાલી રહ્યું છે...",
    getCropAdvice: "પાક સલાહ મેળવો",
    likelyIssue: "સંભવિત સમસ્યા",
    treatment: "ઉપચાર",
    bestSeason: "શ્રેષ્ઠ મોસમ",
    preventionTips: "નિવારણ સૂચનો",
    // Experts
    agricultureExperts: "કૃષિ નિષ્ણાતો",
    expertsSubtitle: "વ્યક્તિગત સલાહ માટે ચકાસાયેલ નિષ્ણાતોને સંદેશ કરો",
    loadingExperts: "નિષ્ણાતો લોડ થઈ રહ્યા છે...",
    noExperts: "હજી કોઈ નિષ્ણાત નોંધાયેલ નથી.",
    noExpertsHint: "એડમિનને ડેટાબેઝમાં \"expert\" ભૂમિકા સેટ કરવા કહો.",
    verified: "ચકાસાયેલ",
    messageBtn: "સંદેશ",
    // Messages
    messagesTitle: "સંદેશા",
    findExperts: "નિષ્ણાત શોધો",
    loading: "લોડ થઈ રહ્યું છે...",
    noConversations: "હજી કોઈ વાતચીત નથી. નિષ્ણાત પૃષ્ઠ પરથી સંદેશ કરો.",
    // Chat
    loadingChat: "ચેટ લોડ થઈ રહ્યો છે...",
    back: "← પાછળ",
    verifiedExpert: "ચકાસાયેલ નિષ્ણાત",
    typeMessage: "તમારો સંદેશ લખો...",
    send: "મોકલો",
    // Dashboard
    myProfile: "મારી પ્રોફાઇલ",
    profileDetails: "પ્રોફાઇલ વિગતો",
    fullName: "પૂરું નામ",
    village: "ગામ",
    mobileNumber: "મોબાઇલ નંબર",
    crops: "પાક (અલ્પવિરામ વડે)",
    farmingExperience: "ખેતીનો અનુભવ",
    saveProfile: "પ્રોફાઇલ સાચવો",
    saving: "સાચવી રહ્યા છીએ...",
    uploadPhoto: "ફોટો અપલોડ કરો",
    photoHint: "JPG/PNG, મહત્તમ 5MB",
    verifyEmail: "ઈ-મેઇલ ચકાસો",
    verifyMobile: "મોબાઇલ ચકાસો",
    verifiedStatus: "ચકાસાયેલ",
    notVerified: "ચકાસાયેલ નથી",
    sendOtpEmail: "ઈ-મેઇલ પર OTP મોકલો",
    sendOtpMobile: "મોબાઇલ પર OTP મોકલો",
    enterOtp: "6-અંકનો OTP દાખલ કરો",
    verify: "ચકાસો",
    addMobileFirst: "પ્રોફાઇલમાં મોબાઇલ ઉમેરો અને સૌ પ્રથમ સાચવો",
    // Chatbot
    chatbotTitle: "ખેડૂતBOT",
    chatbotSubtitle: "AI ખેતી સહાયક",
    chatbotPlaceholder: "પાક, રોગ, સિંચાઈ વિશે પૂછો...",
    chatbotWelcome: "નમસ્તે! હું ખેડૂત Bot છું 🌾 ખેતી, પાક રોગ, સિંચાઈ અથવા ખાતર વિશે કંઈ પણ પૂછો.",
    chatbotSend: "મોકલો",
    analysis: "વિશ્લેષણ",
    // Categories
    cropProblem: "પાક સમસ્યા",
    farmingTip: "ખેતી ટિપ",
    pestIssue: "જીવાત સમસ્યા",
    irrigationAdvice: "સિંચાઈ સલાહ",
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("gu");

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  const toggleLang = () => setLang((l) => (l === "gu" ? "en" : "gu"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
};