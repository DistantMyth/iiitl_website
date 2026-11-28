export const GROUP_HI: Record<
  string,
  { name: string; links: Record<string, string> }
> = {
  "/about": {
    name: "संस्थान",
    links: {
      "/about/at-a-glance": "एक नज़र में",
      "/about/directorate": "निदेशक डेस्क",
      "/about/founding-director": "संस्थापक निदेशक",
      "/governance": "शासन एवं समितियाँ",
      "/statutory/rti": "सूचना का अधिकार एवं प्रकटीकरण",
      "/statutory/nirf": "एनआईआरएफ (NIRF)",
    },
  },
  "/academics": {
    name: "शैक्षणिक",
    links: {
      "/academics": "पाठ्यक्रम",
      "/academics/course-structure": "पाठ्यक्रम अन्वेषक",
      "/academics/calendar": "शैक्षणिक कैलेंडर",
      "/academics/fees": "शुल्क एवं छात्रवृत्तियाँ",
      "/forms": "आधिकारिक प्रपत्र",
    },
  },
  "/admissions": {
    name: "प्रवेश",
    links: {
      "/admissions/undergraduate": "स्नातक प्रवेश",
      "/admissions/postgraduate": "परास्नातक प्रवेश",
      "/academics/phd": "पीएच.डी. प्रवेश",
      "/contact": "प्रवेश संबंधी पूछताछ",
    },
  },
  "/research": {
    name: "अनुसंधान",
    links: {
      "/research": "अनुसंधान एवं नवाचार",
      "/research/cdsai": "सीडीएसएआई (CDSAI)",
      "/research/wcarl": "डब्ल्यूसीएआरएल (WCARL)",
      "/research/create": "क्रिएट (CREATE) इनक्यूबेशन",
      "/research/publications": "प्रकाशन",
    },
  },
  "/campus-life": {
    name: "परिसर जीवन",
    links: {
      "/campus-life": "आईआईआईटीएल में जीवन",
      "/campus-life/clubs": "क्लब एवं समितियाँ",
      "/campus-life/hostels": "छात्रावास एवं भोजनालय",
      "/campus-life/counselling": "परामर्श एवं कल्याण",
      "/campus-life/gallery": "गैलरी",
    },
  },
  "/people/faculty": {
    name: "समुदाय",
    links: {
      "/people/faculty": "संकाय",
      "/people/staff": "अधिकारी एवं कर्मचारी",
      "/people/research-scholars": "शोधार्थी",
      "/people/alumni": "पूर्व छात्र",
    },
  },
  "/placements": {
    name: "अवसर",
    links: {
      "/placements": "नियोजन (प्लेसमेंट)",
      "/careers": "करियर",
      "/tenders": "निविदाएँ",
      "/news": "समाचार एवं कार्यक्रम",
      "/contact": "संपर्क एवं आगमन",
    },
  },
};

export const PROGRAMS_HI: Record<
  string,
  { name: string; degree: string; description: string }
> = {
  cs: {
    name: "कंप्यूटर विज्ञान",
    degree: "बी.टेक.",
    description:
      "एल्गोरिदम, कंप्यूटिंग प्रणालियों और तकनीक को आगे ले जाने वाले विचारों में मजबूत आधार तैयार करें।",
  },
  csai: {
    name: "कंप्यूटर विज्ञान एवं कृत्रिम बुद्धिमत्ता",
    degree: "बी.टेक.",
    description:
      "बुद्धिमान प्रणालियों, मशीन लर्निंग और एआई के गणितीय आधार का अन्वेषण करें।",
  },
  it: {
    name: "सूचना प्रौद्योगिकी",
    degree: "बी.टेक.",
    description:
      "विचारपूर्वक अभिकल्पित सूचना प्रणालियों के माध्यम से सॉफ्टवेयर, नेटवर्क और लोगों को जोड़ें।",
  },
  csb: {
    name: "कंप्यूटर विज्ञान एवं व्यवसाय",
    degree: "बी.टेक.",
    description:
      "व्यापार, उद्यमिता और डिजिटल उद्यमों में संगणनात्मक सोच का उपयोग करें।",
  },
  "mtech-cs": {
    name: "कंप्यूटर विज्ञान",
    degree: "एम.टेक.",
    description:
      "उन्नत कंप्यूटिंग पाठ्यक्रम और अनुसंधान के माध्यम से अपनी विशेषज्ञता को गहरा करें।",
  },
  mba: {
    name: "डिजिटल व्यवसाय",
    degree: "एमबीए",
    description:
      "प्रबंधन, डिजिटल प्रौद्योगिकी और नवाचार के संगम पर नेतृत्व करें।",
  },
  "data-science": {
    name: "डेटा विज्ञान",
    degree: "एम.एससी.",
    description:
      "सांख्यिकी, संगणना और मशीन लर्निंग की सहायता से जटिल डेटा को उपयोगी अंतर्दृष्टि में बदलें।",
  },
  "ai-ml": {
    name: "कृत्रिम बुद्धिमत्ता एवं मशीन लर्निंग",
    degree: "एम.एससी.",
    description:
      "आधुनिक बुद्धिमान प्रणालियों के पीछे कार्य करने वाली विधियों का अध्ययन करें।",
  },
  economics: {
    name: "अर्थशास्त्र एवं प्रबंधन",
    degree: "एम.एससी.",
    description:
      "बाज़ारों, मात्रात्मक अर्थशास्त्र और प्रबंधन सिद्धांतों का गहन अध्ययन करें।",
  },
  phd: {
    name: "डॉक्टरेट अनुसंधान",
    degree: "पीएच.डी.",
    description:
      "कंप्यूटिंग और संबद्ध विषयों के संकाय के साथ मौलिक शोध प्रश्नों पर कार्य करें।",
  },
};

