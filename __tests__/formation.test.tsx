import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FormationPage from "@/app/formation/page";

const FICHE_RS_URL = "https://www.francecompetences.fr/recherche/rs/7627";

describe("page Formation : contenus exigés pour Qualiopi", () => {
  it("affiche la section handicap à l'ancre #handicap utilisée par le pied de page", () => {
    const { container } = render(<FormationPage />);
    const section = container.querySelector<HTMLElement>("#handicap");

    expect(section).not.toBeNull();
    const handicap = within(section!);
    expect(
      handicap.getByRole("heading", { level: 2, name: "Accessibilité aux personnes en situation de handicap" }),
    ).toBeDefined();
    expect(handicap.getByRole("link", { name: "daie.bel@lagrandeclasse.fr" }).getAttribute("href")).toBe(
      "mailto:daie.bel@lagrandeclasse.fr",
    );
    expect(handicap.getByRole("link", { name: "06 14 43 51 54" }).getAttribute("href")).toBe("tel:+33614435154");
  });

  it("propose le certificat Qualiopi en téléchargement", () => {
    render(<FormationPage />);
    const link = screen.getByRole("link", { name: /Télécharger le certificat/ });

    expect(link.getAttribute("href")).toBe("/download/LGC_DOM_Certificat_Qualiopi_04027.pdf");
    expect(link.hasAttribute("download")).toBe(true);
  });

  it("renvoie vers la fiche RS7627 de France Compétences", () => {
    render(<FormationPage />);
    const links = screen.getAllByRole("link", { name: /RS7627/ });

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link.getAttribute("href")).toBe(FICHE_RS_URL);
    }
  });

  it("présente les trois formations avec durée et prix", () => {
    render(<FormationPage />);
    const offers = within(screen.getByRole("heading", { level: 2, name: "Nos formations" }).parentElement!).getAllByRole(
      "listitem",
    );
    const texts = offers.map((offer) => offer.textContent?.replace(/\s/g, " ") ?? "");

    expect(texts.some((t) => t.includes("30h") && t.includes("1 650 €"))).toBe(true);
    expect(texts.some((t) => t.includes("50h") && t.includes("2 475 €"))).toBe(true);
    expect(texts.some((t) => t.includes("150h") && t.includes("3 000 €"))).toBe(true);
  });
});
