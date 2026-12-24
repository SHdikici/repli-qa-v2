# eval_report.md — repli-qa v2 Golden Eval

- Katalog boyutu: **20 kayıt + 1 fallback**
- Soru sayısı: **25**
- Doğruluk: **25 / 25 (%100.0)**
- Toplam süre: **2.84 ms** (maliyet: **0 TL / token**)

| Soru | Beklenen | Seçilen | Aşama | Skor | Sonuç |
| --- | --- | --- | --- | --- | --- |
| XSS saldırısında innerHTML yerine ne kullanılır? | `xss` | `xss` | stage1_deterministic | 4.2 | PASS |
| SQL injection için prepared statement örneği | `sqli` | `sqli` | stage1_deterministic | 6.9 | PASS |
| CSRF koruması ve SameSite çerez | `csrf` | `csrf` | stage1_deterministic | 5.2 | PASS |
| Parola hash için bcrypt veya argon2 | `password` | `password` | stage1_deterministic | 8.9 | PASS |
| JWT token alg none saldırısı nasıl önlenir | `jwt` | `jwt` | stage1_deterministic | 5.3 | PASS |
| Rate limit ve HTTP 429 neden gerekli | `rate_limit` | `rate_limit` | stage1_deterministic | 6.3 | PASS |
| API key env local ve gitignore kullanımı | `api_key` | `api_key` | stage1_deterministic | 8.5 | PASS |
| CORS politikasında wildcard neden riskli | `cors` | `cors` | stage1_deterministic | 4.7 | PASS |
| HTTPS TLS ve HSTS başlığı nedir | `https_tls` | `https_tls` | stage1_deterministic | 7.3 | PASS |
| Dosya yükleme MIME ve boyut sınırı 413 | `upload_sec` | `upload_sec` | stage1_deterministic | 11.6 | PASS |
| Prompt injection gizli talimat nasıl engellenir | `prompt_inj` | `prompt_inj` | stage1_deterministic | 7.4 | PASS |
| KVKK aydınlatma ve veri minimizasyonu | `kvkk` | `kvkk` | stage1_deterministic | 8.9 | PASS |
| Unit test birim testi neden izole olmalı | `unit_test` | `unit_test` | stage1_deterministic | 8.4 | PASS |
| Smoke test duman testi ne zaman koşulur | `smoke_test` | `smoke_test` | stage1_deterministic | 8.4 | PASS |
| TDD kırmızı yeşil refactor döngüsü | `tdd` | `tdd` | stage1_deterministic | 7.4 | PASS |
| Diferansiyel parite testi oracle 1e-4 | `parity_test` | `parity_test` | stage1_deterministic | 12.1 | PASS |
| Golden eval seti ile regresyon ölçümü | `golden_eval` | `golden_eval` | stage1_deterministic | 10 | PASS |
| Rollback ve expand contract şema geçişi | `rollback` | `rollback` | stage1_deterministic | 6.8 | PASS |
| Canary ve shadow rollout nasıl yapılır | `canary` | `canary` | stage1_deterministic | 5.7 | PASS |
| Geçici 503 unavailable hatasında retry backoff | `retry_503` | `retry_503` | stage1_deterministic | 8.9 | PASS |
| CSP başlığı ile script enjeksiyonunu önleme | `xss` | `xss` | stage1_deterministic | 6.3 | PASS |
| Feature flag ile geri dönüş | `rollback` | `rollback` | stage1_deterministic | 6.4 | PASS |
| Bugün hava nasıl olacak? | `fallback_safe` | `fallback_safe` | fallback | 0 | PASS |
| En güzel kahve demleme tarifi nedir? | `fallback_safe` | `fallback_safe` | fallback | 0 | PASS |
| Futbol maçı kaçta başlıyor? | `fallback_safe` | `fallback_safe` | fallback | 0 | PASS |
