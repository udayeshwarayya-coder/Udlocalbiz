export interface LocalizedText {
  en: string;
  hi: string;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ChecklistItem {
  id: string;
  label: LocalizedText;
}

export interface LearningStep {
  stepNumber: number;
  title: LocalizedText;
  shortSubtitle: LocalizedText;
  summary: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
    points: LocalizedText[];
  }>;
  comparisonTable?: {
    headers: LocalizedText[];
    rows: Array<LocalizedText[]>;
  };
  checklist: ChecklistItem[];
  quiz: QuizQuestion[];
}

export const LEARNING_STEPS: LearningStep[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Register',
      hi: 'पंजीकरण करें',
    },
    shortSubtitle: {
      en: 'Udyam & GST registration basics',
      hi: 'उद्यम और जीएसटी पंजीकरण की मूल बातें',
    },
    summary: {
      en: 'Formal registration builds trust with buyers, opens bank loan eligibility, and lets you list products on national marketplaces legally.',
      hi: 'आधिकारिक पंजीकरण ग्राहकों का भरोसा बढ़ाता है, बैंक ऋण की सुविधा देता है और आपको ऑनलाइन मार्केटप्लेस पर कानूनी रूप से बिक्री करने की अनुमति देता है।',
    },
    sections: [
      {
        heading: {
          en: 'Udyam Registration Basics (MSME)',
          hi: 'उद्यम पंजीकरण की मूल बातें (MSME)',
        },
        body: {
          en: 'Udyam is a free, paperless government registration for micro, small, and medium enterprises in India. It only requires your Aadhaar and PAN details.',
          hi: 'उद्यम भारत में सूक्ष्म, लघु और मध्यम उद्यमों के लिए एक निःशुल्क, कागज-रहित सरकारी पंजीकरण है। इसके लिए केवल आधार और पैन विवरण की आवश्यकता होती है।',
        },
        points: [
          {
            en: 'Apply online only on the official portal (udyamregistration.gov.in) — no fees apply.',
            hi: 'केवल आधिकारिक पोर्टल (udyamregistration.gov.in) पर आवेदन करें — कोई शुल्क नहीं लगता।',
          },
          {
            en: 'Receive a permanent Udyam Registration Number and digital certificate.',
            hi: 'स्थायी उद्यम पंजीकरण संख्या और डिजिटल प्रमाणपत्र प्राप्त करें।',
          },
          {
            en: 'Helps unlock priority business loans, subsidies, and trade support.',
            hi: 'व्यापार ऋण, सब्सिडी और सरकारी योजनाओं का लाभ लेने में मदद करता है।',
          },
        ],
      },
      {
        heading: {
          en: 'GST Registration Basics',
          hi: 'जीएसटी (GST) पंजीकरण की मूल बातें',
        },
        body: {
          en: 'Goods and Services Tax (GST) registration is mandatory once your annual turnover crosses the threshold (generally ₹40 lakh for goods, ₹20 lakh for services; check current rules) or when selling inter-state on most e-commerce marketplaces.',
          hi: 'एक निश्चित वार्षिक टर्नओवर (सामान्यतः वस्तुओं के लिए ₹40 लाख, सेवाओं के लिए ₹20 लाख) पार करने पर या अधिकांश ई-कॉमर्स पोर्टल पर दूसरे राज्यों में बेचने के लिए जीएसटी पंजीकरण आवश्यक होता है।',
        },
        points: [
          {
            en: 'Keep PAN card, business address proof, bank passbook, and photo ready.',
            hi: 'पैन कार्ड, दुकान के पते का प्रमाण, बैंक पासबुक और फोटो तैयार रखें।',
          },
          {
            en: 'Issue clean GST invoices to build credibility with B2B and wholesale buyers.',
            hi: 'व्यावसायिक ग्राहकों का विश्वास जीतने के लिए सही जीएसटी बिल जारी करें।',
          },
          {
            en: 'Local sellers can also explore simplified Composition Scheme options if eligible.',
            hi: 'योग्य स्थानीय विक्रेता सरल कंपोजिशन स्कीम के बारे में अपने सीए से सलाह ले सकते हैं।',
          },
        ],
      },
    ],
    checklist: [
      {
        id: 's1-c1',
        label: {
          en: 'Verify Aadhaar & PAN are linked with your mobile number',
          hi: 'सुनिश्चित करें कि आधार और पैन आपके मोबाइल नंबर से जुड़े हैं',
        },
      },
      {
        id: 's1-c2',
        label: {
          en: 'Complete free Udyam registration on the official government website',
          hi: 'आधिकारिक सरकारी वेबसाइट पर निःशुल्क उद्यम पंजीकरण पूरा करें',
        },
      },
      {
        id: 's1-c3',
        label: {
          en: 'Open a separate bank current account for business transactions',
          hi: 'व्यापार लेनदेन के लिए अलग बैंक चालू खाता (Current Account) खोलें',
        },
      },
      {
        id: 's1-c4',
        label: {
          en: 'Check if GST registration applies to your product category and sales area',
          hi: 'जांचें कि क्या आपके उत्पाद और बिक्री क्षेत्र के लिए जीएसटी आवश्यक है',
        },
      },
    ],
    quiz: [
      {
        id: 's1-q1',
        question: {
          en: 'What is the official government fee to apply for Udyam registration?',
          hi: 'उद्यम पंजीकरण के लिए आधिकारिक सरकारी शुल्क कितना है?',
        },
        options: [
          { en: 'Free (₹0)', hi: 'निःशुल्क (₹0)' },
          { en: '₹1,500', hi: '₹1,500' },
          { en: '₹5,000', hi: '₹5,000' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Udyam registration on the official government portal is completely free.',
          hi: 'आधिकारिक सरकारी पोर्टल पर उद्यम पंजीकरण पूरी तरह निःशुल्क है।',
        },
      },
      {
        id: 's1-q2',
        question: {
          en: 'Which document pair is primarily needed to start Udyam registration?',
          hi: 'उद्यम पंजीकरण शुरू करने के लिए मुख्य रूप से किन दस्तावेज़ों की आवश्यकता होती है?',
        },
        options: [
          { en: 'Passport & Driving License', hi: 'पासपोर्ट और ड्राइविंग लाइसेंस' },
          { en: 'Aadhaar & PAN Card', hi: 'आधार और पैन कार्ड' },
          { en: 'Electricity Bill only', hi: 'केवल बिजली का बिल' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Aadhaar and PAN linked to your mobile number are the core documents required.',
          hi: 'मोबाइल से जुड़े आधार और पैन कार्ड मुख्य आवश्यक दस्तावेज़ हैं।',
        },
      },
    ],
  },
  {
    stepNumber: 2,
    title: {
      en: 'Digitise',
      hi: 'डिजिटल बनाएं',
    },
    shortSubtitle: {
      en: 'Product photography, pricing & digital catalogue',
      hi: 'उत्पाद फ़ोटोग्राफ़ी, मूल्य निर्धारण और डिजिटल कैटलॉग',
    },
    summary: {
      en: 'Online customers cannot touch your product — clear photographs, honest INR prices, and simple descriptions turn browsers into buyers.',
      hi: 'ऑनलाइन ग्राहक आपके उत्पाद को छू नहीं सकते — साफ़ फ़ोटो, स्पष्ट कीमतें और सरल विवरण ही उन्हें खरीदारी के लिए प्रेरित करते हैं।',
    },
    sections: [
      {
        heading: {
          en: 'Smartphone Product Photography',
          hi: 'स्मार्टफोन से उत्पाद फ़ोटोग्राफ़ी',
        },
        body: {
          en: 'You do not need an expensive studio camera. Place your item near a sunlit window against a clean white or wooden surface.',
          hi: 'आपको महंगे कैमरे की ज़रूरत नहीं है। अपने उत्पाद को खिड़की की प्राकृतिक रोशनी में साफ़ सफ़ेद या लकड़ी की सतह पर रखें।',
        },
        points: [
          {
            en: 'Take 3 angles: front view, side/detail texture, and size comparison.',
            hi: '3 कोणों से फ़ोटो लें: सामने का दृश्य, बारीक बनावट और आकार की तुलना।',
          },
          {
            en: 'Keep the background clutter-free and wipe the phone lens before shooting.',
            hi: 'पृष्ठभूमि साफ़ रखें और फ़ोटो लेने से पहले फ़ोन के लेंस को साफ़ करें।',
          },
          {
            en: 'Avoid harsh flash or heavy filters that change the actual product color.',
            hi: 'तेज़ फ़्लैश या ऐसे फ़िल्टर से बचें जो उत्पाद का असली रंग बदल दें।',
          },
        ],
      },
      {
        heading: {
          en: 'Pricing & Digital Catalogue Structure',
          hi: 'मूल्य निर्धारण और डिजिटल कैटलॉग संरचना',
        },
        body: {
          en: 'Include your product cost, packaging, delivery fee, and modest profit margin when setting prices online. Organize items by clear category names.',
          hi: 'ऑनलाइन कीमत तय करते समय लागत, पैकेजिंग, डिलीवरी और उचित मुनाफा जोड़ें। उत्पादों को सही श्रेणियों में व्यवस्थित करें।',
        },
        points: [
          {
            en: 'Write short titles: material + product name + weight or size (e.g., "Organic Jaggery Powder, 500 g").',
            hi: 'संक्षिप्त शीर्षक लिखें: सामग्री + नाम + वज़न या आकार (जैसे "ऑर्गेनिक गुड़ पाउडर, 500 ग्राम")।',
          },
          {
            en: 'Keep stock counts updated weekly so customers never order sold-out items.',
            hi: 'स्टॉक की जानकारी हर हफ्ते अपडेट करें ताकि खत्म हो चुके सामान का ऑर्डर न आए।',
          },
        ],
      },
    ],
    checklist: [
      {
        id: 's2-c1',
        label: {
          en: 'Photograph your top 10 bestselling items in natural window light',
          hi: 'अपने 10 सबसे लोकप्रिय उत्पादों की प्राकृतिक रोशनी में फ़ोटो लें',
        },
      },
      {
        id: 's2-c2',
        label: {
          en: 'Calculate final INR price including packaging and delivery costs',
          hi: 'पैकेजिंग और डिलीवरी खर्च जोड़कर अंतिम रुपये (INR) मूल्य तय करें',
        },
      },
      {
        id: 's2-c3',
        label: {
          en: 'Group products into clear categories (Grocery, Clothing, Electronics, etc.)',
          hi: 'उत्पादों को स्पष्ट श्रेणियों (किराना, कपड़े, इलेक्ट्रॉनिक्स आदि) में बांटें',
        },
      },
      {
        id: 's2-c4',
        label: {
          en: 'Add short, honest descriptions mentioning weight, size, or care tips',
          hi: 'वज़न, आकार और देखभाल की जानकारी के साथ संक्षिप्त विवरण लिखें',
        },
      },
    ],
    quiz: [
      {
        id: 's2-q1',
        question: {
          en: 'What is the best lighting for shooting product photos with a smartphone?',
          hi: 'स्मार्टफोन से उत्पाद फ़ोटो लेने के लिए सबसे अच्छी रोशनी कौन सी है?',
        },
        options: [
          { en: 'Direct camera flash in a dark room', hi: 'अंधेरे कमरे में सीधा कैमरा फ़्लैश' },
          { en: 'Soft natural daylight near a window', hi: 'खिड़की के पास हल्की प्राकृतिक दिन की रोशनी' },
          { en: 'Colored disco LED lights', hi: 'रंगीन एलईडी लाइटें' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Natural diffused window light reveals accurate colors and textures without harsh glare.',
          hi: 'खिड़की की प्राकृतिक रोशनी बिना चमक के उत्पाद का असली रंग और बनावट दिखाती है।',
        },
      },
      {
        id: 's2-q2',
        question: {
          en: 'Why should product prices include packaging cost before listing online?',
          hi: 'ऑनलाइन सूचीबद्ध करने से पहले उत्पाद कीमत में पैकेजिंग खर्च क्यों जोड़ना चाहिए?',
        },
        options: [
          { en: 'To avoid losing profit on every order', hi: 'हर ऑर्डर पर नुकसान से बचने के लिए' },
          { en: 'To make the image larger', hi: 'फ़ोटो बड़ा दिखाने के लिए' },
          { en: 'It is not needed', hi: 'इसकी आवश्यकता नहीं है' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Accounting for packaging and delivery protects your net margin on every sale.',
          hi: 'पैकेजिंग और डिलीवरी खर्च जोड़ने से हर बिक्री पर आपका वास्तविक मुनाफा सुरक्षित रहता है।',
        },
      },
    ],
  },
  {
    stepNumber: 3,
    title: {
      en: 'Choose Platform',
      hi: 'प्लेटफ़ॉर्म चुनें',
    },
    shortSubtitle: {
      en: 'Compare Amazon, Flipkart, Meesho, ONDC & Own Website',
      hi: 'Amazon, Flipkart, Meesho, ONDC और अपनी वेबसाइट की तुलना करें',
    },
    summary: {
      en: 'Different platforms fit different margins and product types. Start where your target buyers already shop, then build your own direct channel.',
      hi: 'हर प्लेटफ़ॉर्म अलग उत्पादों और मुनाफे के लिए उपयुक्त होता है। जहाँ आपके ग्राहक हैं वहाँ से शुरुआत करें, फिर अपना सीधा ऑनलाइन स्टोर बनाएं।',
    },
    sections: [
      {
        heading: {
          en: 'Platform Comparison for Indian Local Sellers',
          hi: 'भारतीय स्थानीय विक्रेताओं के लिए प्लेटफ़ॉर्म तुलना',
        },
        body: {
          en: 'Compare commissions, reach, and control before selecting one or two channels to launch first.',
          hi: 'शुरुआत करने से पहले कमीशन, पहुंच और नियंत्रण की तुलना करें।',
        },
        points: [
          {
            en: 'Large marketplaces bring instant traffic but charge referral or shipping fees.',
            hi: 'बड़े मार्केटप्लेस तुरंत ग्राहक लाते हैं लेकिन कमीशन और शिपिंग शुल्क लेते हैं।',
          },
          {
            en: 'ONDC enables local shops to appear across multiple buyer apps through one seller network.',
            hi: 'ONDC के माध्यम से स्थानीय दुकानें एक नेटवर्क से कई खरीदार ऐप पर दिखाई दे सकती हैं।',
          },
          {
            en: 'Your own website or portal (like Localbizportal) lets you keep customer relationships and local analytics.',
            hi: 'आपकी अपनी वेबसाइट या पोर्टल (जैसे Localbizportal) आपको सीधे ग्राहक संबंध और एनालिटिक्स देता है।',
          },
        ],
      },
    ],
    comparisonTable: {
      headers: [
        { en: 'Platform', hi: 'प्लेटफ़ॉर्म' },
        { en: 'Best For', hi: 'सर्वोत्तम उपयोग' },
        { en: 'Key Strength', hi: 'मुख्य लाभ' },
        { en: 'Consideration', hi: 'ध्यान देने योग्य बात' },
      ],
      rows: [
        [
          { en: 'Amazon India', hi: 'Amazon India' },
          { en: 'Electronics, branded goods, books', hi: 'इलेक्ट्रॉनिक्स, ब्रांडेड वस्तुएं, किताबें' },
          { en: 'Nationwide delivery & trust', hi: 'देशव्यापी डिलीवरी और भरोसा' },
          { en: 'Higher competition & category fees', hi: 'अधिक प्रतिस्पर्धा और कमीशन शुल्क' },
        ],
        [
          { en: 'Flipkart', hi: 'Flipkart' },
          { en: 'Appliances, fashion, daily goods', hi: 'उपकरण, फ़ैशन, दैनिक उपयोग' },
          { en: 'Strong Tier-2/3 city reach', hi: 'छोटे और मध्यम शहरों में बड़ी पहुंच' },
          { en: 'Strict dispatch SLAs & returns', hi: 'समय पर डिस्पैच के सख्त नियम' },
        ],
        [
          { en: 'Meesho', hi: 'Meesho' },
          { en: 'Budget clothing, home decor', hi: 'किफ़ायती कपड़े, घरेलू सजावट' },
          { en: 'Low/zero commission model', hi: 'बहुत कम या शून्य कमीशन मॉडल' },
          { en: 'Price-sensitive buyers', hi: 'कम कीमत पसंद करने वाले ग्राहक' },
        ],
        [
          { en: 'ONDC', hi: 'ONDC' },
          { en: 'Local groceries, food, retail', hi: 'स्थानीय किराना, भोजन, खुदरा' },
          { en: 'Open network, lower platform lock-in', hi: 'ओपन नेटवर्क, कम निर्भरता' },
          { en: 'Growing buyer app ecosystem', hi: 'विकसित होता इकोसिस्टम' },
        ],
        [
          { en: 'Own Website / Portal', hi: 'अपनी वेबसाइट / पोर्टल' },
          { en: 'Direct repeat local customers', hi: 'सीधे और नियमित स्थानीय ग्राहक' },
          { en: 'Full brand & data ownership', hi: 'ब्रांड और डेटा पर पूरा नियंत्रण' },
          { en: 'Needs your own promotion', hi: 'स्वयं प्रचार करना पड़ता है' },
        ],
      ],
    },
    checklist: [
      {
        id: 's3-c1',
        label: {
          en: 'Compare net profit after fees on at least two marketplaces',
          hi: 'कम से कम दो मार्केटप्लेस पर शुल्क के बाद शुद्ध मुनाफे की तुलना करें',
        },
      },
      {
        id: 's3-c2',
        label: {
          en: 'List your shop name, Vijayapura address, and contact details on a local portal',
          hi: 'स्थानीय पोर्टल पर दुकान का नाम, पता और संपर्क विवरण जोड़ें',
        },
      },
      {
        id: 's3-c3',
        label: {
          en: 'Check packaging and return policies before going live',
          hi: 'शुरू करने से पहले पैकेजिंग और रिटर्न नीतियां समझें',
        },
      },
    ],
    quiz: [
      {
        id: 's3-q1',
        question: {
          en: 'Which platform gives a local business full ownership of its brand and customer data?',
          hi: 'कौन सा प्लेटफ़ॉर्म स्थानीय व्यवसाय को अपने ब्रांड और ग्राहक डेटा पर पूरा नियंत्रण देता है?',
        },
        options: [
          { en: 'Own website or direct portal', hi: 'अपनी वेबसाइट या सीधा पोर्टल' },
          { en: 'Classified print ad only', hi: 'केवल अख़बार का विज्ञापन' },
          { en: 'None of them', hi: 'इनमें से कोई नहीं' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Your own website or portal lets you communicate directly with repeat customers and track insights.',
          hi: 'आपकी अपनी वेबसाइट या पोर्टल से आप सीधे ग्राहकों से जुड़ सकते हैं और बिक्री डेटा देख सकते हैं।',
        },
      },
      {
        id: 's3-q2',
        question: {
          en: 'What makes ONDC unique compared to a single closed marketplace?',
          hi: 'एकल मार्केटप्लेस की तुलना में ONDC को क्या अलग बनाता है?',
        },
        options: [
          { en: 'It only sells laptops', hi: 'यह केवल लैपटॉप बेचता है' },
          { en: 'It is an open network connecting sellers to multiple buyer apps', hi: 'यह एक ओपन नेटवर्क है जो विक्रेताओं को कई खरीदार ऐप से जोड़ता है' },
          { en: 'It blocks local shops', hi: 'यह स्थानीय दुकानों को रोकता है' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'ONDC reduces lock-in by letting sellers reach buyers across participating apps.',
          hi: 'ONDC किसी एक कंपनी पर निर्भरता घटाता है और स्थानीय दुकानों को कई ऐप तक पहुंचाता है।',
        },
      },
    ],
  },
  {
    stepNumber: 4,
    title: {
      en: 'Take Payments',
      hi: 'भुगतान स्वीकार करें',
    },
    shortSubtitle: {
      en: 'UPI QR codes & safe online payment basics',
      hi: 'UPI QR कोड और सुरक्षित ऑनलाइन भुगतान की मूल बातें',
    },
    summary: {
      en: 'Fast, familiar digital payments increase completed orders. Offer UPI QR codes and trusted checkout options while staying alert against payment scams.',
      hi: 'तेज़ और विश्वसनीय डिजिटल भुगतान से ऑर्डर बढ़ते हैं। सुरक्षित तरीके से UPI QR कोड और ऑनलाइन भुगतान स्वीकार करें और ठगी से सतर्क रहें।',
    },
    sections: [
      {
        heading: {
          en: 'Using UPI QR Codes in Your Shop',
          hi: 'अपनी दुकान में UPI QR कोड का उपयोग',
        },
        body: {
          en: 'Display a verified merchant UPI QR code connected directly to your business bank account. Customers can pay instantly using any UPI app.',
          hi: 'अपने व्यापार बैंक खाते से जुड़ा वेरिफ़ाइड मर्चेंट UPI QR कोड लगाएं। ग्राहक किसी भी UPI ऐप से तुरंत भुगतान कर सकते हैं।',
        },
        points: [
          {
            en: 'Always confirm payment inside your own merchant app or bank SMS — never trust screenshots alone.',
            hi: 'हमेशा अपने मर्चेंट ऐप या बैंक SMS में भुगतान की पुष्टि करें — केवल स्क्रीनशॉट पर भरोसा न करें।',
          },
          {
            en: 'Never enter your UPI PIN or scan an unknown QR code to "receive" money.',
            hi: 'पैसे "प्राप्त करने" के लिए कभी भी UPI PIN न डालें और न ही किसी अनजान QR को स्कैन करें।',
          },
        ],
      },
      {
        heading: {
          en: 'Online Checkout Options & Trust',
          hi: 'ऑनलाइन चेकआउट विकल्प और विश्वास',
        },
        body: {
          en: 'Combine UPI with Cash on Delivery (for trusted local pin codes) and standard debit/credit cards through RBI-authorized payment gateways.',
          hi: 'स्थानीय ग्राहकों के लिए UPI के साथ कैश ऑन डिलीवरी (COD) और अधिकृत पेमेंट गेटवे के माध्यम से कार्ड विकल्प दें।',
        },
        points: [
          {
            en: 'Send a clear order summary with item name, total in INR, and expected delivery date.',
            hi: 'उत्पाद का नाम, कुल राशि (INR) और डिलीवरी तिथि के साथ स्पष्ट ऑर्डर रसीद भेजें।',
          },
          {
            en: 'Keep records of every payment reference number for easy reconciliation.',
            hi: 'हिसाब-किताब के लिए हर भुगतान की रेफ़रेंस संख्या सुरक्षित रखें।',
          },
        ],
      },
    ],
    checklist: [
      {
        id: 's4-c1',
        label: {
          en: 'Set up a merchant UPI QR linked to your business bank account',
          hi: 'अपने व्यापार खाते से जुड़ा मर्चेंट UPI QR कोड तैयार करें',
        },
      },
      {
        id: 's4-c2',
        label: {
          en: 'Enable sound alert or SMS confirmation for incoming payments',
          hi: 'भुगतान आने पर ध्वनि अलर्ट या SMS सूचना चालू करें',
        },
      },
      {
        id: 's4-c3',
        label: {
          en: 'Train shop staff never to enter a PIN to receive customer money',
          hi: 'स्टाफ को सिखाएं कि पैसे प्राप्त करने के लिए कभी भी PIN न डालें',
        },
      },
    ],
    quiz: [
      {
        id: 's4-q1',
        question: {
          en: 'To RECEIVE money via UPI, do you ever need to enter your UPI PIN?',
          hi: 'UPI के माध्यम से पैसे प्राप्त करने के लिए क्या आपको अपना UPI PIN डालना पड़ता है?',
        },
        options: [
          { en: 'Yes, every time', hi: 'हाँ, हर बार' },
          { en: 'No — PIN is only for sending money', hi: 'नहीं — PIN केवल पैसे भेजने के लिए होता है' },
          { en: 'Only for amounts over ₹500', hi: 'केवल ₹500 से अधिक राशि के लिए' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Never enter your UPI PIN to receive funds. Anyone asking you to do so is attempting fraud.',
          hi: 'पैसे प्राप्त करने के लिए कभी PIN न डालें। ऐसा करने के लिए कहना धोखाधड़ी है।',
        },
      },
      {
        id: 's4-q2',
        question: {
          en: 'How should a shop owner confirm that a customer UPI payment succeeded?',
          hi: 'दुकानदार को ग्राहक के UPI भुगतान की पुष्टि कैसे करनी चाहिए?',
        },
        options: [
          { en: 'Check own merchant app or bank SMS', hi: 'अपने मर्चेंट ऐप या बैंक SMS में जांचें' },
          { en: 'Look quickly at the customer screen', hi: 'केवल ग्राहक की स्क्रीन देखकर' },
          { en: 'Guess based on the bill', hi: 'बिल के आधार पर अनुमान लगाएं' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Always verify the credit inside your own bank/merchant application before handing over goods.',
          hi: 'सामान देने से पहले हमेशा अपने बैंक या मर्चेंट ऐप में पैसे आने की पुष्टि करें।',
        },
      },
    ],
  },
  {
    stepNumber: 5,
    title: {
      en: 'Promote & Track',
      hi: 'प्रचार करें और ट्रैक करें',
    },
    shortSubtitle: {
      en: 'Social media marketing, offers & sales analytics',
      hi: 'सोशल मीडिया मार्केटिंग, ऑफ़र और बिक्री एनालिटिक्स',
    },
    summary: {
      en: 'Digital growth comes from showing up consistently and reading your numbers. Promote new arrivals locally and track which products earn the most.',
      hi: 'डिजिटल विकास नियमित प्रचार और डेटा की समझ से होता है। स्थानीय ग्राहकों तक ऑफ़र पहुंचाएं और ट्रैक करें कि कौन से उत्पाद सबसे ज्यादा बिक रहे हैं।',
    },
    sections: [
      {
        heading: {
          en: 'Simple Social Media Marketing & Local Offers',
          hi: 'सरल सोशल मीडिया मार्केटिंग और स्थानीय ऑफ़र',
        },
        body: {
          en: 'Share authentic photos and short videos of fresh stock, weaving stories, or customer testimonials on WhatsApp Business and Instagram.',
          hi: 'व्हाट्सएप बिजनेस और इंस्टाग्राम पर नए स्टॉक, उत्पाद बनाने की प्रक्रिया और ग्राहकों की समीक्षाओं की फ़ोटो व छोटे वीडियो साझा करें।',
        },
        points: [
          {
            en: 'Offer festive combo bundles instead of heavy discounts that hurt margins.',
            hi: 'बड़े डिस्काउंट के बजाय त्योहारों पर कॉम्बो ऑफ़र दें ताकि मुनाफा बना रहे।',
          },
          {
            en: 'Add your local portal link to your Google Business Profile and WhatsApp greeting.',
            hi: 'अपने गूगल बिजनेस प्रोफ़ाइल और व्हाट्सएप संदेश में अपने ऑनलाइन पोर्टल का लिंक जोड़ें।',
          },
        ],
      },
      {
        heading: {
          en: 'Reading Sales Analytics Weekly',
          hi: 'हर सप्ताह बिक्री एनालिटिक्स देखें',
        },
        body: {
          en: 'Check four simple numbers every week inside Localbizportal: total revenue, total orders, product views, and your top-selling category.',
          hi: 'Localbizportal में हर हफ्ते चार मुख्य आंकड़े देखें: कुल राजस्व, कुल ऑर्डर, उत्पाद व्यू और सबसे अधिक बिकने वाली श्रेणी।',
        },
        points: [
          {
            en: 'Restock products that show high views and steady sales.',
            hi: 'जिन उत्पादों को अधिक व्यू और लगातार बिक्री मिलती है, उनका स्टॉक समय पर भरें।',
          },
          {
            en: 'Improve photos or pricing on products with high views but low orders.',
            hi: 'जिन उत्पादों को अधिक व्यू मिलते हैं लेकिन कम ऑर्डर आते हैं, उनकी फ़ोटो या कीमत सुधारें।',
          },
        ],
      },
    ],
    checklist: [
      {
        id: 's5-c1',
        label: {
          en: 'Set up a WhatsApp Business catalogue and greeting message',
          hi: 'व्हाट्सएप बिजनेस कैटलॉग और स्वागत संदेश सेट करें',
        },
      },
      {
        id: 's5-c2',
        label: {
          en: 'Create one simple festive combo offer for local buyers',
          hi: 'स्थानीय ग्राहकों के लिए एक सरल त्योहारी कॉम्बो ऑफ़र बनाएं',
        },
      },
      {
        id: 's5-c3',
        label: {
          en: 'Review your Analytics dashboard weekly to identify top products',
          hi: 'शीर्ष उत्पादों की पहचान करने के लिए साप्ताहिक एनालिटिक्स डैशबोर्ड देखें',
        },
      },
    ],
    quiz: [
      {
        id: 's5-q1',
        question: {
          en: 'If a product gets many views but very few orders, what should you review first?',
          hi: 'यदि किसी उत्पाद को बहुत अधिक व्यू मिलते हैं लेकिन ऑर्डर बहुत कम आते हैं, तो पहले क्या जांचना चाहिए?',
        },
        options: [
          { en: 'Price, description clarity, and product photos', hi: 'कीमत, विवरण की स्पष्टता और उत्पाद फ़ोटो' },
          { en: 'Delete your whole shop immediately', hi: 'पूरी दुकान तुरंत बंद कर दें' },
          { en: 'Stop answering customers', hi: 'ग्राहकों को जवाब देना बंद करें' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'High views indicate interest; clearer pricing, reviews, or images convert interest into orders.',
          hi: 'अधिक व्यू का मतलब है कि ग्राहक रुचि रखते हैं; बेहतर कीमत और विवरण उसे बिक्री में बदलते हैं।',
        },
      },
      {
        id: 's5-q2',
        question: {
          en: 'Which promotion strategy usually protects small business profit margins better?',
          hi: 'कौन सी प्रचार रणनीति छोटे व्यवसायों के मुनाफे को बेहतर सुरक्षित रखती है?',
        },
        options: [
          { en: '80% flat loss-making discounts', hi: '80% का नुकसान वाला फ्लैट डिस्काउंट' },
          { en: 'Curated product combo bundles', hi: 'उत्पादों के कॉम्बो बंडल ऑफ़र' },
          { en: 'Hiding prices from customers', hi: 'ग्राहकों से कीमत छिपाना' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Bundles increase average order value while keeping margins sustainable.',
          hi: 'कॉम्बो बंडल मुनाफे को बनाए रखते हुए औसत ऑर्डर मूल्य बढ़ाते हैं।',
        },
      },
    ],
  },
];
