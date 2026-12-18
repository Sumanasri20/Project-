import { Language } from '../types';

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  te: 'తెలుగు',
  hi: 'हिन्दी',
};

export const UI_TEXT: Record<
  Language,
  {
    brand: string;
    tagline: string;
    motto: string;
    nav: {
      myths: string;
      pillars: string;
      stories: string;
      campaigns: string;
      quiz: string;
      signIn: string;
      account: string;
      admin: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      primaryCta: string;
      secondaryCta: string;
      imageCaption: string;
      stats: {
        label: string;
        value: string;
        note: string;
      }[];
    };
    myths: {
      sectionIndex: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      categories: {
        all: string;
        'anti-dowry': string;
        equality: string;
        superstition: string;
        health: string;
      };
      mythLabel: string;
      factLabel: string;
      sourceLabel: string;
      revealFact: string;
      hideFact: string;
      emptyState: string;
    };
    pillars: {
      sectionIndex: string;
      title: string;
      subtitle: string;
      tabs: {
        equality: string;
        'anti-dowry': string;
        superstition: string;
      };
      rightsHeading: string;
      actionHeading: string;
      helplineHeading: string;
      dowryToolTitle: string;
      dowryToolDesc: string;
      dowryAmountLabel: string;
      dowryLoanYearsLabel: string;
      dowryCalculatedLoss: string;
      dowryEducationEquivalent: string;
    };
    stories: {
      sectionIndex: string;
      title: string;
      subtitle: string;
      shareButton: string;
      closeForm: string;
      filterAll: string;
      categories: {
        'anti-dowry': string;
        equality: string;
        superstition: string;
        general: string;
      };
      standWithButton: string;
      stoodWithLabel: string;
      anonymousBadge: string;
      pendingBadge: string;
      rejectedBadge: string;
      approvedBadge: string;
      formTitle: string;
      formNotice: string;
      aliasLabel: string;
      aliasPlaceholder: string;
      categoryLabel: string;
      languageLabel: string;
      storyTitleLabel: string;
      storyTitlePlaceholder: string;
      storyBodyLabel: string;
      storyBodyPlaceholder: string;
      submitStory: string;
      submitting: string;
      submitSuccess: string;
      signInRequired: string;
      myStoriesTitle: string;
      deleteDraft: string;
      noStories: string;
    };
    campaigns: {
      sectionIndex: string;
      title: string;
      subtitle: string;
      pledgesUnit: string;
      goalLabel: string;
      takePledge: string;
      pledgedAlready: string;
      pledgeStatementLabel: string;
      commitmentLabel: string;
      commitmentPlaceholder: string;
      confirmPledge: string;
      cancel: string;
      signInToPledge: string;
      localPreviewNotice: string;
    };
    quiz: {
      sectionIndex: string;
      title: string;
      subtitle: string;
      topicLabel: string;
      topics: {
        all: string;
        'anti-dowry': string;
        equality: string;
        superstition: string;
      };
      questionOf: string;
      scoreLabel: string;
      nextQuestion: string;
      finishQuiz: string;
      correctLabel: string;
      incorrectLabel: string;
      resultTitle: string;
      resultSubtitle: string;
      retakeQuiz: string;
      saveAttempt: string;
      savedSuccess: string;
      signInToSave: string;
      historyTitle: string;
    };
    auth: {
      titleSignIn: string;
      titleAccount: string;
      signInDesc: string;
      continueWithGoogle: string;
      signOut: string;
      preferredLanguage: string;
      savePreferences: string;
      preferencesSaved: string;
      adminAccessLabel: string;
      openAdmin: string;
      verifiedAccount: string;
      quizHistoryCount: string;
      storiesSubmittedCount: string;
      close: string;
    };
    admin: {
      title: string;
      subtitle: string;
      backToSite: string;
      tabs: {
        moderation: string;
        campaigns: string;
        myths: string;
        access: string;
      };
      metrics: {
        pendingStories: string;
        approvedStories: string;
        liveCampaigns: string;
        communityMyths: string;
      };
      approve: string;
      reject: string;
      delete: string;
      moderatorNotePlaceholder: string;
      initStarterCampaigns: string;
      createCampaignTitle: string;
      createMythTitle: string;
      toggleActive: string;
      grantAdminTitle: string;
      uidLabel: string;
      emailLabel: string;
      grantButton: string;
      noPendingStories: string;
    };
    footer: {
      mission: string;
      helplinesTitle: string;
      helplines: string[];
      sectionsTitle: string;
      copyright: string;
    };
  }
