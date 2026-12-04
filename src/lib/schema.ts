const BASE_URL = "https://lgc-jeunesse.lagrandeclasse.fr";

/** Fil d'Ariane schema.org : Accueil > page courante. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": BASE_URL },
      { "@type": "ListItem", "position": 2, "name": name, "item": `${BASE_URL}${path}` },
    ],
  };
}
