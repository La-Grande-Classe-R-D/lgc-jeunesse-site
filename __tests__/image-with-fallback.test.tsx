import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

describe("ImageWithFallback", () => {
  it("affiche l'image optimisée par Next.js", () => {
    render(<ImageWithFallback src="/asset/toddler-learning.jpg" alt="Enfant qui joue" sizes="5rem" />);
    const img = screen.getByRole("img", { name: "Enfant qui joue" });

    expect(img.getAttribute("src")).toContain("/_next/image?url=%2Fasset%2Ftoddler-learning.jpg");
  });

  it("remplace l'image par une illustration de secours si elle ne se charge pas", () => {
    render(<ImageWithFallback src="/asset/introuvable.jpg" alt="Image cassée" sizes="5rem" />);
    fireEvent.error(screen.getByRole("img", { name: "Image cassée" }));

    const fallback = screen.getByRole("img", { name: "Image cassée" });
    expect(fallback.getAttribute("src")).toMatch(/^data:image\/svg\+xml/);
    expect(fallback.getAttribute("data-original-url")).toBe("/asset/introuvable.jpg");
  });
});
