# CLAUDE.md

## Proje

Abim için tek sayfalık bir doğum günü hediyesi. Sayfada kapalı paketler var;
tıklayınca açılıyor ve içinden bir anı, bir fotoğraf ya da bir iç şaka çıkıyor.
Hepsi açıldığında kapanış mesajı beliriyor.

Bu bir portföy projesi değil. Tek bir kişi, bir kere, muhtemelen telefondan
açacak. Başarı ölçütü: açan kişinin yüzünde bir tepki oluşması. Kod
temizliği ikinci sırada, his birinci sırada.

## Teslim

- Hedef: **5 Ağustos sabahı** canlıda.
- Vercel'e deploy, link QR koda çevrilip kâğıda basılacak.
- Yani: link kısa ve tek seferde açılmalı, giriş/parola yok.

## Stack

- Next.js (App Router), JavaScript — TypeScript yok, hız için.
- **Tailwind yok.** Stil `app/globals.css` içinde, CSS değişkenleriyle.
  Sebep: bu projede tasarım kontrolü utility sınıflarından önemli.
- Sıfır UI kütüphanesi. Animasyon kütüphanesi de yok — CSS transition ve
  keyframe yeterli. `framer-motion`, `gsap`, `shadcn` vb. kurma.
- Fontlar `next/font/google` üzerinden. Türkçe karakter desteği (ı ğ ş ç ö ü İ)
  olmayan font seçme, seçmeden önce doğrula.

## Klasör yapısı

```
app/
  layout.js        metadata, font tanımları
  page.js          sayfa iskeleti
  globals.css      tüm stiller + tasarım token'ları
components/
  Paket.js         tek bir kapalı/açık paket
  Konfeti.js       kapanış efekti
content/
  paketler.js      TÜM METİNLER burada, tek kaynak
public/
  fotolar/         01.jpg, 02.jpg ...
```

`content/paketler.js` tek doğru kaynaktır. Metin hiçbir zaman JSX içine
gömülmez — bileşenler sadece bu dosyayı okur.

## Mobil önce

Abim bunu telefondan açacak. Bu bir tercih değil, kısıt:

- Önce 390px genişlikte çalışsın, sonra masaüstüne genişlet.
- **Hover'a bağlı hiçbir şey olmasın.** Hover varsa süs olsun, bilgi taşımasın.
- Dokunma hedefleri en az 44px.
- Paketler tek sütun; masaüstünde çok sütuna geçebilir.
- İlk ekranda "ne yapmam gerekiyor" açık olsun — abim geliştirici değil.

## Fotoğraflar

- Uzun kenar 1600px, JPEG, kalite ~80. Ham telefon fotoğrafı repoya girmez.
- `next/image` kullan, `sizes` ver, ilk paket dışındakiler `loading="lazy"`.
- Fotoğrafı olmayan paket de düzgün görünmeli — kırık ikon, boş kutu, kayan
  layout olmasın. Dosya yoksa sadece metin gösterilir.
- `alt` metinleri Türkçe ve gerçek: "Abimle Antalya, 2011" — "photo" değil.

## Tasarım

Görsel karar `.claude/skills/gorsel-yon/SKILL.md` dosyasında. **UI kodu
yazmadan önce o dosyayı oku.** Orada seçilmiş bir yön ve token seti var;
renk, font veya boşluk değerini oradan türetmeden yazma.

Kısa versiyonu: hazır şablon gibi görünmesin. Gradient buton, cam efekti,
sekmeye sığdırılmış her şey, "modern SaaS" hissi — hiçbiri bu projeye ait değil.

## Metin

Metin yazma ve düzenleme işi `.claude/skills/hediye-icerik/SKILL.md`
dosyasında. Paket metinlerine dokunmadan önce oku.

Kritik kural: **köşeli parantezli yer tutucuları kendin doldurma.** `[olay]`,
`[skor]` gibi işaretler bana ait; onları uydurursan sahte bir anı yazmış
olursun. Yer tutucu kalmışsa bana sor ya da olduğu gibi bırak.

## Yapma

- Emoji kullanma — ne arayüzde ne metinde.
- Lorem ipsum yazma. Örnek metin gerekirse Türkçe ve konuya ait olsun.
- Analytics, cookie banner, çerez izni, newsletter kutusu ekleme.
- Paylaş butonu, sosyal medya ikonu ekleme. Bu sayfa tek kişiye ait.
- Sesi otomatik başlatma. Müzik olacaksa kullanıcı başlatır.
- `localStorage` ile "hangi paketler açıldı" saklama — her açılışta sıfırdan
  başlasın, sürpriz bir kere yaşanır.

## Bitti sayılma ölçütü

Bir değişikliği bitirdim demeden önce:

1. `npm run build` hatasız geçiyor.
2. 390px genişlikte yatay kaydırma yok.
3. Klavyeyle gezilebiliyor, odak halkası görünür.
4. `prefers-reduced-motion: reduce` açıkken animasyonlar kapanıyor.
5. Türkçe karakterler doğru render oluyor (ı ve İ dahil).
6. Fotoğrafsız bir pakette layout bozulmuyor.
7. Sayfada kalan `[köşeli parantez]` varsa bana söyle.

## Bana nasıl davran

- Türkçe konuş.
- Büyük değişiklikten önce ne yapacağını iki cümleyle söyle, sonra yap.
- Tasarım kararlarında bana üç seçenek sunma — bir tane seç, gerekçesini bir
  cümleyle yaz, beğenmezsem söylerim.
- İş bittiğinde ne değiştiğini özetle, dosya dosya değil, etki olarak.
