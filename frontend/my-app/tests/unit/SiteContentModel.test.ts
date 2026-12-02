import { SiteContentModel } from "@/models/SiteContentModel";

describe("SiteContentModel", () => {
  beforeEach(() => {
    SiteContentModel.resetInstance();
  });

  it("enforces the Singleton pattern across getInstance calls", () => {
    const first = SiteContentModel.getInstance();
    const second = SiteContentModel.getInstance();

    expect(first).toBe(second);
  });

  it("creates a fresh instance after resetInstance", () => {
    const first = SiteContentModel.getInstance();
    SiteContentModel.resetInstance();
    const second = SiteContentModel.getInstance();

    expect(first).not.toBe(second);
  });

  it("returns site brand and navigation links including NASA", () => {
    const model = SiteContentModel.getInstance();
    const layout = model.getLayoutContent();

    expect(layout).toEqual({
      brandName: "PixelPlay",
      defaultTitle: "PixelPlay Studio",
      titleTemplate: "%s | PixelPlay Studio",
      description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
      navigationLabel: "Główna nawigacja",
      navigationLinks: [
        { label: "Start", href: "/" },
        { label: "O nas", href: "/o-nas" },
        { label: "Kontakt", href: "/kontakt" },
        { label: "NASA", href: "/nasa" },
      ],
    });
  });

  it("returns home page content with Polish copy and external actions", () => {
    const model = SiteContentModel.getInstance();
    const home = model.getHomeContent();

    expect(home).toEqual({
      logoAlt: "Logo Next.js",
      logoSrc: "/next.svg",
      headingPrefix: "Aby zacząć, edytuj plik",
      highlightedFile: "page.tsx",
      descriptionStart:
        "Szukasz punktu wyjścia lub dalszych instrukcji? Zajrzyj do sekcji",
      templatesLink: {
        label: "Szablony",
        href: "https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
      },
      descriptionMiddle: "lub odwiedź",
      learnLink: {
        label: "Centrum nauki",
        href: "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
      },
      primaryAction: {
        label: "Wdróż teraz",
        href: "https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
        variant: "primary",
        external: true,
        iconSrc: "/vercel.svg",
        iconAlt: "Logo Vercel",
      },
      secondaryAction: {
        label: "Dokumentacja",
        href: "https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
        variant: "secondary",
        external: true,
      },
    });
  });

  it("returns about page content with studio stats and navigation actions", () => {
    const model = SiteContentModel.getInstance();
    const about = model.getAboutContent();

    expect(about).toEqual({
      metadataTitle: "O nas",
      metadataDescription:
        "Niezależne studio tworzące gry mobilne na iOS i Androida.",
      badgeLabel: "Indie Mobile Studio",
      routeTag: "/o-nas",
      heading: "Tworzymy gry mobilne, do których chce się wracać.",
      descriptionStart:
        "Jesteśmy niezależnym studiem gamedev, które projektuje gry logiczne i zręcznościowe na",
      firstPlatform: "iOS",
      descriptionConnector: "oraz",
      secondPlatform: "Androida",
      descriptionEnd:
        ". Stawiamy na dopracowaną rozgrywkę, krótkie sesje idealne w podróży i brak nachalnych reklam.",
      statsAriaLabel: "Nasze liczby",
      stats: [
        { label: "Pobrań naszych gier", value: "2,5 mln+" },
        { label: "Wydanych tytułów", value: "6" },
        { label: "Średnia ocena graczy", value: "4,8 ★" },
      ],
      actions: [
        {
          label: "Skontaktuj się",
          href: "/kontakt",
          variant: "primary",
          external: false,
        },
        {
          label: "Strona główna",
          href: "/",
          variant: "secondary",
          external: false,
        },
      ],
    });
  });

  it("returns contact page content with studio details and home action", () => {
    const model = SiteContentModel.getInstance();
    const contact = model.getContactContent();

    expect(contact).toEqual({
      metadataTitle: "Kontakt",
      metadataDescription:
        "Skontaktuj się z naszym studiem gier mobilnych w sprawie współpracy lub wsparcia dla graczy.",
      badgeLabel: "Wsparcie & Kontakt",
      routeTag: "/kontakt",
      heading: "Skontaktuj się z naszym studiem.",
      descriptionStart:
        "Masz pomysł na współpracę, pytanie o nasze tytuły lub potrzebujesz pomocy w grze? Zajrzyj do sekcji",
      aboutLinkLabel: "O nas",
      aboutLinkHref: "/o-nas",
      descriptionEnd: "albo skorzystaj z poniższych danych kontaktowych.",
      detailsAriaLabel: "Dane kontaktowe",
      details: [
        {
          label: "Wsparcie dla graczy",
          value: "support@pixelplaystudio.pl",
          href: "mailto:support@pixelplaystudio.pl",
        },
        {
          label: "Współpraca i prasa",
          value: "kontakt@pixelplaystudio.pl",
          href: "mailto:kontakt@pixelplaystudio.pl",
        },
        {
          label: "Studio",
          value: "ul. Mokotowska 49, 00-542 Warszawa",
        },
        {
          label: "Godziny pracy",
          value: "Poniedziałek – Piątek, 9:00 – 17:00",
        },
      ],
      backAction: {
        label: "Strona główna",
        href: "/",
        variant: "secondary",
        external: false,
      },
    });
  });

  it("returns NASA page content with Polish UI labels, pagination, and modal configuration", () => {
    const model = SiteContentModel.getInstance();
    const nasa = model.getNasaContent();

    expect(nasa).toEqual({
      metadataTitle: "NASA",
      metadataDescription:
        "Przeglądaj artykuły naukowe i zdjęcia kosmosu pobierane z API NASA.",
      badgeLabel: "Archiwum Kosmosu",
      routeTag: "/nasa",
      heading: "Artykuły i zdjęcia z archiwum NASA.",
      description:
        "Wyszukuj publikacje z bazy NASA, filtruj po tagach, czytaj pełne opisy odkryć i oglądaj zdjęcia w oryginalnej rozdzielczości.",
      defaultQuery: "Supernova",
      searchInputLabel: "Hasło wyszukiwania NASA",
      searchPlaceholder: "Wpisz hasło, np. Supernova, Mars, Apollo...",
      searchButtonLabel: "Szukaj",
      loadingMessage: "Ładowanie materiałów z NASA...",
      emptyErrorMessage: "Nie znaleziono artykułów dla podanego hasła.",
      totalHitsLabel: "Znalezionych publikacji",
      pageLabel: "Strona",
      prevPageLabel: "Poprzednia strona",
      nextPageLabel: "Następna strona",
      readArticleButtonLabel: "Czytaj artykuł",
      viewPhotoButtonLabel: "Zobacz zdjęcie",
      modalLabels: {
        articleBadge: "Artykuł NASA",
        photoBadge: "Zdjęcie w pełnej jakości",
        closeLabel: "Zamknij",
        centerPrefix: "Ośrodek",
        creatorPrefix: "Autor",
        locationPrefix: "Lokalizacja",
        manifestLinkLabel: "Manifest zasobu JSON",
      },
      backAction: {
        label: "Strona główna",
        href: "/",
        variant: "secondary",
        external: false,
      },
    });
  });
});
