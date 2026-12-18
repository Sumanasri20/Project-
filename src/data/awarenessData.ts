import { CampaignItem, LocalizedString, MythFactItem, QuizQuestion, StoryItem } from '../types';

export const STARTER_MYTHS_FACTS: MythFactItem[] = [
  {
    id: 'mf-dowry-1',
    category: 'anti-dowry',
    myth: {
      en: 'Dowry is just a voluntary traditional gift that ensures a daughter’s security after marriage.',
      te: 'వరకట్నం అనేది పెళ్లి తర్వాత కుమార్తె భద్రత కోసం ఇచ్చే సంప్రదాయ బహుమతి మాత్రమే.',
      hi: 'दहेज केवल एक स्वैच्छिक पारंपरिक उपहार है जो शादी के बाद बेटी की सुरक्षा सुनिश्चित करता है।',
    },
    fact: {
      en: 'Giving, taking, or demanding dowry is a criminal offense under the Dowry Prohibition Act, 1961. True security comes from equal education, property rights under the Hindu Succession (Amendment) Act, and financial independence—not coerced wealth transfers that trap families in debt.',
      te: 'వరకట్నం ఇవ్వడం, తీసుకోవడం లేదా డిమాండ్ చేయడం 1961 వరకట్న నిషేధ చట్టం ప్రకారం నేరం. నిజమైన భద్రత ఉన్నత విద్య, సమాన ఆస్తి హక్కులు మరియు ఆర్థిక స్వాతంత్ర్యం ద్వారా వస్తుంది—కుటుంబాలను అప్పుల్లోకి నెట్టే కట్నం ద్వారా కాదు.',
      hi: 'दहेज लेना, देना या मांगना दहेज निषेध अधिनियम, 1961 के तहत दंडनीय अपराध है। सच्ची सुरक्षा समान शिक्षा, कानूनी संपत्ति अधिकार और आर्थिक आत्मनिर्भरता से मिलती है—कर्ज में डुबोने वाले जबरन लेन-देन से नहीं।',
    },
    evidenceSource: 'Dowry Prohibition Act, 1961 & Section 85/80 BNS',
  },
  {
    id: 'mf-dowry-2',
    category: 'anti-dowry',
    myth: {
      en: 'Saying "we didn’t ask for anything, just do whatever makes you happy" means there is no dowry.',
      te: '"మేము ఏమీ అడగలేదు, మీ ఇష్టం వచ్చినంత పెట్టండి" అంటే అది వరకట్నం కాదు.',
      hi: '"हमने कुछ नहीं मांगा, अपनी खुशी से जो देना चाहें दे दें" कहने का अर्थ है कि दहेज नहीं लिया गया।',
    },
    fact: {
      en: 'Implicit expectation, comparison with neighbors, or insisting on lavish wedding expenses still creates coercive financial pressure on the bride’s family. A genuinely dowry-free marriage explicitly declines gifts, cash, and extravagant demands in writing and action.',
      te: 'పరోక్ష అంచనాలు, ఇతరులతో పోల్చడం లేదా ఖరీదైన వివాహ ఖర్చులు కోరడం కూడా వధువు కుటుంబంపై ఆర్థిక ఒత్తిడే. నిజమైన కట్నం లేని వివాహం మాటల్లోనూ, చేతల్లోనూ ఎలాంటి బహుమతులనూ ఆశించదు.',
      hi: 'अप्रत्यक्ष अपेक्षा, दिखावे की तुलना या भव्य शादी का दबाव भी वधू के परिवार पर आर्थिक शोषण है। वास्तव में दहेज-मुक्त विवाह वह है जहाँ नकद, उपहार और फिजूलखर्ची से स्पष्ट रूप से इनकार किया जाए।',
    },
    evidenceSource: 'National Commission for Women Guidelines',
  },
  {
    id: 'mf-super-1',
    category: 'superstition',
    myth: {
      en: 'Eating or stepping outside during a solar or lunar eclipse poisons food and brings bad luck.',
      te: 'సూర్యగ్రహణం లేదా చంద్రగ్రహణం సమయంలో ఆహారం తింటే విషపూరితమవుతుంది మరియు అశుభం కలుగుతుంది.',
      hi: 'सूर्य या चंद्र ग्रहण के दौरान भोजन करने या बाहर निकलने से खाना दूषित होता है और अशुभ होता है।',
    },
    fact: {
      en: 'An eclipse is a predictable celestial alignment of the Sun, Earth, and Moon. It emits no harmful rays that contaminate food or water. Only looking directly at a partial solar eclipse without certified solar filters harms the eyes.',
      te: 'గ్రహణం అనేది సూర్యుడు, భూమి, చంద్రుడు ఒకే సరళరేఖలోకి వచ్చే ఖగోళ ప్రక్రియ. అది ఆహారాన్ని లేదా నీటిని కలుషితం చేయదు. పాక్షిక సూర్యగ్రహణాన్ని రక్షణ కళ్ళద్దాలు లేకుండా నేరుగా చూడటం మాత్రమే కళ్ళకు హానికరం.',
      hi: 'ग्रहण सूर्य, पृथ्वी और चंद्रमा की एक नियमित खगोलीय स्थिति है। इससे भोजन या पानी को दूषित करने वाली कोई किरणें नहीं निकलतीं। केवल बिना सुरक्षा चश्मे के आंशिक सूर्य ग्रहण को सीधे देखना आँखों के लिए हानिकारक है।',
    },
    evidenceSource: 'Indian Institute of Astrophysics & NASA Science',
  },
  {
    id: 'mf-super-2',
    category: 'superstition',
    myth: {
      en: 'A black cat crossing your path, sneezing before leaving, or a widow attending ceremonies brings misfortune.',
      te: 'పిల్లి ఎదురు రావడం, బయటకు వెళ్ళేటప్పుడు తుమ్మడం లేదా వితంతువులు శుభకార్యాలకు రావడం అపశకునం.',
      hi: 'काली बिल्ली का रास्ता काटना, निकलते समय छींक आना या विधवा महिलाओं का शुभ कार्यों में शामिल होना अशुभ है।',
    },
    fact: {
      en: 'Animals crossing roads are simply moving in their environment, sneezing is a respiratory reflex, and excluding widowed women is an unjust social stigma—not a cosmic omen. Human empathy and safety depend on awareness, not fear of coincidences.',
      te: 'జంతువులు రోడ్డు దాటడం సహజం, తుమ్ము అనేది శ్వాసకోశ ప్రతిచర్య మాత్రమే, మరియు వితంతువులను దూరం పెట్టడం అన్యాయమైన సామాజిక వివక్ష మాత్రమే. ప్రమాదాలు యాదృచ్ఛికాలు మరియు అజాగ్రత్త వల్ల కలుగుతాయి, శకునాల వల్ల కాదు.',
      hi: 'जानवरों का सड़क पार करना सामान्य गतिविधि है, छींक एक प्राकृतिक शारीरिक प्रक्रिया है और विधवा महिलाओं को अलग रखना सामाजिक अन्याय है—कोई अपशकुन नहीं। जीवन की सुरक्षा सावधानी से होती है, संयोगों से डरने से नहीं।',
    },
    evidenceSource: 'Constitution of India Article 51A(h) & Maharashtra Anti-Superstition Act',
  },
  {
    id: 'mf-health-1',
    category: 'health',
    myth: {
      en: 'Menstruating women are impure and should be isolated from kitchens, temples, or school.',
      te: 'రుతుస్రావం సమయంలో మహిళలు అపవిత్రులు, వారిని వంటగది లేదా చదువు నుండి దూరంగా ఉంచాలి.',
      hi: 'माहवारी के दौरान महिलाएँ अशुद्ध होती हैं और उन्हें रसोई, पूजा या स्कूल से दूर रखा जाना चाहिए।',
    },
    fact: {
      en: 'Menstruation is a healthy biological cycle essential to human life—never impurity. Isolation harms girls’ education and mental health. Clean water, sanitary products, pain care, and dignity are basic human rights.',
      te: 'రుతుస్రావం అనేది మానవ జీవనానికి అవసరమైన సహజ జీవక్రియ—అది ఎన్నటికీ అపవిత్రం కాదు. దీని పేరుతో వేరు చేయడం బాలికల చదువుకు మరియు ఆరోగ్యానికి హానికరం. పరిశుభ్రత, విశ్రాంతి మరియు గౌరవం ప్రాథమిక హక్కులు.',
      hi: 'माहवारी एक स्वस्थ और प्राकृतिक जैविक प्रक्रिया है, जो मानव जीवन का आधार है—यह अपवित्रता नहीं है। अलगाव से बालिकाओं की शिक्षा और आत्मसम्मान को नुकसान होता है। स्वच्छता और सम्मान बुनियादी मानवाधिकार हैं।',
    },
    evidenceSource: 'WHO Menstrual Health Guidance & UNICEF India',
  },
  {
    id: 'mf-eq-1',
    category: 'equality',
    myth: {
      en: 'A person’s worth, intelligence, or leadership potential is determined by their birth caste or gender.',
      te: 'ఒక వ్యక్తి సామర్థ్యం, మేధస్సు లేదా నాయకత్వ అర్హత పుట్టుక, కులం లేదా లింగం ద్వారా నిర్ణయించబడతాయి.',
      hi: 'किसी व्यक्ति की योग्यता, बुद्धि और नेतृत्व क्षमता उसके जन्म, जाति या लिंग से तय होती है।',
    },
    fact: {
      en: 'Modern genetics and human history confirm there is zero biological link between caste or gender and intellectual capacity. Differences in outcomes stem from unequal access to nutrition, education, safety, and opportunity—which equitable policies directly repair.',
      te: 'కులానికి లేదా లింగానికి మేధస్సుతో ఎలాంటి జీవశాస్త్ర సంబంధం లేదని ఆధునిక విజ్ఞానం నిరూపించింది. ఫలితాల్లో కనిపించే తేడాలు కేవలం విద్య, పోషకాహారం మరియు అవకాశాల అసమానత వల్లే వస్తాయి.',
      hi: 'आधुनिक विज्ञान और मानव इतिहास स्पष्ट करते हैं कि जाति या लिंग का बुद्धि से कोई जैविक संबंध नहीं है। अवसरों में अंतर शिक्षा, पोषण और संसाधनों की असमान पहुंच के कारण होता है, जिसे समान नीतियां दूर करती हैं।',
    },
    evidenceSource: 'Constitution of India Articles 14, 15, 17 & UNESCO Human Genetics Statement',
  },
  {
    id: 'mf-eq-2',
    category: 'equality',
    myth: {
      en: 'Equal pay for equal work is optional when men are viewed as primary household breadwinners.',
      te: 'పురుషులు కుటుంబానికి ప్రధాన ఆధారం కాబట్టి మహిళలకు సమాన వేతనం ఇవ్వడం తప్పనిసరి కాదు.',
      hi: 'जब पुरुषों को परिवार का मुख्य कमाने वाला माना जाता है, तो समान काम के लिए समान वेतन वैकल्पिक है।',
    },
    fact: {
      en: 'Under India’s Equal Remuneration Act and Code on Wages, paying different wages for the same work based on gender is illegal. Millions of women are primary earners and unpaid caregivers whose economic contribution sustains society.',
      te: 'సమాన వేతన చట్టం మరియు వేతన కోడ్ ప్రకారం ఒకే పనికి లింగం ఆధారంగా తక్కువ వేతనం ఇవ్వడం చట్టవిరుద్ధం. లక్షలాది మహిళలు కుటుంబ ఆర్థిక వ్యవస్థకు ప్రధాన ఆధారంగా నిలుస్తున్నారు.',
      hi: 'समान पारिश्रमिक अधिनियम और वेतन संहिता के तहत लिंग के आधार पर एक ही काम के लिए कम वेतन देना अवैध है। करोड़ों महिलाएँ अपने परिवारों की मुख्य आर्थिक आधार हैं।',
    },
    evidenceSource: 'Code on Wages, 2019 & ILO Equal Remuneration Convention',
  },
  {
    id: 'mf-super-3',
    category: 'superstition',
    myth: {
      en: 'Faith healers or charms can cure snakebites, mental illness, or chronic disease faster than doctors.',
      te: 'పాముకాటు, మానసిక సమస్యలు లేదా దీర్ఘకాలిక వ్యాధులను వైద్యుల కంటే మంత్రాలు, తాయెత్తులు వేగంగా నయం చేస్తాయి.',
      hi: 'झाड़-फूंक या ताबीज सांप के काटने, मानसिक बीमारी या गंभीर रोग को डॉक्टरों से जल्दी ठीक कर सकते हैं।',
    },
    fact: {
      en: 'Delaying antivenom for snakebites or clinical care for mental health costs thousands of preventable lives each year. Medical science treats venom with antivenom and mental health with evidence-based therapy and medicine.',
      te: 'పాముకాటుకు యాంటీ-వెనమ్ లేదా మానసిక ఆరోగ్యానికి వైద్య చికిత్స ఆలస్యం చేయడం వల్ల ఏటా వేలాది ప్రాణాలు పోతున్నాయి. ప్రాణాలను కాపాడేది ఆధునిక వైద్య విజ్ఞానమే తప్ప మంత్రాలు కావు.',
      hi: 'सांप के काटने पर एंटी-वेनम या मानसिक स्वास्थ्य में चिकित्सा उपचार में देरी हर साल हजारों जानें ले लेती है। आधुनिक चिकित्सा विज्ञान ही सुरक्षित और प्रभावी उपचार प्रदान करता है।',
    },
    evidenceSource: 'WHO Snakebite Envenoming Report & Mental Healthcare Act, 2017',
  },
];

