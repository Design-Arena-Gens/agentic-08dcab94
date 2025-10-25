import { describe, expect, it } from "vitest";

import { marketAnalysisPrompt, promptSections } from "@/lib/prompt";

describe("marketAnalysisPrompt", () => {
  it("include tutte le sezioni definite", () => {
    for (const section of promptSections) {
      expect(marketAnalysisPrompt).toContain(`## ${section.title}`);
      for (const item of section.items) {
        expect(marketAnalysisPrompt).toContain(item);
      }
    }
  });

  it("richiede un'analisi completa e strutturata", () => {
    expect(marketAnalysisPrompt).toContain("Agisci come un/una senior market analyst");
    expect(marketAnalysisPrompt).toContain("Struttura output richiesta");
    expect(marketAnalysisPrompt).toContain("Tono: professionale");
  });

  it("mantiene i placeholder personalizzabili", () => {
    const placeholders = marketAnalysisPrompt.match(/\[[^\]]+\]/g) ?? [];
    expect(placeholders.length).toBeGreaterThan(0);
  });
});
