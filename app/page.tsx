import { PromptPreview } from "@/components/PromptPreview";
import {
  marketAnalysisPrompt,
  promptHighlights,
  promptSections
} from "@/lib/prompt";

import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Prompt design</span>
          <h1 className={styles.heroTitle}>
            Prompt per <span>analisi di mercato completa</span>
          </h1>
          <p className={styles.heroDescription}>
            Inserisci i dettagli della tua azienda o progetto negli spazi indicati e fornisci
            all’intelligenza artificiale una traccia precisa per produrre uno studio di mercato
            approfondito, con dati comparativi, fonti e raccomandazioni operative.
          </p>
          <div className={styles.heroMeta}>
            <span>📊 Strategia data-driven</span>
            <span>🧭 Go-to-market insight</span>
            <span>⚡ Output azionabile</span>
          </div>
        </div>
      </section>

      <section className={styles.contentSection} aria-labelledby="usage-title">
        <h2 id="usage-title" className={styles.contentTitle}>
          Come utilizzarlo
        </h2>
        <div className={styles.contentBody}>
          <p>
            Personalizza le parti tra parentesi quadre con le informazioni specifiche del tuo
            progetto: settore, obiettivi, mercati prioritari, elementi differenzianti del prodotto.
            Più contestualizzazione fornisci, più l’AI potrà produrre un’analisi accurata. Una volta
            completato, incolla il prompt in un modello linguistico avanzato e richiedi eventuali
            approfondimenti aggiuntivi su dati quantitativi, competitor o strategie emergenti.
          </p>
          <p>
            Ricorda di verificare e validare le fonti suggerite dall’AI e di aggiornare periodicamente
            i dati per mantenere l’analisi pertinente rispetto all’evoluzione del mercato.
          </p>
        </div>
      </section>

      <PromptPreview
        prompt={marketAnalysisPrompt}
        sections={promptSections}
        highlights={promptHighlights}
      />
    </main>
  );
}
