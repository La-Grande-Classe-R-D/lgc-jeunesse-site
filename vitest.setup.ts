import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Démonte les composants rendus entre deux tests (pas de nettoyage automatique sans globals).
afterEach(() => {
  cleanup();
});
