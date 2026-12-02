import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import HomePage from "@/app/page";
import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import ContactPage, { metadata as contactMetadata } from "@/app/contact/page";
import NasaPage, { metadata as nasaMetadata } from "@/app/nasa/page";
import { HeaderView } from "@/views/components/HeaderView";
import { NasaController } from "@/controllers/NasaController";
import { PageController } from "@/controllers/PageController";
import { NasaApiModel } from "@/models/NasaApiModel";
import { SiteContentModel } from "@/models/SiteContentModel";

describe("MVC Pages Integration", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    PageController.resetInstance();
    SiteContentModel.resetInstance();
    NasaController.resetInstance();
    NasaApiModel.resetInstance();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("renders the navigation header with brand and Polish route links including NASA", () => {
    const layout = PageController.getInstance().getLayoutViewModel();
    render(<HeaderView layout={layout} />);

    expect(
      screen.getByRole("navigation", { name: "Główna nawigacja" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "PixelPlay" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "Start" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "O nas" })).toHaveAttribute(
      "href",
      "/o-nas"
    );
    expect(screen.getByRole("link", { name: "Kontakt" })).toHaveAttribute(
      "href",
      "/kontakt"
    );
    expect(screen.getByRole("link", { name: "NASA" })).toHaveAttribute(
      "href",
      "/nasa"
    );
  });

  it("renders the Home page through PageController and HomeView", () => {
    render(<HomePage />);

    expect(screen.getByAltText("Logo Next.js")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Aby zacząć, edytuj plik page.tsx."
    );
    expect(screen.getByRole("link", { name: "Szablony" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Centrum nauki" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Wdróż teraz/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Dokumentacja" })
    ).toBeInTheDocument();
  });

  it("renders the About page with mobile game studio details and metadata", () => {
    expect(aboutMetadata).toEqual({
      title: "O nas",
      description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
    });

    render(<AboutPage />);

    expect(screen.getByText("Indie Mobile Studio")).toBeInTheDocument();
    expect(screen.getByText("/o-nas")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Tworzymy gry mobilne, do których chce się wracać."
    );
    expect(screen.getByText("2,5 mln+")).toBeInTheDocument();
    expect(screen.getByText("6")).toBeInTheDocument();
    expect(screen.getByText("4,8 ★")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Skontaktuj się" })
    ).toHaveAttribute("href", "/kontakt");
    expect(screen.getByRole("link", { name: "Strona główna" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("renders the Contact page with studio contact details and only home return button", () => {
    expect(contactMetadata).toEqual({
      title: "Kontakt",
      description:
        "Skontaktuj się z naszym studiem gier mobilnych w sprawie współpracy lub wsparcia dla graczy.",
    });

    render(<ContactPage />);

    expect(screen.getByText("Wsparcie & Kontakt")).toBeInTheDocument();
    expect(screen.getByText("/kontakt")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Skontaktuj się z naszym studiem."
    );
    expect(
      screen.getByRole("link", { name: "support@pixelplaystudio.pl" })
    ).toHaveAttribute("href", "mailto:support@pixelplaystudio.pl");
    expect(
      screen.getByRole("link", { name: "kontakt@pixelplaystudio.pl" })
    ).toHaveAttribute("href", "mailto:kontakt@pixelplaystudio.pl");
    expect(
      screen.getByText("ul. Mokotowska 49, 00-542 Warszawa")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Poniedziałek – Piątek, 9:00 – 17:00")
    ).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Strona główna" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("renders NASA page with rich metadata, tag filtering, pagination, and polymorphic modals", async () => {
    expect(nasaMetadata).toEqual({
      title: "NASA",
      description:
        "Przeglądaj artykuły naukowe i zdjęcia kosmosu pobierane z API NASA.",
    });

    const mockFetch = jest.fn().mockImplementation(async (url: string) => {
      if (url.includes("page=2")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            total_hits: 140,
            page: 2,
            has_prev: true,
            has_next: false,
            articles: [
              {
                nasa_id: "PAGE2_ID",
                title: "Cassini Supernova Archive",
                description: "Second page archive entry.",
                date_created: "2011-08-14",
                center: "JPL",
                creator: "Cassini Team",
                location: "Outer Space",
                keywords: ["Cassini"],
                image_url: "https://images-assets.nasa.gov/p2_med.jpg",
                full_image_url: "https://images-assets.nasa.gov/p2_orig.jpg",
                asset_manifest_url:
                  "https://images-assets.nasa.gov/p2/collection.json",
              },
            ],
          }),
        };
      }
      if (url.includes("q=Hubble")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            total_hits: 32,
            page: 1,
            has_prev: false,
            has_next: false,
            articles: [
              {
                nasa_id: "HUBBLE01",
                title: "Hubble Deep Field",
                description: "Thousands of distant galaxies.",
                date_created: "2019-05-02",
                center: "GSFC",
                creator: "STScI",
                location: "Low Earth Orbit",
                keywords: ["Hubble"],
                image_url: "https://images-assets.nasa.gov/hdf_med.jpg",
                full_image_url: "https://images-assets.nasa.gov/hdf_orig.jpg",
                asset_manifest_url:
                  "https://images-assets.nasa.gov/hdf/collection.json",
              },
            ],
          }),
        };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          total_hits: 140,
          page: 1,
          has_prev: false,
          has_next: true,
          articles: [
            {
              nasa_id: "PIA06909",
              title: "Kepler Supernova Remnant",
              description: "Multi-wavelength Hubble view of Kepler remnant.",
              date_created: "2004-10-06",
              center: "JPL",
              creator: "NASA/ESA",
              location: "Ophiuchus",
              keywords: ["Hubble", "Supernova", "Supernova"],
              image_url: "https://images-assets.nasa.gov/kepler_med.jpg",
              full_image_url: "https://images-assets.nasa.gov/kepler_orig.jpg",
              asset_manifest_url:
                "https://images-assets.nasa.gov/PIA06909/collection.json",
            },
          ],
        }),
      };
    });
    global.fetch = mockFetch as unknown as typeof fetch;

    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(<NasaPage />);

    await waitFor(() => {
      expect(screen.getByText("Kepler Supernova Remnant")).toBeInTheDocument();
    });

    expect(screen.getAllByRole("button", { name: "#Supernova" })).toHaveLength(
      1
    );
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();

    const cardImage = screen.getByAltText("Kepler Supernova Remnant");
    expect(cardImage.className).toContain("object-contain");
    expect(cardImage.className).not.toContain("object-cover");

    expect(screen.getByText(/140/)).toBeInTheDocument();
    expect(screen.getByText("JPL")).toBeInTheDocument();

    // Open polymorphic article modal and inspect rich metadata + manifest link
    fireEvent.click(screen.getByRole("button", { name: "Czytaj artykuł" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Artykuł NASA")).toBeInTheDocument();
    expect(screen.getByText("NASA/ESA")).toBeInTheDocument();
    expect(screen.getByText("Ophiuchus")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Manifest zasobu JSON" })
    ).toHaveAttribute(
      "href",
      "https://images-assets.nasa.gov/PIA06909/collection.json"
    );

    fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Open polymorphic full-resolution photo modal
    fireEvent.click(screen.getByRole("button", { name: "Zobacz zdjęcie" }));
    const photoDialog = screen.getByRole("dialog");
    expect(photoDialog).toBeInTheDocument();
    expect(screen.getByText("Zdjęcie w pełnej jakości")).toBeInTheDocument();
    const modalImages = screen.getAllByAltText("Kepler Supernova Remnant");
    const fullPhoto = modalImages[modalImages.length - 1];
    expect(fullPhoto.className).toContain("object-contain");
    expect(fullPhoto.parentElement?.className).toContain("shrink-0");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Paginate to page 2
    fireEvent.click(screen.getByRole("button", { name: "Następna strona" }));
    await waitFor(() => {
      expect(screen.getByText("Cassini Supernova Archive")).toBeInTheDocument();
    });

    // Click keyword chip to search by tag
    fireEvent.click(screen.getByRole("button", { name: "#Cassini" }));
    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        "/api/nasa/articles?q=Cassini&page=1"
      );
    });

    // Submit search input manually
    const searchInput = screen.getByRole("searchbox", {
      name: "Hasło wyszukiwania NASA",
    });
    fireEvent.change(searchInput, { target: { value: "Hubble" } });
    fireEvent.submit(searchInput.closest("form")!);

    await waitFor(() => {
      expect(screen.getByText("Hubble Deep Field")).toBeInTheDocument();
    });
  });

  it("displays Polish empty message when backend returns an error", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
    }) as unknown as typeof fetch;

    render(<NasaPage />);

    await waitFor(() => {
      expect(
        screen.getByText("Nie znaleziono artykułów dla podanego hasła.")
      ).toBeInTheDocument();
    });
  });
});
