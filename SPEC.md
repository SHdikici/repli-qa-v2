# SPEC — repli-qa v2 ("Üretme, Seç!")

## Kurallar
- Soru anında serbest metin üretimi yoktur; yalnızca `catalog.json` içindeki **20 doğrulanmış kayıt + 1 güvenli fallback** arasından seçim yapılır.
- Konu: Web Güvenliği ve Yazılım Testi (**Git konusu değildir**).
- Karar Katmanı:
  - **Aşama 1 (Deterministik Ön Katman):** Türkçe karakter normalizasyonu + ağırlıklı anahtar kelime / ifade eşleşmesi.
  - **Aşama 2 (Seçici Katman):** En yüksek puanlı adaylar arasında konu uyumu ve başlık benzerliğiyle kesin ID seçimi; güven eşiği (`MIN_SCORE = 2.0`) altında güvenli fallback.

## Eval Kapısı
- `tests/golden_eval.json`: **25 etiketli soru** (22 kapsam içi + 3 kapsam dışı fallback).
- `node tests/eval.mjs` çıktısı `eval_report.md` olarak kaydedilir.
