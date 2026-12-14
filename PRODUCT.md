# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Sponsor firmalar** (birincil): savunma sanayii, havacılık ve üretim firmalarında sponsorluk kararını veren yönetici veya mühendis. Linki e-postadan ya da LinkedIn'den açar, gündüz ofiste dizüstünde inceler. İşi: takımın ciddiyetini, teknik kapasitesini ve markasının nerede görüneceğini hızla anlamak.
- **Jüri, üniversite ve kurumlar:** takımın geçmişini ve derecelerini doğrulamak.
- **Aday üyeler:** ESTÜ öğrencileri, çoğunlukla telefondan; takıma başvurmak.
- **Takım üyeleri:** `/panel` üzerinden envanter, uçuş, görev, yoklama gibi iç işleri yürütür (Operate yüzeyi).

## Product Purpose

ESTÜ Anatolia Aero Design, Eskişehir Teknik Üniversitesi'nin insansız hava aracı takımıdır. Sabit kanatlı İHA'ları kendi tasarlar, üretir ve uçurur; TEKNOFEST ve SAE yarışmalarına katılır. Site; sponsorluk görüşmesi başlatmak, takımın kurumsal ciddiyetini göstermek ve yeni üye almak için var. Başarı: sponsorun sponsorluk dosyasını indirmesi veya görüşme talep etmesi.

## Positioning

2011'den beri kesintisiz çalışan, usta-çırak geleneğiyle 250+ mezun yetiştirmiş bir üniversite İHA takımı. Aerodinamik tasarım, kompozit üretim, aviyonik ve otonom uçuş yazılımı takım içinde geliştiriliyor; filo 2011'den bugüne 14 platformu kapsıyor.

## Operating Context

Yarışma takvimi (TEKNOFEST, Ağustos–Eylül), sezonluk sponsorluk dosyası (PDF), atölye ve saha test uçuşları, yer istasyonu, telemetri kayıtları. Site Türkçe ve İngilizce (istemci tarafı dil seçici); panel yalnızca Türkçe.

## Capabilities and Constraints

- Next.js 16 (App Router), Tailwind v4, Supabase; panel ve tanıtım sayfaları aynı `globals.css` token'larını paylaşıyor.
- Açık ve koyu tema seçicisi mevcut; dil seçici `localStorage` ile.
- `profiles.department` anahtarları (ör. `sponsorluk`) RLS'e bağlı, değiştirilmez.

## Brand Commitments

- Ad: Anatolia Aero Design (ESTÜ Anatolia Aero Design). Logo: lacivert pervane + kırmızı kanat tüyleri (`web/public/logo.png`).
- Marka kırmızısı mevcut sitedeki `#d11a25` ailesi; yalnızca vurgu (CTA, önemli başlık vurgusu, çizgi, aktif durum).
- Ton: kurumsal, ciddi, güven veren, teknik; savunma/mühendislik firması gibi ölçülü. Spor kulübü veya yarış takımı enerjisi değil.
- Türk bayrağı (header) ve Atatürk "İstikbal göklerdedir." bandı korunur.
- Yasak: glassmorphism, mor gradient, Inter font, 3'lü kart grid, emoji ikon, glow, blob şekil.
- Spec ve teknik veriler monospaced fontla.

## Evidence on Hand

- Dereceler `web/src/lib/constants.ts` → `ACHIEVEMENTS` (ör. TEKNOFEST Savaşan İHA 2022 1., TEKNOFEST TÜBİTAK Uluslararası İHA 2018 1., SAE Aero Design East 2017 1., Savaşan İHA 2026 finalist).
- Takım: kuruluş 2011, 40+ aktif üye, 250+ mezun; danışmanlar ve kaptanlar `constants.ts`.
- Filo: 15 uçak, görseller `web/public/images/fleet/`, spec'ler `FLEET`.
- Fotoğraflar: `web/public/images/{hero,gallery,team,achievements}`; sponsor logoları `web/public/images/sponsors`.
- Sponsorluk dosyası: `web/public/anatolia-aero-design-sponsorluk-dosyasi.pdf`.
- Yok: müşteri referansı, alıntı, performans benchmark'ı. Uydurulmaz.

## Product Principles

1. Kanıt iddiadan önce gelir: gerçek fotoğraf, gerçek spec, gerçek derece.
2. Sponsorun bir sonraki adımı her ekranda tek ve net.
3. Ölçülülük güven verir: az renk, az hareket, keskin hiyerarşi.
4. İçerik iki dilde eşit; kırpılmış ya da makine çevirisi hissi yok.
