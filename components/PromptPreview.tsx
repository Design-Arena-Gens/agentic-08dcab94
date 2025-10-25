"use client";

import { useEffect, useState } from "react";

import styles from "./PromptPreview.module.css";
import type { PromptSection } from "@/lib/prompt";

type PromptPreviewProps = {
  prompt: string;
  sections: PromptSection[];
  highlights: string[];
};

export function PromptPreview({ prompt, sections, highlights }: PromptPreviewProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = prompt;
      textArea.style.position = "fixed";
      textArea.style.top = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch (error) {
        console.error("Impossibile copiare il prompt", error);
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  return (
    <div className={styles.wrapper}>
      <section className={styles.highlights} aria-label="Punti di forza del prompt">
        {highlights.map((highlight, index) => (
          <article key={index} className={styles.highlightCard}>
            {highlight}
          </article>
        ))}
      </section>

      <section className={styles.promptContainer} aria-label="Prompt completo pronto da copiare">
        <header className={styles.promptHeader}>
          <h2 className={styles.promptTitle}>Prompt completo</h2>
          <div className={styles.copyGroup}>
            <button type="button" className={styles.copyButton} onClick={handleCopy}>
              Copia il prompt
            </button>
            {copied && <span className={styles.copyFeedback}>Copiato!</span>}
          </div>
        </header>
        <div className={styles.promptBody}>
          <pre>
            <code>{prompt}</code>
          </pre>
        </div>
      </section>

      <section aria-label="Struttura del prompt">
        <h3 className={styles.promptTitle}>Sezioni principali</h3>
        <div className={styles.sectionsGrid}>
          {sections.map((section) => (
            <article key={section.id} className={styles.sectionCard}>
              <h4 className={styles.sectionTitle}>{section.title}</h4>
              <ul className={styles.sectionList}>
                {section.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
