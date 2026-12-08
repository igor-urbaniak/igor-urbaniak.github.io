// =====================================================================
//  CAŁA TREŚĆ STRONY JEST TUTAJ. To jedyny plik, który zwykle zmieniasz.
//  All site content lives here. This is normally the only file to edit.
//
//  Zasady / rules:
//  - Tekst w cudzysłowie "..." możesz zmieniać dowolnie.
//  - Pusta lista [] albo pusty tekst "" ukrywa daną sekcję na stronie.
//  - Zdjęcia wrzucaj do folderu assets/ i wpisuj ścieżkę, np. "assets/zbozowa.jpg".
//  - Linie zaczynające się od // to notatki. Nie widać ich na stronie.
// =====================================================================

window.SITE = {
  // Język strony (en albo pl). Strona jest po angielsku, bo kierunki na UvA są po angielsku.
  lang: "en",

  name: "Igor Urbaniak",

  // Jedno zdanie pod imieniem.
  tagline: "High school student from Warsaw interested in politics, international relations, media and entrepreneurship.",

  location: "Poland",

  // Mail jest widoczny na stronie. Zostaw "" żeby ukryć.
  email: "urbaniakigor@icloud.com",

  links: [
    { label: "Instagram (ZBOŻOWA)", url: "https://www.instagram.com/zbozowakawa/" },
    { label: "GitHub", url: "https://github.com/igor-urbaniak" },
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/..." },
  ],

  // Krótko o sobie. Każdy element listy to osobny akapit.
  about: [
    // TODO: napisz 2 do 3 zdań o sobie własnymi słowami.
    "I am a high school student from Poland. I like building small things and watching how people react to them: a brand, a short video, a product someone actually pays for.",
    "This page collects the projects and experiences I am most proud of.",
  ],

  // Projekty. Najważniejszy na górze.
  projects: [
    { title: "Who gets the airtime?", period: "Oct–Nov 2023", role: "Academic research", summary: "A group study of political representation in four Polish evening news programmes after the 2023 parliamentary election.", page: "airtime.html", tags: ["Political communication", "Media analysis", "Research"] },
    {
      title: "ZBOŻOWA",
      page: "zbozowa.html",
      logo: "assets/zbozowa-logo.jpg",
      period: "Nov 2025 – May 2026", // TODO: sprawdź, od kiedy działa ZBOŻOWA
      role: "Co-founder, Media and Design Manager",
      // Opis dla czytelnika, który nie zna polskiego: tłumaczymy nazwę, hasło i smaki.
      summary:
        "ZBOŻOWA (say \u201czbo-ZHO-va\u201d) is a grain coffee brand I co-founded. In Poland, kawa zbo\u017cowa (\u201cgrain coffee\u201d) is a caffeine-free drink made from roasted cereals, usually seen as old-fashioned. ZBOŻOWA gives it a modern brand: bold packaging, new flavours and the slogan \u201cPRZELEJ TO!\u201d (\u201cpour it!\u201d). The brand offered four flavours in 250 g bags through Instagram, with online payment and next-day shipping.",
      // TODO: dlaczego zacząłeś ZBOŻOWĄ? Jedno zdanie własnymi słowami, dopisz na końcu opisu wyżej.
      highlights: [
        "Created the brand, the packaging design and four flavours: Classic, Chocolate, Cinnamon and Vanilla.",
        "Market it with short Instagram videos (reels) in which I present the product myself, in Polish.",
        "Set up online ordering and payments, and pack and ship orders myself.",
        // TODO: dodaj konkretne liczby, np. ile paczek sprzedałeś, ilu klientów, ile wyświetleń mają rolki.
        // TODO: czego się nauczyłeś? Co zrobiłbyś inaczej?
      ],
      tags: ["Entrepreneurship", "Branding", "Packaging design", "Short-form video"],
      image: "",
      // Galeria zdjęć pod projektem. Pliki są w assets/. Są to zrzuty z Instagrama w niskiej
      // rozdzielczości: podmień je na oryginały, jeśli je masz (te same nazwy plików).
      gallery: [
        { src: "assets/zbozowa-reel.jpg", caption: "Reel: ZBOŻOWA mixed with chai" },
        { src: "assets/zbozowa-klasyk.jpg", caption: "Klasyk (Classic)" },
        { src: "assets/zbozowa-czekolada.jpg", caption: "Czekolada (Chocolate)" },
        { src: "assets/zbozowa-cynamon.jpg", caption: "Cynamon (Cinnamon)" },
        { src: "assets/zbozowa-wanilia.jpg", caption: "Wanilia (Vanilla)" },
      ],
      links: [{ label: "ZBOŻOWA on Instagram (in Polish)", url: "https://www.instagram.com/zbozowakawa/" }],
    },
    { title: "Your Lawyer", period: "2023–2024", role: "Co-Founder & Concept Lead", summary: "A LegalTech startup concept I initiated at the age of 15, exploring how digital platforms could simplify access to professional legal services.", page: "your-lawyer.html", logo: "assets/your-lawyer.svg", tags: ["Entrepreneurship", "LegalTech", "Product concept", "Business strategy"] },
    { title: "Behind the Stage", period: "Sep 2024 – Ongoing", role: "Creative collaboration with Marcin Januszkiewicz", summary: "Creating audiovisual content during concerts and artistic events, including photography, short-form video and backstage documentation.", page: "behind-the-stage.html", tags: ["Visual communication", "Audiovisual content"] },
    // Wzór kolejnego projektu (usuń // na początku linii, żeby go włączyć):
    // {
    //   title: "Nazwa projektu",
    //   period: "2024",
    //   role: "Twoja rola",
    //   summary: "Jedno lub dwa zdania, o co chodziło.",
    //   highlights: ["Co konkretnie zrobiłeś", "Jaki był efekt"],
    //   tags: ["Media"],
    //   image: "",
    //   gallery: [],
    //   links: [],
    // },
  ],

  // Sport i wyniki zawodów.
  sport: {
  "title": "Competitive athletics — Legia Warsaw",
  "period": "2025–2026",
  "summary": "I represented Legia Warsaw in sprint events, competing in the 60-metre race at the Polish Indoor Championships in two consecutive years: U18 in 2025 and U20 in 2026.",
  "highlights": [
    "26th in the 60 m at the Polish U18 Indoor Championships in Wrocław (2025), with a time of 7.39 s.",
    "Competed at the Polish U20 Indoor Championships in Rzeszów (2026)."
  ],
  "links": [
    {
      "label": "2025 national championships — Legionisci.com (in Polish)",
      "url": "https://legionisci.com/news/99322/urbaniak-26-w-biegu-na-60m-w-mp-u-18"
    },
    {
      "label": "2026 national championships — Legionisci.com (in Polish)",
      "url": "https://legionisci.com/news/104011/igor-urbaniak-na-mp-u-20-na-60m"
    },
    {
      "label": "Athlete profile and results (in Polish)",
      "url": "https://polatleci.pl/zawodnicy/igor-urbaniak-2008-165117"
    }
  ]
},

  // Doświadczenie: praca, wolontariat, szkoła, konkursy, wymiany.
  experience: [
    // TODO: dodaj swoje doświadczenia, np.:
    // { title: "Volunteer", org: "Nazwa organizacji", period: "2024", description: "Co robiłeś." },
  ],

  // Umiejętności pogrupowane tematycznie.
  skills: [
    { group: "Media", items: ["Instagram content", "Branding"] },
    // TODO: dodaj np. { group: "Tools", items: ["Canva", "CapCut"] },
  ],

  languages: [
    { name: "Polish", level: "Native" },
    { name: "English", level: "B2+" }, // TODO: sprawdź poziom, np. "C1 (IELTS 7.5)"
  ],
};
