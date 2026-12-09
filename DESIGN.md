---
name: Anatolia Aero Design
description: ESTÜ İHA takımının kurumsal sitesi; savunma ve mühendislik firması ölçüsünde, teknik ve ölçülü.
colors:
  ground: "#f3f4f5"
  surface: "#ffffff"
  band: "#e9ebed"
  line: "#dcdfe2"
  line-strong: "#c3c8cd"
  ink: "#111315"
  ink-muted: "#4a4f55"
  ink-quiet: "#62676e"
  signal-red: "#d11a25"
  signal-red-pressed: "#b0161f"
  anthracite-band: "#0d0f11"
  anthracite-surface: "#15181b"
  anthracite-ink: "#ecedee"
  anthracite-red: "#f0323f"
typography:
  display-h1:
    fontFamily: "Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  display-h2:
    fontFamily: "Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  heading-h3:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
  sm: "2px"
spacing:
  gutter-desktop: "80px"
  gutter-tablet: "48px"
  gutter-phone: "24px"
  column-gap: "24px"
  section-top: "120px"
  section-bottom: "72px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-pressed}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-small:
    padding: "0 16px"
    height: "40px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

# Design System: Anatolia Aero Design

## Overview

Bir savunma ya da mühendislik firmasının kurumsal sitesi gibi: açık gri zemin, beyaz yüzeyler, aralarda antrasit bantlar, kırmızı yalnızca sinyal. Sayfa fotoğraf ve ölçülmüş veriyle konuşur: takımın kendi pist, atölye ve yarışma fotoğrafları, Chivo Mono ile dizilmiş teknik künyeler. Süs yok; hiyerarşiyi tipografi, boşluk ve zemin değişimi kurar.

Açık tema varsayılandır (sponsorlar ve üniversite paydaşları siteyi gündüz, ofiste okur); karanlık tema aynı token'ların antrasit karşılığıdır. Ana sayfa ekran ekran okunan bölümlerden oluşur ve tek bir hareket anı taşır: süreç bölümünde yapışkan sahneli "pinned chapters".

## Colors

### Primary
- **Signal Red** `#d11a25` (karanlıkta `#f0323f`): birincil eylem, başlık üstündeki 32×2px çizgi, aktif menü alt çizgisi, aktif adım çizgisi, odak halkası, sicildeki birincilikler. Bir ekranda birkaç noktadan fazlasında görünmez.

### Neutral
- **Ground** `#f3f4f5`: sayfa zemini. **Surface** `#ffffff`: tablo, form ve "bg-1" bölümleri. **Band** `#e9ebed`: ayrışan bölüm zemini.
- **Ink** `#111315`, **Ink Muted** `#4a4f55` (gövde metni), **Ink Quiet** `#62676e` (etiket, dt, ikincil satır; Band üstünde de AA).
- **Anthracite band** `#0d0f11` / surface `#15181b`: `.tone-dark` sınıfı token'ları yerel olarak yeniden tanımlar; filo, sponsorluk ve altbilgi açık temada da koyu kalır.

### Named Rules
- **Kırmızı sinyaldir, zemin değil.** Kırmızı dolgu yalnızca birincil butonda; geri kalan her yerde çizgi ya da metin.
- **Bölümleri zemin ayırır.** Bölümler arasında çizgi yok; Ground → Surface → Anthracite geçişi ayırır.

## Typography

**Barlow Semi Condensed** (500/600) başlık sesi; **Public Sans** metin; **Chivo Mono** yalnızca ölçülen değerler için (yıl, sayı, boyut, ağırlık, durum, e-posta).

### Hierarchy
- h1 `clamp(2.5rem, 4.6vw, 4rem)` / 1.04, yalnızca hero ve alt sayfa girişi (alt sayfada `clamp(2.25rem, 4.4vw, 3.75rem)`).
- h2 `clamp(2rem, 3.4vw, 2.75rem)` / 1.08, her bölümün ilk öğesi, `max-width: 22ch`.
- h3 18px Public Sans 600, liste satırı başlığı.
- Lead 18px / 1.6, Ink Muted, `max-width: 60ch`. Gövde 15–16px.
- Veri: Chivo Mono 13–14px, tabular rakam, sıfır kesikli.