export const COURSES_HI: Record<
  string,
  { name: string; prerequisite: string; description: string }
> = {
  CS301: {
    name: "एल्गोरिदम का डिज़ाइन एवं विश्लेषण",
    prerequisite: "डेटा संरचनाएँ (Data Structures)",
    description:
      "एल्गोरिदम विश्लेषण, डिवाइड एंड कॉनकर, ग्रीडी विधियाँ, डायनेमिक प्रोग्रामिंग और ग्राफ़ एल्गोरिदम।",
  },
  CS302: {
    name: "डेटाबेस प्रबंधन प्रणाली",
    prerequisite: "प्रोग्रामिंग के मूल सिद्धांत",
    description:
      "रिलेशनल मॉडल, SQL, नॉर्मलाइज़ेशन, ट्रांज़ैक्शन, इंडेक्सिंग और डेटाबेस डिज़ाइन।",
  },
  CS303: {
    name: "ऑपरेटिंग सिस्टम",
    prerequisite: "कंप्यूटर संगठन",
    description:
      "प्रोसेस, समवर्ती निष्पादन (कंकरेंसी), मेमोरी प्रबंधन, स्टोरेज और फ़ाइल प्रणालियाँ।",
  },
  MA301: {
    name: "प्रायिकता एवं सांख्यिकी",
    prerequisite: "कलन (Calculus)",
    description:
      "प्रायिकता वितरण, आकलन, परिकल्पना परीक्षण और सांख्यिकीय अनुमान।",
  },
  AI301: {
    name: "मशीन लर्निंग के मूल सिद्धांत",
    prerequisite: "रैखिक बीजगणित (Linear Algebra)",
    description:
      "सुपरवाइज्ड और अनसुपरवाइज्ड लर्निंग, मूल्यांकन, रिग्रेशन और वर्गीकरण।",
  },
};

export const COMMITTEES_HI: Record<string, string> = {
  "Board of Governors": "शासी मंडल (Board of Governors)",
  Senate: "सीनेट (Senate)",
  "Finance Committee": "वित्त समिति",
  "Building Works": "भवन निर्माण समिति",
  Rajbhasha: "राजभाषा समिति",
  ICC: "आंतरिक शिकायत समिति (ICC)",
  Disciplinary: "अनुशासन समिति",
  "Anti Ragging": "एंटी-रैगिंग समिति",
  SGRC: "छात्र शिकायत निवारण समिति (SGRC)",
};

export const ROLES_HI: Record<string, string> = {
  Student: "छात्र (Student)",
  Faculty: "संकाय (Faculty)",
  "Exam Cell": "परीक्षा प्रकोष्ठ (Exam Cell)",
  Accounts: "लेखा विभाग (Accounts)",
  Registrar: "कुलसचिव (Registrar)",
  "Institute Admin": "संस्थान व्यवस्थापक",
  "Super Admin": "सुपर एडमिन",
};