> = {
  en: {
    brand: 'BEYOND BELIEFS',
    tagline: 'One Humanity. Equal Dignity. One Truth.',
    motto: 'Think. Question. Understand. Choose What Is Right.',
    nav: {
      myths: 'Myth vs Fact',
      pillars: 'Pillars',
      stories: 'Stories',
      campaigns: 'Campaigns',
      quiz: 'Quiz',
      signIn: 'Sign In',
      account: 'Account',
      admin: 'Admin',
    },
    hero: {
      eyebrow: 'Public Social Awareness Archive',
      headline: 'One Humanity. Equal Dignity. One Truth.',
      subcopy:
        'Think. Question. Understand. Choose What Is Right. An interactive civic space confronting dowry, superstition, and inequality through verified facts, lived stories, and collective pledges.',
      primaryCta: 'Explore Myth vs Fact',
      secondaryCta: 'Read Anonymous Stories',
      imageCaption: 'Fig. 1 — Citizens gathering across generations in shared civic dialogue.',
      stats: [
        { label: 'Core Principle', value: 'Article 14–17', note: 'Constitutional equality before law' },
        { label: 'Legal Protection', value: '1961 Act', note: 'Dowry is a criminal offense' },
        { label: 'Civic Duty', value: 'Article 51A(h)', note: 'Develop scientific temper' },
        { label: '24/7 Support', value: '181 / 112', note: 'National emergency & women aid' },
      ],
    },
    myths: {
      sectionIndex: '01. Evidence & Inquiry',
      title: 'Myth vs Fact',
      subtitle:
        'Examining inherited beliefs against scientific evidence, human rights, and lived reality. Select any topic or search below.',
      searchPlaceholder: 'Search myths, superstitions, or facts...',
      categories: {
        all: 'All Topics',
        'anti-dowry': 'Anti-Dowry',
        equality: 'Equality',
        superstition: 'Superstitions',
        health: 'Health & Dignity',
      },
      mythLabel: 'Common Myth',
      factLabel: 'Verified Fact',
      sourceLabel: 'Basis',
      revealFact: 'Inspect Evidence',
      hideFact: 'Collapse',
      emptyState: 'No entries match your current filter or search.',
    },
    pillars: {
      sectionIndex: '02. Foundational Pillars',
      title: 'Equality, Anti-Dowry & Rational Inquiry',
      subtitle:
        'Three interconnected commitments to dismantle discrimination, financial exploitation in marriage, and fear-driven superstition.',
      tabs: {
        equality: 'Human Equality',
        'anti-dowry': 'Anti-Dowry & Law',
        superstition: 'Beyond Superstition',
      },
      rightsHeading: 'Rights & Constitutional Protections',
      actionHeading: 'How to Choose What Is Right',
      helplineHeading: 'Verified Support Channels',
      dowryToolTitle: 'True Cost of Dowry Explorer',
      dowryToolDesc:
        'Estimate the multi-year debt burden placed on families by illegal dowry demands and compare what that capital builds when invested in education or independence.',
      dowryAmountLabel: 'Demanded Amount (INR)',
      dowryLoanYearsLabel: 'Debt Repayment Horizon (Years)',
      dowryCalculatedLoss: 'Total Repayment with 14% Rural Credit Interest',
      dowryEducationEquivalent: 'Equivalent Years of University Tuition & Self-Reliance Fund',
    },
    stories: {
      sectionIndex: '03. Lived Truths',
      title: 'Anonymous Stories',
      subtitle:
        'Unfiltered voices from people who questioned pressure, refused dowry, overcame superstition, or stood up for dignity. Identities remain strictly private.',
      shareButton: 'Share Your Story Anonymously',
      closeForm: 'Close Form',
      filterAll: 'All Stories',
      categories: {
        'anti-dowry': 'Anti-Dowry',
        equality: 'Equality',
        superstition: 'Superstition',
        general: 'Personal Stand',
      },
      standWithButton: 'Stand With Story',
      stoodWithLabel: 'Solidarity Recorded',
      anonymousBadge: 'Anonymous Contributor',
      pendingBadge: 'Pending Review',
      rejectedBadge: 'Needs Revision',
      approvedBadge: 'Published',
      formTitle: 'Submit an Anonymous Testimony',
      formNotice:
        'Your email and account identity are never shown publicly. Submissions enter moderation before appearing in the public archive.',
      aliasLabel: 'Public Alias (Do not use your real name)',
      aliasPlaceholder: 'e.g., A Daughter from Warangal',
      categoryLabel: 'Topic',
      languageLabel: 'Story Language',
      storyTitleLabel: 'Headline',
      storyTitlePlaceholder: 'e.g., Why my family walked away from a dowry demand',
      storyBodyLabel: 'Your Story',
      storyBodyPlaceholder: 'Share what happened, what you questioned, and how choosing dignity changed things...',
      submitStory: 'Submit for Review',
      submitting: 'Submitting...',
      submitSuccess: 'Your anonymous story has been submitted for moderator review.',
      signInRequired: 'Sign in with Google to submit a story or record solidarity. Your name and email stay completely hidden from readers.',
      myStoriesTitle: 'Your Submitted Stories',
      deleteDraft: 'Withdraw',
      noStories: 'No stories found in this category yet.',
    },
    campaigns: {
      sectionIndex: '04. Collective Action',
      title: 'Active Campaigns & Pledges',
      subtitle:
        'Awareness becomes change when individuals commit publicly. Join a campaign and add your verified pledge.',
      pledgesUnit: 'pledges',
      goalLabel: 'Goal',
      takePledge: 'Take This Pledge',
      pledgedAlready: 'Pledge Signed',
      pledgeStatementLabel: 'Pledge Commitment',
      commitmentLabel: 'Optional Personal Note (Private to Campaign Record)',
      commitmentPlaceholder: 'Why this pledge matters to me or my family...',
      confirmPledge: 'Confirm My Pledge',
      cancel: 'Cancel',
      signInToPledge: 'Sign in with Google to sign your verified pledge.',
      localPreviewNotice: 'Live pledge recording activates once campaigns are initialized by an admin.',
    },
    quiz: {
      sectionIndex: '05. Critical Thinking Check',
      title: 'Test Your Perspective',
      subtitle:
        'Challenge everyday assumptions across equality, anti-dowry laws, and scientific temper. Read the factual basis after every answer.',
      topicLabel: 'Select Focus',
      topics: {
        all: 'All Topics',
        'anti-dowry': 'Anti-Dowry',
        equality: 'Equality',
        superstition: 'Superstitions',
      },
      questionOf: 'Question',
      scoreLabel: 'Current Score',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Results',
      correctLabel: 'Correct Insight',
      incorrectLabel: 'Examine Closer',
      resultTitle: 'Assessment Complete',
      resultSubtitle: 'Every question examined brings clarity over inherited habit.',
      retakeQuiz: 'Retake Quiz',
      saveAttempt: 'Save Score to Profile',
      savedSuccess: 'Score saved to your account history.',
      signInToSave: 'Sign in to save your quiz history to your profile.',
      historyTitle: 'Your Recent Quiz History',
    },
    auth: {
      titleSignIn: 'Sign In to BEYOND BELIEFS',
      titleAccount: 'Your Account & Civic Record',
      signInDesc:
        'Use Google Sign-In to submit anonymous stories, sign campaign pledges, and save quiz progress. Your email is never exposed publicly.',
      continueWithGoogle: 'Continue with Google',
      signOut: 'Sign Out',
      preferredLanguage: 'Preferred Language',
      savePreferences: 'Save Language Preference',
      preferencesSaved: 'Language preference saved.',
      adminAccessLabel: 'Moderator & Admin Access',
      openAdmin: 'Open Admin Dashboard',
      verifiedAccount: 'Verified Google Account',
      quizHistoryCount: 'Saved Quizzes',
      storiesSubmittedCount: 'Your Stories',
      close: 'Close',
    },
    admin: {
      title: 'Admin Moderation & Content Studio',
      subtitle: 'Review anonymous stories, publish Myth vs Fact cards, and manage community campaigns.',
      backToSite: 'Return to Public Site',
      tabs: {
        moderation: 'Story Moderation',
        campaigns: 'Campaigns',
        myths: 'Myth vs Fact',
        access: 'Admin Access',
      },
      metrics: {
        pendingStories: 'Pending Stories',
        approvedStories: 'Approved Stories',
        liveCampaigns: 'Live Campaigns',
        communityMyths: 'Published Myths',
      },
      approve: 'Approve & Publish',
      reject: 'Reject',
      delete: 'Delete',
      moderatorNotePlaceholder: 'Optional moderator note for contributor...',
      initStarterCampaigns: 'Initialize Starter Campaigns in Firestore',
      createCampaignTitle: 'Publish New Multilingual Campaign',
      createMythTitle: 'Publish New Multilingual Myth vs Fact',
      toggleActive: 'Toggle Status',
      grantAdminTitle: 'Grant Admin Access',
      uidLabel: 'User Firebase UID',
      emailLabel: 'User Verified Email',
      grantButton: 'Grant Admin Role',
      noPendingStories: 'All submitted stories have been reviewed.',
    },
    footer: {
      mission:
        'BEYOND BELIEFS is a multilingual social awareness platform dedicated to human dignity, rational inquiry, and equality.',
      helplinesTitle: 'Emergency & Legal Helplines (India)',
      helplines: [
        'Women Helpline: 181 (24/7)',
        'Emergency Response: 112',
        'National Commission for Women: 7827-170-170',
        'NALSA Free Legal Aid: 15100',
      ],
      sectionsTitle: 'Explore',
      copyright: 'BEYOND BELIEFS · Think. Question. Understand. Choose What Is Right.',
    },
  },
  te: {
    brand: 'BEYOND BELIEFS',
    tagline: 'ఒకే మానవత్వం. సమాన గౌరవం. ఒకే సత్యం.',
    motto: 'ఆలోచించండి. ప్రశ్నించండి. అర్థం చేసుకోండి. సరైనది ఎంచుకోండి.',
    nav: {
      myths: 'అపోహ vs వాస్తవం',
      pillars: 'మూలస్తంభాలు',
      stories: 'కథనాలు',
      campaigns: 'ప్రచారాలు',
      quiz: 'క్విజ్',
      signIn: 'సైన్ ఇన్',
      account: 'ఖాతా',
      admin: 'అడ్మిన్',
    },
    hero: {
      eyebrow: 'సామాజిక అవగాహన వేదిక',
      headline: 'ఒకే మానవత్వం. సమాన గౌరవం. ఒకే సత్యం.',
      subcopy:
        'ఆలోచించండి. ప్రశ్నించండి. అర్థం చేసుకోండి. సరైనది ఎంచుకోండి. వరకట్నం, మూఢనమ్మకాలు మరియు అసమానతలను శాస్త్రీయ ఆధారాలు, నిజ జీవిత కథనాలు మరియు సామూహిక ప్రతిజ్ఞలతో ఎదుర్కొనే ప్రజా వేదిక.',
      primaryCta: 'అపోహలు & వాస్తవాలు చూడండి',
      secondaryCta: 'అజ్ఞాత కథనాలు చదవండి',
      imageCaption: 'చిత్రం 1 — తరతరాలుగా సామాజిక సమానత్వంపై చర్చలో పాల్గొంటున్న పౌరులు.',
      stats: [
        { label: 'మూల సూత్రం', value: 'ఆర్టికల్ 14–17', note: 'చట్టం ముందు అందరూ సమానులే' },
        { label: 'చట్టపరమైన రక్షణ', value: '1961 చట్టం', note: 'వరకట్నం శిక్షార్హమైన నేరం' },
        { label: 'పౌర బాధ్యత', value: 'ఆర్టికల్ 51A(h)', note: 'శాస్త్రీయ దృక్పథాన్ని పెంపొందించడం' },
        { label: '24/7 సహాయం', value: '181 / 112', note: 'మహిళా సహాయ మరియు అత్యవసర నంబర్లు' },
      ],
    },
    myths: {
      sectionIndex: '01. ఆధారాలు & విశ్లేషణ',
      title: 'అపోహ vs వాస్తవం',
      subtitle:
        'సమాజంలో పాతుకుపోయిన నమ్మకాలను శాస్త్రీయ ఆధారాలు, మానవ హక్కులు మరియు వాస్తవాలతో సరిపోల్చి చూడండి.',
      searchPlaceholder: 'అపోహలు, మూఢనమ్మకాలు లేదా వాస్తవాలను వెతకండి...',
      categories: {
        all: 'అన్ని అంశాలు',
        'anti-dowry': 'వరకట్న వ్యతిరేకత',
        equality: 'సమానత్వం',
        superstition: 'మూఢనమ్మకాలు',
        health: 'ఆరోగ్యం & గౌరవం',
      },
      mythLabel: 'ప్రచారంలో ఉన్న అపోహ',
      factLabel: 'రుజువైన వాస్తవం',
      sourceLabel: 'ఆధారం',
      revealFact: 'వాస్తవం చూడండి',
      hideFact: 'కుదించు',
      emptyState: 'ఈ విభాగంలో అంశాలు కనుగొనబడలేదు.',
    },
    pillars: {
      sectionIndex: '02. ప్రధాన స్తంభాలు',
      title: 'సమానత్వం, వరకట్న వ్యతిరేకత & హేతుబద్ధత',
      subtitle:
        'వివక్షను, వివాహంలో ఆర్థిక దోపిడీని మరియు భయంపై ఆధారపడిన మూఢనమ్మకాలను తొలగించే మూడు ముఖ్య బాధ్యతలు.',
      tabs: {
        equality: 'మానవ సమానత్వం',
        'anti-dowry': 'వరకట్న నిషేధం & చట్టం',
        superstition: 'మూఢనమ్మకాలకు అతీతంగా',
      },
      rightsHeading: 'హక్కులు & రాజ్యాంగ రక్షణలు',
      actionHeading: 'సరైన మార్గాన్ని ఎంచుకోవడం ఎలా',
      helplineHeading: 'అధికారిక సహాయ కేంద్రాలు',
      dowryToolTitle: 'వరకట్న ఆర్థిక భార పరిశీలన',
      dowryToolDesc:
        'అక్రమ వరకట్న డిమాండ్ల వల్ల కుటుంబాలపై పడే అప్పుల భారాన్ని అంచనా వేసి, ఆ మొత్తాన్ని విద్య లేదా స్వయం ఉపాధిపై పెడితే కలిగే ప్రయోజనాన్ని చూడండి.',
      dowryAmountLabel: 'డిమాండ్ చేసిన మొత్తం (రూపాయల్లో)',
      dowryLoanYearsLabel: 'అప్పు చెల్లింపు కాలం (సంవత్సరాలు)',
      dowryCalculatedLoss: '14% వడ్డీతో మొత్తం చెల్లించాల్సిన అప్పు',
      dowryEducationEquivalent: 'విద్య మరియు స్వావలంబనకు సమానమైన పెట్టుబడి',
    },
    stories: {
      sectionIndex: '03. నిజ జీవిత అనుభవాలు',
      title: 'అజ్ఞాత కథనాలు',
      subtitle:
        'వరకట్నాన్ని తిరస్కరించిన, మూఢనమ్మకాలను ప్రశ్నించిన మరియు సమానత్వం కోసం నిలబడిన వారి నిజమైన అనుభవాలు. రచయితల వివరాలు పూర్తిగా గోప్యంగా ఉంటాయి.',
      shareButton: 'మీ కథనాన్ని అజ్ఞాతంగా పంచుకోండి',
      closeForm: 'ఫారమ్ మూసివేయండి',
      filterAll: 'అన్ని కథనాలు',
      categories: {
        'anti-dowry': 'వరకట్న వ్యతిరేకత',
        equality: 'సమానత్వం',
        superstition: 'మూఢనమ్మకం',
        general: 'వ్యక్తిగత నిర్ణయం',
      },
      standWithButton: 'మద్దతు తెలపండి',
      stoodWithLabel: 'మద్దతు నమోదైంది',
      anonymousBadge: 'అజ్ఞాత రచయిత',
      pendingBadge: 'సమీక్షలో ఉంది',
      rejectedBadge: 'మార్పులు అవసరం',
      approvedBadge: 'ప్రచురించబడింది',
      formTitle: 'అజ్ఞాత అనుభవాన్ని సమర్పించండి',
      formNotice:
        'మీ పేరు లేదా ఇమెయిల్ ఎప్పుడూ బహిర్గతం కావు. ప్రచురణకు ముందు మోడరేటర్ సమీక్ష జరుగుతుంది.',
      aliasLabel: 'మారుపేరు (మీ అసలు పేరు రాయవద్దు)',
      aliasPlaceholder: 'ఉదా: వరంగల్ నుండి ఒక కుమార్తె',
      categoryLabel: 'అంశం',
      languageLabel: 'భాష',
      storyTitleLabel: 'శీర్షిక',
      storyTitlePlaceholder: 'ఉదా: మా కుటుంబం వరకట్న డిమాండ్‌ను ఎందుకు తిరస్కరించింది',
      storyBodyLabel: 'మీ కథనం',
      storyBodyPlaceholder: 'ఏం జరిగింది, మీరు ఏమి ప్రశ్నించారు, సరైన నిర్ణయం ఎలా మార్పు తెచ్చిందో రాయండి...',
      submitStory: 'సమీక్షకు పంపండి',
      submitting: 'పంపుతోంది...',
      submitSuccess: 'మీ అజ్ఞాత కథనం సమీక్ష కోసం పంపబడింది.',
      signInRequired: 'కథనాన్ని పంపడానికి లేదా మద్దతు తెలపడానికి Google ద్వారా సైన్ ఇన్ చేయండి. మీ వ్యక్తిగత వివరాలు రహస్యంగా ఉంటాయి.',
      myStoriesTitle: 'మీరు పంపిన కథనాలు',
      deleteDraft: 'తొలగించు',
      noStories: 'ఈ విభాగంలో ఇంకా కథనాలు లేవు.',
    },
    campaigns: {
      sectionIndex: '04. సామూహిక కార్యాచరణ',
      title: 'ప్రచారాలు & ప్రతిజ్ఞలు',
      subtitle:
        'ప్రతి వ్యక్తి తీసుకునే స్పష్టమైన నిర్ణయంతోనే సామాజిక మార్పు మొదలవుతుంది. మీ ప్రతిజ్ఞను నమోదు చేయండి.',
      pledgesUnit: 'ప్రతిజ్ఞలు',
      goalLabel: 'లక్ష్యం',
      takePledge: 'ప్రతిజ్ఞ తీసుకోండి',
      pledgedAlready: 'ప్రతిజ్ఞ చేశారు',
      pledgeStatementLabel: 'ప్రతిజ్ఞ వాక్యం',
      commitmentLabel: 'వ్యక్తిగత గమనిక (ఐచ్ఛికం)',
      commitmentPlaceholder: 'ఈ ప్రతిజ్ఞ నాకు ఎందుకు ముఖ్యమైనది...',
      confirmPledge: 'నా ప్రతిజ్ఞను ఖాయం చేయండి',
      cancel: 'రద్దు చేయండి',
      signInToPledge: 'మీ ప్రతిజ్ఞను నమోదు చేయడానికి Google ద్వారా సైన్ ఇన్ చేయండి.',
      localPreviewNotice: 'అడ్మిన్ ప్రచారాలను ప్రారంభించిన తర్వాత లైవ్ ప్రతిజ్ఞలు నమోదు చేయబడతాయి.',
    },
    quiz: {
      sectionIndex: '05. ఆలోచనా పరీక్ష',
      title: 'మీ దృక్పథాన్ని పరీక్షించుకోండి',
      subtitle:
        'సమానత్వం, వరకట్న నిషేధ చట్టాలు మరియు శాస్త్రీయ దృక్పథంపై ప్రశ్నలకు సమాధానం ఇచ్చి, ప్రతి సమాధానం వెనుక ఉన్న వాస్తవాన్ని తెలుసుకోండి.',
      topicLabel: 'అంశాన్ని ఎంచుకోండి',
      topics: {
        all: 'అన్ని అంశాలు',
        'anti-dowry': 'వరకట్న వ్యతిరేకత',
        equality: 'సమానత్వం',
        superstition: 'మూఢనమ్మకాలు',
      },
      questionOf: 'ప్రశ్న',
      scoreLabel: 'ప్రస్తుత స్కోరు',
      nextQuestion: 'తదుపరి ప్రశ్న',
      finishQuiz: 'ఫలితాలు చూడండి',
      correctLabel: 'సరైన అవగాహన',
      incorrectLabel: 'మరోసారి పరిశీలించండి',
      resultTitle: 'క్విజ్ పూర్తయింది',
      resultSubtitle: 'ప్రతి ప్రశ్నను విశ్లేషించడం ద్వారా పాత అలవాట్ల కంటే స్పష్టత పెరుగుతుంది.',
      retakeQuiz: 'మళ్ళీ రాయండి',
      saveAttempt: 'ఖాతాలో సేవ్ చేయండి',
      savedSuccess: 'మీ క్విజ్ స్కోరు ఖాతాలో సేవ్ చేయబడింది.',
      signInToSave: 'మీ క్విజ్ చరిత్రను సేవ్ చేయడానికి సైన్ ఇన్ చేయండి.',
      historyTitle: 'మీ ఇటీవలి క్విజ్ ఫలితాలు',
    },
    auth: {
      titleSignIn: 'BEYOND BELIEFS లో సైన్ ఇన్ చేయండి',
      titleAccount: 'మీ ఖాతా & వివరాలు',
      signInDesc:
        'అజ్ఞాత కథనాలు పంపడానికి, ప్రతిజ్ఞలు చేయడానికి మరియు క్విజ్ ఫలితాలు సేవ్ చేయడానికి Google తో సైన్ ఇన్ చేయండి.',
      continueWithGoogle: 'Google తో కొనసాగండి',
      signOut: 'సైన్ అవుట్',
      preferredLanguage: 'ఇష్టమైన భాష',
      savePreferences: 'భాషను సేవ్ చేయండి',
      preferencesSaved: 'భాషా ప్రాధాన్యత సేవ్ చేయబడింది.',
      adminAccessLabel: 'అడ్మిన్ నియంత్రణ',
      openAdmin: 'అడ్మిన్ డ్యాష్‌బోర్డ్ తెరవండి',
      verifiedAccount: 'ధృవీకరించబడిన Google ఖాతా',
      quizHistoryCount: 'సేవ్ చేసిన క్విజ్‌లు',
      storiesSubmittedCount: 'మీ కథనాలు',
      close: 'మూసివేయండి',
    },
    admin: {
      title: 'అడ్మిన్ సమీక్ష & కంటెంట్ స్టూడియో',
      subtitle: 'అజ్ఞాత కథనాలను సమీక్షించండి, అపోహ vs వాస్తవాలను ప్రచురించండి మరియు ప్రచారాలను నిర్వహించండి.',
      backToSite: 'ప్రధాన సైట్‌కు వెళ్ళండి',
      tabs: {
        moderation: 'కథనాల సమీక్ష',
        campaigns: 'ప్రచారాలు',
        myths: 'అపోహ vs వాస్తవం',
        access: 'అడ్మిన్ యాక్సెస్',
      },
      metrics: {
        pendingStories: 'పెండింగ్ కథనాలు',
        approvedStories: 'ఆమోదించిన కథనాలు',
        liveCampaigns: 'నడుస్తున్న ప్రచారాలు',
        communityMyths: 'ప్రచురించిన అంశాలు',
      },
      approve: 'ఆమోదించి ప్రచురించు',
      reject: 'తిరస్కరించు',
      delete: 'తొలగించు',
      moderatorNotePlaceholder: 'రచయితకు సూచన (ఐచ్ఛికం)...',
      initStarterCampaigns: 'ప్రారంభ ప్రచారాలను Firestore లో చేర్చండి',
      createCampaignTitle: 'కొత్త బహుభాషా ప్రచారం ప్రచురించండి',
      createMythTitle: 'కొత్త అపోహ vs వాస్తవం ప్రచురించండి',
      toggleActive: 'స్థితిని మార్చండి',
      grantAdminTitle: 'అడ్మిన్ హక్కులు ఇవ్వండి',
      uidLabel: 'యూజర్ Firebase UID',
      emailLabel: 'ధృవీకరించబడిన ఇమెయిల్',
      grantButton: 'అడ్మిన్ పాత్ర ఇవ్వండి',
      noPendingStories: 'సమీక్షించాల్సిన కథనాలు లేవు.',
    },
    footer: {
      mission:
        'BEYOND BELIEFS అనేది మానవ గౌరవం, హేతుబద్ధ ఆలోచన మరియు సమానత్వానికి అంకితమైన బహుభాషా సామాజిక అవగాహన వేదిక.',
      helplinesTitle: 'అత్యవసర & న్యాయ సహాయ నంబర్లు (భారతదేశం)',
      helplines: [
        'మహిళా హెల్ప్‌లైన్: 181 (24/7)',
        'అత్యవసర సహాయం: 112',
        'జాతీయ మహిళా కమిషన్: 7827-170-170',
        'NALSA ఉచిత న్యాయ సహాయం: 15100',
      ],
      sectionsTitle: 'విభాగాలు',
      copyright: 'BEYOND BELIEFS · ఆలోచించండి. ప్రశ్నించండి. అర్థం చేసుకోండి. సరైనది ఎంచుకోండి.',
    },
  },
  hi: {
    brand: 'BEYOND BELIEFS',
    tagline: 'एक मानवता। समान गरिमा। एक सत्य।',
    motto: 'सोचें। सवाल करें। समझें। जो सही है उसे चुनें।',
    nav: {
      myths: 'मिथक बनाम तथ्य',
      pillars: 'स्तंभ',
      stories: 'कहानियाँ',
      campaigns: 'अभियान',
      quiz: 'प्रश्नोत्तरी',
      signIn: 'साइन इन',
      account: 'खाता',
      admin: 'एडमिन',
    },
    hero: {
      eyebrow: 'सामाजिक जागरूकता मंच',
      headline: 'एक मानवता। समान गरिमा। एक सत्य।',
      subcopy:
        'सोचें। सवाल करें। समझें। जो सही है उसे चुनें। प्रमाणित तथ्यों, सच्चे अनुभवों और सामूहिक संकल्पों के माध्यम से दहेज, अंधविश्वास और असमानता को चुनौती देने वाला एक नागरिक मंच।',
      primaryCta: 'मिथक बनाम तथ्य देखें',
      secondaryCta: 'गुमनाम कहानियाँ पढ़ें',
      imageCaption: 'चित्र 1 — समान संवाद और सम्मान में एक साथ चलते विभिन्न पीढ़ियों के नागरिक।',
      stats: [
        { label: 'मूल सिद्धांत', value: 'अनुच्छेद 14–17', note: 'कानून के समक्ष समानता' },
        { label: 'कानूनी सुरक्षा', value: '1961 अधिनियम', note: 'दहेज लेना-देना दंडनीय अपराध है' },
        { label: 'नागरिक कर्तव्य', value: 'अनुच्छेद 51A(h)', note: 'वैज्ञानिक दृष्टिकोण का विकास' },
        { label: '24/7 सहायता', value: '181 / 112', note: 'महिला एवं आपातकालीन हेल्पलाइन' },
      ],
    },
    myths: {
      sectionIndex: '01. प्रमाण एवं विश्लेषण',
      title: 'मिथक बनाम तथ्य',
      subtitle:
        'परंपरागत धारणाओं को वैज्ञानिक प्रमाण, मानवाधिकार और वास्तविकता की कसौटी पर परखें।',
      searchPlaceholder: 'मिथक, अंधविश्वास या तथ्य खोजें...',
      categories: {
        all: 'सभी विषय',
        'anti-dowry': 'दहेज विरोध',
        equality: 'समानता',
        superstition: 'अंधविश्वास',
        health: 'स्वास्थ्य एवं गरिमा',
      },
      mythLabel: 'प्रचलित मिथक',
      factLabel: 'प्रमाणित तथ्य',
      sourceLabel: 'आधार',
      revealFact: 'प्रमाण देखें',
      hideFact: 'बंद करें',
      emptyState: 'इस श्रेणी में कोई प्रविष्टि नहीं मिली।',
    },
    pillars: {
      sectionIndex: '02. आधारभूत स्तंभ',
      title: 'समानता, दहेज-विरोध और तर्कसंगत सोच',
      subtitle:
        'भेदभाव, विवाह में आर्थिक शोषण और भय पर आधारित अंधविश्वास को समाप्त करने की तीन साझा प्रतिबद्धताएँ।',
      tabs: {
        equality: 'मानव समानता',
        'anti-dowry': 'दहेज निषेध एवं कानून',
        superstition: 'अंधविश्वास से परे',
      },
      rightsHeading: 'अधिकार एवं संवैधानिक संरक्षण',
      actionHeading: 'सही चुनाव कैसे करें',
      helplineHeading: 'प्रमाणित सहायता केंद्र',
      dowryToolTitle: 'दहेज के वास्तविक बोझ का आकलन',
      dowryToolDesc:
        'अवैध दहेज मांगों से परिवारों पर पड़ने वाले वर्षों के कर्ज का अनुमान लगाएं और देखें कि शिक्षा व आत्मनिर्भरता में वही धन क्या निर्माण कर सकता है।',
      dowryAmountLabel: 'मांगी गई राशि (रुपये में)',
      dowryLoanYearsLabel: 'कर्ज चुकाने की अवधि (वर्ष)',
      dowryCalculatedLoss: '14% ब्याज के साथ कुल चुकौती राशि',
      dowryEducationEquivalent: 'उच्च शिक्षा एवं आत्मनिर्भरता निधि के समतुल्य',
    },
    stories: {
      sectionIndex: '03. जीवंत अनुभव',
      title: 'गुमनाम कहानियाँ',
      subtitle:
        'उन लोगों की सच्ची आवाज़ें जिन्होंने दबाव पर सवाल उठाया, दहेज से इनकार किया, अंधविश्वास तोड़ा या गरिमा के लिए खड़े हुए। पहचान पूरी तरह गोपनीय रहती है।',
      shareButton: 'अपनी कहानी गुमनाम रूप से साझा करें',
      closeForm: 'फ़ॉर्म बंद करें',
      filterAll: 'सभी कहानियाँ',
      categories: {
        'anti-dowry': 'दहेज विरोध',
        equality: 'समानता',
        superstition: 'अंधविश्वास',
        general: 'व्यक्तिगत पहल',
      },
      standWithButton: 'समर्थन करें',
      stoodWithLabel: 'समर्थन दर्ज हुआ',
      anonymousBadge: 'गुमनाम योगदानकर्ता',
      pendingBadge: 'समीक्षाधीन',
      rejectedBadge: 'संशोधन आवश्यक',
      approvedBadge: 'प्रकाशित',
      formTitle: 'गुमनाम अनुभव साझा करें',
      formNotice:
        'आपका ईमेल या नाम कभी भी सार्वजनिक नहीं किया जाता। प्रकाशन से पहले मॉडरेटर समीक्षा होती है।',
      aliasLabel: 'सार्वजनिक उपनाम (अपना असली नाम न लिखें)',
      aliasPlaceholder: 'जैसे: जयपुर की एक बेटी',
      categoryLabel: 'विषय',
      languageLabel: 'कहानी की भाषा',
      storyTitleLabel: 'शीर्षक',
      storyTitlePlaceholder: 'जैसे: मेरे परिवार ने दहेज की मांग को क्यों ठुकराया',
      storyBodyLabel: 'आपकी कहानी',
      storyBodyPlaceholder: 'बताएं कि क्या हुआ, आपने किस बात पर सवाल उठाया और सही फैसले से क्या बदलाव आया...',
      submitStory: 'समीक्षा के लिए भेजें',
      submitting: 'भेजा जा रहा है...',
      submitSuccess: 'आपकी गुमनाम कहानी समीक्षा के लिए भेज दी गई है।',
      signInRequired: 'कहानी भेजने या समर्थन दर्ज करने के लिए Google से साइन इन करें। आपकी पहचान पूरी तरह गुप्त रहेगी।',
      myStoriesTitle: 'आपकी भेजी गई कहानियाँ',
      deleteDraft: 'वापस लें',
      noStories: 'इस श्रेणी में अभी कोई कहानी नहीं है।',
    },
    campaigns: {
      sectionIndex: '04. सामूहिक पहल',
      title: 'सक्रिय अभियान और संकल्प',
      subtitle:
        'जब व्यक्ति सार्वजनिक रूप से सही विकल्प चुनने का संकल्प लेता है, तब बदलाव आता है। अपना सत्यापित संकल्प जोड़ें।',
      pledgesUnit: 'संकल्प',
      goalLabel: 'लक्ष्य',
      takePledge: 'यह संकल्प लें',
      pledgedAlready: 'संकल्प लिया गया',
      pledgeStatementLabel: 'संकल्प कथन',
      commitmentLabel: 'व्यक्तिगत टिप्पणी (वैकल्पिक)',
      commitmentPlaceholder: 'यह संकल्प मेरे लिए क्यों महत्वपूर्ण है...',
      confirmPledge: 'मेरा संकल्प दर्ज करें',
      cancel: 'रद्द करें',
      signInToPledge: 'अपना सत्यापित संकल्प दर्ज करने के लिए Google से साइन इन करें।',
      localPreviewNotice: 'एडमिन द्वारा अभियान सक्रिय करने पर लाइव संकल्प दर्ज होना शुरू हो जाएगा।',
    },
    quiz: {
      sectionIndex: '05. विवेक परीक्षण',
      title: 'अपने दृष्टिकोण को परखें',
      subtitle:
        'समानता, दहेज-विरोधी कानूनों और वैज्ञानिक दृष्टिकोण पर आधारित प्रश्नों के उत्तर दें और प्रत्येक उत्तर के पीछे का तथ्य समझें।',
      topicLabel: 'विषय चुनें',
      topics: {
        all: 'सभी विषय',
        'anti-dowry': 'दहेज विरोध',
        equality: 'समानता',
        superstition: 'अंधविश्वास',
      },
      questionOf: 'प्रश्न',
      scoreLabel: 'वर्तमान स्कोर',
      nextQuestion: 'अगला प्रश्न',
      finishQuiz: 'परिणाम देखें',
      correctLabel: 'सही समझ',
      incorrectLabel: 'ध्यान से देखें',
      resultTitle: 'मूल्यांकन पूर्ण',
      resultSubtitle: 'हर प्रश्न पर विचार करने से पुरानी आदतों के बजाय स्पष्टता आती है।',
      retakeQuiz: 'पुनः प्रयास करें',
      saveAttempt: 'प्रोफ़ाइल में स्कोर सहेजें',
      savedSuccess: 'आपका स्कोर खाते में सहेज लिया गया है।',
      signInToSave: 'अपना प्रश्नोत्तरी इतिहास सहेजने के लिए साइन इन करें।',
      historyTitle: 'आपका हालिया प्रश्नोत्तरी इतिहास',
    },
    auth: {
      titleSignIn: 'BEYOND BELIEFS में साइन इन करें',
      titleAccount: 'आपका खाता और विवरण',
      signInDesc:
        'गुमनाम कहानियाँ साझा करने, अभियान संकल्प लेने और प्रश्नोत्तरी प्रगति सहेजने के लिए Google से साइन इन करें।',
      continueWithGoogle: 'Google से जारी रखें',
      signOut: 'साइन आउट',
      preferredLanguage: 'पसंदीदा भाषा',
      savePreferences: 'भाषा प्राथमिकता सहेजें',
      preferencesSaved: 'भाषा प्राथमिकता सहेजी गई।',
      adminAccessLabel: 'एडमिन नियंत्रण',
      openAdmin: 'एडमिन डैशबोर्ड खोलें',
      verifiedAccount: 'सत्यापित Google खाता',
      quizHistoryCount: 'सहेजी गई प्रश्नोत्तरी',
      storiesSubmittedCount: 'आपकी कहानियाँ',
      close: 'बंद करें',
    },
    admin: {
      title: 'एडमिन मॉडरेशन और सामग्री स्टूडियो',
      subtitle: 'गुमनाम कहानियों की समीक्षा करें, मिथक बनाम तथ्य प्रकाशित करें और अभियान प्रबंधित करें।',
      backToSite: 'मुख्य वेबसाइट पर लौटें',
      tabs: {
        moderation: 'कहानी समीक्षा',
        campaigns: 'अभियान',
        myths: 'मिथक बनाम तथ्य',
        access: 'एडमिन एक्सेस',
      },
      metrics: {
        pendingStories: 'लंबित कहानियाँ',
        approvedStories: 'स्वीकृत कहानियाँ',
        liveCampaigns: 'सक्रिय अभियान',
        communityMyths: 'प्रकाशित तथ्य',
      },
      approve: 'स्वीकृत और प्रकाशित करें',
      reject: 'अस्वीकार करें',
      delete: 'हटाएं',
      moderatorNotePlaceholder: 'योगदानकर्ता के लिए वैकल्पिक नोट...',
      initStarterCampaigns: 'Firestore में प्रारंभिक अभियान प्रारंभ करें',
      createCampaignTitle: 'नया बहुभाषी अभियान प्रकाशित करें',
      createMythTitle: 'नया बहुभाषी मिथक बनाम तथ्य प्रकाशित करें',
      toggleActive: 'स्थिति बदलें',
      grantAdminTitle: 'एडमिन अधिकार प्रदान करें',
      uidLabel: 'उपयोगकर्ता Firebase UID',
      emailLabel: 'सत्यापित ईमेल',
      grantButton: 'एडमिन भूमिका दें',
      noPendingStories: 'समीक्षा के लिए कोई लंबित कहानी नहीं है।',
    },
    footer: {
      mission:
        'BEYOND BELIEFS मानव गरिमा, तर्कसंगत चिंतन और समानता को समर्पित एक बहुभाषी सामाजिक जागरूकता मंच है।',
      helplinesTitle: 'आपातकालीन और कानूनी हेल्पलाइन (भारत)',
      helplines: [
        'महिला हेल्पलाइन: 181 (24/7)',
        'आपातकालीन सहायता: 112',
        'राष्ट्रीय महिला आयोग: 7827-170-170',
        'NALSA निःशुल्क कानूनी सहायता: 15100',
      ],
      sectionsTitle: 'विभाग',
      copyright: 'BEYOND BELIEFS · सोचें। सवाल करें। समझें। जो सही है उसे चुनें।',
    },
  },
};
