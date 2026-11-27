import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";
import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import ContactPage, { metadata as contactMetadata } from "@/app/contact/page";
import { HeaderView } from "@/views/components/HeaderView";
import { PageController } from "@/controllers/PageController";

describe("MVC Pages Integration", () => {
  it("renders the navigation header with brand and Polish route links", () => {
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
});
