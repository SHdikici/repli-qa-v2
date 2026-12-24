Yazılım Gerçekleme ve Test dersinde hocamız Dr. Öğr. Üyesi Nurettin Şenyer'in verdiği dokuzuncu ödevde (repli-qa v2: "Üretme, Seç!"), v1 sürümünü 20 doğrulanmış kayıt + 1 güvenli fallback ve 2 aşamalı deterministik karar katmanıyla genişlettim.

Konu olarak Git yerine web güvenliği, yazılım testi ve yayın güvenliğini seçtim (XSS, SQLi, CSRF, JWT, rate limiting, dosya yükleme güvenliği, prompt injection, KVKK, TDD, parite testi, golden eval, rollback ve canary rollout).

25 etiketli soruluk tests/golden_eval.json üzerinde node tests/eval.mjs çalıştırıldı: 25/25 (%100) doğru seçim, 3 kapsam dışı sorunun tamamı güvenli fallback'e düştü ve token maliyeti 0 TL oldu.

Projeyi Antigravity ile geliştirdim.

Tanıtım videosu: https://youtube.com/shorts/j3-UnzbQua8
Kaynak kod: https://github.com/SHdikici/repli-qa-v2
Canlı demo: https://repli-qa-v2-ten.vercel.app