export interface PillarDossier {
  id: 'equality' | 'anti-dowry' | 'superstition';
  headline: LocalizedString;
  lead: LocalizedString;
  rights: LocalizedString[];
  actions: LocalizedString[];
  pullQuote: LocalizedString;
}

export const PILLAR_DOSSIERS: Record<'equality' | 'anti-dowry' | 'superstition', PillarDossier> = {
  equality: {
    id: 'equality',
    headline: {
      en: 'Dignity is not earned by birth—it is inherent to every human being.',
      te: 'గౌరవం పుట్టుకతో వచ్చేది కాదు—ప్రతి మనిషికీ అది సహజ హక్కు.',
      hi: 'गरिमा जन्म से तय नहीं होती—यह हर इंसान का जन्मसिद्ध अधिकार है।',
    },
    lead: {
      en: 'Equality means dismantling silent hierarchies in homes, classrooms, and workplaces. When we challenge caste discrimination, gender stereotyping, and unequal pay, society grows safer and fairer for everyone.',
      te: 'సమానత్వం అంటే ఇళ్ళలో, పాఠశాలల్లో మరియు పని ప్రదేశాల్లో ఉండే అసమానతలను తొలగించడం. కుల వివక్షను, లింగ అసమానతను ప్రశ్నించినప్పుడే అందరికీ సురక్షితమైన సమాజం ఏర్పడుతుంది.',
      hi: 'समानता का अर्थ घरों, स्कूलों और कार्यस्थलों में मौजूद अदृश्य भेदभाव को समाप्त करना है। जब हम जातिगत भेदभाव और लैंगिक रूढ़ियों पर सवाल उठाते हैं, तभी समाज सभी के लिए न्यायपूर्ण बनता है।',
    },
    rights: [
      {
        en: 'Article 14: Equality before the law and equal protection of the laws for every person.',
        te: 'ఆర్టికల్ 14: ప్రతి వ్యక్తికీ చట్టం ముందు సమానత్వం మరియు సమాన రక్షణ.',
        hi: 'अनुच्छेद 14: प्रत्येक व्यक्ति को कानून के समक्ष समानता और समान सुरक्षा।',
      },
      {
        en: 'Article 15: Prohibition of discrimination on grounds of religion, race, caste, sex, or place of birth.',
        te: 'ఆర్టికల్ 15: మతం, జాతి, కులం, లింగం లేదా జన్మస్థలం ఆధారంగా వివక్ష నిషేధం.',
        hi: 'अनुच्छेद 15: धर्म, मूलवंश, जाति, लिंग या जन्मस्थान के आधार पर भेदभाव का निषेध।',
      },
      {
        en: 'Article 17: Untouchability is abolished and its practice in any form is a punishable offense.',
        te: 'ఆర్టికల్ 17: అంటరానితనం పూర్తిగా రద్దు చేయబడింది; ఏ రూపంలోనైనా పాటించడం శిక్షార్హమైన నేరం.',
        hi: 'अनुच्छेद 17: अस्पृश्यता का उन्मूलन और इसका किसी भी रूप में आचरण दंडनीय अपराध है।',
      },
    ],
    actions: [
      {
        en: 'Share household labor, caregiving, and financial decisions equally regardless of gender.',
        te: 'లింగభేదం లేకుండా ఇంటి పనులు, బాధ్యతలు మరియు ఆర్థిక నిర్ణయాలను సమానంగా పంచుకోండి.',
        hi: 'घर के काम, देखभाल और आर्थिक निर्णय लिंग भेद के बिना समान रूप से साझा करें।',
      },
      {
        en: 'Speak up respectfully when casteist or sexist remarks occur in family or peer circles.',
        te: 'కుటుంబం లేదా స్నేహితుల మధ్య కుల, లింగ వివక్షాపూరిత మాటలు వచ్చినప్పుడు గౌరవంగా ఖండించండి.',
        hi: 'परिवार या मित्रों के बीच जातिगत या लैंगिक टिप्पणी होने पर सम्मानपूर्वक विरोध दर्ज करें।',
      },
      {
        en: 'Advocate equal pay, safe transport, and leadership representation in your workplace or campus.',
        te: 'మీ పని ప్రదేశంలో లేదా కళాశాలలో సమాన వేతనం, భద్రత మరియు సమాన అవకాశాల కోసం నిలబడండి.',
        hi: 'अपने कार्यस्थल या कॉलेज में समान वेतन, सुरक्षा और समान अवसरों की वकालत करें।',
      },
    ],
    pullQuote: {
      en: 'Equality begins the moment we refuse to measure a neighbor by surname, gender, or wealth.',
      te: 'మన పక్కవారిని ఇంటిపేరు, లింగం లేదా సంపదతో కొలవడం ఆపేసిన క్షణంలోనే సమానత్వం మొదలవుతుంది.',
      hi: 'समानता उसी क्षण शुरू होती है जब हम किसी इंसान को उसके उपनाम, लिंग या धन से आंकना बंद कर देते हैं।',
    },
  },
  'anti-dowry': {
    id: 'anti-dowry',
    headline: {
      en: 'Marriage is a partnership of equals, never a financial transaction.',
      te: 'వివాహం సమాన గౌరవంతో కూడిన బంధం—అది ఆర్థిక లావాదేవీ కాదు.',
      hi: 'विवाह समानता की साझेदारी है, कोई आर्थिक सौदा नहीं।',
    },
    lead: {
      en: 'Dowry fuels lifelong debt, domestic violence, and the tragic devaluation of daughters. Refusing dowry—both giving and taking—protects human dignity and breaks cycles of generational coercion.',
      te: 'వరకట్నం కుటుంబాలను అప్పుల్లోకి నెడుతుంది, గృహ హింసకు కారణమవుతుంది మరియు ఆడపిల్లల పట్ల వివక్షను పెంచుతుంది. కట్నం ఇవ్వకుండా, తీసుకోకుండా ఉండటమే నిజమైన గౌరవం.',
      hi: 'दहेज आजीवन कर्ज, घरेलू हिंसा और बेटियों के अवमूल्यन को बढ़ावा देता है। दहेज न लेने और न देने का संकल्प मानवीय गरिमा की रक्षा करता है।',
    },
    rights: [
      {
        en: 'Dowry Prohibition Act, 1961: Both demanding and giving dowry carry imprisonment up to 5 years and fines.',
        te: 'వరకట్న నిషేధ చట్టం, 1961: కట్నం డిమాండ్ చేయడం లేదా ఇవ్వడం 5 సంవత్సరాల వరకు జైలు శిక్ష మరియు జరిమానాకు దారితీస్తుంది.',
        hi: 'दहेज निषेध अधिनियम, 1961: दहेज मांगने या देने पर 5 वर्ष तक की कैद और जुर्माने का प्रावधान है।',
      },
      {
        en: 'Stridhan Protection: Gifts voluntarily given to a bride belong legally and exclusively to her.',
        te: 'స్త్రీధన రక్షణ: వధువుకు స్వచ్ఛందంగా ఇచ్చిన ఆస్తి లేదా ఆభరణాలపై చట్టపరంగా ఆమెకే పూర్తి హక్కు ఉంటుంది.',
        hi: 'स्त्रीधन सुरक्षा: वधू को स्वेच्छा से दिए गए आभूषण और संपत्ति कानूनी रूप से केवल उसी की होती है।',
      },
      {
        en: 'Protection of Women from Domestic Violence Act, 2005: Covers economic, verbal, emotional, and physical abuse.',
        te: 'గృహ హింస నుండి మహిళల రక్షణ చట్టం, 2005: ఆర్థిక, మానసిక మరియు శారీరక వేధింపుల నుండి తక్షణ రక్షణ కల్పిస్తుంది.',
        hi: 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005: आर्थिक, मानसिक और शारीरिक उत्पीड़न से सुरक्षा देता है।',
      },
    ],
    actions: [
      {
        en: 'Declare publicly before marriage talks begin that your family neither gives nor accepts dowry.',
        te: 'పెళ్లి చూపుల దశలోనే మా కుటుంబం కట్నం ఇవ్వదు, తీసుకోదు అని స్పష్టంగా ప్రకటించండి.',
        hi: 'विवाह की बातचीत शुरू होने से पहले ही स्पष्ट घोषित करें कि आपका परिवार न दहेज लेगा न देगा।',
      },
      {
        en: 'Invest family savings in daughters’ higher education, skills, and independent bank accounts.',
        te: 'కుటుంబ పొదుపును కుమార్తెల ఉన్నత విద్య, నైపుణ్యాభివృద్ధి మరియు ఆర్థిక స్వావలంబన కోసం వినియోగించండి.',
        hi: 'परिवार की बचत बेटियों की उच्च शिक्षा, कौशल और स्वतंत्र बैंक खातों में निवेश करें।',
      },
      {
        en: 'Stand beside friends or relatives facing harassment by connecting them with 181 or free NALSA legal aid (15100).',
        te: 'వరకట్న వేధింపులు ఎదుర్కొంటున్న వారికి 181 మహిళా హెల్ప్‌లైన్ లేదా 15100 ఉచిత న్యాయ సహాయాన్ని అందించండి.',
        hi: 'दहेज प्रताड़ना झेल रहे परिचितों को 181 हेल्पलाइन या 15100 निःशुल्क कानूनी सहायता से जोड़ें।',
      },
    ],
    pullQuote: {
      en: 'Any relationship that demands a price tag on a bride or groom cannot begin with respect.',
      te: 'వధువు లేదా వరుడి విలువను డబ్బుతో కొలిచే ఏ వివాహమూ గౌరవంతో ప్రారంభం కాదు.',
      hi: 'जिस रिश्ते की शुरुआत कीमत लगाने से हो, उसमें कभी सच्चा सम्मान नहीं हो सकता।',
    },
  },
  superstition: {
    id: 'superstition',
    headline: {
      en: 'Questioning fear is the beginning of wisdom and compassion.',
      te: 'భయాన్ని ప్రశ్నించడమే వివేకానికి మరియు కరుణకు ప్రారంభం.',
      hi: 'भय पर सवाल उठाना ही विवेक और करुणा की शुरुआत है।',
    },
    lead: {
      en: 'Superstitions thrive on fear and misinformation—often harming vulnerable people, delaying medical care, or justifying social exclusion. Scientific temper honors culture while rejecting harmful myths.',
      te: 'మూఢనమ్మకాలు భయం మరియు అజ్ఞానంపై ఆధారపడి ఉంటాయి—ఇవి బలహీనులను బాధిస్తాయి, సరైన వైద్యాన్ని ఆలస్యం చేస్తాయి. శాస్త్రీయ దృక్పథం మంచి సంస్కృతిని గౌరవిస్తూనే హానికర నమ్మకాలను తిరస్కరిస్తుంది.',
      hi: 'अंधविश्वास भय और भ्रामक जानकारी से पनपते हैं—जो अक्सर कमजोर लोगों को नुकसान पहुंचाते हैं और सही इलाज में देरी करते हैं। वैज्ञानिक दृष्टिकोण संस्कृति का सम्मान करते हुए हानिकारक मिथकों को अस्वीकार करता है।',
    },
    rights: [
      {
        en: 'Article 51A(h) of the Constitution: Every citizen’s duty to develop scientific temper, humanism, and the spirit of inquiry and reform.',
        te: 'రాజ్యాంగ ఆర్టికల్ 51A(h): శాస్త్రీయ దృక్పథం, మానవత్వం మరియు సంస్కరణ స్ఫూర్తిని పెంపొందించడం ప్రతి పౌరుడి విధి.',
        hi: 'संविधान का अनुच्छेद 51A(h): वैज्ञानिक दृष्टिकोण, मानववाद और सुधार की भावना का विकास हर नागरिक का कर्तव्य है।',
      },
      {
        en: 'Drugs and Magic Remedies Act, 1954: Prohibits false claims of miraculous cures that endanger public health.',
        te: 'డ్రగ్స్ అండ్ మ్యాజిక్ రెమెడీస్ యాక్ట్, 1954: అద్భుత చికిత్సల పేరుతో ప్రజల ఆరోగ్యాన్ని మోసం చేయడం చట్టరీత్యా నేరం.',
        hi: 'औषधि और चमत्कारिक उपचार अधिनियम, 1954: चमत्कारी इलाज के झूठे दावों पर कानूनी प्रतिबंध है।',
      },
      {
        en: 'State Anti-Superstition & Anti-Witch Hunting Laws: Criminalize black-magic exploitation, branding, and ostracization.',
        te: 'రాష్ట్ర మూఢనమ్మకాల వ్యతిరేక చట్టాలు: చేతబడి ఆరోపణలు, బహిష్కరణ మరియు దోపిడీని కఠినంగా శిక్షిస్తాయి.',
        hi: 'राज्य अंधविश्वास और डायन-प्रथा विरोधी कानून: काला जादू के नाम पर शोषण और सामाजिक बहिष्कार को अपराध मानते हैं।',
      },
    ],
    actions: [
      {
        en: 'Ask for reproducible evidence before believing viral health claims, omens, or fear-inducing rumors.',
        te: 'వైరల్ ఆరోగ్య సలహాలు, శకునాలు లేదా భయపెట్టే వదంతులను నమ్మే ముందు శాస్త్రీయ ఆధారాన్ని అడగండి.',
        hi: 'वायरल स्वास्थ्य दावों, शकुनों या डराने वाली अफवाहों पर विश्वास करने से पहले प्रमाण मांगें।',
      },
      {
        en: 'Choose licensed doctors and evidence-based healthcare promptly for physical and mental illnesses.',
        te: 'శారీరక మరియు మానసిక అనారోగ్యాలకు వెంటనే అర్హులైన వైద్యుల సలహా తీసుకోండి.',
        hi: 'शारीरिक और मानसिक बीमारियों के लिए बिना देरी के योग्य डॉक्टरों और प्रमाणित चिकित्सा का सहारा लें।',
      },
      {
        en: 'Teach children curiosity: explain eclipses, lightning, and biology openly without fear-based taboos.',
        te: 'పిల్లలలో జిజ్ఞాసను పెంచండి: గ్రహణాలు, ప్రకృతి విషయాలను భయం లేకుండా శాస్త్రీయంగా వివరించండి.',
        hi: 'बच्चों में जिज्ञासा जगाएं: ग्रहण, प्रकृति और शरीर विज्ञान को बिना डर के स्पष्ट रूप से समझाएं।',
      },
    ],
    pullQuote: {
      en: 'Science does not take away wonder—it replaces superstition’s fear with genuine understanding.',
      te: 'విజ్ఞానం ఆశ్చర్యాన్ని తగ్గించదు—మూఢనమ్మకం కలిగించే భయాన్ని తొలగించి నిజమైన అవగాహనను ఇస్తుంది.',
      hi: 'विज्ञान जीवन के आश्चर्य को कम नहीं करता—वह अंधविश्वास के डर को सच्ची समझ में बदल देता है।',
    },
  },
};