export const STAGES_HI: Record<string, string> = {
  "Academic Section": "शैक्षणिक अनुभाग",
  "Central Library": "केंद्रीय पुस्तकालय",
  "Computer Labs": "कंप्यूटर प्रयोगशालाएँ",
  "Hostel Warden": "छात्रावास वार्डन",
  "Mess Contractor": "भोजनालय (मेस) ठेकेदार",
  "Sports Officer": "खेल अधिकारी",
  "Accounts Section": "लेखा अनुभाग",
};

export const FEE_CATEGORIES_HI: Record<string, string> = {
  "Tuition fee": "शिक्षण शुल्क",
  "Institute charges": "संस्थान शुल्क",
  "Hostel rent": "छात्रावास किराया",
  "Mess advance": "भोजनालय अग्रिम राशि",
};

export const DEMO_TENDERS_HI: Record<
  string,
  { title: string; description: string; corrigenda?: string }
> = {
  "IIITL/PROC/2026/014": {
    title: "प्रयोगशाला वर्कस्टेशनों की आपूर्ति एवं स्थापना",
    description:
      "कंप्यूटिंग प्रयोगशाला वर्कस्टेशनों के लिए प्रदर्शन क्रय अभिलेख।",
  },
  "IIITL/PROC/2026/009": {
    title: "परिसर नेटवर्क रखरखाव सेवाएँ",
    description: "वार्षिक नेटवर्क रखरखाव के लिए प्रदर्शन क्रय अभिलेख।",
    corrigenda: "जमा करने की अंतिम तिथि 12 अक्टूबर 2026 तक बढ़ाई गई।",
  },
  "IIITL/PROC/2026/003": {
    title: "पुस्तकालय डिजिटल संसाधन सदस्यता",
    description: "संग्रहीत प्रदर्शन क्रय अभिलेख।",
  },
};

export const FACULTY_HIGHLIGHTS_HI: Record<
  string,
  { stat: string; quote: string; role: string }
> = {
  "rahul-kumar-verma": {
    stat: "विभागाध्यक्ष, कंप्यूटर विज्ञान विभाग",
    quote:
      "कंप्यूटिंग में शिक्षण एवं अनुसंधान, तथा संस्थान के मुख्य कंप्यूटर विज्ञान कार्यक्रम और उद्योग-संबद्ध कार्यों का नेतृत्व।",
    role: "सहायक प्रोफेसर",
  },
  "nishu-gupta": {
    stat: "विभागाध्यक्ष, सूचना प्रौद्योगिकी विभाग",
    quote:
      "नॉर्वे के NTNU और फ़िनलैंड के VTT में पोस्टडॉक्टोरल शोध के साथ यहाँ प्रौद्योगिकी शिक्षण को अंतर्राष्ट्रीय दृष्टिकोण प्रदान करना।",
    role: "सहायक प्रोफेसर",
  },
  "sirsendu-sekhar-barman": {
    stat: "विभागाध्यक्ष, गणित विभाग",
    quote:
      "प्रत्येक पाठ्यक्रम की मात्रात्मक नींव को सुदृढ़ करने वाला विभाग, IIT Kharagpur से पीएच.डी. शोध अनुभव के साथ।",
    role: "सहायक प्रोफेसर",
  },
  "padma-tripathi": {
    stat: "विभागाध्यक्ष, प्रबंधन एवं मानविकी विभाग",
    quote:
      "प्रभारी संकाय (अनुसंधान), IIM Lucknow से पीएच.डी., तथा प्रबंधन, नीति और मानविकी क्षेत्रों में विभागीय कार्यों का संचालन।",
    role: "सहायक प्रोफेसर",
  },
};

export const CAMPUS_MARQUEE_HI: Record<
  string,
  { kicker: string; title: string }
> = {
  "/campus-life/clubs": {
    kicker: "क्लब",
    title: "अपने साथी खोजें",
  },
  "/campus-life/sports": {
    kicker: "खेल",
    title: "मैदान में उतरें",
  },
  "/campus-life/gallery": {
    kicker: "दीक्षांत समारोह",
    title: "हज़ारों यादगार पल",
  },
  "/campus-life/hostels": {
    kicker: "छात्रावास",
    title: "परिसर में आपका घर",
  },
  "/campus-life/counselling": {
    kicker: "कल्याण",
    title: "संवाद और सहयोग का मंच",
  },
  "/campus-life/cultural": {
    kicker: "संस्कृति",
    title: "हर वर्ष इक्विनॉक्स (Equinox)",
  },
};

export const CAMPUS_PHOTOS_HI: Record<
  string,
  { title: string; subtitle: string; alt: string }
