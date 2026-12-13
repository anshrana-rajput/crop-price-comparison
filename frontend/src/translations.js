const translations = {
  english: {
    // Header
    welcome: "Welcome",
    logout: "Logout",
    appName: "CropPrice",
    subtitle: "Compare nearby market prices",

    // Smart assistant / introduction
    smartAssistant: "SMART MARKET ASSISTANT",
    findBestMarket: "Find the best nearby market",
    comparePrices:
      "Compare prices, distance and estimated earnings before deciding where to sell.",

    // About website
    aboutTitle: "About CropPrice",
    aboutText:
  "CropPrice helps farmers make smarter selling decisions by comparing crop prices across nearby markets. It brings mandi prices, market distance, transport costs, and estimated earnings together in one simple platform. With clear information and easy comparisons, farmers can choose a market that may offer better value for their harvest.",

    // Search
    crop: "Crop",
    location: "Location",
    quantity: "Quantity",
    quintals: "quintals",

    selectCrop: "Select Crop",
    searchLocation: "Search Location",

    useMyLocation: "Use My Location",
    findMarkets: "Find Nearby Markets",
    findingMarkets: "Finding Markets...",

    // Markets
    nearbyMarkets: "Nearby Marketplaces",
    basedOn: "Based on",
    yourLocation: "your location",
    within: "within",

    marketPrice: "Market Price",
    distance: "Distance",

    // Earnings
    estimatedTransport: "Estimated transport",
    grossEarning: "Gross earning",
    estimatedNetEarning: "Estimated net earning",

    // Best market
    bestOption: "BEST OPTION",
    bestSellingOption: "Best Selling Option",
    highestEarning: "Highest estimated earning after transport",

    recommendation: "Recommendation",
    distanceLabel: "Distance",
    transport: "Transport",
    netEarning: "Net earning",

    recommendationReason: (mandi, distance, earning) =>
      `${mandi} is the nearest market (${distance} km) and gives the highest estimated net earning of ₹${earning} after transport.`,

    // Status / errors
    loading: "Finding the best markets for you...",
    noMarkets: "No markets found within the selected distance.",

    locationNotSupported:
      "Location is not supported by your browser.",

    unableLocation:
      "Unable to get your location.",

    unableMarkets:
      "Unable to find nearby markets.",

    // Footer
    footer: "Helping farmers compare local markets"
  },


  hindi: {
    // Header
    welcome: "स्वागत है",
    logout: "लॉग आउट",
    appName: "क्रॉपप्राइस",
    subtitle: "नज़दीकी मंडियों के भाव की तुलना करें",

    // Smart assistant / introduction
    smartAssistant: "स्मार्ट मंडी सहायक",
    findBestMarket: "सबसे अच्छी नज़दीकी मंडी खोजें",
    comparePrices:
      "बेचने का फैसला करने से पहले भाव, दूरी और अनुमानित कमाई की तुलना करें।",

    // About website
    aboutTitle: "क्रॉपप्राइस के बारे में",
    aboutText:
  "क्रॉपप्राइस किसानों को बेहतर बिक्री निर्णय लेने में मदद करता है। यह आसपास की मंडियों में फसल के भाव, दूरी, परिवहन खर्च और अनुमानित कमाई की तुलना एक ही आसान प्लेटफ़ॉर्म पर करता है। सरल और स्पष्ट जानकारी के साथ किसान अपनी फसल के लिए अधिक लाभदायक बाजार चुनने का बेहतर निर्णय ले सकते हैं।",

    // Search
    crop: "फसल",
    location: "स्थान",
    quantity: "मात्रा",
    quintals: "क्विंटल",

    selectCrop: "फसल चुनें",
    searchLocation: "स्थान खोजें",

    useMyLocation: "मेरी लोकेशन का उपयोग करें",
    findMarkets: "नज़दीकी मंडियां खोजें",
    findingMarkets: "मंडियां खोजी जा रही हैं...",

    // Markets
    nearbyMarkets: "नज़दीकी मंडियां",
    basedOn: "के आधार पर",
    yourLocation: "आपकी लोकेशन",
    within: "के अंदर",

    marketPrice: "मंडी भाव",
    distance: "दूरी",

    // Earnings
    estimatedTransport: "अनुमानित परिवहन खर्च",
    grossEarning: "कुल कमाई",
    estimatedNetEarning: "अनुमानित शुद्ध कमाई",

    // Best market
    bestOption: "सबसे अच्छा विकल्प",
    bestSellingOption: "बेचने का सबसे अच्छा विकल्प",
    highestEarning: "परिवहन खर्च के बाद सबसे अधिक अनुमानित कमाई",

    recommendation: "सुझाव",
    distanceLabel: "दूरी",
    transport: "परिवहन खर्च",
    netEarning: "शुद्ध कमाई",

    recommendationReason: (mandi, distance, earning) =>
      `${mandi} सबसे नज़दीकी मंडी है (${distance} किमी) और परिवहन खर्च के बाद ₹${earning} की सबसे अधिक अनुमानित शुद्ध कमाई देती है।`,

    // Status / errors
    loading: "आपके लिए सबसे अच्छी मंडियां खोजी जा रही हैं...",
    noMarkets: "चुनी गई दूरी के अंदर कोई मंडी नहीं मिली।",

    locationNotSupported:
      "आपका ब्राउज़र लोकेशन की सुविधा का समर्थन नहीं करता।",

    unableLocation:
      "आपकी लोकेशन प्राप्त नहीं हो सकी।",

    unableMarkets:
      "नज़दीकी मंडियां खोजने में असमर्थ।",

    // Footer
    footer: "किसानों को नज़दीकी मंडियों की तुलना करने में मदद"
  },


  punjabi: {
    // Header
    welcome: "ਜੀ ਆਇਆਂ ਨੂੰ",
    logout: "ਲੌਗ ਆਉਟ",
    appName: "ਕ੍ਰਾਪਪ੍ਰਾਈਸ",
    subtitle: "ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ ਦੇ ਭਾਅ ਦੀ ਤੁਲਨਾ ਕਰੋ",

    // Smart assistant / introduction
    smartAssistant: "ਸਮਾਰਟ ਮੰਡੀ ਸਹਾਇਕ",
    findBestMarket: "ਸਭ ਤੋਂ ਵਧੀਆ ਨੇੜਲੀ ਮੰਡੀ ਲੱਭੋ",
    comparePrices:
      "ਵੇਚਣ ਦਾ ਫੈਸਲਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਭਾਅ, ਦੂਰੀ ਅਤੇ ਅੰਦਾਜ਼ਨ ਕਮਾਈ ਦੀ ਤੁਲਨਾ ਕਰੋ।",

    // About website
    aboutTitle: "ਕ੍ਰਾਪਪ੍ਰਾਈਸ ਬਾਰੇ",
    aboutText:"ਕ੍ਰਾਪਪ੍ਰਾਈਸ ਕਿਸਾਨਾਂ ਨੂੰ ਵਧੀਆ ਵਿਕਰੀ ਦਾ ਫੈਸਲਾ ਲੈਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਇਹ ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ ਵਿੱਚ ਫਸਲ ਦੇ ਭਾਅ, ਦੂਰੀ, ਆਵਾਜਾਈ ਖਰਚ ਅਤੇ ਅੰਦਾਜ਼ਨ ਕਮਾਈ ਦੀ ਤੁਲਨਾ ਇੱਕ ਹੀ ਸੌਖੇ ਪਲੇਟਫਾਰਮ 'ਤੇ ਕਰਦਾ ਹੈ। ਸਾਫ਼ ਅਤੇ ਸੌਖੀ ਜਾਣਕਾਰੀ ਨਾਲ ਕਿਸਾਨ ਆਪਣੀ ਫਸਲ ਲਈ ਵਧੀਆ ਬਾਜ਼ਾਰ ਚੁਣ ਸਕਦੇ ਹਨ।",

    // Search
    crop: "ਫਸਲ",
    location: "ਟਿਕਾਣਾ",
    quantity: "ਮਾਤਰਾ",
    quintals: "ਕੁਇੰਟਲ",

    selectCrop: "ਫਸਲ ਚੁਣੋ",
    searchLocation: "ਟਿਕਾਣਾ ਲੱਭੋ",

    useMyLocation: "ਮੇਰਾ ਟਿਕਾਣਾ ਵਰਤੋ",
    findMarkets: "ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ ਲੱਭੋ",
    findingMarkets: "ਮੰਡੀਆਂ ਲੱਭੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...",

    // Markets
    nearbyMarkets: "ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ",
    basedOn: "ਦੇ ਆਧਾਰ 'ਤੇ",
    yourLocation: "ਤੁਹਾਡਾ ਟਿਕਾਣਾ",
    within: "ਦੇ ਅੰਦਰ",

    marketPrice: "ਮੰਡੀ ਭਾਅ",
    distance: "ਦੂਰੀ",

    // Earnings
    estimatedTransport: "ਅੰਦਾਜ਼ਨ ਆਵਾਜਾਈ ਖਰਚ",
    grossEarning: "ਕੁੱਲ ਕਮਾਈ",
    estimatedNetEarning: "ਅੰਦਾਜ਼ਨ ਸ਼ੁੱਧ ਕਮਾਈ",

    // Best market
    bestOption: "ਸਭ ਤੋਂ ਵਧੀਆ ਵਿਕਲਪ",
    bestSellingOption: "ਵੇਚਣ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਵਿਕਲਪ",
    highestEarning: "ਆਵਾਜਾਈ ਖਰਚ ਤੋਂ ਬਾਅਦ ਸਭ ਤੋਂ ਵੱਧ ਅੰਦਾਜ਼ਨ ਕਮਾਈ",

    recommendation: "ਸੁਝਾਅ",
    distanceLabel: "ਦੂਰੀ",
    transport: "ਆਵਾਜਾਈ ਖਰਚ",
    netEarning: "ਸ਼ੁੱਧ ਕਮਾਈ",

    recommendationReason: (mandi, distance, earning) =>
      `${mandi} ਸਭ ਤੋਂ ਨੇੜਲੀ ਮੰਡੀ ਹੈ (${distance} ਕਿਮੀ) ਅਤੇ ਆਵਾਜਾਈ ਖਰਚ ਤੋਂ ਬਾਅਦ ₹${earning} ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਅੰਦਾਜ਼ਨ ਸ਼ੁੱਧ ਕਮਾਈ ਦਿੰਦੀ ਹੈ।`,

    // Status / errors
    loading:
      "ਤੁਹਾਡੇ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀਆਂ ਲੱਭੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...",

    noMarkets:
      "ਚੁਣੀ ਗਈ ਦੂਰੀ ਦੇ ਅੰਦਰ ਕੋਈ ਮੰਡੀ ਨਹੀਂ ਮਿਲੀ।",

    locationNotSupported:
      "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਟਿਕਾਣੇ ਦੀ ਸਹੂਲਤ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ।",

    unableLocation:
      "ਤੁਹਾਡਾ ਟਿਕਾਣਾ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕਿਆ।",

    unableMarkets:
      "ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ ਲੱਭਣ ਵਿੱਚ ਅਸਮਰੱਥ।",

    // Footer
    footer:
      "ਕਿਸਾਨਾਂ ਨੂੰ ਨੇੜੇ ਦੀਆਂ ਮੰਡੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਵਿੱਚ ਮਦਦ"
  },


  gujarati: {
    // Header
    welcome: "સ્વાગત છે",
    logout: "લૉગ આઉટ",
    appName: "ક્રોપપ્રાઇસ",
    subtitle: "નજીકના બજારના ભાવની તુલના કરો",

    // Smart assistant / introduction
    smartAssistant: "સ્માર્ટ બજાર સહાયક",
    findBestMarket: "સૌથી સારું નજીકનું બજાર શોધો",
    comparePrices:
      "વેચાણનો નિર્ણય લેતા પહેલા ભાવ, અંતર અને અંદાજિત કમાણીની તુલના કરો.",

    // About website
    aboutTitle: "ક્રોપપ્રાઇસ વિશે",
    aboutText:"ક્રોપપ્રાઇસ ખેડૂતોને વધુ સારો વેચાણ નિર્ણય લેવામાં મદદ કરે છે. તે નજીકના બજારોમાં પાકના ભાવ, અંતર, પરિવહન ખર્ચ અને અંદાજિત કમાણીની તુલના એક જ સરળ પ્લેટફોર્મ પર કરે છે. સ્પષ્ટ અને સરળ માહિતી સાથે ખેડૂતો પોતાની ઉપજ માટે વધુ સારો અને યોગ્ય બજાર પસંદ કરવાનો નિર્ણય લઈ શકે છે.",
    // Search
    crop: "પાક",
    location: "સ્થળ",
    quantity: "જથ્થો",
    quintals: "ક્વિન્ટલ",

    selectCrop: "પાક પસંદ કરો",
    searchLocation: "સ્થળ શોધો",

    useMyLocation: "મારું સ્થાન વાપરો",
    findMarkets: "નજીકના બજારો શોધો",
    findingMarkets: "બજારો શોધી રહ્યા છીએ...",

    // Markets
    nearbyMarkets: "નજીકના બજારો",
    basedOn: "ના આધારે",
    yourLocation: "તમારું સ્થાન",
    within: "ની અંદર",

    marketPrice: "બજાર ભાવ",
    distance: "અંતર",

    // Earnings
    estimatedTransport: "અંદાજિત પરિવહન ખર્ચ",
    grossEarning: "કુલ કમાણી",
    estimatedNetEarning: "અંદાજિત ચોખ્ખી કમાણી",

    // Best market
    bestOption: "સૌથી સારો વિકલ્પ",
    bestSellingOption: "વેચાણ માટેનો સૌથી સારો વિકલ્પ",
    highestEarning: "પરિવહન ખર્ચ પછી સૌથી વધુ અંદાજિત કમાણી",

    recommendation: "સૂચન",
    distanceLabel: "અંતર",
    transport: "પરિવહન ખર્ચ",
    netEarning: "ચોખ્ખી કમાણી",

    recommendationReason: (mandi, distance, earning) =>
      `${mandi} સૌથી નજીકનું બજાર છે (${distance} કિમી) અને પરિવહન ખર્ચ પછી ₹${earning}ની સૌથી વધુ અંદાજિત ચોખ્ખી કમાણી આપે છે.`,

    // Status / errors
    loading:
      "તમારા માટે સૌથી સારા બજારો શોધી રહ્યા છીએ...",

    noMarkets:
      "પસંદ કરેલા અંતરની અંદર કોઈ બજાર મળ્યું નથી.",

    locationNotSupported:
      "તમારું બ્રાઉઝર સ્થાનની સુવિધાને સપોર્ટ કરતું નથી.",

    unableLocation:
      "તમારું સ્થાન મેળવી શકાયું નથી.",

    unableMarkets:
      "નજીકના બજારો શોધી શકાયા નથી.",

    // Footer
    footer:
      "ખેડૂતોને નજીકના બજારોની તુલના કરવામાં મદદ"
  }
};

