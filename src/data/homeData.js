import heroImage from "../assets/figma_images/Lcamvfjkyrgs2yhfureuelt8opng.png"
import aboutImage from "../assets/figma_images/A7xfda7ns6zbhhh6v3cormtdxvqjpg.png"
import impactCardOne from "../assets/figma_images/I8u5spydreezszls9gnylyxh9sjpg.png"
import impactCardTwo from "../assets/figma_images/Wtpwxx1zbfnqkyfzpnmzwhzsdkjpg.png"
import impactCardThree from "../assets/figma_images/Nphnkxetodyecxlvwqptwy6c5yepng.png"
import impactCardFour from "../assets/figma_images/Bfxkbynaomt8zyk0v38ksuvspng.png"
import howImage from "../assets/figma_images/Xzfyehifp4uo5ieq9da7ammpuwjpeg.png"
import featureTwo from "../assets/figma_images/Ytyqzwdekp9xjlqbwf8dmwnxwspng.png"
import featureThree from "../assets/figma_images/Rfyfcmfoze8cprpwcfnvbpzbcmpng.png"
import featureFour from "../assets/figma_images/Vniufjmssaxh18yjysusrixajgwpng.png"
import featureFive from "../assets/figma_images/Fodaadw27lzs58hvos6hkgaspng.png"
import featureSix from "../assets/figma_images/Z9oggzdbbnzhy4soxmllwhpebdyjpeg.png"
import whyHero from "../assets/figma_images/Pa5ohgx8svthjv9g1utf8xb8gjpg.png"
import whyCardOne from "../assets/figma_images/Qjyr5cney5ezda18lphjlbyszsypng.png"
import whyCardTwo from "../assets/figma_images/Nfa0gx67yhbw6sc1pgrjklffkx0png.png"
import galleryOne from "../assets/figma_images/Wclnjjqbeyiu1a3aonf7bbl9qojpg.png"
import galleryTwo from "../assets/figma_images/Ktp978phpk0iepcooraf2wndgsjpg.png"
import galleryThree from "../assets/figma_images/Yup0khoh6jikca1ad9mojcjb7mpng.png"
import galleryFour from "../assets/figma_images/Z8p1l98ctv1y2rvfjjl5mxlbujpg.png"
import galleryFive from "../assets/figma_images/Oycgkrm8ddksxleodq5ljiqre0ejpg.png"
import gallerySix from "../assets/figma_images/9mbygbc9zf01mtoposg9sinowpng.png"
import gallerySeven from "../assets/figma_images/Jsxivauf0y6rgiwbjpdmzql0wajpeg.png"
import solutionLeft from "../assets/figma_images/Wtpwxx1zbfnqkyfzpnmzwhzsdkjpg.png"
import solutionRight from "../assets/figma_images/Jqq8rvwe1behbjx5i86esoeeqpng.png"

const featureOne = heroImage

export const languageOptions = [
  { value: "en", label: "English" },
  { value: "ko", label: "한국어" },
  { value: "mn", label: "Монгол" },
]

export const assets = {
  heroImage,
  aboutImage,
  impactCardOne,
  impactCardTwo,
  impactCardThree,
  impactCardFour,
  howImage,
  featureOne,
  featureTwo,
  featureThree,
  featureFour,
  featureFive,
  featureSix,
  whyHero,
  whyCardOne,
  whyCardTwo,
  galleryOne,
  galleryTwo,
  galleryThree,
  galleryFour,
  galleryFive,
  gallerySix,
  gallerySeven,
  solutionLeft,
  solutionRight,
}

