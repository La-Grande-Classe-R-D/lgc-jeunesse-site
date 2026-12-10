import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Formation petite enfance | LGC Jeunesse",
  description: "Formations professionnelles en anglais (CPF) pour les professionnels de la petite enfance. Certification Bright Language, parcours personnalisé.",
  alternates: { canonical: "/formation" },
  openGraph: {
    title: "Formation petite enfance | LGC Jeunesse",
    description: "Formations professionnelles en anglais (CPF) pour les professionnels de la petite enfance. Certification Bright Language, parcours personnalisé.",
    url: "https://lgc-jeunesse.lagrandeclasse.fr/formation",
    siteName: "La grande classe - Petite enfance",
    locale: "fr_FR",
    type: "website",
  },
};

const FICHE_RS_URL = "https://www.francecompetences.fr/recherche/rs/7627";
const CERTIFICAT_QUALIOPI_URL = "/download/LGC_DOM_Certificat_Qualiopi_04027.pdf";

const formations = [
  {
    title: "Anglais professionnel individuel",
    duration: "30h",
    modality: "100 % présentiel",
    price: "1 650 €",
  },
  {
    title: "Anglais professionnel individuel",
    duration: "50h",
    modality: "Mixte : 25h à distance et 25h en présentiel",
    price: "2 475 €",
  },
  {
    title: "Anglais professionnel en groupe",
    duration: "150h",
    modality: "100 % présentiel",
    price: "3 000 €",
  },
];

const modules = [
  {
    title: "Module 1",
    duration: "Évaluation & Bases 3 heures",
    description:
      "Présentations, horaires, expressions courantes.",
  },
  {
    title: "Module 2",
    duration: "Anglais Professionnel 5 heures",
    description:
      "Responsabilités professionnelles, routines, vocabulaire métier.",
  },
  {
    title: "Module 3",
    duration: "Communication Professionnelle 5 heures",
    description:
      "Téléphone, réunions, emails professionnels.",
  },
  {
    title: "Module 4",
    duration: "Small Talk & Communication Sociale 4 heures",
    description:
      "Construire une relation de confiance avec les familles et assurer un suivi quotidien clair et bienveillant.",
  },
  {
    title: "Module 5",
    duration: "Service Client & Résolution de Problèmes 5 heures",
    description:
      "Réclamations, solutions, vocabulaire accueil/service.",
  },
  {
    title: "Module 6",
    duration: "Préparation Bright Language 5 heures",
    description:
      "Compréhension orale/écrite, grammaire, exercices type Bright.",
  },
];

const highlights = [
  "Test de positionnement",
  "Parcours personnalisé",
  "Certification Bright Language + compétences évaluées",
  "Financement CPF + accompagnement administratif ",
];

