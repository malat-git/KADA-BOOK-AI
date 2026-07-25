export type SupportedLanguage = 'en' | 'ta' | 'hi' | 'te' | 'kn';

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  totalDues: string;
  aiEngineStatus: string;
  tabVoiceParser: string;
  tabLedger: string;
  tabStock: string;
  tabProfile: string;
  tabApi: string;

  // Profile & Verification
  merchantProfileTitle: string;
  storeVerificationTitle: string;
  merchantName: string;
  storeName: string;
  phoneNumber: string;
  businessType: string;
  gstAadhaar: string;
  verificationStatus: string;
  verified: string;
  unverified: string;
  verifyNow: string;
  enterOtp: string;
  verifyOtpBtn: string;
  profileSaved: string;
  saveProfile: string;

  // Voice Console
  voiceInputTitle: string;
  voiceInputSub: string;
  speakOrType: string;
  micButton: string;
  listening: string;
  parseButton: string;
  quickExamplesTitle: string;

  // Output Console
  parsedResultTitle: string;
  parsedResultSub: string;
  previewOnlyNotice: string;
  actionType: string;
  customerName: string;
  amount: string;
  productName: string;
  quantity: string;
  confirmSaveBtn: string;
  savedSuccessfully: string;
  noDataParsed: string;

  // Ledger Dashboard
  ledgerTitle: string;
  searchCustomer: string;
  addCustomer: string;
  giveCredit: string;
  collectPayment: string;
  recentTransactions: string;
  currentBalance: string;
  phone: string;
  actions: string;

  // Stock Inventory
  stockTitle: string;
  addItem: string;
  itemName: string;
  category: string;
  stockQuantity: string;
  minAlert: string;
  updateStock: string;

  // Common & Guidance
  howItWorksTitle: string;
  howItWorksStep1: string;
  howItWorksStep2: string;
  howItWorksStep3: string;
  close: string;
  cancel: string;
}

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    appName: "Kada-Book AI",
    appSubtitle: "Intelligent Kirana Ledger & Voice Billing Engine",
    totalDues: "Total Credit Dues",
    aiEngineStatus: "AI Backend",
    tabVoiceParser: "Voice & Text Parser",
    tabLedger: "Khata Credit Ledger",
    tabStock: "Stock & Inventory",
    tabProfile: "Store Profile & Verification",
    tabApi: "API Testing",

    merchantProfileTitle: "Merchant Profile",
    storeVerificationTitle: "Store Verification Status",
    merchantName: "Owner Name",
    storeName: "Kirana Store Name",
    phoneNumber: "Mobile Phone Number",
    businessType: "Store Category",
    gstAadhaar: "GSTIN or Aadhaar Number",
    verificationStatus: "Verification Badge",
    verified: "Verified Kirana Store",
    unverified: "Not Verified",
    verifyNow: "Verify Mobile via OTP",
    enterOtp: "Enter 4-digit OTP",
    verifyOtpBtn: "Verify & Get Badge",
    profileSaved: "Profile details updated successfully!",
    saveProfile: "Save Profile Details",

    voiceInputTitle: "Voice & Text Transaction Input",
    voiceInputSub: "Type or speak in your store's spoken language to record transactions",
    speakOrType: "Type or speak your transaction (e.g. Give Ramesh 500 credit)...",
    micButton: "Tap Mic to Speak",
    listening: "Listening to your voice...",
    parseButton: "Process Transaction with AI",
    quickExamplesTitle: "Click a Quick Preset Example:",

    parsedResultTitle: "Parsed Transaction Preview",
    parsedResultSub: "Review extracted data before saving to ledger",
    previewOnlyNotice: "Note: Data is NOT saved automatically. Review and click 'Confirm & Save' below.",
    actionType: "Detected Action",
    customerName: "Customer Name",
    amount: "Amount (₹)",
    productName: "Product Name",
    quantity: "Quantity",
    confirmSaveBtn: "Confirm & Save Entry to Ledger",
    savedSuccessfully: "Recorded successfully into store ledger!",
    noDataParsed: "Enter text or speak above to parse transaction details.",

    ledgerTitle: "Customer Credit Khata",
    searchCustomer: "Search customer by name or phone...",
    addCustomer: "Add New Customer",
    giveCredit: "Add Credit (+)",
    collectPayment: "Clear Payment (-)",
    recentTransactions: "Recent Ledger Entries",
    currentBalance: "Current Due",
    phone: "Phone Number",
    actions: "Actions",

    stockTitle: "Kirana Stock Inventory",
    addItem: "Add New Item",
    itemName: "Item Name",
    category: "Category",
    stockQuantity: "In-Stock Quantity",
    minAlert: "Low Stock Alert Threshold",
    updateStock: "Update Stock",

    howItWorksTitle: "How Tada/Kada-Book AI Works",
    howItWorksStep1: "1. Select your preferred language at the top.",
    howItWorksStep2: "2. Speak or type your daily store transactions naturally.",
    howItWorksStep3: "3. Review the parsed details and click 'Confirm & Save' to record into your Khata ledger.",
    close: "Close",
    cancel: "Cancel",
  },

  ta: {
    appName: "கடை-புக் AI",
    appSubtitle: "ஸ்மார்ட் கடை கடன் புத்தகம் மற்றும் குரல் பதிவு",
    totalDues: "மொத்த பாக்கித் தொகை",
    aiEngineStatus: "AI சிஸ்டம்",
    tabVoiceParser: "குரல் & உரை பதிவு",
    tabLedger: "வாடிக்கையாளர் கடன் கணக்கு",
    tabStock: "சரக்கு மற்றும் ஸ்டாக்",
    tabProfile: "கடை விவரம் & சரிபார்ப்பு",
    tabApi: "API சோதனை",

    merchantProfileTitle: "வியாபாரி விவரங்கள்",
    storeVerificationTitle: "கடை சரிபார்ப்பு நிலை",
    merchantName: "உரிமையாளர் பெயர்",
    storeName: "கடை பெயர்",
    phoneNumber: "கைபேசி எண்",
    businessType: "கடை வகை",
    gstAadhaar: "GST அல்லது ஆதார் எண்",
    verificationStatus: "சரிபார்ப்பு முத்திரை",
    verified: "சரிபார்க்கப்பட்ட கடை",
    unverified: "சரிபார்க்கப்படவில்லை",
    verifyNow: "OTP மூலம் சரிபார்க்கவும்",
    enterOtp: "4-இலக்க OTP உள்ளிடவும்",
    verifyOtpBtn: "OTP சரிபார்",
    profileSaved: "கடை விவரங்கள் சேமிக்கப்பட்டன!",
    saveProfile: "விவரங்களை சேமிக்கவும்",

    voiceInputTitle: "குரல் மற்றும் உரை பதிவு",
    voiceInputSub: "உங்கள் பேச்சு தமிழில் வியாபாரப் பதிவுகளை உள்ளிடவும்",
    speakOrType: "வியாபாரத்தை தட்டச்சு செய்யவும் அல்லது பேசவும் (எ.கா: சுரேஷுக்கு 500 ரூபாய் கடன்)...",
    micButton: "பேச மைக் பொத்தானை அழுத்தவும்",
    listening: "உங்கள் குரலை கேட்கிறது...",
    parseButton: "AI மூலம் கணக்கிடு",
    quickExamplesTitle: "உடனடி உதாரணங்கள்:",

    parsedResultTitle: "கணக்கிடப்பட்ட விவர முன்னோட்டம்",
    parsedResultSub: "கணக்குப் புத்தகத்தில் சேமிக்கும் முன் சரிபார்க்கவும்",
    previewOnlyNotice: "குறிப்பு: விவரங்கள் தானாக சேமிக்கப்படாது. சரிபார்த்து 'சேமி' பொத்தானை அழுத்தவும்.",
    actionType: "செயல் வகை",
    customerName: "வாடிக்கையாளர் பெயர்",
    amount: "தொகை (₹)",
    productName: "பொருள் பெயர்",
    quantity: "அளவு",
    confirmSaveBtn: "உறுதிசெய்து கணக்கில் சேமி",
    savedSuccessfully: "கணக்குப் புத்தகத்தில் வெற்றிகரமாக சேமிக்கப்பட்டது!",
    noDataParsed: "விவரங்களை அறிய மேலே பேசவும் அல்லது தட்டச்சு செய்யவும்.",

    ledgerTitle: "வாடிக்கையாளர் கடன் கணக்கு புத்தகம்",
    searchCustomer: "பெயர் அல்லது போன் எண் மூலம் தேடுக...",
    addCustomer: "புதிய வாடிக்கையாளர் சேர்க்க",
    giveCredit: "கடன் சேர்க்க (+)",
    collectPayment: "பணம் பெற (-)",
    recentTransactions: "சமீபத்திய பரிவர்த்தனைகள்",
    currentBalance: "தற்போதைய பாக்கி",
    phone: "போன் எண்",
    actions: "செயல்கள்",

    stockTitle: "கடை பொருட்கள் இருப்பு (Stock)",
    addItem: "புதிய பொருள் சேர்க்க",
    itemName: "பொருள் பெயர்",
    category: "வகை",
    stockQuantity: "இருப்பு அளவு",
    minAlert: "குறைந்த இருப்பு எச்சரிக்கை",
    updateStock: "இருப்பை புதுப்பி",

    howItWorksTitle: "கடை-புக் AI எவ்வாறு இயங்குகிறது?",
    howItWorksStep1: "1. மேலே உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.",
    howItWorksStep2: "2. உங்கள் கடை வியாபாரத்தை இயல்பாக பேசவும் அல்லது தட்டச்சு செய்யவும்.",
    howItWorksStep3: "3. பெறப்பட்ட விவரங்களை சரிபார்த்து 'உறுதிசெய்து கணக்கில் சேமி' என்பதை அழுத்தவும்.",
    close: "மூடு",
    cancel: "ரத்து செய்",
  },

  hi: {
    appName: "खाता-बुक AI",
    appSubtitle: "स्मार्ट किराना बहीखाता और वॉयस बिलिंग",
    totalDues: "कुल बकाया राशि",
    aiEngineStatus: "AI सिस्टम",
    tabVoiceParser: "वॉयस और टेक्स्ट दर्ज करें",
    tabLedger: "ग्राहक खाता बही",
    tabStock: "स्टॉक और माल",
    tabProfile: "दुकान प्रोफाइल और सत्यापन",
    tabApi: "API टेस्टिंग",

    merchantProfileTitle: "दुकानदार प्रोफाइल",
    storeVerificationTitle: "दुकान सत्यापन स्थिति",
    merchantName: "मालिक का नाम",
    storeName: "किराना दुकान का नाम",
    phoneNumber: "मोबाइल नंबर",
    businessType: "दुकान की श्रेणी",
    gstAadhaar: "GSTIN या आधार नंबर",
    verificationStatus: "सत्यापन बैज",
    verified: "सत्यापित किराना दुकान",
    unverified: "असत्यापित",
    verifyNow: "OTP से सत्यापित करें",
    enterOtp: "4-अंकों का OTP दर्ज करें",
    verifyOtpBtn: "OTP सत्यापित करें",
    profileSaved: "प्रोफाइल विवरण सफलतापूर्वक सहेजा गया!",
    saveProfile: "विवरण सहेजें",

    voiceInputTitle: "वॉयस और टेक्स्ट लेनदेन दर्ज करें",
    voiceInputSub: "अपनी बोलचाल की भाषा में बोलकर या लिखकर दर्ज करें",
    speakOrType: "लेनदेन लिखें या बोलें (जैसे: रमेश को 500 रुपये उधार दर्ज करो)...",
    micButton: "बोलने के लिए माइक दबाएं",
    listening: "आपकी आवाज़ सुनी जा रही है...",
    parseButton: "AI से समझें",

    quickExamplesTitle: "त्वरित उदाहरण चुनें:",

    parsedResultTitle: "लेनदेन विवरण पूर्वावलोकन",
    parsedResultSub: "खाते में सहेजने से पहले विवरण की जांच करें",
    previewOnlyNotice: "ध्यान दें: डेटा अपने आप सहेजा नहीं जाता है। समीक्षा करें और 'खाते में सहेजें' पर क्लिक करें।",
    actionType: "पहचाना गया कार्य",
    customerName: "ग्राहक का नाम",
    amount: "राशि (₹)",
    productName: "सामान का नाम",
    quantity: "मात्रा",
    confirmSaveBtn: "पुष्टि करें और खाते में सहेजें",
    savedSuccessfully: "खाता बही में सफलतापूर्वक दर्ज किया गया!",
    noDataParsed: "विवरण जानने के लिए ऊपर बोलें या लिखें।",

    ledgerTitle: "ग्राहक उधार खाता",
    searchCustomer: "नाम या फोन नंबर से खोजें...",
    addCustomer: "नया ग्राहक जोड़ें",
    giveCredit: "उधार जोड़ें (+)",
    collectPayment: "भुगतान प्राप्त करें (-)",
    recentTransactions: "हाल के लेनदेन",
    currentBalance: "वर्तमान बकाया",
    phone: "फोन नंबर",
    actions: "कार्रवाई",

    stockTitle: "दुकान का स्टॉक",
    addItem: "नया सामान जोड़ें",
    itemName: "सामान का नाम",
    category: "श्रेणी",
    stockQuantity: "स्टॉक मात्रा",
    minAlert: "कम स्टॉक चेतावनी",
    updateStock: "स्टॉक अपडेट करें",

    howItWorksTitle: "खाता-बुक AI कैसे काम करता है?",
    howItWorksStep1: "1. ऊपर अपनी पसंदीदा भाषा चुनें।",
    howItWorksStep2: "2. अपनी दुकान का लेनदेन बोलें या लिखें।",
    howItWorksStep3: "3. विवरण की समीक्षा करें और अपने खाते में सहेजने के लिए 'पुष्टि करें और सहेजें' पर क्लिक करें।",
    close: "बंद करें",
    cancel: "रद्द करें",
  },

  te: {
    appName: "కాదా-బుక్ AI",
    appSubtitle: "స్మార్ట్ కిరాణా ఖాతా పుస్తకం & వాయిస్ బిల్లింగ్",
    totalDues: "మొత్తం బకీ మొత్తం",
    aiEngineStatus: "AI సిస్టమ్",
    tabVoiceParser: "వాయిస్ & టెక్స్ట్ నమోదు",
    tabLedger: "ఖాతా పుస్తకం",
    tabStock: "స్టాక్ మరియు సరుకులు",
    tabProfile: "షాపు ప్రొఫైల్ & వెరిఫికేషన్",
    tabApi: "API టెస్టింగ్",

    merchantProfileTitle: "వ్యాపారి ప్రొఫైల్",
    storeVerificationTitle: "షాపు వెరిఫికేషన్ స్టేటస్",
    merchantName: "యజమాని పేరు",
    storeName: "కిరాణా షాపు పేరు",
    phoneNumber: "మొబైల్ నంబర్",
    businessType: "షాపు కేటగిరీ",
    gstAadhaar: "GST లేదా ఆధార్ నంబర్",
    verificationStatus: "వెరిఫైడ్ బ్యాడ్జ్",
    verified: "వెరిఫైడ్ కిరాణా షాపు",
    unverified: "వెరిఫై కాలేదు",
    verifyNow: "OTP ద్వారా వెరిఫై చేయండి",
    enterOtp: "4-అంకెల OTP నమోదు చేయండి",
    verifyOtpBtn: "OTP వెరిఫై చేయి",
    profileSaved: "వివరాలు విజయవంతంగా సేవ్ అయ్యాయి!",
    saveProfile: "వివరాలు సేవ్ చేయండి",

    voiceInputTitle: "వాయిస్ మరియు టెక్స్ట్ రికార్డింగ్",
    voiceInputSub: "మీ రోజువారీ లావాదేవీలను మాట్లాడి లేదా టైప్ చేసి నమోదు చేయండి",
    speakOrType: "లావాదేవీ మాట్లాడండి లేదా రాయండి (ఉదా: సురేష్‌కి 500 రూపాయలు అప్పు రాయు)...",
    micButton: "మాట్లాడటానికి మైక్ నొక్కండి",
    listening: "మీ మాటలను వింటోంది...",
    parseButton: "AI ద్వారా అర్థం చేసుకో",
    quickExamplesTitle: "ఉదాహరణలు:",

    parsedResultTitle: "లావాదేవీ వివరాల ప్రివ్యూ",
    parsedResultSub: "ఖాతాలో సేవ్ చేసే ముందు సరిచూసుకోండి",
    previewOnlyNotice: "గమనిక: డేటా ఆటోమేటిక్‌గా సేవ్ కాదు. సరిచూసుకుని 'సేవ్ చేయి' నొక్కండి.",
    actionType: "రకం",
    customerName: "కస్టమర్ పేరు",
    amount: "మొత్తం (₹)",
    productName: "వస్తువు పేరు",
    quantity: "పరిమాణం",
    confirmSaveBtn: "ధృవీకరించి ఖాతాలో సేవ్ చేయి",
    savedSuccessfully: "ఖాతా పుస్తకంలో సేవ్ అయింది!",
    noDataParsed: "వివరాల కోసం పైన మాట్లాడండి లేదా రాయండి.",

    ledgerTitle: "కస్టమర్ ఖాతా పుస్తకం",
    searchCustomer: "పేరు లేదా ఫోన్ నంబర్‌తో వెతకండి...",
    addCustomer: "కొత్త కస్టమర్ జతచేయి",
    giveCredit: "అప్పు జతచేయి (+)",
    collectPayment: "జమా చేయి (-)",
    recentTransactions: "ఇటీవలి లావాదేవీలు",
    currentBalance: "ప్రస్తుత బాకీ",
    phone: "ఫోన్ నంబర్",
    actions: "చర్యలు",

    stockTitle: "సరుకుల స్టాక్",
    addItem: "కొత్త వస్తువు జతచేయి",
    itemName: "వస్తువు పేరు",
    category: "కేటగిరీ",
    stockQuantity: "స్టాక్ పరిమాణం",
    minAlert: "అలర్ట్ పరిమితి",
    updateStock: "స్టాక్ అప్‌డేట్ చేయి",

    howItWorksTitle: "కాదా-బుక్ AI ఎలా పనిచేస్తుంది?",
    howItWorksStep1: "1. పైన మీకు కావలసిన భాషను ఎంచుకోండి.",
    howItWorksStep2: "2. మీ షాపు లావాదేవీలను సాధారణంగా మాట్లాడండి లేదా రాయండి.",
    howItWorksStep3: "3. వివరాలను సరిచూసుకుని 'ఖాతాలో సేవ్ చేయి' నొక్కండి.",
    close: "మూసివేయి",
    cancel: "రద్దు చేయి",
  },

  kn: {
    appName: "ಕಾಡಾ-ಬುಕ್ AI",
    appSubtitle: "ಸ್ಮಾರ್ಟ್ ಕಿರಾಣಿ ಖಾತಾ ಪುಸ್ತಕ ಮತ್ತು ವಾಯ್ಸ್ ಬಿಲ್ಲಿಂಗ್",
    totalDues: "ಒಟ್ಟು ಬಾಕಿ ಮೊತ್ತ",
    aiEngineStatus: "AI ಸಿಸ್ಟಮ್",
    tabVoiceParser: "ವಾಯ್ಸ್ & ಟೆಕ್ಸ್ಟ್ ನಮೂದು",
    tabLedger: "ಗ್ರಾಹಕರ ಖಾತಾ ಪುಸ್ತಕ",
    tabStock: "ಸ್ಟಾಕ್ ಮತ್ತು ದಾಸ್ತಾನು",
    tabProfile: "ಅಂಗಡಿ ಪ್ರೊಫೈಲ್ & ಪರಿಶೀಲನೆ",
    tabApi: "API ಪರೀಕ್ಷೆ",

    merchantProfileTitle: "ವ್ಯಾಪಾರಿ ಪ್ರೊಫೈಲ್",
    storeVerificationTitle: "ಅಂಗಡಿ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ",
    merchantName: "ಮಾಲೀಕರ ಹೆಸರು",
    storeName: "ಕಿರಾಣಿ ಅಂಗಡಿ ಹೆಸರು",
    phoneNumber: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    businessType: "ಅಂಗಡಿ ವರ್ಗ",
    gstAadhaar: "GSTIN ಅಥವಾ ಆಧಾರ್ ಸಂಖ್ಯೆ",
    verificationStatus: "ಪರಿಶೀಲಿಸಿದ ಬ್ಯಾಡ್ಜ್",
    verified: "ಪರಿಶೀಲಿಸಿದ ಕಿರಾಣಿ ಅಂಗಡಿ",
    unverified: "ಪರಿಶೀಲಿಸಿಲ್ಲ",
    verifyNow: "OTP ಮೂಲಕ ಪರಿಶೀಲಿಸಿ",
    enterOtp: "4-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ",
    verifyOtpBtn: "OTP ಪರಿಶೀಲಿಸಿ",
    profileSaved: "ವಿವರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",
    saveProfile: "ವಿವರಗಳನ್ನು ಉಳಿಸಿ",

    voiceInputTitle: "ವಾಯ್ಸ್ ಮತ್ತು ಟೆಕ್ಸ್ಟ್ ನಮೂದು",
    voiceInputSub: "ನಿಮ್ಮ ಪ್ರತಿದಿನದ ವ್ಯವಹಾರಗಳನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಬರೆಯಿರಿ",
    speakOrType: "ವ್ಯವಹಾರ ಬರೆಯಿರಿ ಅಥವಾ ಮಾತನಾಡಿ (ಉದಾ: ಸುರೇಶ್ 500 ರೂಪಾಯಿ ಸಾಲ ಬರೆ)...",
    micButton: "ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ",
    listening: "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಕೇಳಲಾಗುತ್ತಿದೆ...",
    parseButton: "AI ಮೂಲಕ ಪರಿಶೀಲಿಸಿ",
    quickExamplesTitle: "ಉದಾಹರಣೆಗಳು:",

    parsedResultTitle: "ವ್ಯವಹಾರದ ಮುನ್ನೋಟ",
    parsedResultSub: "ಖಾತೆಗೆ ಉಳಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ",
    previewOnlyNotice: "ಸೂಚನೆ: ಮಾಹಿತಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಯುವುದಿಲ್ಲ. ಪರಿಶೀಲಿಸಿ 'ಉಳಿಸಿ' ಒತ್ತಿ.",
    actionType: "ಕಾರ್ಯ ಪ್ರಕಾರ",
    customerName: "ಗ್ರಾಹಕರ ಹೆಸರು",
    amount: "ಮೊತ್ತ (₹)",
    productName: "ವಸ್ತುವಿನ ಹೆಸರು",
    quantity: "ಪ್ರಮಾಣ",
    confirmSaveBtn: "ಖಾತೆಗೆ ಉಳಿಸಿ",
    savedSuccessfully: "ಖಾತಾ ಪುಸ್ತಕದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ!",
    noDataParsed: "ವಿವರಗಳಿಗಾಗಿ ಮೇಲೆ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",

    ledgerTitle: "ಗ್ರಾಹಕರ ಸಾಲದ ಖಾತೆ",
    searchCustomer: "ಹೆಸರು ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ...",
    addCustomer: "ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಸೇರಿಸಿ",
    giveCredit: "ಸಾಲ ಸೇರಿಸಿ (+)",
    collectPayment: "ಹಣ ಜಮಾ ಮಾಡಿ (-)",
    recentTransactions: "ಇತ್ತೀಚಿನ ವ್ಯವಹಾರಗಳು",
    currentBalance: "ಪ್ರಸ್ತುತ ಬಾಕಿ",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    actions: "ಕ್ರಿಯೆಗಳು",

    stockTitle: "ಅಂಗಡಿಯ ಸರಕುಗಳು (Stock)",
    addItem: "ಹೊಸ ವಸ್ತು ಸೇರಿಸಿ",
    itemName: "ವಸ್ತುವಿನ ಹೆಸರು",
    category: "ವರ್ಗ",
    stockQuantity: "ದಾಸ್ತಾನು ಪ್ರಮಾಣ",
    minAlert: "ಎಚ್ಚರಿಕೆ ಮಟ್ಟ",
    updateStock: "ಸ್ಟಾಕ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ",

    howItWorksTitle: "ಕಾಡಾ-ಬುಕ್ AI ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?",
    howItWorksStep1: "1. ಮೇಲೆ ನಿಮ್ಮಿಷ್ಟದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    howItWorksStep2: "2. ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    howItWorksStep3: "3. ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ 'ಖಾತೆಗೆ ಉಳಿಸಿ' ಬಟನ್ ಒತ್ತಿ.",
    close: "ಮುಚ್ಚಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
  },
};