export const STARTER_CAMPAIGNS: CampaignItem[] = [
  {
    id: 'dowry-free-dignity',
    slug: 'dowry-free-dignity',
    category: 'anti-dowry',
    title: {
      en: 'Dowry-Free Marriages, Debt-Free Futures',
      te: 'వరకట్న రహిత వివాహాలు — అప్పులు లేని భవిష్యత్తు',
      hi: 'दहेज-मुक्त विवाह, कर्ज-मुक्त भविष्य',
    },
    summary: {
      en: 'A nationwide citizen pledge to celebrate weddings built on mutual respect, shared responsibility, and zero financial coercion.',
      te: 'పరస్పర గౌరవం, సమాన బాధ్యత మరియు ఎలాంటి ఆర్థిక ఒత్తిడి లేని వివాహాలను ప్రోత్సహించే సామాజిక ప్రతిజ్ఞ.',
      hi: 'आपसी सम्मान, साझा जिम्मेदारी और शून्य आर्थिक दबाव पर आधारित विवाहों को बढ़ावा देने का नागरिक संकल्प।',
    },
    pledgeStatement: {
      en: 'I pledge never to give, demand, or silently accept dowry in my family, and to support every daughter’s equal right to education and independence.',
      te: 'నా కుటుంబంలో వరకట్నం ఇవ్వను, తీసుకోను మరియు సమర్థించను అని ప్రతిజ్ఞ చేస్తున్నాను. ప్రతి కుమార్తె విద్య, స్వాతంత్ర్యానికి అండగా ఉంటాను.',
      hi: 'मैं संकल्प लेता/लेती हूँ कि अपने परिवार में न दहेज दूँगा/दूँगी, न लूँगा/लूँगी, और हर बेटी की शिक्षा व आत्मनिर्भरता का समर्थन करूँगा/करूँगी।',
    },
    goalPledges: 5000,
    pledgeCount: 1842,
    active: true,
    imageUrl: '/src/assets/images/campaign_anti_dowry_1797557500292.jpg',
    isFirestoreBacked: false,
  },
  {
    id: 'scientific-temper-youth',
    slug: 'scientific-temper-youth',
    category: 'superstition',
    title: {
      en: 'Reason Over Fear: Scientific Temper Initiative',
      te: 'భయంపై విజయం: శాస్త్రీయ దృక్పథ ఉద్యమం',
      hi: 'भय पर तर्क की जीत: वैज्ञानिक दृष्टिकोण अभियान',
    },
    summary: {
      en: 'Empowering classrooms, youth clubs, and families to question harmful superstitions and promote evidence-based health and curiosity.',
      te: 'పాఠశాలలు, యువత మరియు కుటుంబాలలో హానికర మూఢనమ్మకాలను ప్రశ్నించి శాస్త్రీయ ఆలోచనను పెంపొందించే కార్యక్రమం.',
      hi: 'स्कूलों, युवाओं और परिवारों में हानिकारक अंधविश्वासों पर सवाल उठाने और प्रमाण-आधारित सोच को बढ़ावा देने की पहल।',
    },
    pledgeStatement: {
      en: 'I pledge to verify claims with reason, seek timely medical care over superstition, and protect vulnerable people from stigma.',
      te: 'వదంతులను హేతుబద్ధంగా పరిశీలిస్తానని, మూఢనమ్మకాల కంటే వైద్య శాస్త్రాన్ని నమ్ముతానని మరియు వివక్ష నుండి ఇతరులను రక్షిస్తానని ప్రతిజ్ఞ చేస్తున్నాను.',
      hi: 'मैं संकल्प लेता/लेती हूँ कि दावों को तर्क की कसौटी पर परखूँगा/परखूँगी, अंधविश्वास के बजाय समय पर चिकित्सा चुनूँगा/चुनूँगी, और किसी को कलंकित नहीं होने दूँगा/दूँगी।',
    },
    goalPledges: 4000,
    pledgeCount: 1420,
    active: true,
    imageUrl: '/src/assets/images/campaign_education_reason_1797557498486.jpg',
    isFirestoreBacked: false,
  },
  {
    id: 'one-humanity-table',
    slug: 'one-humanity-table',
    category: 'equality',
    title: {
      en: 'One Humanity Table: Zero Discrimination',
      te: 'ఒకే మానవత్వం — వివక్ష లేని సమాజం',
      hi: 'एक मानवता मंच: शून्य भेदभाव',
    },
    summary: {
      en: 'Building neighborhood solidarity across caste, gender, language, and faith through shared dialogue and equal opportunity.',
      te: 'కులం, లింగం, భాష మరియు మత భేదాలు లేకుండా ప్రతి ఒక్కరికీ సమాన గౌరవాన్ని కల్పించే సామాజిక ఐక్యత ప్రచారం.',
      hi: 'जाति, लिंग, भाषा और धर्म से ऊपर उठकर संवाद और समान अवसरों के माध्यम से सामुदायिक एकता का निर्माण।',
    },
    pledgeStatement: {
      en: 'I pledge to treat every person with equal dignity in my home, workplace, and community—never judging anyone by birth or background.',
      te: 'ఇంట్లో, పని ప్రదేశంలో మరియు సమాజంలో ప్రతి వ్యక్తిని పుట్టుక లేదా నేపథ్యం ఆధారంగా కాకుండా సమాన గౌరవంతో చూస్తానని ప్రతిజ్ఞ చేస్తున్నాను.',
      hi: 'मैं संकल्प लेता/लेती हूँ कि अपने घर, कार्यस्थल और समाज में हर व्यक्ति के साथ समान गरिमा का व्यवहार करूँगा/करूँगी।',
    },
    goalPledges: 6000,
    pledgeCount: 2315,
    active: true,
    imageUrl: '/src/assets/images/campaign_equal_humanity_1797557501945.jpg',
    isFirestoreBacked: false,
  },
];