> = {
  "/assets/images/convocation-pics.jpg": {
    title: "दीक्षांत समारोह",
    subtitle: "वह दिन जब वर्ष की स्नातक कक्षा आगे की यात्रा पर निकलती है",
    alt: "मुख्य मैदान में दीक्षांत समारोह का उत्सव",
  },
  "/assets/images/dsc_0650.jpg": {
    title: "इक्विनॉक्स (Equinox)",
    subtitle: "वार्षिक सामाजिक-सांस्कृतिक-तकनीकी महोत्सव",
    alt: "इक्विनॉक्स महोत्सव में भाग लेते छात्र",
  },
  "/assets/images/lab2_1.jpg": {
    title: "प्रयोगशाला में",
    subtitle: "जहाँ सिद्धांत व्यावहारिक रूप लेता है",
    alt: "प्रयोगशाला में कार्य करते छात्र",
  },
  "/assets/images/table_tennis_team.jpg": {
    title: "टेबल टेनिस",
    subtitle: "स्वस्थ एवं मैत्रीपूर्ण प्रतिस्पर्धा",
    alt: "संस्थान की टेबल टेनिस टीम",
  },
  "/assets/images/girls_hostel_galary_2.jpg": {
    title: "छात्रावास जीवन",
    subtitle: "सत्रों के बीच आपका घर",
    alt: "छात्रावास परिसर का दृश्य",
  },
  "/assets/images/reception_area.jpg": {
    title: "साझा परिसर स्थल",
    subtitle: "कक्षाओं के बीच सभी यहीं मिलते हैं",
    alt: "संस्थान का स्वागत कक्ष और साझा क्षेत्र",
  },
  "/assets/images/iiitl_building.jpg": {
    title: "परिसर",
    subtitle: "सांझ के समय संस्थान भवन",
    alt: "रात्रि के समय संस्थान का भवन",
  },
  "/assets/images/republic_day22.jpg": {
    title: "गणतंत्र दिवस",
    subtitle: "ध्वजारोहण, उद्बोधन और पूरा परिसर एक साथ",
    alt: "परिसर में गणतंत्र दिवस समारोह",
  },
};

export const GALLERY_ALTS_HI: Record<string, string> = {
  "/assets/images/convocation-pics.jpg": "दीक्षांत समारोह",
  "/assets/images/dsc_0650.jpg": "इक्विनॉक्स में छात्र",
  "/assets/images/table_tennis_team.jpg": "टेबल टेनिस टीम",
  "/assets/images/reception_area.jpg": "संस्थान का आंतरिक भाग",
  "/assets/images/lab2_1.jpg": "प्रयोगशाला में शिक्षण",
  "/assets/images/republic_day22.jpg": "परिसर में गणतंत्र दिवस",
  "/assets/images/equinox1.jpg": "मुख्य मैदान पर इक्विनॉक्स",
  "/assets/images/lab1.jpg": "अभियांत्रिकी प्रयोगशाला",
  "/assets/images/2nd-convocation-group-pic.jpg": "स्नातक समूह छायाचित्र",
  "/assets/images/girls_hostel_galary_2.jpg": "छात्रावास जीवन",
  "/assets/images/landing-inner-campustour.jpg": "परिसर भ्रमण",
};

export const CLUB_CATEGORIES_HI: Record<string, string> = {
  axios: "तकनीकी समुदाय",
  zephyr: "नृत्य समिति",
  goonj: "नाट्य समिति",
  utkrisht: "ललित कला समिति",
  "after-dark": "फ़ोटोग्राफ़ी समिति",
  estrella: "संगीत समिति",
  crotonia: "साहित्यिक समिति",
  eifer: "खेल समुदाय",
  "e-cell": "उद्यमिता प्रकोष्ठ",
};

