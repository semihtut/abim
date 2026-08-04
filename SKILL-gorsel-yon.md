---
name: gorsel-yon
description: Bu projenin görsel dili — kaset arşivi yönü, palet, tipografi, malzeme, hareket ve imza öğesi. Arayüzle ilgili HERHANGİ bir kod yazmadan önce bu dosyayı oku: yeni bileşen, stil değişikliği, renk, font, animasyon, boşluk, gölge, layout. Kullanıcı "şunu güzelleştir", "burası boş duruyor", "animasyon ekle" dediğinde de bu dosya geçerlidir. Renk veya ölçü değeri uydurma; hepsi buradaki token'lardan türetilir.
---

# Görsel yön — Kaset arşivi

Sayfa bir kaset arşividir. Her paket, üstünde elle doldurulmuş etiketi olan
bir kaset kutusudur. Tıklayınca kutunun kapağı menteşesinden kalkar, içindeki
kaset görünür ve anı okunur.

Metafor gerekçesi: 25 fotoğraf ve on anı, doğal olarak bir derlemedir. Kaset,
"biri oturup bunu senin için hazırladı" fikrini taşıyan tek nesnedir.

## Kalite kuralı (en önemli bölüm)

İlk denemede sayfa ucuz göründü. Sebebi netti ve tekrarlanmamalı:

**1. Doygun renk kalabalığı ucuzdur.** Beş parlak renk yan yana gelince
plastik hissi doğar. Bu palette **tek bir doygun renk var: kırmızı.** O da
sayfada üç yerden fazla görünmez. Geri kalan her şey gri-kahve aralığında,
düşük doygunlukta.

**2. Çizgili gradient doku değildir.** `repeating-linear-gradient` ile
şerit çizmek, dokuyu taklit etmenin en ucuz yoludur ve anında yakalanır.
Doku tek kaynaktan gelir: aşağıdaki gürültü (noise) katmanı, %4 opaklıkta.
Başka desen yok.

**3. Gölge tek ışık kaynağından gelir.** Işık üstten. Her yükseltilmiş yüzeyde
iki gölge: 1px sert temas gölgesi + geniş yumuşak gölge. Renkli gölge, glow,
üst üste yığılmış blur yok.

**4. Yuvarlaklık az.** Kaset plastiği keskindir: `2px`. Etiket kâğıdı `1px`.
Hiçbir yerde `12px`+ radius yok. Büyük radius, arayüzü oyuncağa çevirir.

**5. Yoğunluk kaliteyi taşır.** Ucuz tasarım büyük yazı + çok boşluktur.
Burada tersi: küçük ve kendinden emin tipografi, sıkı satır aralığı, dışarıda
cömert kenar boşluğu. Gövde 16px, etiket yazıları 12–13px.

**6. Kusur gerçekliği taşır.** Etiketler tam hizalı olmaz: en fazla `0.6deg`
dönük. Her kasette dönüş yönü ve etiket rengi birkaç ton oynar. Ama kusur
rastgele değil, ölçülüdür — 3 dereceye çıkarsa şaka gibi durur.

**7. Asıl doku fotoğraflardan gelir.** CSS ile gerçekçilik üretmeye çalışma.
Sayfadaki tek gerçek malzeme fotoğraflar; onlara filtre uygulama, sepya yapma,
kenarlarını yuvarlama. Hairline çerçeve dışında dokunma.

## Token'lar

`globals.css` içinde tanımlanır, her değer buradan gelir.

```css
:root {
  /* zemin */
  --renk-zemin:        #121316;
  --renk-panel:        #1A1C20;

  /* kaset gövdesi */
  --renk-kabuk:        #23262B;
  --renk-kabuk-ust:    #2C3037;
  --renk-kabuk-kenar:  #34383F;
  --renk-pencere:      #0D0E11;
  --renk-bant:         #3B2E24;

  /* etiket kâğıdı */
  --renk-etiket:       #E7E1D4;
  --renk-etiket-alt:   #D5CDBB;
  --renk-murekkep:     #1B1F2A;

  /* vurgu ve metal */
  --renk-kirmizi:      #C8322F;
  --renk-krom:         #8A9099;
  --renk-krom-sonuk:   #5A6068;

  /* metin */
  --renk-yazi:         #E4E2DD;
  --renk-yazi-ikincil: rgba(228, 226, 221, 0.62);

  /* gölge */
  --golge-temas: 0 1px 0 rgba(0,0,0,0.6);
  --golge-derin: 0 18px 34px -12px rgba(0,0,0,0.7);

  /* boşluk: 4 8 12 16 24 32 48 72 112 */
  /* yazı:   12 13 14 16 18 22 28 38 54 */
}
```