export const CURATED_STORIES: StoryItem[] = [
  {
    id: 'curated-story-1',
    authorUid: 'curated',
    alias: 'A Teacher from Nalgonda',
    category: 'anti-dowry',
    language: 'en',
    title: 'When my brother refused dowry, both families felt relief instead of debt',
    content:
      'For months, relatives pushed us to accept gold and cash as a "customary gesture." My brother and I sat down with both sets of parents and explained that our sister-in-law’s dignity and her father’s retirement savings mattered infinitely more than social show. We held a simple morning ceremony with neighbors and teachers. That decision spared two families years of bank loans and set a precedent in our street.',
    status: 'approved',
    supportCount: 84,
  },
  {
    id: 'curated-story-2',
    authorUid: 'curated',
    alias: 'విజయవాడ నుండి ఒక తల్లి',
    category: 'superstition',
    language: 'te',
    title: 'గ్రహణం రోజు బయటకు రాకూడదన్న భయాన్ని మా పిల్లలు సైన్స్‌తో జయించారు',
    content:
      'పాక్షిక సూర్యగ్రహణం రోజు మా వీధిలో అందరూ తలుపులు వేసుకుని ఉన్నారు. కానీ మా పాప స్కూల్ టీచర్ ఇచ్చిన సోలార్ ఫిల్టర్ కళ్ళద్దాలతో మేము డాబాపైకి వెళ్ళి ఆ అద్భుతాన్ని చూశాము. ఆహారం విషపూరితం కాలేదు, ఎలాంటి అపశకునమూ జరగలేదు. ఆ రోజు మా ఇరుగుపొరుగు పిల్లలు కూడా ఆసక్తిగా వచ్చి ఖగోళ శాస్త్రాన్ని అర్థం చేసుకున్నారు.',
    status: 'approved',
    supportCount: 63,
  },
  {
    id: 'curated-story-3',
    authorUid: 'curated',
    alias: 'लखनऊ से एक छात्र',
    category: 'equality',
    language: 'hi',
    title: 'हमारी लाइब्रेरी की मेज ने गांव में पहली बार जाति की दीवार तोड़ी',
    content:
      'हमारे कस्बे में पढ़ने के लिए कोई साझा जगह नहीं थी और मोहल्ले अलग-अलग बंटे थे। हम पांच दोस्तों ने मिलकर पंचायत भवन के बाहर एक सामुदायिक रीडिंग रूम शुरू किया, जहाँ हर छात्र बिना किसी उपनाम या भेदभाव के एक साथ बैठकर परीक्षाओं की तैयारी करता है। जब लोग साथ पढ़ते और सीखते हैं, तो पूर्वाग्रह खुद कमजोर पड़ जाते हैं।',
    status: 'approved',
    supportCount: 71,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'anti-dowry',
    question: {
      en: 'Under India’s Dowry Prohibition Act, 1961, who can be held legally liable?',
      te: 'భారతదేశ వరకట్న నిషేధ చట్టం, 1961 ప్రకారం ఎవరిపై చట్టపరమైన చర్య తీసుకోవచ్చు?',
      hi: 'भारत के दहेज निषेध अधिनियम, 1961 के तहत किसे कानूनी रूप से दोषी माना जा सकता है?',
    },
    options: {
      en: [
        'Only the groom’s parents if they demand cash',
        'Anyone who gives, takes, or abets the giving or taking of dowry',
        'Only cases involving physical violence',
        'Only marriages registered after 2005',
      ],
      te: [
        'నగదు డిమాండ్ చేసిన వరుడి తల్లిదండ్రులు మాత్రమే',
        'వరకట్నం ఇచ్చినా, తీసుకున్నా లేదా అందుకు సహకరించినా ఎవరైనా',
        'శారీరక హింస జరిగిన కేసులు మాత్రమే',
        '2005 తర్వాత నమోదైన వివాహాలు మాత్రమే',
      ],
      hi: [
        'केवल नकद मांगने वाले वर के माता-पिता',
        'कोई भी जो दहेज देता है, लेता है या इसमें सहायता करता है',
        'केवल वे मामले जिनमें शारीरिक हिंसा हुई हो',
        'केवल 2005 के बाद पंजीकृत विवाह',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Section 3 of the Dowry Prohibition Act criminalizes both giving and taking dowry, and Section 4 criminalizes demanding dowry directly or indirectly.',
      te: 'వరకట్న నిషేధ చట్టం సెక్షన్ 3 ప్రకారం కట్నం ఇవ్వడం, తీసుకోవడం రెండూ నేరమే. సెక్షన్ 4 ప్రకారం ప్రత్యక్షంగా లేదా పరోక్షంగా డిమాండ్ చేయడమూ శిక్షార్హమే.',
      hi: 'दहेज निषेध अधिनियम की धारा 3 के तहत दहेज लेना और देना दोनों अपराध हैं, और धारा 4 के तहत प्रत्यक्ष या अप्रत्यक्ष मांग करना भी दंडनीय है।',
    },
  },
  {
    id: 'q2',
    category: 'superstition',
    question: {
      en: 'Which Article of the Indian Constitution explicitly encourages citizens to develop a "scientific temper"?',
      te: 'భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ పౌరులలో "శాస్త్రీయ దృక్పథం" పెంపొందించాలని చెబుతుంది?',
      hi: 'भारतीय संविधान का कौन सा अनुच्छेद नागरिकों को "वैज्ञानिक दृष्टिकोण" विकसित करने का कर्तव्य देता है?',
    },
    options: {
      en: ['Article 21A', 'Article 51A(h)', 'Article 370', 'Article 19(1)'],
      te: ['ఆర్టికల్ 21A', 'ఆర్టికల్ 51A(h)', 'ఆర్టికల్ 370', 'ఆర్టికల్ 19(1)'],
      hi: ['अनुच्छेद 21A', 'अनुच्छेद 51A(h)', 'अनुच्छेद 370', 'अनुच्छेद 19(1)'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Article 51A(h) under Fundamental Duties states it is every citizen’s duty to develop the scientific temper, humanism, and the spirit of inquiry and reform.',
      te: 'ప్రాథమిక విధులలోని ఆర్టికల్ 51A(h) ప్రకారం శాస్త్రీయ దృక్పథం, మానవత్వం మరియు సంస్కరణ స్ఫూర్తిని పెంపొందించడం ప్రతి పౌరుడి బాధ్యత.',
      hi: 'मौलिक कर्तव्यों के अंतर्गत अनुच्छेद 51A(h) में हर नागरिक का कर्तव्य बताया गया है कि वह वैज्ञानिक दृष्टिकोण, मानववाद और ज्ञानार्जन की भावना का विकास करे।',
    },
  },
  {
    id: 'q3',
    category: 'equality',
    question: {
      en: 'What does Article 17 of the Constitution of India establish?',
      te: 'భారత రాజ్యాంగంలోని ఆర్టికల్ 17 దేనిని నిర్ధారిస్తుంది?',
      hi: 'भारतीय संविधान का अनुच्छेद 17 क्या स्थापित करता है?',
    },
    options: {
      en: [
        'Right to free higher education',
        'Abolition of untouchability in every form',
        'Equal minimum agricultural pricing',
        'Mandatory voting in local elections',
      ],
      te: [
        'ఉచిత ఉన్నత విద్యా హక్కు',
        'ఏ రూపంలోనైనా అంటరానితనం పూర్తి రద్దు',
        'సమాన కనీస మద్దతు ధర',
        'స్థానిక ఎన్నికలలో తప్పనిసరి ఓటింగ్',
      ],
      hi: [
        'निःशुल्क उच्च शिक्षा का अधिकार',
        'किसी भी रूप में अस्पृश्यता का पूर्ण उन्मूलन',
        'समान न्यूनतम कृषि मूल्य',
        'स्थानीय चुनावों में अनिवार्य मतदान',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Article 17 abolishes untouchability and declares that enforcing any disability arising from it is an offense punishable in accordance with law.',
      te: 'ఆర్టికల్ 17 అంటరానితనాన్ని పూర్తిగా రద్దు చేస్తుంది మరియు దానిని పాటించడం చట్టరీత్యా శిక్షార్హమైన నేరమని ప్రకటిస్తుంది.',
      hi: 'अनुच्छेद 17 अस्पृश्यता को समाप्त करता है और इसके आधार पर किसी भी प्रकार के भेदभाव को कानून के तहत दंडनीय अपराध घोषित करता है।',
    },
  },
  {
    id: 'q4',
    category: 'superstition',
    question: {
      en: 'If someone is bitten by a venomous snake, what is the only medically proven life-saving treatment?',
      te: 'విషపూరిత పాము కాటుకు గురైన వ్యక్తి ప్రాణాలను కాపాడే ఏకైక శాస్త్రీయ వైద్యం ఏది?',
      hi: 'यदि किसी व्यक्ति को विषैले सांप ने काट लिया हो, तो जीवन बचाने वाला एकमात्र प्रमाणित उपचार क्या है?',
    },
    options: {
      en: [
        'Chanting mantras or tying a tight tourniquet and waiting',
        'Keeping the patient calm and rushing to a hospital for anti-venom serum',
        'Cutting the wound open with a blade',
        'Applying herbal ash without medical consultation',
      ],
      te: [
        'మంత్రాలు చదవడం లేదా గట్టిగా తాడు కట్టి వేచి ఉండటం',
        'రోగిని ప్రశాంతంగా ఉంచి వెంటనే ఆసుపత్రిలో యాంటీ-వెనమ్ ఇంజెక్షన్ ఇప్పించడం',
        'గాయాన్ని బ్లేడుతో కోయడం',
        'వైద్య సలహా లేకుండా బూడిద లేదా ఆకులు రాయడం',
      ],
      hi: [
        'मंत्र पढ़ना या कसकर पट्टी बांधकर इंतजार करना',
        'मरीज को शांत रखकर तुरंत अस्पताल ले जाना और एंटी-वेनम लगवाना',
        'ब्लेड से घाव को काटना',
        'डॉक्टरी सलाह के बिना राख या लेप लगाना',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Timely hospital administration of anti-venom saves lives. Cutting wounds, tight tourniquets, or delaying for faith healers increases fatality risk dramatically.',
      te: 'సకాలంలో ఆసుపత్రికి వెళ్ళి యాంటీ-వెనమ్ తీసుకోవడమే ప్రాణాలను కాపాడుతుంది. గాయాన్ని కోయడం లేదా మంత్రాల కోసం ఆలస్యం చేయడం ప్రాణాపాయాన్ని పెంచుతుంది.',
      hi: 'समय पर अस्पताल में एंटी-वेनम देना ही जान बचाता है। घाव काटना, कसकर बांधना या झाड़-फूंक में समय गंवाना जानलेवा हो सकता है।',
    },
  },
  {
    id: 'q5',
    category: 'anti-dowry',
    question: {
      en: 'Legally, who owns the "Stridhan" (gifts and jewelry given voluntarily to the bride at marriage)?',
      te: 'వివాహ సమయంలో వధువుకు స్వచ్ఛందంగా ఇచ్చిన "స్త్రీధనం"పై చట్టపరంగా ఎవరికి హక్కు ఉంటుంది?',
      hi: 'कानूनी रूप से विवाह के समय वधू को स्वेच्छा से दिए गए "स्त्रीधन" पर किसका अधिकार होता है?',
    },
    options: {
      en: [
        'The groom’s parents as household trustees',
        'Exclusively the woman (bride) herself',
        'Split equally between wedding caterers and relatives',
        'Held by the local marriage registrar',
      ],
      te: [
        'సంరక్షకులుగా వరుడి తల్లిదండ్రులకు',
        'పూర్తిగా వధువు (మహిళ) కు మాత్రమే',
        'బంధువులందరికీ సమానంగా',
        'స్థానిక వివాహ రిజిస్ట్రార్‌కు',
      ],
      hi: [
        'संरक्षक के रूप में वर के माता-पिता का',
        'केवल महिला (वधू) का पूर्ण अधिकार',
        'रिश्तेदारों में बराबर बंटवारा',
        'स्थानीय विवाह पंजीयक का',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'The Supreme Court of India has repeatedly affirmed that Stridhan is the absolute property of the woman, and she has full right to retain and control it.',
      te: 'స్త్రీధనం అనేది మహిళ యొక్క సంపూర్ణ ఆస్తి అని, దానిపై ఆమెకే పూర్తి నియంత్రణ హక్కు ఉందని భారత సుప్రీంకోర్టు స్పష్టం చేసింది.',
      hi: 'भारत के सर्वोच्च न्यायालय ने स्पष्ट किया है कि स्त्रीधन महिला की पूर्ण निजी संपत्ति है और उसे अपने पास रखने व उपयोग करने का पूरा अधिकार है।',
    },
  },
  {
    id: 'q6',
    category: 'equality',
    question: {
      en: 'Which helpline number across India connects women facing domestic abuse or dowry harassment to 24/7 support?',
      te: 'భారతదేశంలో గృహ హింస లేదా వరకట్న వేధింపులు ఎదుర్కొంటున్న మహిళలకు 24/7 సహాయం అందించే నంబర్ ఏది?',
      hi: 'भारत में घरेलू हिंसा या दहेज उत्पीड़न का सामना कर रही महिलाओं के लिए 24/7 हेल्पलाइन नंबर कौन सा है?',
    },
    options: {
      en: ['181', '199', '144', '109'],
      te: ['181', '199', '144', '109'],
      hi: ['181', '199', '144', '109'],
    },
    correctIndex: 0,
    explanation: {
      en: '181 is India’s toll-free 24/7 Women Helpline providing police, legal, shelter, and counseling assistance alongside emergency number 112.',
      te: '181 అనేది భారతదేశం అంతటా 24/7 అందుబాటులో ఉండే ఉచిత మహిళా హెల్ప్‌లైన్. అత్యవసర పరిస్థితుల్లో 112 కు కూడా కాల్ చేయవచ్చు.',
      hi: '181 भारत की टोल-फ्री 24/7 महिला हेल्पलाइन है जो पुलिस, कानूनी, आश्रय और परामर्श सहायता प्रदान करती है। आपातकाल में 112 भी उपलब्ध है।',
    },
  },
  {
    id: 'q7',
    category: 'superstition',
    question: {
      en: 'Why do solar eclipses happen, and is cooked food safe during an eclipse?',
      te: 'సూర్యగ్రహణం ఎందుకు వస్తుంది మరియు ఆ సమయంలో వండిన ఆహారం సురక్షితమేనా?',
      hi: 'सूर्य ग्रहण क्यों होता है और क्या ग्रहण के दौरान पका हुआ भोजन सुरक्षित होता है?',
    },
    options: {
      en: [
        'A shadow demon swallows the sun; food turns toxic',
        'The Moon passes between Earth and Sun; food remains completely safe',
        'Solar flares boil groundwater; only dry food is safe',
        'Earth stops rotating temporarily; food loses nutrients',
      ],
      te: [
        'రాహువు సూర్యుడిని మింగడం వల్ల వస్తుంది; ఆహారం విషమవుతుంది',
        'భూమికి, సూర్యునికి మధ్యకు చంద్రుడు రావడం వల్ల వస్తుంది; ఆహారం పూర్తిగా సురక్షితం',
        'భూగర్భ జలాలు వేడెక్కుతాయి; పొడి ఆహారం మాత్రమే తినాలి',
        'భూమి తిరగడం ఆగిపోతుంది; పోషకాలు పోతాయి',
      ],
      hi: [
        'कोई छाया राक्षस सूर्य को निगलता है; भोजन जहरीला हो जाता है',
        'चंद्रमा पृथ्वी और सूर्य के बीच आ जाता है; भोजन पूरी तरह सुरक्षित रहता है',
        'सौर लपटें भूजल उबाल देती हैं',
        'पृथ्वी घूमना बंद कर देती है',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Eclipses are purely geometric alignments casting shadows. They produce zero toxic radiation and have no effect on food safety.',
      te: 'గ్రహణాలు కేవలం గ్రహాల నీడల వల్ల జరిగే సహజ ఖగోళ దృశ్యాలు. ఇవి ఆహార నాణ్యతపై ఎలాంటి ప్రభావమూ చూపవు.',
      hi: 'ग्रहण केवल खगोलीय पिंडों की छाया से बनने वाली ज्यामितीय घटना है। इससे भोजन की सुरक्षा पर कोई प्रभाव नहीं पड़ता।',
    },
  },
  {
    id: 'q8',
    category: 'equality',
    question: {
      en: 'Why is menstrual isolation harmful to girls and women in society?',
      te: 'రుతుస్రావం పేరుతో మహిళలను వేరు చేయడం సమాజానికి ఎందుకు హానికరం?',
      hi: 'माहवारी के दौरान महिलाओं को अलग-थलग रखना समाज के लिए हानिकारक क्यों है?',
    },
    options: {
      en: [
        'It causes school dropouts, stigma, and blocks access to hygiene and healthcare',
        'It prevents seasonal monsoon changes',
        'It reduces family income tax benefits',
        'It is required by medical biology',
      ],
      te: [
        'ఇది బాలికలు చదువు మానేయడానికి, మానసిక ఒత్తిడికి మరియు ఆరోగ్య సమస్యలకు కారణమవుతుంది',
        'ఇది వర్షాకాలపు మార్పులను అడ్డుకుంటుంది',
        'ఇది ఆదాయపు పన్ను ప్రయోజనాలను తగ్గిస్తుంది',
        'ఇది వైద్య శాస్త్రం ప్రకారం తప్పనిసరి',
      ],
      hi: [
        'इससे स्कूल छोड़ने की दर बढ़ती है, कलंक फैलता है और स्वच्छता व स्वास्थ्य सेवा बाधित होती है',
        'इससे मानसून में बदलाव रुकता है',
        'इससे कर लाभ कम होता है',
        'यह चिकित्सा विज्ञान द्वारा आवश्यक है',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Menstruation is normal healthy biology. Stigma and isolation force millions of girls to miss school days and suffer preventable infections.',
      te: 'రుతుస్రావం ఆరోగ్యకరమైన సహజ ప్రక్రియ. దీనిపై ఉన్న అపోహల వల్ల లక్షలాది బాలికలు పాఠశాలలకు దూరమై అనారోగ్యానికి గురవుతున్నారు.',
      hi: 'माहवारी सामान्य स्वस्थ जैविक प्रक्रिया है। सामाजिक कलंक और अलगाव लाखों लड़कियों को स्कूल से दूर रखता है और संक्रमण का खतरा बढ़ाता है।',
    },
  },
];