const FAC_DESC_REPLACEMENTS: [RegExp, string][] = [
  [
    /Dean \(Academics, Research & Development\)/gi,
    "डीन (शैक्षणिक, अनुसंधान एवं विकास)",
  ],
  [/Associate Professor/gi, "सह-प्रोफेसर"],
  [/Assistant Professor/gi, "सहायक प्रोफेसर"],
  [/Visiting Faculty/gi, "अतिथि संकाय"],
  [/Algorithms Faculty/gi, "एल्गोरिदम संकाय"],
  [/Design Thinking Faculty/gi, "डिज़ाइन थिंकिंग संकाय"],
  [/Adjunct Faculty/gi, "संलग्न (एडजंक्ट) संकाय"],
  [
    /Head of Department \(Computer Science\)/gi,
    "विभागाध्यक्ष (कंप्यूटर विज्ञान)",
  ],
  [
    /Head of Department \(Information Technology\)/gi,
    "विभागाध्यक्ष (सूचना प्रौद्योगिकी)",
  ],
  [/Head of Department \(Mathematics\)/gi, "विभागाध्यक्ष (गणित)"],
  [
    /Head of Department \(Management & Humanities\)/gi,
    "विभागाध्यक्ष (प्रबंधन एवं मानविकी)",
  ],
  [/Warden \(Boys Hostel\)/gi, "वार्डन (छात्र छात्रावास)"],
  [/Warden – Girls Hostel/gi, "वार्डन – छात्रा छात्रावास"],
  [
    /Student Grievance Redressal Committee \(SGRC\)/gi,
    "छात्र शिकायत निवारण समिति (SGRC)",
  ],
  [
    /Grievance Redressal Committee \(SGRC\)/gi,
    "छात्र शिकायत निवारण समिति (SGRC)",
  ],
  [/Internal Complaints Committee \(ICC\)/gi, "आंतरिक शिकायत समिति (ICC)"],
  [/ICC Presiding Officer/gi, "पीठासीन अधिकारी (ICC)"],
  [/Internal Purchase Committee/gi, "आंतरिक क्रय समिति"],
  [/Institute Investment Committee/gi, "संस्थान निवेश समिति"],
  [/Disciplinary Committee/gi, "अनुशासन समिति"],
  [/First Appellate Authority/gi, "प्रथम अपीलीय प्राधिकारी"],
  [
    /RTI Nodal Officer & Central Public Information Officer \(CPIO\)/gi,
    "RTI नोडल अधिकारी एवं केंद्रीय जन सूचना अधिकारी (CPIO)",
  ],
  [
    /Nodal \/Liaison Officer \(SC\/ST\/OBC\)/gi,
    "नोडल / संपर्क अधिकारी (SC/ST/OBC)",
  ],
  [
    /Second Nodal Officer \(UP Scholarship\)/gi,
    "द्वितीय नोडल अधिकारी (UP छात्रवृत्ति)",
  ],
  [
    /Faculty In-Charge Accounts \(Support for Annual Accounts and Audit\)/gi,
    "प्रभारी संकाय – लेखा (वार्षिक लेखा एवं लेखापरीक्षा सहयोग)",
  ],
  [
    /Dy\. Faculty In-Charge – Exam Cell/gi,
    "उप-प्रभारी संकाय – परीक्षा प्रकोष्ठ",
  ],
  [
    /Faculty In-Charge – Website and E-Resources/gi,
    "प्रभारी संकाय – वेबसाइट एवं ई-संसाधन",
  ],
  [
    /Faculty In-Charge \(Training & Placement\)/gi,
    "प्रभारी संकाय (प्रशिक्षण एवं नियोजन)",
  ],
  [
    /Faculty In-Charge \(Incubation Centre\)/gi,
    "प्रभारी संकाय (इनक्यूबेशन केंद्र)",
  ],
  [/Faculty In-Charge \(Research\)/gi, "प्रभारी संकाय (अनुसंधान)"],
  [/Faculty In-Charge \(Library\)/gi, "प्रभारी संकाय (पुस्तकालय)"],
  [
    /Faculty In-Charge \(Convocation & Alumni\)/gi,
    "प्रभारी संकाय (दीक्षांत एवं पूर्व छात्र)",
  ],
  [/Faculty In-Charge \(Time Table\)/gi, "प्रभारी संकाय (समय-सारणी)"],
  [
    /Faculty In-Charge \(Student Activity\)/gi,
    "प्रभारी संकाय (छात्र गतिविधियाँ)",
  ],
  [/Faculty In-Charge \(Admission\)/gi, "प्रभारी संकाय (प्रवेश)"],
  [/Faculty In-Charge Scholarship/gi, "प्रभारी संकाय (छात्रवृत्ति)"],
  [/Faculty In-Charge/gi, "प्रभारी संकाय"],
  [
    /FIC \(International, Collaboration & Relations/gi,
    "प्रभारी संकाय (अंतर्राष्ट्रीय सहयोग एवं संबंध",
  ],
  [
    /International, Collaboration & Relations/gi,
    "अंतर्राष्ट्रीय सहयोग एवं संबंध",
  ],
  [
    /FIC \(IT & Digital Infrastructure\)/gi,
    "प्रभारी संकाय (IT एवं डिजिटल अवसंरचना)",
  ],
  [/FIC \(Exam\)/gi, "प्रभारी संकाय (परीक्षा)"],
  [/FIC \(NEP\)/gi, "प्रभारी संकाय (NEP)"],
  [/Chairperson/gi, "अध्यक्ष"],
  [/Member-IPC/gi, "सदस्य (आंतरिक क्रय समिति)"],
  [/Member- IPC/gi, "सदस्य (आंतरिक क्रय समिति)"],
  [/Member – Student/gi, "सदस्य"],
  [/Member/gi, "सदस्य"],
  [/&&/g, "·"],
];

export function localizeFacultyDescriptionHi(desc: string): string {
  if (!desc) return "";
  let out = desc;
  for (const [re, rep] of FAC_DESC_REPLACEMENTS) {
    out = out.replace(re, rep);
  }
  return out;
}

const FAC_QUAL_REPLACEMENTS: [RegExp, string][] = [
  [/Sports & Gym Consultant/gi, "खेल एवं जिम परामर्शदाता"],
  [/Yoga Consultant/gi, "योग परामर्शदाता"],
  [/Trainer- Dance & Music/gi, "प्रशिक्षक – नृत्य एवं संगीत"],
  [/Assistant Professor/gi, "सहायक प्रोफेसर"],
  [/Gold Medalist/gi, "स्वर्ण पदक विजेता"],
  [/Chartered Accountant \(CA\)/gi, "चार्टर्ड अकाउंटेंट (CA)"],
  [/Post-Doctoral Fellow/gi, "पोस्ट-डॉक्टोरल फेलो"],
  [/Postdoc/gi, "पोस्टडॉक"],
  [/Post Doc/gi, "पोस्टडॉक"],
  [/Fulbright fellow/gi, "फ़ुलब्राइट फेलो"],
];

export function localizeFacultyQualificationHi(qual: string): string {
  if (!qual) return "";
  let out = qual;
  for (const [re, rep] of FAC_QUAL_REPLACEMENTS) {
    out = out.replace(re, rep);
  }
  return out;
}

export const NEWS_CURATED_HI: Record<string, { title: string; text?: string }> =
  {
    "6th-international-conference-on-advanced-network-technologies-and-intelligent-computing-21-23-december-2026":
      {
        title:
          "एडवांस्ड नेटवर्क टेक्नोलॉजीज़ एंड इंटेलिजेंट कंप्यूटिंग पर 6ठा अंतर्राष्ट्रीय सम्मेलन (21–23 दिसंबर 2026)",
        text: "एडवांस्ड नेटवर्क टेक्नोलॉजीज़ एंड इंटेलिजेंट कंप्यूटिंग पर 6ठा अंतर्राष्ट्रीय सम्मेलन (21–23 दिसंबर 2026)\nशोध-पत्र जमा करने का विवरण उपलब्ध है: https://www.antic.co.in\nयह घोषणा करते हुए अत्यंत हर्ष हो रहा है कि भारतीय सूचना प्रौद्योगिकी संस्थान लखनऊ, उत्तर प्रदेश, भारत द्वारा 21–23 दिसंबर 2026 के दौरान 6ठे अंतर्राष्ट्रीय सम्मेलन (ANTIC-2026) का आयोजन किया जा रहा है।\nANTIC-2026 का उद्देश्य विश्व भर के अग्रणी शिक्षाविदों, वैज्ञानिकों, शोधकर्ताओं और स्नातक/परास्नातक विद्यार्थियों को एक मंच पर लाकर उनके शोध परिणामों को साझा करना है। सम्मेलन की कार्यवाहियाँ Springer की Communications in Computer and Information Science (CCIS) श्रृंखला [SCOPUS Indexed] में प्रकाशन हेतु भेजी जाएँगी।",
      },
    "online-short-term-course-on-ai-architect-from-cnns-transformers-to-large-language-models":
      {
        title:
          "ऑनलाइन अल्पकालिक पाठ्यक्रम — AI Architect: CNNs व Transformers से Large Language Models तक",
      },
    "invitation-to-participate-in-one-week-online-short-term-course-on-artificial-intelligence-in-space-science-and-emerging-technologies":
      {
        title:
          "अंतरिक्ष विज्ञान एवं उभरती प्रौद्योगिकियों में कृत्रिम बुद्धिमत्ता पर एक सप्ताह के ऑनलाइन अल्पकालिक पाठ्यक्रम में सहभागिता हेतु आमंत्रण",
      },
    "physical-reporting-dates-of-the-m-tech-msc-mba-programmes-for-new-batches-2026":
      {
        title:
          "नए बैच 2026 के एम.टेक., एम.एससी. एवं एमबीए पाठ्यक्रमों की भौतिक रिपोर्टिंग तिथियाँ",
      },
    "physical-reporting-dates-of-the-b-tech-programmes-for-new-batches-2026": {
      title: "नए बैच 2026 के बी.टेक. पाठ्यक्रमों की भौतिक रिपोर्टिंग तिथियाँ",
    },
    "third-list-of-provisionally-selected-candidates-for-admission-to-the-mba-digital-business-program-2026":
      {
        title:
          "एमबीए (डिजिटल व्यवसाय) कार्यक्रम-2026 में प्रवेश हेतु अनंतिम रूप से चयनित अभ्यर्थियों की तृतीय सूची",
      },
    "second-list-of-provisionally-selected-candidates-for-admission-to-the-mba-digital-business-program-2026":
      {
        title:
          "एमबीए (डिजिटल व्यवसाय) कार्यक्रम-2026 में प्रवेश हेतु अनंतिम रूप से चयनित अभ्यर्थियों की द्वितीय सूची",
      },
    "first-list-of-provisionally-selected-candidates-for-admission-to-the-mba-digital-business-program-2026":
      {
        title:
          "एमबीए (डिजिटल व्यवसाय) कार्यक्रम-2026 में प्रवेश हेतु अनंतिम रूप से चयनित अभ्यर्थियों की प्रथम सूची",
      },
    "limited-tender-enquiry-for-selection-of-development-partner-for-ai-enabled-integrated-monitoring-and-analysis-system-ai-imas-for-uppcb":
      {
        title:
          "UPPCB हेतु AI-सक्षम एकीकृत निगरानी एवं विश्लेषण प्रणाली (AI-IMAS) के विकास भागीदार के चयन हेतु सीमित निविदा पूछताछ",
      },
    "tender-of-institute-financial-advisory-services-for-f-y-2026-27": {
      title:
        "वित्तीय वर्ष 2026-27 के लिए संस्थान की वित्तीय परामर्श सेवाओं की निविदा",
    },
    "tender-for-printing-and-supply-of-annual-reports": {
      title:
        "भारतीय सूचना प्रौद्योगिकी संस्थान लखनऊ की वार्षिक रिपोर्ट की छपाई एवं आपूर्ति हेतु मुहरबंद कोटेशन आमंत्रित हैं",
    },
    "tender-internet-lease-line": {
      title: "इंटरनेट लीज़ लाइन (Internet Lease Line) हेतु निविदा",
    },
    "sealed-quotation-for-hiring-of-bus-on-monthly-basis-for-transportation-of-students":
      {
        title:
          "छात्रों के परिवहन हेतु मासिक आधार पर बस किराए पर लेने के लिए मुहरबंद कोटेशन",
      },
    "turnitin-software-notice": {
      title: "Turnitin सॉफ्टवेयर उपयोग संबंधी सूचना",
    },
    corrigendum: {
      title:
        "शुद्धिपत्र: छात्रावास आवास (ट्विन/ट्रिपल शेयरिंग) के सूचीबद्धीकरण हेतु प्रकाशित निविदा सूचना",
    },
  };

const NEWS_PHRASE_REPLACEMENTS: [RegExp, string][] = [
  [/^Notice:\s*/i, "सूचना: "],
  [/^Corrigendum:\s*/i, "शुद्धिपत्र: "],
  [/^Advertisement for /i, "भर्ती विज्ञापन: "],
  [/^Tender for /i, "निविदा: "],
  [/^Tender Notice /i, "निविदा सूचना "],
  [/^Sealed Quotation(?:s)? for /i, "मुहरबंद कोटेशन: "],
  [/^Invitation to Participate in /i, "सहभागिता हेतु आमंत्रण: "],
  [
    /^List of Provisionally Selected Candidates for Admission to /i,
    "प्रवेश हेतु अनंतिम रूप से चयनित अभ्यर्थियों की सूची: ",
  ],
  [
    /^List of Shortlisted Candidates for /i,
    "चयनित (शॉर्टलिस्ट) अभ्यर्थियों की सूची: ",
  ],
  [/^Walk-In-Interview for /i, "वॉक-इन-इंटरव्यू: "],
  [
    /^One Week Online Short-Term Course on /i,
    "एक सप्ताह का ऑनलाइन अल्पकालिक पाठ्यक्रम: ",
  ],
  [/^Online Short-Term Course on /i, "ऑनलाइन अल्पकालिक पाठ्यक्रम: "],
  [
    /\bIndian Institute of Information Technology,?\s*Lucknow\b/gi,
    "भारतीय सूचना प्रौद्योगिकी संस्थान, लखनऊ",
  ],
];

export function localizeNewsTitleHi(slug: string, title: string): string {
  const curated = NEWS_CURATED_HI[slug];
  if (curated) return curated.title;
  // Preserve academic paper citations verbatim (contain DOI: or ISSN/ISBN)
  if (/DOI:|ISSN\/ISBN/i.test(title)) return title;
  let out = title;
  for (const [re, rep] of NEWS_PHRASE_REPLACEMENTS) {
    out = out.replace(re, rep);
  }
  return out;
}

const AUDIT_ACTIONS_HI: Record<string, string> = {
  "Marks workbook imported": "अंक कार्यपुस्तिका आयात की गई",
  "Faculty submitted CS301 for moderation":
    "संकाय ने CS301 के अंक मॉडरेशन हेतु जमा किए",
  "Exam Cell returned marks for correction":
    "परीक्षा प्रकोष्ठ ने संशोधन हेतु अंक वापस किए",
  "Exam Cell approved grades": "परीक्षा प्रकोष्ठ ने ग्रेड अनुमोदित किए",
  "Results published locally; email dispatch simulated":
    "परिणाम स्थानीय रूप से प्रकाशित; ईमेल प्रेषण अनुकरणित",
  "Bank workbook reconciled": "बैंक कार्यपुस्तिका का मिलान पूर्ण हुआ",
  "Student initiated no-dues request": "छात्र ने नो-ड्यूज़ अनुरोध प्रारंभ किया",
  "Clearance clarification requested": "क्लियरेंस हेतु स्पष्टीकरण मांगा गया",
  "Student service request created": "छात्र सेवा अनुरोध बनाया गया",
  "Homepage content updated": "मुख्य पृष्ठ सामग्री अद्यतन की गई",
  "Notice published locally": "सूचना स्थानीय रूप से प्रकाशित की गई",
  "Tender status changed": "निविदा की स्थिति बदली गई",
  "Demo tender created": "डेमो निविदा बनाई गई",
  "Permission preview changed": "अनुमति पूर्वावलोकन बदला गया",
  "Demo user role changed": "डेमो उपयोगकर्ता भूमिका बदली गई",
  "Demo user status changed": "डेमो उपयोगकर्ता स्थिति बदली गई",
  "Demo user created": "डेमो उपयोगकर्ता जोड़ा गया",
  "Syllabus edited": "पाठ्यक्रम विवरण संपादित किया गया",
  "Media image added": "मीडिया चित्र जोड़ा गया",
  "Brochure replacement selected": "विवरणिका प्रतिस्थापन चयनित किया गया",
  "Demo request created": "डेमो अनुरोध बनाया गया",
};

/**
 * Localizes stored demo audit trail strings into Hindi while preserving timestamps and identifiers.
 */
export function getLocalizedAuditEntry(
  entry: string,
  lang: "en" | "hi",
): string {
  if (lang === "en") return entry;
  const sep = entry.includes(" · ")
    ? " · "
    : entry.includes(" — ")
      ? " — "
      : "";
  const idx = sep ? entry.indexOf(sep) : -1;
  const prefix = idx >= 0 ? entry.slice(0, idx + sep.length) : "";
  const action = idx >= 0 ? entry.slice(idx + sep.length) : entry;

  if (AUDIT_ACTIONS_HI[action]) {
    return `${prefix}${AUDIT_ACTIONS_HI[action]}`;
  }

  const feeMatch = action.match(/^Accounts reconciled (.+)$/);
  if (feeMatch) {
    return `${prefix}लेखा अनुभाग ने ${FEE_CATEGORIES_HI[feeMatch[1]] || feeMatch[1]} का मिलान किया`;
  }

  const stageMatch = action.match(/^(.+) approved (.+)$/);
  if (stageMatch) {
    const roleLabel = ROLES_HI[stageMatch[1]] || stageMatch[1];
    const stageLabel = STAGES_HI[stageMatch[2]] || stageMatch[2];
    return `${prefix}${roleLabel} ने ${stageLabel} स्वीकृत किया`;
  }

  return entry;
}