export default translations;

const uiFallbacks = {
  locale: "en",
  languages: { english: "English", hindi: "हिन्दी", punjabi: "ਪੰਜਾਬੀ", gujarati: "ગુજરાતી" },
  languageLabel: "Language",
  crops: { Wheat: "Wheat", Rice: "Rice", Maize: "Maize", Cotton: "Cotton", Soybean: "Soybean" },
  cities: { Jalandhar: "Jalandhar", Ludhiana: "Ludhiana", Amritsar: "Amritsar", Khanna: "Khanna", Patiala: "Patiala", Ambala: "Ambala", Karnal: "Karnal", Delhi: "Delhi" },
  distanceUnit: "km",
  helpline: "Helpline",
  loginTag: "SMART MARKET ASSISTANT",
  loginHeadline: "Make a smarter choice for your harvest",
  loginDescription: "Compare nearby crop prices and estimated earnings.",
  loginFeatures: ["Compare nearby market prices", "Estimate transport costs", "Find your best selling option"],
  copyright: "Helping farmers make informed choices",
  welcomeBack: "Welcome",
  signIn: "Sign in",
  signInDescription: "Enter your name and demo password to continue.",
  username: "Name",
  usernamePlaceholder: "Enter your name",
  password: "Password",
  passwordPlaceholder: "Enter demo password",
  chooseLanguage: "Choose language",
  demoPassword: "Demo password: 1234",
  enterUsername: "Please enter your name.",
  demoPasswordError: "The demo password is 1234.",
};

const localeByLanguage = { english: "en", hindi: "hi-IN", punjabi: "pa-IN", gujarati: "gu-IN" };
for (const [language, value] of Object.entries(translations)) {
  translations[language] = {
    ...uiFallbacks,
    ...value,
    locale: value.locale || localeByLanguage[language] || "en",
    languages: { ...uiFallbacks.languages, ...value.languages },
    crops: { ...uiFallbacks.crops, ...value.crops },
    cities: { ...uiFallbacks.cities, ...value.cities },
  };
}
