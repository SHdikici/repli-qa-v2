export const MIN_SCORE = 2.0;

export function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 2 Aşamalı Seçim Motoru:
 * Aşama 1: Deterministik normalizasyon + ağırlıklı anahtar kelime skorlaması
 * Aşama 2: Başlık/konu eşitlik bozucu ve güven eşiği (fallback) kararı
 */
export function routeQuestion(query, catalog) {
  const q = normalizeText(query);
  if (!q) {
    return { item: catalog.fallback, score: 0, stage: "fallback", matchedKeywords: [], usedFallback: true };
  }

  const ranked = catalog.items.map((item) => {
    let kwScore = 0;
    const matches = [];
    for (const kw of item.keywords) {
      const k = normalizeText(kw);
      if (q.includes(k)) {
        kwScore += k.includes(" ") ? 3.2 : 2.1;
        matches.push(kw);
      }
    }
    const titleNorm = normalizeText(item.title);
    let titleScore = 0;
    for (const tok of q.split(" ")) {
      if (tok.length >= 4 && titleNorm.includes(tok)) {
        titleScore += 0.5;
      }
    }
    return { item, score: kwScore + titleScore, kwScore, matches };
  });

  ranked.sort((a, b) => b.score - a.score || b.kwScore - a.kwScore);
  const top = ranked[0];
  if (!top || top.score < MIN_SCORE) {
    return { item: catalog.fallback, score: Number((top?.score ?? 0).toFixed(2)), stage: "fallback", matchedKeywords: [], usedFallback: true };
  }

  return {
    item: top.item,
    score: Number(top.score.toFixed(2)),
    stage: ranked[1] && ranked[1].kwScore === top.kwScore ? "stage2_tiebreak" : "stage1_deterministic",
    matchedKeywords: top.matches,
    usedFallback: false,
  };
}