export default function FormationPage() {
  return (
    <div className="formation-page">
      <JsonLd data={breadcrumbJsonLd("Formation", "/formation")} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://lgc-jeunesse.lagrandeclasse.fr/formation",
        "url": "https://lgc-jeunesse.lagrandeclasse.fr/formation",
        "name": "Formation petite enfance | LGC Jeunesse",
        "description": "Formations professionnelles en anglais (CPF) pour les professionnels de la petite enfance. Certification Bright Language, parcours personnalisé.",
        "inLanguage": "fr-FR",
        "isPartOf": { "@id": "https://lgc-jeunesse.lagrandeclasse.fr/#website" },
        "publisher": { "@id": "https://lgc-jeunesse.lagrandeclasse.fr/#organization" },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Formations professionnelles en anglais (CPF) pour la petite enfance",
        "description": "Formations professionnelles en anglais éligibles au CPF pour les professionnels de la petite enfance. Certification Bright Language, parcours personnalisé.",
        "inLanguage": "fr-FR",
        "teaches": "Anglais professionnel pour la petite enfance",
        "url": "https://lgc-jeunesse.lagrandeclasse.fr/formation",
        "provider": { "@id": "https://lgc-jeunesse.lagrandeclasse.fr/#organization" },
      }} />
      <section className="section section--white formation-hero">
        <div className="container">
          <div className="formation-hero__content">
            <div className="formation-hero__text">
              <p className="formation-kicker">Formation professionnelle</p>
              <h1>Formations professionnelles en anglais (CPF)</h1>
              <p className="formation-lead">
                Développez vos compétences en anglais professionnel et préparez la certification Bright Language grâce à une
                formation pratique et personnalisée adaptée à vos objectifs professionnels. Notre formation met l’accent sur la
                communication réelle dans des situations professionnelles. Chaque apprenant suit un parcours personnalisé
                adapté à son niveau, son métier et ses objectifs. Le programme combine expression orale, compréhension
                orale et écrite, grammaire, vocabulaire professionnel et mises en situation concrètes.
              </p>
              <h2>Présentation du Programme</h2>
              <ul className="formation-lead">
                <li><strong>Durée</strong> : 30h, 50h ou 150h selon la formation choisie.</li>
                <li><strong>Format</strong> : Formation individuelle ou en groupe, en présentiel ou en mixte (présentiel et à distance).</li>
                <li><strong>Public</strong> : Professionnels en activité, salariés ou demandeurs d’emploi, dont l’activité nécessite l’usage de l’anglais.</li>
                <li><strong>Niveaux</strong> : A1 minimum à l’entrée, niveau visé A2 minimum selon le CECRL.</li>
                <li><strong>Certification</strong> : Certification Bright Language en anglais (RS7627), éligible CPF.</li>
              </ul>
                <h2>Objectifs de la Formation</h2>
                <p className="formation-lead">
                  Communiquer dans des situations professionnelles Comprendre l’anglais oral et écrit Rédiger des emails
                  professionnels Participer à des réunions et appels Renforcer grammaire et vocabulaire Préparer la certification
                  Bright Language
                </p>
              <div className="formation-highlights">
                {highlights.map((item) => (
                  <div key={item} className="formation-highlight">
                    {item}
                  </div>
                ))}
              </div>
              <a
                className="button button--primary"
                href="/download/LGC_DOM_Programme_Anglais_Professionnel_30h_detailed.pdf"
                download="LGC_Programme_Anglais_Professionnel_30h.pdf"
              >
                Télécharger le programme complet
              </a>
            </div>
            <div className="formation-hero__media">
              <Image
                src="/asset/atelier-anglais.jpg"
                alt="L'anglais adultes en situation professionnelle"
                className="formation-hero__image formation-hero__image--shadow"
                width={1080}
                height={720}
                preload
                sizes="(max-width: 768px) 100vw, 22rem"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted" aria-labelledby="nos-formations">
        <div className="container">
          <h2 id="nos-formations" className="section-title section-title--lg formation-section-title">Nos formations</h2>
          <p className="formation-section-intro">
            Nos formations en anglais professionnel préparent à la Certification Bright Language en anglais, enregistrée
            au Répertoire spécifique de France Compétences.
          </p>

          <ul className="formation-offers">
            {formations.map((formation) => (
              <li key={`${formation.title}-${formation.duration}`} className="formation-offer">
                <h3 className="formation-offer__title">{formation.title}</h3>
                <p className="formation-offer__duration">{formation.duration}</p>
                <dl className="formation-offer__details">
                  <div>
                    <dt>Modalité</dt>
                    <dd>{formation.modality}</dd>
                  </div>
                  <div>
                    <dt>Prix (examen inclus)</dt>
                    <dd className="formation-offer__price">{formation.price}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          <div className="formation-notes">
            <p>
              <strong>Lieu :</strong> 9 rue de Saint-Denis, 93400 Saint-Ouen. Chaque parcours débute par un test de
              positionnement et s’adapte au niveau et aux objectifs professionnels du bénéficiaire.
            </p>
            <p>
              <strong>Financement CPF :</strong> le CPF prend en charge au maximum 1&nbsp;500&nbsp;€ par formation
              préparant à une certification du Répertoire spécifique. La différence reste à la charge du candidat, sauf
              cofinancement (employeur ou autre financeur).
            </p>
          </div>

          <div className="formation-info-grid">
            <div className="formation-info">
              <h3>Public visé</h3>
              <p>
                Professionnels en activité, salariés ou demandeurs d’emploi, dont l’activité nécessite l’usage de
                l’anglais.
              </p>
            </div>
            <div className="formation-info">
              <h3>Prérequis</h3>
              <ul className="formation-list">
                <li>
                  Niveau A1 minimum en anglais, vérifié par une évaluation obligatoire avant la formation, sous la forme
                  d’un test de positionnement Bright Language
                </li>
                <li>
                  Un besoin professionnel de l’anglais : recrutement, évolution de poste, retour à l’emploi ou projet à
                  dimension internationale
                </li>
              </ul>
            </div>
            <div className="formation-info">
              <h3>Niveau visé</h3>
              <p>A2 minimum. La certification atteste un niveau du CECRL de A2 à C2.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title section-title--lg">Contenu de la formation</h2>
          <div className="cards formation-cards">
            {modules.map((module) => (
              <article key={module.title} className="card formation-card">
                <div className="card__body">
                  <h3 className="card__title">{module.title}</h3>
                  <p className="formation-card__duration">{module.duration}</p>
                  <p className="card__excerpt">{module.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted" aria-labelledby="certification">
        <div className="container">
          <h2 id="certification" className="section-title section-title--lg formation-section-title">
            Certification Bright Language en anglais (RS7627)
          </h2>

          <dl className="formation-facts">
            <div>
              <dt>Numéro</dt>
              <dd>RS7627</dd>
            </div>
            <div>
              <dt>Certificateur</dt>
              <dd>Mahoney Training Consultants (nom commercial Bright Language)</dd>
            </div>
            <div>
              <dt>Enregistrement</dt>
              <dd>Décision du 26/06/2026, échéance le 26/06/2031</dd>
            </div>
            <div>
              <dt>Fiche officielle</dt>
              <dd>
                <a className="formation-link" href={FICHE_RS_URL} target="_blank" rel="noopener noreferrer">
                  Fiche RS7627 sur France Compétences
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </dd>
            </div>
          </dl>

          <div className="formation-info-grid formation-info-grid--two">
            <div className="formation-info">
              <h3>Compétences évaluées</h3>
              <p>Compréhension écrite, compréhension orale, expression écrite, expression et interaction orale.</p>
            </div>
            <div className="formation-info">
              <h3>Modalités d’évaluation</h3>
              <ul className="formation-list">
                <li>Un QCM de 120 questions pour la compréhension écrite et orale</li>
                <li>Une production écrite de 150 à 200 mots</li>
                <li>Un entretien oral avec un évaluateur ou une intelligence artificielle</li>
              </ul>
              <p>
                Un jury attribue un niveau unique du CECRL, de A2 à C2. La validation partielle n’est pas possible.
              </p>
            </div>
            <div className="formation-info">
              <h3>Modalités de passage</h3>
              <p>
                Le passage de la certification est obligatoire et a lieu dans les 30 jours suivant la fin de la formation.
              </p>
              <ul className="formation-list">
                <li>
                  À distance via Bright Secure : Bright Language assure la surveillance à distance. Le candidat est filmé
                  et son écran est enregistré pendant les épreuves.
                </li>
                <li>
                  En présentiel dans nos locaux : réservé aux candidats qui ne disposent pas d’un matériel compatible et
                  aux personnes en situation de handicap qui en ont besoin.
                </li>
              </ul>
              <p>
                Pour le passage à distance, il faut un ordinateur avec webcam, haut-parleurs (pas d’écouteurs seuls),
                micro, un seul écran et le navigateur Chrome. Le candidat doit se trouver dans une pièce calme, sans aide
                extérieure ni objet personnel, et présenter une pièce d’identité avec photo.
              </p>
            </div>
            <div className="formation-info">
              <h3>Résultats et certificat</h3>
              <p>
                Le certificat est disponible dans l’espace candidat dans les 15 jours suivant la délibération du jury. Il
                indique un niveau CECRL global et le détail par compétence. Conformément à la réglementation, les
                résultats sont transmis à la Caisse des Dépôts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="handicap" className="section section--white formation-anchor" aria-labelledby="handicap-titre">
        <div className="container">
          <h2 id="handicap-titre" className="section-title section-title--lg formation-section-title">
            Accessibilité aux personnes en situation de handicap
          </h2>
          <div className="formation-split">
            <div className="formation-split__main">
              <p className="formation-section-intro">
                Nos formations sont ouvertes aux personnes en situation de handicap. Si vous êtes concerné, signalez-le
                dès votre premier contact : nous étudierons ensemble vos besoins avant votre entrée en formation. Les
                informations que vous nous transmettez restent confidentielles.
              </p>

              <h3>Accessibilité de nos locaux</h3>
              <p>
                Nos formations ont lieu au 9 rue de Saint-Denis, 93400 Saint-Ouen. Nos locaux disposent d’un aménagement
                pour l’accueil des personnes en situation de handicap.
              </p>

              <h3>Aménagements possibles</h3>
              <p>Selon votre situation, notre référent étudie avec vous les adaptations envisageables :</p>
              <ul className="formation-list">
                <li>l’adaptation du rythme et des modalités pédagogiques à vos besoins</li>
                <li>la formation mixte, dont la moitié (25h) se déroule à distance</li>
                <li>
                  le passage de la certification Bright Language à distance via l’outil Bright Secure, ou en présentiel
                  dans nos locaux
                </li>
                <li>l’aménagement des conditions de passage de la certification, en lien avec le certificateur</li>
              </ul>

              <h3>Orientation</h3>
              <p>
                Si nous ne pouvons pas répondre à votre besoin, nous vous orientons vers les acteurs spécialisés :
                Agefiph, Cap emploi, MDPH.
              </p>
            </div>

            <aside className="formation-contact formation-contact--highlight" aria-labelledby="referent-handicap">
              <h3 id="referent-handicap">Votre référent handicap</h3>
              <p className="formation-contact__name">Bootia El Oumami</p>
              <ul className="formation-contact__list">
                <li>
                  Email :{" "}
                  <a className="formation-link" href="mailto:daie.bel@lagrandeclasse.fr">daie.bel@lagrandeclasse.fr</a>
                </li>
                <li>
                  Téléphone :{" "}
                  <a className="formation-link" href="tel:+33614435154">06 14 43 51 54</a>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--muted" aria-labelledby="documents-contact">
        <div className="container">
          <h2 id="documents-contact" className="section-title section-title--lg formation-section-title">
            Documents et contact
          </h2>
          <div className="formation-info-grid">
            <div className="formation-info">
              <h3>Certificat Qualiopi</h3>
              <p>
                La certification qualité a été délivrée au titre des catégories d’actions suivantes : actions de
                formation, et actions de formation par apprentissage.
              </p>
              <p>Certificat n° 04027 délivré par SGS ICS, valable jusqu’au 29/03/2028.</p>
              <a
                className="button button--primary formation-info__button"
                href={CERTIFICAT_QUALIOPI_URL}
                download="LGC_DOM_Certificat_Qualiopi.pdf"
              >
                Télécharger le certificat (PDF, 830 Ko)
              </a>
            </div>
            <div className="formation-info">
              <h3>Fiche de la certification</h3>
              <p>
                La fiche RS7627 et son référentiel sont consultables sur le site de France Compétences.
              </p>
              <a
                className="button button--secondary formation-info__button"
                href={FICHE_RS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consulter la fiche RS7627
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </div>
            <div className="formation-contact">
              <h3>Contact formation</h3>
              <p className="formation-contact__name">Sherwin Joseph</p>
              <ul className="formation-contact__list">
                <li>
                  Téléphone :{" "}
                  <a className="formation-link" href="tel:+33140102722">01 40 10 27 22</a>
                </li>
                <li>
                  Email :{" "}
                  <a className="formation-link" href="mailto:lgcdom2021@gmail.com">lgcdom2021@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
