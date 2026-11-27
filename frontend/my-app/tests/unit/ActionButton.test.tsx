import { render, screen } from "@testing-library/react";
import { ActionButton } from "@/views/components/ActionButton";

describe("ActionButton", () => {
  it("renders an internal primary link without target=_blank", () => {
    render(
      <ActionButton
        action={{
          label: "Skontaktuj się",
          href: "/kontakt",
          variant: "primary",
          external: false,
        }}
      />
    );

    const link = screen.getByRole("link", { name: "Skontaktuj się" });
    expect(link).toHaveAttribute("href", "/kontakt");
    expect(link).not.toHaveAttribute("target");
    expect(link.className).toContain("bg-indigo-600");
  });

  it("renders an external link with icon, target=_blank, and rel=noopener noreferrer", () => {
    render(
      <ActionButton
        action={{
          label: "Wdróż teraz",
          href: "https://vercel.com/new",
          variant: "primary",
          external: true,
          iconSrc: "/vercel.svg",
          iconAlt: "Logo Vercel",
        }}
      />
    );

    const link = screen.getByRole("link", { name: /Wdróż teraz/i });
    expect(link).toHaveAttribute("href", "https://vercel.com/new");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByAltText("Logo Vercel")).toBeInTheDocument();
  });

  it("renders a secondary link with outline styles", () => {
    render(
      <ActionButton
        action={{
          label: "Strona główna",
          href: "/",
          variant: "secondary",
          external: false,
        }}
      />
    );

    const link = screen.getByRole("link", { name: "Strona główna" });
    expect(link).toHaveAttribute("href", "/");
    expect(link.className).toContain("border-slate-200");
  });
});
