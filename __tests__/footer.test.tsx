import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/Footer";

describe("pied de page", () => {
  it("affiche LGC DOM dans la mention de copyright", () => {
    render(<Footer />);
    expect(screen.getByText(/LGC DOM\. Tous droits/)).toBeDefined();
  });

  it("donne accès à la section handicap depuis toutes les pages", () => {
    render(<Footer />);
    const link = screen.getByRole("link", { name: "Accessibilité handicap" });
    expect(link.getAttribute("href")).toBe("/formation#handicap");
  });
});