**Gürültü katmanı** — tek doku kaynağı, gövdeye bir kez uygulanır:

```css
.zemin::after {
  content: "";
  position: fixed; inset: 0; pointer-events: none;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

## Tipografi

- **Başlıklar** — Space Grotesk 700, `letter-spacing: -0.02em`, satır 1.08
- **Etiket / künye** — Courier Prime 400 ve 700, `letter-spacing: 0.04em`,
  A/B yüzü gibi kısa künyelerde `text-transform: uppercase`
- **Gövde** — Karla 400, 16px, satır 1.65, `--renk-yazi`

Kaset etiketinin üstündeki yazı **daktilo** karakteriyle yazılır (Courier
Prime), el yazısı fontuyla değil. El yazısı fontları bu ölçekte sahte durur.
Tek istisna: kapanış bölümünde tek bir satır el yazısı olabilir, o kadar.

Rakamlar (sayaç, yıl) daima Courier Prime — mekanik sayaç hissi.

## Anatomi

Bir kaset kutusu şu parçalardan oluşur, fazlası yok:

1. **Kabuk** — `--renk-kabuk`, üstten `--renk-kabuk-ust`'e giden çok hafif
   dikey gradient, 2px radius, 1px `--renk-kabuk-kenar` kenarlık
2. **Etiket** — kabuğun içine 10px girinti, `--renk-etiket`, 1px radius,
   en fazla 0.6deg dönük, üstünde daktilo yazı
3. **Pencere** — etiketin altında yatay dikdörtgen, `--renk-pencere`, içinde
   iki makara dairesi ve aralarında `--renk-bant` şerit
4. **Kırmızı nokta** — sadece kapalı kasetlerde, 6px, sağ üstte. Açılınca söner.
   Sayfadaki kırmızının tek düzenli kullanımı budur.
5. **Vida noktaları** — 3px, `--renk-krom-sonuk`, %20 opaklık, dört köşede.
   Görünür olmayacak kadar sönük, eksik olunca fark edilecek kadar gerekli.

Bunun dışında kabuğa hiçbir şey eklenmez.

## İmza öğesi

**Kapağın açılması ve makaraların dönmesi.** Sayfadaki tek gösterişli an budur.

- Kapak `transform-origin: top` ile `rotateX(-104deg)`, süre 520ms,
  easing `cubic-bezier(0.34, 0.9, 0.3, 1)` — yaylanma yok, mekanik duruş
- Aynı anda iki makara `rotate(360deg)`, 900ms, `linear`
- Kapak kalkarken altındaki içerik 200ms gecikmeyle, sadece opaklıkla belirir;
  aşağıdan kayarak gelmez

Bu üç hareketin dışında sayfada iki animasyon daha olabilir: kapanış
bölümünün belirmesi ve konfeti. Altıncı bir animasyon eklemeden önce birini sil.

## Kaçınılacaklar

- Krem zemin + yüksek kontrast serif + kiremit turuncu vurgu
- Mor-mavi gradient, cam efekti, neon glow, renkli gölge
- Hover'da büyüyen kart, scroll-reveal yığını, parallax
- Süs numaralandırma (01 / 02 / 03) — paketlerin sırası bilgi taşımıyor
- Emoji, ikon kütüphanesi, dekoratif çizgi
- Sahte "vintage" filtreler: sepya, film grain overlay, VHS tarama çizgisi

## Yazdıktan sonra

Üç soru:

1. Bu ekranda kaç doygun renk var? Birden fazlaysa fazlasını sönükleştir.
2. Doku üretmek için CSS deseni mi çizdim? Çizdiysem sil.
3. Bir şeyi çıkar. Bir çizgi, bir gölge, bir başlık, bir animasyon —
   biri gereksiz. Çıkar, sonra bak. Kötüleştiyse geri koy.
