import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type Language = "pl" | "en" | "de" | "ru"

type Copy = {
  frame: string
  nav: string[]
  language: string
  openMenu: string
  closeMenu: string
  search: string
  hero: {
    eyebrow: string
    lineOne: string
    lineTwo: string
    process: string
    primary: string
    secondary: string
  }
  services: { title: string; description: string }[]
  learnMore: string
  about: {
    eyebrow: string
    titleOne: string
    titleTwo: string
    textOne: string
    textTwo: string
  }
  cta: {
    eyebrow: string
    titleOne: string
    titleTwo: string
    text: string
    button: string
    call: string
  }
  pages: Record<string, { eyebrow: string; title: string; description: string }>
  capabilities: {
    eyebrow: string
    steps: {
      num: string
      title: string
      sub: string
      desc: string
    }[]
  }


  solutions: {
    eyebrow: string
    titleOne: string
    titleTwo: string
    intro: string
    button: string
    cards: {
      title: string
      desc: string
    }[]
  }


  whyLean: {
    eyebrow: string
    titleOne: string
    titleTwo: string
    description: string
    button: string
    advantages: {
      num: string
      title: string
      desc: string
    }[]
  }


  footer: {
    descriptionOne: string
    descriptionTwo: string
    navigation: string
    servicesHeading: string
    contactHeading: string
    services: string[]
    copyright: string
    legal: {
      privacy: string
      terms: string
      gdpr: string
    }
  }

  machines: [string, string][]

}