### Named Rules
- **Mono yalnızca veri içindir.** Etiket, başlık ya da süs için kullanılmaz.
- **Büyük harf ve harf aralığı yok.** Etiketler 13px yarı kalın, cümle düzeninde.

## Layout

`.wrap = min(100% − 2×gutter, 1280px)`; gutter 80 / 48 / 24px (≥1024 / ≥640 / telefon). 12 sütun, 24px aralık; her bölünme 6/6, sağ sütun 7. sütunda başlar (1440'ta x 732), iki sütun üstten hizalı.

Ana sayfa bölümleri `.tile`: ≥1024px genişlik ve ≥700px yükseklikte tam `--h × 100svh`, başka yerde en az bir ekran. Üst boşluk 120/112/96px, alt 72/64/48px. Bölüm sırası: hero → künye → filo (antrasit) → görev → sicil (surface) → süreç → birimler (surface) → Atatürk bandı (band) → sponsorluk (antrasit) → altbilgi.

## Elevation & Depth

Gölge yok. Derinliği 1px çizgi (`--line`, `--line-2`) ve yüzey tonu verir; eski `--shadow-*` değişkenleri 1px halkaya indirildi.

## Shapes

Köşe 2px (buton, alan), fotoğraf ve logo plakaları 0px. Hap biçimi ve yuvarlak kart yok.

## Components

### Buttons
Birincil: Signal Red dolgu, beyaz metin, 48px yükseklik, 2px köşe, ok ikonu hover'da 2px kayar. İkincil: şeffaf, 1px `--line-2` çerçeve, hover'da çerçeve Ink olur. Küçük: 40px. Bir ekranda tek birincil.

### Cards / Containers
Kart yok. İçerik çizgili satırlarda (`dl`, `ol`, tablo) durur; logolar beyaz plakalarda, plakalar arası 1px çizgi ızgarası.

### Inputs / Fields
`.field`: beyaz yüzey, 1px çizgi, 2px köşe; odakta kırmızı çerçeve + 1px kırmızı halka.

### Navigation
Sabit üst bar, 64px, zemin rengi; xl'de yatay menü, aktif rota 2px kırmızı alt çizgi. Sağda bayrak, dil, tema, takım girişi, küçük birincil "Sponsor olun". Mobilde tam ekran menü.

### Section heading
`.rule` (32×2px kırmızı çizgi) + h2 + isteğe bağlı lead. Başlığın üstünde etiket (eyebrow) yok.

### Spec row
`dl` satırı: solda dt (Public Sans 14px, Ink Quiet), sağda dd (Chivo Mono 13.5px, sağa yaslı), altta 1px çizgi.

### Pinned chapters (süreç)
Taste kitinin modülü (`public/moments/`). ≥1024px ve ≥640px yükseklikte bölüm iki ekran; sahne yapışır, adımlar sırayla açılır (sol 2px çizgi, etkin olan kırmızı), sağdaki tek kadrajda fotoğraf çapraz geçişle değişir. Telefonda, kısa ekranda ve azaltılmış harekette statik satırlar.

## Do's and Don'ts

### Do:
- Takımın kendi fotoğraflarını kullan; kesik uçak görselini (`anzu-cutout.webp`) antrasit zeminde göster.
- Teknik değeri Chivo Mono ile, etiketini Public Sans ile yaz.
- Bölümleri zemin tonuyla ayır; her bölünmede 6/6 ızgarayı koru.
- Türk bayrağını üst barda ve Atatürk bandını sayfada tut.

### Don't:
- Glassmorphism, mor gradyan, Inter, üçlü kart ızgarası, emoji ikon, glow, blob.
- Başlık üstünde etiket (eyebrow/kicker), gradyan metin, gölgeli kart.
- Bilgi taşımayan bölüm numaraları (01/02/03); süreç adımlarındaki numara sıra bildirdiği için kalır.
- Kırmızıyı zemin ya da geniş dolgu olarak kullanmak.