export const translations = {
  en: {
    nav: {
      brand: "CARDO",
      items: ["Home", "Features", "How it works", "Contact", "FAQ"],
      cta: "Download the app",
      languageLabel: "Language",
      themeLight: "Light",
      themeDark: "Dark",
      themeAria: "Toggle theme",
    },
    hero: {
      badge: "NEW",
      badgeText: "The Modern Way to Share Your Identity",
      title: "Your First Impression,\nNow Digital.",
      description:
        "Cardo helps you create AI-powered digital business cards, share them instantly via QR or NFC, and keep your professional information always up to date without paper, reprints, or outdated details.",
      primaryCta: "Get Started",
      secondaryCta: "See How it Works",
      stats: [
        { label: "Active users", value: "240K+" },
        { label: "Cards shared", value: "3.2M" },
        { label: "Countries", value: "52" },
      ],
    },
    about: {
      label: "About Cardo",
      title: "Building Smarter Ways,\nCreating Impressions!",
      description:
        "Cardo is a digital business card platform that helps professionals share their identity, manage contacts, and keep information always up to date using AI and cloud technology.",
      bullets: [
        "Scan and digitize paper business cards with OCR",
        "AI-powered digital business cards and branding",
        "Personalized digital business card design",
        "Real-time updates synced across your network",
      ],
      cta: "Learn More",
      trust: "Trusted by modern professionals",
    },
    impact: {
      label: "Impact",
      title: "Real Results from\nDigital Connections",
      description:
        "See how Cardo improves the way professionals share and manage their business cards.",
      cta: "View About Cardo",
      cards: [
        {
          title: "Always Up-To-Date Information",
          badge: "Fresh",
          description:
            "Update your details once and ensure everyone stays aligned with the latest version instantly.",
          tags: ["Real-Time Sync", "Cloud Based"],
        },
        {
          title: "Smarter Card Organization",
          badge: "AI",
          description:
            "AI automatically recognizes, digitizes, and organizes business cards for faster access and search.",
          tags: ["AI OCR", "Smart Recognition"],
        },
        {
          title: "Instant Professional Connections",
          badge: "New",
          description:
            "Share your identity in seconds using NFC or QR—no paper, no friction, no missed connections.",
          tags: ["NFC & QR Sharing", "One-Tap Access"],
        },
      ],
    },
    how: {
      label: "How it Works",
      title: "We make it easy to\nbring your ideas to life...",
      description:
        "Cardo makes it easy to create, share, and manage your professional identity from your first digital card to a growing network of connections.",
      steps: [
        {
          stage: "Stage 1",
          title: "Get Started",
          description:
            "Create your Cardo account and set up your professional profile.",
          tags: ["Quick Sign Up", "Profile Setup"],
        },
        {
          stage: "Stage 2",
          title: "Create & Digitize",
          description:
            "Build your digital business card using templates or AI, and scan paper cards instantly.",
          tags: ["AI Card Generation", "OCR Scanning"],
        },
        {
          stage: "Stage 3",
          title: "Share & Stay Updated",
          description:
            "Share your digital card via QR, link, or NFC with automatic updates.",
          tags: ["Real-Time Sync", "Contact Management"],
          cta: "Get Started with Cardo",
        },
      ],
    },
    features: {
      label: "Features",
      title: "Unlimited Features\nDelivered in a Second!",
      description:
        "Cardo combines AI, cloud sync, and smart sharing to help you create, manage, and grow your professional network effortlessly.",
      cta: "View About Cardo",
      items: [
        {
          title: "AI-Powered Branding & Cards",
          subtitle: "Digital identity",
          badge: "New",
          description:
            "Generate professional brand identity, logos, and digital business cards ready to use anytime.",
        },
        {
          title: "Customizable Digital Cards",
          subtitle: "Flexible templates",
          badge: "New",
          description:
            "Create and manage digital business cards with layouts designed to match your role and brand.",
        },
        {
          title: "Automatic Contact Saving",
          subtitle: "One-tap save",
          description:
            "Save received business card details directly to your phone contacts in one tap.",
        },
        {
          title: "Instant QR & Link Sharing",
          subtitle: "Easy sharing",
          description:
            "Share your digital business card instantly using QR codes or links.",
        },
        {
          title: "Real-Time Sync & Updates",
          subtitle: "Always up to date",
          description:
            "Any change you make is instantly synced across your entire network.",
        },
        {
          title: "Network Analytics & Insights",
          subtitle: "Smart visibility",
          badge: "New",
          description:
            "Visualize your connections and understand networking activity to grow relationships.",
        },
      ],
    },
    why: {
      label: "Why Cardo",
      title: "More Than a Digital Business Card",
      subtitle: "A smarter way to connect.",
      chips: [
        "NFC & QR Sharing",
        "One-Tap Contact Save",
        "Real-Time Updates",
        "Cloud Synced",
        "AI Card Scanning",
        "Always Up-to-Date",
        "Secure by Design",
        "User-Friendly",
      ],
      cards: [
        {
          title: "Agency-style, vague promise",
          description:
            "Cardo helps professionals share, manage, and update business information instantly without paper or friction.",
          ctaPrimary: "Get Started Free",
          ctaSecondary: "Learn More",
        },
        {
          title: "Never Lose a Contact",
          badge: "New",
          description:
            "Every card you receive is saved securely in your digital wallet, making follow-ups effortless.",
        },
        {
          title: "Always Up-to-Date",
          badge: "New",
          description:
            "Update your details once and ensure everyone you’ve shared with sees the latest instantly.",
        },
        {
          title: "Create & Share in Seconds",
          description:
            "Set up your digital card in minutes and start sharing instantly with no printing delays.",
        },
        {
          title: "Smart Card Organization (AI)",
          badge: "New",
          description:
            "AI and OCR recognize and organize business cards automatically for faster search.",
        },
      ],
    },
    gallery: {
      label: "Cardo in the Real World",
      title: "Trusted Worldwide",
      subtitle: "A smarter way to share\nyour digital identity.",
      description:
        "Get your site live in no time with professional setup and expert support in an easy way.",
      cta: "Explore How Cardo is Used",
    },
    solution: {
      label: "Solution",
      title: "A Smarter Way to Manage",
      subtitle: "Business Cards and Connections",
      description:
        "Traditional paper cards and basic QR codes no longer meet the needs of modern professionals. Cardo replaces them with a smarter, always-connected digital experience.",
      left: {
        label: "Traditional",
        title: "Paper & Static Cards",
        tags: ["Manual Updates", "Easy to Lose"],
        bullets: [
          "Easy to lose or damage",
          "Requires reprinting for any update",
          "Hard to organize and search",
          "Limited branding and flexibility",
          "No real-time updates",
        ],
        cta: "Why This No Longer Works",
      },
      right: {
        label: "Cardo Solution",
        title: "Smart Digital Way",
        tags: ["AI + OCR", "Cloud Sync"],
        bullets: [
          "Securely stored in the cloud",
          "Automatic updates across all connections",
          "OCR-powered card scanning and organization",
          "Instant sharing via QR, link, or NFC",
          "Centralized contact management",
        ],
        cta: "Get Started with Cardo",
      },
    },
    testimonials: {
      label: "Testimonial",
      title: "Customer Reviews About",
      subtitle: "Work, Usability and Design.",
      description:
        "Hear from our happy clients! See how we’ve helped them achieve their goals.",
      cta: "View About Cardo",
      items: [
        {
          name: "John Smith",
          role: "CEO",
          company: "Innovate Solutions",
          quote:
            "Cardo completely replaced our paper business cards. Sharing contacts is instant, and follow-ups are finally organized in one place.",
        },
        {
          name: "Emily Davis",
          role: "Product Manager",
          company: "Nexus Digital",
          quote:
            "Updating my details once and having it sync everywhere is a game-changer. No more outdated cards or missed connections.",
        },
        {
          name: "David Lee",
          role: "Founder",
          company: "GreenLeaf Enterprises",
          quote:
            "We use Cardo across our entire sales team. It's faster, cleaner, and makes every introduction feel more professional.",
        },
        {
          name: "Mark Thompson",
          role: "Creative Director",
          company: "PixelWorks Studio",
          quote:
            "I love how simple it is. Scan, save, and connect—Cardo removes all friction.",
        },
        {
          name: "Brian Clark",
          role: "Team Lead",
          company: "Mandro Designs",
          quote:
            "The real-time sync helps us stay connected after events without manual work.",
        },
        {
          name: "Daniel Carter",
          role: "Founder",
          company: "Fusion Studios",
          quote:
            "Cardo isn’t just a digital card — it’s a smarter way to manage relationships.",
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Frequently\nAsked Questions",
      description:
        "Have questions? Our FAQ section has you covered with quick answers.",
      items: [
        "What do I need to get started?",
        "What kind of customization is available?",
        "How easy is it to edit for beginners?",
        "Can I update my information after sharing my card?",
        "Do I need to know how to code or design?",
        "How does Cardo handle paper business cards?",
      ],
    },
    cta: {
      label: "Get Started",
      title: "A Better Way to\nShare Your Business Card",
      description:
        "Create, share, and manage your digital business card with ease. Everything you need in one place.",
      button: "Download the app",
    },
    footer: {
      title: "Stay updated with product updates, features, and improvements.",
      emailPlaceholder: "Enter your email",
      subscribe: "Subscribe Us",
      pages: ["Home", "Features", "How it works", "Contact", "FAQ"],
      social: ["Twitter (X)", "Instagram", "YouTube"],
      statLabel: "Cards Shared",
      statValue: "360,109",
      legal: "© 2026 Cardo Inc. All rights reserved.",
      links: ["Terms & Conditions", "Privacy Policy"],
      badge: "Made in Framer",
    },
  },
  ko: {
    nav: {
      brand: "CARDO",
      items: ["홈", "기능", "사용 방법", "문의", "FAQ"],
      cta: "앱 다운로드",
      languageLabel: "언어",
      themeLight: "라이트",
      themeDark: "다크",
      themeAria: "테마 전환",
    },
    hero: {
      badge: "NEW",
      badgeText: "정체성을 공유하는 현대적인 방법",
      title: "첫인상,\n이제 디지털로.",
      description:
        "Cardo는 AI 기반 디지털 명함을 만들고 QR 또는 NFC로 즉시 공유하며, 종이 없이 최신 정보를 유지할 수 있도록 돕습니다.",
      primaryCta: "시작하기",
      secondaryCta: "작동 방식 보기",
      stats: [
        { label: "활성 사용자", value: "240K+" },
        { label: "공유된 카드", value: "3.2M" },
        { label: "사용 국가", value: "52" },
      ],
    },
    about: {
      label: "Cardo 소개",
      title: "더 똑똑한 방식으로,\n인상을 만듭니다!",
      description:
        "Cardo는 전문인의 정체성을 공유하고 연락처를 관리하며 정보를 최신으로 유지하는 디지털 명함 플랫폼입니다.",
      bullets: [
        "OCR로 종이 명함을 스캔 및 디지털화",
        "AI 기반 디지털 명함 및 브랜딩",
        "개인화된 명함 디자인",
        "네트워크 전반에 실시간 업데이트",
      ],
      cta: "더 알아보기",
      trust: "현대 전문가들이 신뢰하는 서비스",
    },
    impact: {
      label: "임팩트",
      title: "디지털 연결의\n실질적 성과",
      description:
        "Cardo가 전문가들의 공유와 관리 방식을 어떻게 개선하는지 확인하세요.",
      cta: "Cardo 자세히 보기",
      cards: [
        {
          title: "항상 최신 정보",
          badge: "Fresh",
          description:
            "정보를 한 번만 업데이트하면 모든 사람이 최신 버전을 즉시 확인합니다.",
          tags: ["실시간 동기화", "클라우드 기반"],
        },
        {
          title: "더 스마트한 카드 정리",
          badge: "AI",
          description:
            "AI가 명함을 인식, 디지털화, 정리하여 빠른 검색을 지원합니다.",
          tags: ["AI OCR", "스마트 인식"],
        },
        {
          title: "즉각적인 연결",
          badge: "New",
          description:
            "NFC 또는 QR로 몇 초 만에 공유—종이 없이 빠르게 연결됩니다.",
          tags: ["NFC & QR 공유", "원탭 접근"],
        },
      ],
    },
    how: {
      label: "사용 방법",
      title: "아이디어를 쉽게\n현실로 만듭니다...",
      description:
        "Cardo는 첫 디지털 카드부터 성장하는 네트워크까지 쉽고 빠르게 관리합니다.",
      steps: [
        {
          stage: "단계 1",
          title: "시작하기",
          description: "계정을 만들고 프로필을 설정하세요.",
          tags: ["빠른 가입", "프로필 설정"],
        },
        {
          stage: "단계 2",
          title: "생성 및 디지털화",
          description: "템플릿 또는 AI로 카드 생성, 종이 명함 스캔.",
          tags: ["AI 카드 생성", "OCR 스캔"],
        },
        {
          stage: "단계 3",
          title: "공유 및 업데이트",
          description: "QR/링크/NFC로 공유하고 자동으로 최신 유지.",
          tags: ["실시간 동기화", "연락처 관리"],
          cta: "Cardo 시작하기",
        },
      ],
    },
    features: {
      label: "기능",
      title: "무제한 기능을\n순식간에 제공",
      description:
        "Cardo는 AI와 클라우드 동기화로 네트워크를 성장시킵니다.",
      cta: "Cardo 자세히 보기",
      items: [
        {
          title: "AI 기반 브랜딩 및 카드",
          subtitle: "디지털 정체성",
          badge: "New",
          description: "브랜드 아이덴티티와 명함을 즉시 생성합니다.",
        },
        {
          title: "맞춤형 디지털 카드",
          subtitle: "유연한 템플릿",
          badge: "New",
          description: "역할과 브랜드에 맞게 카드 레이아웃을 구성합니다.",
        },
        {
          title: "자동 연락처 저장",
          subtitle: "원탭 저장",
          description: "받은 명함 정보를 원탭으로 저장합니다.",
        },
        {
          title: "즉시 QR 및 링크 공유",
          subtitle: "쉬운 공유",
          description: "QR 또는 링크로 바로 공유하세요.",
        },
        {
          title: "실시간 동기화 및 업데이트",
          subtitle: "항상 최신",
          description: "변경 사항이 즉시 네트워크에 반영됩니다.",
        },
        {
          title: "네트워크 분석 및 인사이트",
          subtitle: "스마트 가시성",
          badge: "New",
          description: "연결 상태를 시각화해 관계를 확장합니다.",
        },
      ],
    },
    why: {
      label: "왜 Cardo",
      title: "디지털 명함 그 이상",
      subtitle: "더 똑똑한 연결 방식.",
      chips: [
        "NFC & QR 공유",
        "원탭 연락처 저장",
        "실시간 업데이트",
        "클라우드 동기화",
        "AI 카드 스캔",
        "항상 최신",
        "보안 설계",
        "사용자 친화적",
      ],
      cards: [
        {
          title: "세련된 브랜드 경험",
          description:
            "Cardo는 종이 없이 즉시 공유하고 정보를 업데이트합니다.",
          ctaPrimary: "무료로 시작",
          ctaSecondary: "더 알아보기",
        },
        {
          title: "연락처 분실 방지",
          badge: "New",
          description:
            "받은 명함은 디지털 지갑에 안전하게 저장됩니다.",
        },
        {
          title: "항상 최신",
          badge: "New",
          description:
            "정보를 한 번 업데이트하면 모두 최신 버전을 확인합니다.",
        },
        {
          title: "몇 초 만에 공유",
          description:
            "몇 분 만에 명함을 만들고 바로 공유할 수 있습니다.",
        },
        {
          title: "스마트 카드 정리(AI)",
          badge: "New",
          description:
            "AI와 OCR로 명함을 자동 정리하여 빠르게 검색합니다.",
        },
      ],
    },
    gallery: {
      label: "Cardo in the Real World",
      title: "전 세계에서 신뢰받는",
      subtitle: "더 똑똑한 방식으로\n디지털 정체성을 공유합니다.",
      description:
        "전문적인 설정과 지원으로 빠르게 사이트를 오픈하세요.",
      cta: "Cardo 활용 사례 보기",
    },
    solution: {
      label: "솔루션",
      title: "더 스마트한 방식으로",
      subtitle: "명함과 연결을 관리합니다",
      description:
        "종이 명함과 기본 QR 코드는 현대적 요구를 충족하지 못합니다.",
      left: {
        label: "Traditional",
        title: "종이 & 정적 카드",
        tags: ["수동 업데이트", "쉽게 분실"],
        bullets: [
          "분실 또는 손상 위험",
          "업데이트 시 재인쇄 필요",
          "정리와 검색이 어려움",
          "제한된 브랜딩",
          "실시간 업데이트 없음",
        ],
        cta: "이 방식이 부족한 이유",
      },
      right: {
        label: "Cardo Solution",
        title: "스마트 디지털 방식",
        tags: ["AI + OCR", "클라우드 동기화"],
        bullets: [
          "클라우드에 안전하게 저장",
          "모든 연결에 자동 업데이트",
          "OCR 스캔 및 자동 정리",
          "QR/링크/NFC 즉시 공유",
          "중앙 집중형 연락처 관리",
        ],
        cta: "Cardo 시작하기",
      },
    },
    testimonials: {
      label: "후기",
      title: "고객 리뷰",
      subtitle: "업무, 사용성 및 디자인.",
      description:
        "Cardo를 통해 목표를 달성한 고객들의 이야기를 들어보세요.",
      cta: "Cardo 소개 보기",
      items: [
        {
          name: "John Smith",
          role: "CEO",
          company: "Innovate Solutions",
          quote: "Cardo로 종이 명함을 완전히 대체했습니다.",
        },
        {
          name: "Emily Davis",
          role: "Product Manager",
          company: "Nexus Digital",
          quote: "정보를 한 번만 바꿔도 모두 동기화됩니다.",
        },
        {
          name: "David Lee",
          role: "Founder",
          company: "GreenLeaf Enterprises",
          quote: "팀 전체가 Cardo를 사용하며 더 전문적으로 보입니다.",
        },
        {
          name: "Mark Thompson",
          role: "Creative Director",
          company: "PixelWorks Studio",
          quote: "스캔하고 저장하고 연결하는 과정이 정말 쉽습니다.",
        },
        {
          name: "Brian Clark",
          role: "Team Lead",
          company: "Mandro Designs",
          quote: "실시간 동기화 덕분에 업무가 간편해졌습니다.",
        },
        {
          name: "Daniel Carter",
          role: "Founder",
          company: "Fusion Studios",
          quote: "Cardo는 관계를 관리하는 더 똑똑한 방법입니다.",
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "자주 묻는\n질문",
      description: "궁금한 점이 있으신가요? 빠르게 확인하세요.",
      items: [
        "시작하려면 무엇이 필요한가요?",
        "어떤 맞춤 설정이 가능한가요?",
        "초보자도 쉽게 편집할 수 있나요?",
        "카드를 공유한 후 정보를 업데이트할 수 있나요?",
        "코딩이나 디자인 지식이 필요한가요?",
        "종이 명함은 어떻게 처리하나요?",
      ],
    },
    cta: {
      label: "시작하기",
      title: "더 나은 방식으로\n명함을 공유하세요",
      description:
        "디지털 명함을 쉽게 만들고 공유하며 관리하세요.",
      button: "앱 다운로드",
    },
    footer: {
      title: "제품 업데이트와 기능 소식을 받아보세요.",
      emailPlaceholder: "이메일 입력",
      subscribe: "구독하기",
      pages: ["홈", "기능", "사용 방법", "문의", "FAQ"],
      social: ["Twitter (X)", "Instagram", "YouTube"],
      statLabel: "공유된 카드",
      statValue: "360,109",
      legal: "© 2026 Cardo Inc. All rights reserved.",
      links: ["이용약관", "개인정보 처리방침"],
      badge: "Made in Framer",
    },
  },
  mn: {
    nav: {
      brand: "CARDO",
      items: ["Нүүр", "Онцлог", "Хэрхэн ажиллах", "Холбоо", "FAQ"],
      cta: "Апп татах",
      languageLabel: "Хэл",
      themeLight: "Гэрэл",
      themeDark: "Харанхуй",
      themeAria: "Сэдэв солих",
    },
    hero: {
      badge: "NEW",
      badgeText: "Өөрийгөө танилцуулах шинэ арга",
      title: "Анхны сэтгэгдэл,\nодоо дижитал.",
      description:
        "Cardo нь AI-д суурилсан дижитал нэрийн хуудас үүсгэж, QR/NFC-р шууд хуваалцаж, мэдээллээ үргэлж шинэ байлгах боломж олгоно.",
      primaryCta: "Эхлэх",
      secondaryCta: "Хэрхэн ажиллахыг үзэх",
      stats: [
        { label: "Идэвхтэй хэрэглэгч", value: "240K+" },
        { label: "Хуваалцсан карт", value: "3.2M" },
        { label: "Улс", value: "52" },
      ],
    },
    about: {
      label: "Cardo талаар",
      title: "Илүү ухаалаг аргаар,\nсэтгэгдэл үлдээ!",
      description:
        "Cardo нь мэргэжлийн хүмүүсийн танилцуулга, холбоо барих мэдээллийг AI ба cloud ашиглан шинэчилдэг платформ.",
      bullets: [
        "OCR ашиглан цаасан нэрийн хуудсыг дижитал болгох",
        "AI-д суурилсан дижитал нэрийн хуудас ба брэндинг",
        "Хувийн тохиргоотой нэрийн хуудасны дизайн",
        "Сүлжээгээр шууд шинэчлэлт",
      ],
      cta: "Дэлгэрэнгүй",
      trust: "Орчин үеийн мэргэжилтнүүдийн итгэл",
    },
    impact: {
      label: "Нөлөө",
      title: "Дижитал холбооны\nбодит үр дүн",
      description:
        "Cardo нь мэргэжилтнүүдийн карт хуваалцах аргыг сайжруулдаг.",
      cta: "Cardo талаар үзэх",
      cards: [
        {
          title: "Үргэлж шинэ мэдээлэл",
          badge: "Fresh",
          description:
            "Нэг удаа шинэчилбэл бүгд хамгийн сүүлийн хувилбарыг харах боломжтой.",
          tags: ["Бодит цагийн синк", "Cloud суурь"],
        },
        {
          title: "Ухаалаг зохион байгуулалт",
          badge: "AI",
          description:
            "AI нь нэрийн хуудсыг таньж, дижитал болгож, эмхэлнэ.",
          tags: ["AI OCR", "Ухаалаг таних"],
        },
        {
          title: "Шуурхай холбоо",
          badge: "New",
          description:
            "NFC эсвэл QR ашиглан хэдхэн секундэд хуваалцана.",
          tags: ["NFC & QR хуваалцах", "One-Tap хандалт"],
        },
      ],
    },
    how: {
      label: "Хэрхэн ажилладаг",
      title: "Санаагаа амархан\nамьдруулъя...",
      description:
        "Cardo нь анхны дижитал картаас эхлээд сүлжээгээ өсгөхөд тусална.",
      steps: [
        {
          stage: "Шат 1",
          title: "Эхлэх",
          description: "Бүртгүүлж, профайлаа тохируулна.",
          tags: ["Хурдан бүртгэл", "Профайл тохиргоо"],
        },
        {
          stage: "Шат 2",
          title: "Үүсгэх & Дижиталжуулах",
          description: "AI эсвэл загвараар үүсгээд цаасан карт скан.",
          tags: ["AI карт үүсгэх", "OCR скан"],
        },
        {
          stage: "Шат 3",
          title: "Хуваалцах & Шинэчлэх",
          description: "QR/Link/NFC-р хуваалцаж автоматаар шинэчилнэ.",
          tags: ["Бодит цагийн синк", "Холбоо барих менежмент"],
          cta: "Cardo эхлүүлэх",
        },
      ],
    },
    features: {
      label: "Онцлогууд",
      title: "Хязгааргүй боломж\nнэг агшинд!",
      description:
        "Cardo нь AI болон cloud sync ашиглан сүлжээгээ өсгөхөд тусална.",
      cta: "Cardo талаар үзэх",
      items: [
        {
          title: "AI-тай брэндинг ба карт",
          subtitle: "Дижитал таних тэмдэг",
          badge: "New",
          description: "Брэнд болон нэрийн хуудсыг хурдан үүсгэнэ.",
        },
        {
          title: "Тохируулгатай дижитал карт",
          subtitle: "Уян хатан загвар",
          badge: "New",
          description: "Ажлын байрны өнгө төрхтэй уялдуулна.",
        },
        {
          title: "Автомат контакт хадгалалт",
          subtitle: "Нэг товшилт",
          description: "Ирсэн мэдээллийг нэг товшилтоор хадгална.",
        },
        {
          title: "QR болон линк хуваалцах",
          subtitle: "Хялбар хуваалцах",
          description: "QR эсвэл линк ашиглан шууд хуваалцана.",
        },
        {
          title: "Бодит цагийн синк",
          subtitle: "Үргэлж шинэ",
          description: "Өөрчлөлтүүд шууд сүлжээнд тусна.",
        },
        {
          title: "Сүлжээний анализ ба ойлголт",
          subtitle: "Ухаалаг харагдац",
          badge: "New",
          description: "Холболтоо хараад харилцаагаа өсгөнө.",
        },
      ],
    },
    why: {
      label: "Яагаад Cardo",
      title: "Зөвхөн дижитал нэрийн хуудас биш",
      subtitle: "Илүү ухаалаг холболт.",
      chips: [
        "NFC & QR хуваалцах",
        "Нэг товшилтоор хадгалах",
        "Бодит цагийн шинэчлэлт",
        "Cloud синк",
        "AI карт скан",
        "Үргэлж шинэ",
        "Аюулгүй дизайн",
        "Хэрэглэгчдэд ээлтэй",
      ],
      cards: [
        {
          title: "Орчин үеийн брэндийн мэдрэмж",
          description:
            "Cardo нь цаасгүйгээр мэдээллээ хурдан шинэчилж, хуваалцдаг.",
          ctaPrimary: "Үнэгүй эхлэх",
          ctaSecondary: "Дэлгэрэнгүй",
        },
        {
          title: "Холбоо барих мэдээлэл алдахгүй",
          badge: "New",
          description:
            "Ирсэн картууд дижитал түрийвчинд аюулгүй хадгалагдана.",
        },
        {
          title: "Үргэлж шинэ",
          badge: "New",
          description:
            "Нэг удаа шинэчилбэл бүгд хамгийн сүүлийн хувилбарыг харна.",
        },
        {
          title: "Хэдхэн секундэд хуваалцах",
          description: "Картаа минутын дотор үүсгээд шууд хуваалцана.",
        },
        {
          title: "Ухаалаг зохион байгуулалт (AI)",
          badge: "New",
          description:
            "AI ба OCR нь нэрийн хуудсыг автоматаар таньж эмхэлнэ.",
        },
      ],
    },
    gallery: {
      label: "Бодит хэрэглээ",
      title: "Дэлхий даяар итгэгдсэн",
      subtitle: "Дижитал таних тэмдэгээ\nухаалгаар хуваалц.",
      description:
        "Мэргэжлийн тохируулга ба тусламжаар хурдан ажиллуулна.",
      cta: "Cardo хэрхэн ашиглагддагийг үзэх",
    },
    solution: {
      label: "Шийдэл",
      title: "Илүү ухаалаг арга",
      subtitle: "Нэрийн хуудас ба харилцааг удирдах",
      description:
        "Уламжлалт цаасан карт нь орчин үеийн хэрэгцээг хангахгүй.",
      left: {
        label: "Traditional",
        title: "Цаасан ба статик карт",
        tags: ["Гараар шинэчлэх", "Алдагдах эрсдэл"],
        bullets: [
          "Алдагдах, эвдрэх амархан",
          "Шинэчилбэл дахин хэвлэх шаардлагатай",
          "Эмхлэх, хайх хэцүү",
          "Брэндийн уян хатан байдалгүй",
          "Бодит цагийн шинэчлэлтгүй",
        ],
        cta: "Яагаад хангалтгүй вэ",
      },
      right: {
        label: "Cardo Solution",
        title: "Ухаалаг дижитал арга",
        tags: ["AI + OCR", "Cloud синк"],
        bullets: [
          "Cloud-д аюулгүй хадгална",
          "Автомат шинэчлэлт",
          "OCR скан ба зохион байгуулалт",
          "QR/Link/NFC шууд хуваалцах",
          "Нэгдсэн холбоо барих менежмент",
        ],
        cta: "Cardo эхлүүлэх",
      },
    },
    testimonials: {
      label: "Сэтгэгдэл",
      title: "Хэрэглэгчдийн үнэлгээ",
      subtitle: "Ажил, хэрэглээ ба дизайн.",
      description:
        "Cardo ашигласан хэрэглэгчдийн түүхийг сонсоорой.",
      cta: "Cardo талаар үзэх",
      items: [
        {
          name: "John Smith",
          role: "CEO",
          company: "Innovate Solutions",
          quote: "Cardo нь бидний цаасан картыг бүрэн орлуулсан.",
        },
        {
          name: "Emily Davis",
          role: "Product Manager",
          company: "Nexus Digital",
          quote: "Нэг удаа шинэчлээд бүх газар синк болдог нь гайхалтай.",
        },
        {
          name: "David Lee",
          role: "Founder",
          company: "GreenLeaf Enterprises",
          quote: "Борлуулалтын багт ашиглахад илүү хурдан, цэгцтэй.",
        },
        {
          name: "Mark Thompson",
          role: "Creative Director",
          company: "PixelWorks Studio",
          quote: "Скан, хадгал, холбогд — маш амархан.",
        },
        {
          name: "Brian Clark",
          role: "Team Lead",
          company: "Mandro Designs",
          quote: "Бодит цагийн синк нь ажлыг хөнгөвчилсөн.",
        },
        {
          name: "Daniel Carter",
          role: "Founder",
          company: "Fusion Studios",
          quote: "Cardo бол харилцааг ухаалгаар удирдах арга.",
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Түгээмэл\nасуултууд",
      description: "Түгээмэл асуултын хариултуудыг эндээс үзээрэй.",
      items: [
        "Эхлэхэд юу хэрэгтэй вэ?",
        "Ямар тохируулга хийх боломжтой вэ?",
        "Анхан шатныханд засварлахад амархан уу?",
        "Хуваалцсаны дараа мэдээллээ шинэчилж болох уу?",
        "Код бичих эсвэл дизайн мэдэх шаардлагатай юу?",
        "Цаасан нэрийн хуудсыг яаж шийдэх вэ?",
      ],
    },
    cta: {
      label: "Эхлэх",
      title: "Нэрийн хуудсаа\nухаалгаар хуваалц",
      description:
        "Дижитал нэрийн хуудас үүсгэж, хуваалцаж, удирдах бүх зүйл нэг дор.",
      button: "Апп татах",
    },
    footer: {
      title: "Бүтээгдэхүүний шинэчлэлтүүдийг аваарай.",
      emailPlaceholder: "Имэйлээ оруулна уу",
      subscribe: "Бүртгүүлэх",
      pages: ["Нүүр", "Онцлог", "Хэрхэн ажиллах", "Холбоо", "FAQ"],
      social: ["Twitter (X)", "Instagram", "YouTube"],
      statLabel: "Хуваалцсан карт",
      statValue: "360,109",
      legal: "© 2026 Cardo Inc. All rights reserved.",
      links: ["Үйлчилгээний нөхцөл", "Нууцлалын бодлого"],
      badge: "Made in Framer",
    },
  },
}