const copy: Record<Language, Copy> = {
  pl: {
    frame: "LEAN SYSTEMS — INŻYNIERIA PRZEMYSŁOWA",
    nav: [
      "Strona główna",
      "Produkty",
      "Usługi",
      "Realizacje",
      "Park maszynowy",
      "Kontakt",
    ],
    language: "Język",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    search: "Szukaj",
    hero: {
      eyebrow: "Inżynieria przemysłowa",
      lineOne: "Od pomysłu",
      lineTwo: "do gotowej maszyny",
      process: "Projektujemy. Wytwarzamy. Uruchamiamy. Wspieramy.",
      primary: "Poznaj nasze możliwości",
      secondary: "Nasze realizacje",
    },
    services: [
      [
        "Obróbka CNC i komponenty",
        "Toczenie, frezowanie i szlifowanie dla wymagających specyfikacji.",
      ],
      [
        "Budowa maszyn na zamówienie",
        "Kompleksowa realizacja od projektu do gotowej maszyny produkcyjnej.",
      ],
      [
        "Spawanie konstrukcji",
        "Spawalnictwo MIG/TIG, ramy nośne, konstrukcje stalowe i aluminium.",
      ],
      [
        "Serwis i modernizacje",
        "Utrzymanie ruchu, modernizacje linii i wsparcie techniczne po uruchomieniu.",
      ],
    ].map(([title, description]) => ({ title, description })),
    learnMore: "Dowiedz się więcej",
    about: {
      eyebrow: "O nas",
      titleOne: "Partner w rozwoju",
      titleTwo: "Twojej produkcji",
      textOne:
        "LEAN SYSTEMS to zespół inżynierów i praktyków, którzy łączą doświadczenie, nowoczesny park maszynowy i podejście projektowe, aby dostarczać niezawodne rozwiązania dla przemysłu.",
      textTwo:
        "Realizujemy projekty od koncepcji i dokumentacji, przez wytwarzanie i integrację, aż po uruchomienie na linii produkcyjnej klienta i długoterminowe wsparcie serwisowe.",
    },
    cta: {
      eyebrow: "Kontakt",
      titleOne: "Porozmawiajmy",
      titleTwo: "o Twoim projekcie",
      text: "Opowiedz nam o swoim procesie lub problemie produkcyjnym. Zaproponujemy rozwiązanie dopasowane do Twoich potrzeb.",
      button: "Skontaktuj się z nami",
      call: "lub zadzwoń:",
    },
    pages: {
      produkty: {
        eyebrow: "Produkty",
        title: "Rozwiązania dla nowoczesnej produkcji",
        description:
          "Projektujemy stanowiska i urządzenia przemysłowe, które zwiększają wydajność, bezpieczeństwo oraz powtarzalność procesów.",
      },
      uslugi: {
        eyebrow: "Usługi",
        title: "Kompetencje od projektu po uruchomienie",
        description:
          "Łączymy precyzyjną obróbkę, wykonawstwo i integrację w jeden odpowiedzialny proces realizacyjny.",
      },
      realizacje: {
        eyebrow: "Realizacje",
        title: "Maszyny stworzone dla realnych procesów",
        description:
          "Poznaj przykłady rozwiązań powstających na styku konstrukcji, automatyki i potrzeb produkcji.",
      },
      park: {
        eyebrow: "Park maszynowy",
        title: "Własne zaplecze produkcyjne",
        description:
          "Kontrolujemy jakość i terminy dzięki połączeniu inżynierii z własnym parkiem maszynowym.",
      },
      kontakt: {
        eyebrow: "Kontakt",
        title: "Porozmawiajmy o Twoim projekcie",
        description:
          "Opowiedz nam o wyzwaniu produkcyjnym. Przeanalizujemy proces i zaproponujemy konkretne rozwiązanie.",
      },
    },

    capabilities: {
      eyebrow: "Jak pracujemy",
      steps: [
        {
          num: "01",
          title: "Projekt",
          sub: "Od pomysłu do dokumentacji",
          desc: "Analiza procesu, koncepcja techniczna, dokumentacja 3D/2D, dobór komponentów i weryfikacja wykonalności przed produkcją.",
        },
        {
          num: "02",
          title: "Realizacja",
          sub: "Od projektu do wdrożenia",
          desc: "Obróbka CNC, spawanie, montaż mechaniczny, integracja elektryczna i pneumatyczna, testy funkcjonalne w zakładzie.",
        },
        {
          num: "03",
          title: "Wsparcie",
          sub: "Również po uruchomieniu",
          desc: "Uruchomienie na miejscu u klienta, szkolenia, serwis, modernizacje i długoterminowe wsparcie utrzymania ruchu.",
        },
      ],
    },

    solutions: {
      eyebrow: "Nasze rozwiązania",
      titleOne: "Rozwiązania dopasowane",
      titleTwo: "do Twojej produkcji",
      intro: "Projektujemy i wykonujemy rozwiązania dopasowane do rzeczywistych potrzeb produkcji.",
      button: "Zobacz rozwiązania",
      cards: [
        {
          title: "Stanowiska montażowe",
          desc: "Ergonomiczne stanowiska montażowe z prowadnicami, stojakami na narzędzia, systemami podawania i fixture'ami dostosowanymi do procesu.",
        },
        {
          title: "Transport i manipulacja",
          desc: "Konwejery, przenośniki rolkowe, manipulatory i systemy podawania detali zintegrowane z linią produkcyjną.",
        },
        {
          title: "Zabudowy i osłony",
          desc: "Zabudowy maszyn, ogrodzenia bezpieczeństwa, osłony akustyczne i panele operatorskie w aluminium i stali.",
        },
      ],
    },

    whyLean: {
      eyebrow: "Dlaczego my",
      titleOne: "Dlaczego",
      titleTwo: "LEAN SYSTEMS?",
      description: "Wybierają nas firmy, które chcą partnera rozumiejącego produkcję — nie tylko dostawcę.",
      button: "Poznaj zespół",
      advantages: [
        {
          num: "01",
          title: "Doświadczenie inżynierskie",
          desc: "Ponad 15 lat realizacji projektów przemysłowych. Znamy wyzwania produkcji z autopsji.",
        },
        {
          num: "02",
          title: "Własny park maszynowy",
          desc: "Pełna kontrola nad procesem wytwarzania. Frezarki CNC 5-osiowe, tokarki, wycinarka laserowa.",
        },
        {
          num: "03",
          title: "Rozwiązania dopasowane do procesu",
          desc: "Każda maszyna i każde stanowisko projektowane z myślą o Twoim konkretnym procesie.",
        },
        {
          num: "04",
          title: "Wsparcie od projektu po uruchomienie",
          desc: "Jeden partner przez cały czas realizacji. Dokumentacja, wytwarzanie, montaż, uruchomienie, serwis.",
        },
      ],
    },

    footer: {
      descriptionOne: "Tworzymy rozwiązania,",
      descriptionTwo: "które pracują.",
      navigation: "Nawigacja",
      servicesHeading: "Usługi",
      contactHeading: "Kontakt",
      services: [
        "Obróbka CNC",
        "Budowa maszyn",
        "Spawalnictwo",
        "Automatyzacja",
        "Serwis",
      ],
      copyright: "Wszelkie prawa zastrzeżone.",
      legal: {
        privacy: "Polityka prywatności",
        terms: "Regulamin",
        gdpr: "RODO",
      },
    },


    machines: [
      [
        "CNC 5-osiowe",
        "Precyzyjne frezowanie złożonych detali i oprzyrządowania.",
      ],
      ["Tokarki CNC", "Powtarzalna obróbka elementów obrotowych."],
      [
        "Spawalnia MIG/TIG",
        "Konstrukcje stalowe i aluminiowe wykonywane pod projekt.",
      ],
      [
        "Wycinanie laserowe",
        "Szybkie przygotowanie komponentów do produkcji i montażu.",
      ],
    ],
  },
  en: {
    frame: "LEAN SYSTEMS — INDUSTRIAL ENGINEERING",
    nav: [
      "Home",
      "Products",
      "Services",
      "Projects",
      "Machine park",
      "Contact",
    ],
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    search: "Search",
    hero: {
      eyebrow: "Industrial engineering",
      lineOne: "From concept",
      lineTwo: "to a finished machine",
      process: "We design. We manufacture. We commission. We support.",
      primary: "Explore our capabilities",
      secondary: "Our projects",
    },
    services: [
      [
        "CNC machining & components",
        "Turning, milling and grinding for demanding specifications.",
      ],
      [
        "Custom machine building",
        "End-to-end delivery, from design to a production-ready machine.",
      ],
      [
        "Welded structures",
        "MIG/TIG welding, load-bearing frames, steel and aluminium structures.",
      ],
      [
        "Service & upgrades",
        "Maintenance, line upgrades and technical support after commissioning.",
      ],
    ].map(([title, description]) => ({ title, description })),
    learnMore: "Learn more",
    about: {
      eyebrow: "About us",
      titleOne: "Your partner in",
      titleTwo: "production development",
      textOne:
        "LEAN SYSTEMS is a team of engineers and practitioners combining experience, modern machinery and a design-led approach to deliver dependable industrial solutions.",
      textTwo:
        "We deliver projects from concept and documentation through manufacturing and integration to commissioning on the customer’s production line and long-term service support.",
    },
    cta: {
      eyebrow: "Contact",
      titleOne: "Let’s talk about",
      titleTwo: "your project",
      text: "Tell us about your process or production challenge. We will propose a solution tailored to your needs.",
      button: "Contact us",
      call: "or call:",
    },
    pages: {
      produkty: {
        eyebrow: "Products",
        title: "Solutions for modern production",
        description:
          "We design industrial workstations and equipment that improve efficiency, safety and process repeatability.",
      },
      uslugi: {
        eyebrow: "Services",
        title: "Expertise from design to commissioning",
        description:
          "We combine precision machining, manufacturing and integration in one accountable delivery process.",
      },
      realizacje: {
        eyebrow: "Projects",
        title: "Machines built for real processes",
        description:
          "Explore solutions created at the intersection of engineering, automation and production needs.",
      },
      park: {
        eyebrow: "Machine park",
        title: "In-house manufacturing facilities",
        description:
          "We control quality and lead times by connecting engineering with our own machine park.",
      },
      kontakt: {
        eyebrow: "Contact",
        title: "Let’s talk about your project",
        description:
          "Tell us about your production challenge. We will analyse the process and propose a specific solution.",
      },
    },

    capabilities: {
      eyebrow: "How we work",
      steps: [
        {
          num: "01",
          title: "Design",
          sub: "From idea to documentation",
          desc: "Process analysis, technical concept development, 3D/2D documentation, component selection and feasibility verification before manufacturing.",
        },
        {
          num: "02",
          title: "Manufacturing",
          sub: "From design to implementation",
          desc: "CNC machining, welding, mechanical assembly, electrical and pneumatic integration, and functional testing at our facility.",
        },
        {
          num: "03",
          title: "Support",
          sub: "Even after commissioning",
          desc: "On-site commissioning, training, maintenance, upgrades and long-term technical support.",
        },
      ],
    },


    solutions: {
      eyebrow: "Our solutions",
      titleOne: "Solutions tailored",
      titleTwo: "to your production",
      intro: "We design and manufacture solutions tailored to the real needs of your production processes.",
      button: "Explore solutions",
      cards: [
        {
          title: "Assembly workstations",
          desc: "Ergonomic assembly workstations with guides, tool holders, feeding systems and fixtures tailored to each process.",
        },
        {
          title: "Transport and handling",
          desc: "Conveyors, roller conveyors, manipulators and component feeding systems integrated into production lines.",
        },
        {
          title: "Enclosures and guards",
          desc: "Machine enclosures, safety fencing, acoustic guards and operator panels made from aluminium and steel.",
        },
      ],
    },


    whyLean: {
      eyebrow: "Why choose us",
      titleOne: "Why",
      titleTwo: "LEAN SYSTEMS?",
      description: "Companies choose us because they want a partner who understands production — not just a supplier.",
      button: "Meet our team",
      advantages: [
        {
          num: "01",
          title: "Engineering experience",
          desc: "Over 15 years of industrial project experience. We understand production challenges firsthand.",
        },
        {
          num: "02",
          title: "In-house machine park",
          desc: "Full control over manufacturing. 5-axis CNC milling machines, lathes and laser cutting equipment.",
        },
        {
          num: "03",
          title: "Process-specific solutions",
          desc: "Every machine and workstation is designed around your specific production process.",
        },
        {
          num: "04",
          title: "Support from design to commissioning",
          desc: "One partner throughout the project: documentation, manufacturing, assembly, commissioning and service.",
        },
      ],
    },

    footer: {
      descriptionOne: "We create solutions",
      descriptionTwo: "that work.",
      navigation: "Navigation",
      servicesHeading: "Services",
      contactHeading: "Contact",
      services: [
        "CNC machining",
        "Machine building",
        "Welding",
        "Automation",
        "Technical service",
      ],
      copyright: "All rights reserved.",
      legal: {
        privacy: "Privacy Policy",
        terms: "Terms and Conditions",
        gdpr: "GDPR",
      },
    },


    machines: [
      ["5-axis CNC", "Precision milling of complex parts and tooling."],
      ["CNC lathes", "Repeatable machining of rotational components."],
      [
        "MIG/TIG welding shop",
        "Steel and aluminium structures built to project requirements.",
      ],
      [
        "Laser cutting",
        "Fast component preparation for production and assembly.",
      ],
    ],
  },

  de: {
    frame: "LEAN SYSTEMS — INDUSTRIELLE TECHNIK",
    nav: [
      "Startseite",
      "Produkte",
      "Leistungen",
      "Projekte",
      "Maschinenpark",
      "Kontakt",
    ],
    language: "Sprache",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    search: "Suchen",
    hero: {
      eyebrow: "Industrielle Technik",
      lineOne: "Von der Idee",
      lineTwo: "zur fertigen Maschine",
      process:
        "Wir planen. Wir fertigen. Wir nehmen in Betrieb. Wir unterstützen.",
      primary: "Unsere Kompetenzen",
      secondary: "Unsere Projekte",
    },
    services: [
      [
        "CNC-Bearbeitung & Komponenten",
        "Drehen, Fräsen und Schleifen für anspruchsvolle Spezifikationen.",
      ],
      [
        "Sondermaschinenbau",
        "Komplette Umsetzung vom Entwurf bis zur fertigen Produktionsmaschine.",
      ],
      [
        "Schweißkonstruktionen",
        "MIG/TIG-Schweißen, Traggestelle sowie Stahl- und Aluminiumkonstruktionen.",
      ],
      [
        "Service & Modernisierung",
        "Instandhaltung, Modernisierung von Linien und technischer Support nach der Inbetriebnahme.",
      ],
    ].map(([title, description]) => ({ title, description })),
    learnMore: "Mehr erfahren",
    about: {
      eyebrow: "Über uns",
      titleOne: "Partner für die Entwicklung",
      titleTwo: "Ihrer Produktion",
      textOne:
        "LEAN SYSTEMS ist ein Team aus Ingenieuren und Praktikern. Erfahrung, moderner Maschinenpark und ein projektorientierter Ansatz ergeben zuverlässige Lösungen für die Industrie.",
      textTwo:
        "Wir realisieren Projekte von Konzept und Dokumentation über Fertigung und Integration bis zur Inbetriebnahme beim Kunden und langfristigem Service.",
    },
    cta: {
      eyebrow: "Kontakt",
      titleOne: "Sprechen wir über",
      titleTwo: "Ihr Projekt",
      text: "Erzählen Sie uns von Ihrem Prozess oder Ihrer Produktionsaufgabe. Wir schlagen eine auf Ihre Anforderungen zugeschnittene Lösung vor.",
      button: "Kontakt aufnehmen",
      call: "oder anrufen:",
    },
    pages: {
      produkty: {
        eyebrow: "Produkte",
        title: "Lösungen für die moderne Produktion",
        description:
          "Wir entwickeln industrielle Arbeitsplätze und Anlagen, die Effizienz, Sicherheit und Prozesswiederholbarkeit steigern.",
      },
      uslugi: {
        eyebrow: "Leistungen",
        title: "Kompetenz vom Entwurf bis zur Inbetriebnahme",
        description:
          "Wir verbinden Präzisionsbearbeitung, Fertigung und Integration in einem verantworteten Realisierungsprozess.",
      },
      realizacje: {
        eyebrow: "Projekte",
        title: "Maschinen für reale Prozesse",
        description:
          "Entdecken Sie Lösungen an der Schnittstelle von Konstruktion, Automatisierung und Produktionsanforderungen.",
      },
      park: {
        eyebrow: "Maschinenpark",
        title: "Eigene Fertigungskapazitäten",
        description:
          "Dank der Verbindung von Engineering und eigenem Maschinenpark kontrollieren wir Qualität und Termine.",
      },
      kontakt: {
        eyebrow: "Kontakt",
        title: "Sprechen wir über Ihr Projekt",
        description:
          "Schildern Sie uns Ihre Produktionsaufgabe. Wir analysieren den Prozess und schlagen eine konkrete Lösung vor.",
      },
    },

    capabilities: {
      eyebrow: "So arbeiten wir",
      steps: [
        {
          num: "01",
          title: "Planung",
          sub: "Von der Idee zur Dokumentation",
          desc: "Prozessanalyse, technisches Konzept, 3D/2D-Dokumentation, Komponentenauswahl und Überprüfung der Machbarkeit vor der Fertigung.",
        },
        {
          num: "02",
          title: "Umsetzung",
          sub: "Vom Entwurf zur Inbetriebnahme",
          desc: "CNC-Bearbeitung, Schweißen, mechanische Montage, elektrische und pneumatische Integration sowie Funktionstests in unserem Betrieb.",
        },
        {
          num: "03",
          title: "Betreuung",
          sub: "Auch nach der Inbetriebnahme",
          desc: "Inbetriebnahme beim Kunden, Schulungen, Wartung, Modernisierungen und langfristige technische Unterstützung.",
        },
      ],
    },

    solutions: {
      eyebrow: "Unsere Lösungen",
      titleOne: "Maßgeschneiderte Lösungen",
      titleTwo: "für Ihre Produktion",
      intro: "Wir entwickeln und fertigen Lösungen, die auf die tatsächlichen Anforderungen Ihrer Produktionsprozesse zugeschnitten sind.",
      button: "Lösungen entdecken",
      cards: [
        {
          title: "Montagearbeitsplätze",
          desc: "Ergonomische Montagearbeitsplätze mit Führungen, Werkzeughaltern, Zuführsystemen und prozessspezifischen Vorrichtungen.",
        },
        {
          title: "Transport und Handhabung",
          desc: "Förderbänder, Rollenbahnen, Manipulatoren und Teilezuführsysteme, die in Produktionslinien integriert sind.",
        },
        {
          title: "Maschinenverkleidungen und Schutzsysteme",
          desc: "Maschinenverkleidungen, Schutzzäune, Schallschutzabdeckungen und Bedienpulte aus Aluminium und Stahl.",
        },
      ],
    },


    whyLean: {
      eyebrow: "Warum wir",
      titleOne: "Warum",
      titleTwo: "LEAN SYSTEMS?",
      description: "Unternehmen entscheiden sich für uns, weil sie einen Partner suchen, der die Produktion versteht — nicht nur einen Lieferanten.",
      button: "Unser Team kennenlernen",
      advantages: [
        {
          num: "01",
          title: "Ingenieurtechnische Erfahrung",
          desc: "Über 15 Jahre Erfahrung mit Industrieprojekten. Wir kennen die Herausforderungen der Produktion aus eigener Praxis.",
        },
        {
          num: "02",
          title: "Eigener Maschinenpark",
          desc: "Volle Kontrolle über die Fertigung. 5-Achs-CNC-Fräsmaschinen, Drehmaschinen und Laserschneidanlagen.",
        },
        {
          num: "03",
          title: "Prozessgerechte Lösungen",
          desc: "Jede Maschine und jeder Arbeitsplatz wird speziell für Ihren Produktionsprozess entwickelt.",
        },
        {
          num: "04",
          title: "Unterstützung von der Planung bis zur Inbetriebnahme",
          desc: "Ein Partner für das gesamte Projekt: Dokumentation, Fertigung, Montage, Inbetriebnahme und Service.",
        },
      ],
    },


    footer: {
      descriptionOne: "Wir entwickeln Lösungen,",
      descriptionTwo: "die funktionieren.",
      navigation: "Navigation",
      servicesHeading: "Leistungen",
      contactHeading: "Kontakt",
      services: [
        "CNC-Bearbeitung",
        "Maschinenbau",
        "Schweißtechnik",
        "Automatisierung",
        "Technischer Service",
      ],
      copyright: "Alle Rechte vorbehalten.",
      legal: {
        privacy: "Datenschutzerklärung",
        terms: "Allgemeine Geschäftsbedingungen",
        gdpr: "DSGVO",
      },
    },

    machines: [
      ["5-Achs-CNC", "Präzisionsfräsen komplexer Teile und Vorrichtungen."],
      ["CNC-Drehmaschinen", "Wiederholgenaue Bearbeitung von Rotationsteilen."],
      [
        "MIG/TIG-Schweißerei",
        "Stahl- und Aluminiumkonstruktionen nach Projektvorgabe.",
      ],
      [
        "Laserschneiden",
        "Schnelle Vorbereitung von Komponenten für Fertigung und Montage.",
      ],
    ],
  },

  ru: {
    frame: "LEAN SYSTEMS — ПРОМЫШЛЕННЫЙ ИНЖИНИРИНГ",
    nav: [
      "Главная",
      "Продукция",
      "Услуги",
      "Проекты",
      "Станочный парк",
      "Контакты",
    ],
    language: "Язык",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    search: "Поиск",
    hero: {
      eyebrow: "Промышленный инжиниринг",
      lineOne: "От идеи",
      lineTwo: "до готовой машины",
      process: "Проектируем. Производим. Запускаем. Поддерживаем.",
      primary: "Наши возможности",
      secondary: "Наши проекты",
    },
    services: [
      [
        "Обработка ЧПУ и компоненты",
        "Точение, фрезерование и шлифование для требовательных спецификаций.",
      ],
      [
        "Изготовление машин на заказ",
        "Комплексная реализация от проекта до готовой производственной машины.",
      ],
      [
        "Сварные конструкции",
        "Сварка MIG/TIG, несущие рамы, стальные и алюминиевые конструкции.",
      ],
      [
        "Сервис и модернизация",
        "Техническое обслуживание, модернизация линий и поддержка после запуска.",
      ],
    ].map(([title, description]) => ({ title, description })),
    learnMore: "Подробнее",
    about: {
      eyebrow: "О нас",
      titleOne: "Партнёр в развитии",
      titleTwo: "вашего производства",
      textOne:
        "LEAN SYSTEMS — это команда инженеров и практиков, объединяющая опыт, современный станочный парк и проектный подход для создания надёжных решений для промышленности.",
      textTwo:
        "Мы реализуем проекты от концепции и документации через производство и интеграцию до запуска на линии заказчика и долгосрочного сервисного сопровождения.",
    },
    cta: {
      eyebrow: "Контакты",
      titleOne: "Обсудим",
      titleTwo: "ваш проект",
      text: "Расскажите о вашем процессе или производственной задаче. Мы предложим решение, соответствующее вашим потребностям.",
      button: "Связаться с нами",
      call: "или позвоните:",
    },
    pages: {
      produkty: {
        eyebrow: "Продукция",
        title: "Решения для современного производства",
        description:
          "Мы проектируем промышленные рабочие места и оборудование, повышающие эффективность, безопасность и повторяемость процессов.",
      },
      uslugi: {
        eyebrow: "Услуги",
        title: "Компетенции от проекта до запуска",
        description:
          "Мы объединяем точную обработку, производство и интеграцию в единый ответственный процесс реализации.",
      },
      realizacje: {
        eyebrow: "Проекты",
        title: "Машины для реальных процессов",
        description:
          "Познакомьтесь с решениями, созданными на стыке конструирования, автоматизации и потребностей производства.",
      },
      park: {
        eyebrow: "Станочный парк",
        title: "Собственная производственная база",
        description:
          "Мы контролируем качество и сроки, объединяя инжиниринг с собственным станочным парком.",
      },
      kontakt: {
        eyebrow: "Контакты",
        title: "Обсудим ваш проект",
        description:
          "Расскажите о производственной задаче. Мы проанализируем процесс и предложим конкретное решение.",
      },
    },

    capabilities: {
      eyebrow: "Как мы работаем",
      steps: [
        {
          num: "01",
          title: "Проектирование",
          sub: "От идеи до документации",
          desc: "Анализ производственного процесса, разработка технической концепции, документация 3D/2D, подбор компонентов и проверка реализуемости перед производством.",
        },
        {
          num: "02",
          title: "Реализация",
          sub: "От проекта до внедрения",
          desc: "Обработка на станках ЧПУ, сварка, механическая сборка, интеграция электрических и пневматических систем, функциональные испытания на производстве.",
        },
        {
          num: "03",
          title: "Поддержка",
          sub: "И после ввода в эксплуатацию",
          desc: "Запуск оборудования на территории заказчика, обучение персонала, техническое обслуживание, модернизация и долгосрочная техническая поддержка.",
        },
      ],
    },


    solutions: {
      eyebrow: "Наши решения",
      titleOne: "Решения, адаптированные",
      titleTwo: "под ваше производство",
      intro: "Мы проектируем и изготавливаем решения с учётом реальных потребностей производственных процессов.",
      button: "Посмотреть решения",
      cards: [
        {
          title: "Сборочные рабочие места",
          desc: "Эргономичные сборочные рабочие места с направляющими, держателями инструментов, системами подачи и специальной оснасткой под конкретный процесс.",
        },
        {
          title: "Транспортировка и перемещение",
          desc: "Конвейеры, роликовые транспортёры, манипуляторы и системы подачи деталей, интегрированные в производственные линии.",
        },
        {
          title: "Корпуса и защитные ограждения",
          desc: "Корпуса оборудования, защитные ограждения, шумоизоляционные кожухи и операторские панели из алюминия и стали.",
        },
      ],
    },


    whyLean: {
      eyebrow: "Почему мы",
      titleOne: "Почему",
      titleTwo: "LEAN SYSTEMS?",
      description: "Нас выбирают компании, которым нужен партнёр, понимающий производство, а не просто поставщик оборудования.",
      button: "Познакомиться с командой",
      advantages: [
        {
          num: "01",
          title: "Инженерный опыт",
          desc: "Более 15 лет реализации промышленных проектов. Мы знаем производственные задачи на практике.",
        },
        {
          num: "02",
          title: "Собственный станочный парк",
          desc: "Полный контроль производственного процесса. Пятиосевые фрезерные станки ЧПУ, токарные станки и оборудование лазерной резки.",
        },
        {
          num: "03",
          title: "Решения под конкретный процесс",
          desc: "Каждый станок и каждое рабочее место проектируются с учётом особенностей вашего производственного процесса.",
        },
        {
          num: "04",
          title: "Поддержка от проекта до запуска",
          desc: "Один партнёр на всех этапах: документация, производство, сборка, запуск и техническое обслуживание.",
        },
      ],
    },

    footer: {
      descriptionOne: "Создаём решения,",
      descriptionTwo: "которые работают.",
      navigation: "Навигация",
      servicesHeading: "Услуги",
      contactHeading: "Контакты",
      services: [
        "Обработка ЧПУ",
        "Производство оборудования",
        "Сварочные работы",
        "Автоматизация",
        "Технический сервис",
      ],
      copyright: "Все права защищены.",
      legal: {
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        gdpr: "GDPR",
      },
    },


    machines: [
      ["5-осевые ЧПУ", "Высокоточное фрезерование сложных деталей и оснастки."],
      ["Токарные станки ЧПУ", "Повторяемая обработка тел вращения."],
      [
        "Сварочный участок MIG/TIG",
        "Стальные и алюминиевые конструкции по проекту.",
      ],
      [
        "Лазерная резка",
        "Быстрая подготовка компонентов для производства и сборки.",
      ],
    ],
  },
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: Copy
}
const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(
    () => localStorage.getItem("lean-language") as Language || "pl",
  )

  useEffect(() => {
    localStorage.setItem("lean-language", language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, copy: copy[language] }),
    [language],
  )
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider")
  return context
}
