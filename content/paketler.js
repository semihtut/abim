// Tüm sayfa metinlerinin tek kaynağı. Bileşenler metni yalnızca buradan okur.
// Köşeli parantezli [...] alanlar sahibine aittir — asla uydurulmaz, o doldurur.

export const sayfaMetinleri = {
  baslik: "İyi ki doğdun abi",
  yonerge:
    "Her kaset birkaç anı saklıyor. Kasete dokun, sorusunu bil — kapağı açılsın.",
  sayacEtiket: "kaset açıldı",
  kapanisBaslik: "Arşivin sonu",
  kapanisMetin: "[kapanış mesajı]",
  sarkiDosyasi: "/muzik/abimm.mp3",
  sarkiGorseli: "/fotolar/kaset.webp",
  // Kapalı kasetlerin görseli ve etiketi: "<foto sayısı> anı içerir"
  kasetGorseli: "/fotolar/kaset.webp",
  kasetEtiketSonek: "anı içerir",
  sarkiDavet: "Kasete dokun, şarkın başlasın.",
  sarkiCaliyorMetni: "Çalıyor — durdurmak için kasete tekrar dokun.",
  sarkiSozleriBaslik: "Şarkı sözleri",
  sarkiSozleri: `[Bölüm 1]
Ankara'daki o sıcak evimizde
Zaman nasıl da akıp geçerdi sessizce
FIFA 99 açardık, kıran kırana bir maç
Yenilsem de gülümserdin, sendin bana ilaç
Sen benim kahramanımdın çocukluk yıllarımda
Hep senin izinden gittim hayatın yollarında

[Nakarat]
İyi ki doğdun abim, en güzel rol modelim
Nereye gitsem benimle o güven veren elin
İçimde biraz özlem, bolca da mutluluk var
Senin gibi bir abim varken, yıkılmaz bu duvarlar!

[Bölüm 2]
Yunanistan'da o küçük marketin önünde
Birlikte güldüğümüz anlar hala gözümde
Bana verdiğin o öğüt aklımın en derininde:
"Ne nane yersen ye, ama namazını kıl" derdin sevgiyle
Anladım ki her şey yalan bu geçici dünyada
En büyük zenginlikmiş senin kardeşin olmak aslında

[Köprü]
Geçici bu dünya, her şey rüya misali
Ama senin bana kattıkların sarsılmaz, ebedi
Aramızda mesafeler olsa da kalbim hep seninle
Bugün senin günün, kutlayalım neşeyle!

[Nakarat]
İyi ki doğdun abim, en güzel rol modelim
Nereye gitsem benimle o güven veren elin
İçimde biraz özlem, bolca da mutluluk var
Senin gibi bir abim varken, yıkılmaz bu duvarlar!

[Çıkış]
İyi ki doğdun canım abim...
Sen hep benim kahramanım kalacaksın...`,
};

// Fotoğraf dosya adı -> fotoğrafın altında gösterilecek ayet meali.
// Mealler Diyanet çevirisini esas alır; yayına almadan önce kontrol edilmeli.
export const ayetler = {
  airport: {
    metin:
      "Şüphesiz, Rabbin sana verecek ve sen de hoşnut olacaksın.",
    kaynak: "Duha Suresi, 5. Ayet",
  },
  arnavutluk: {
    metin:
      "Gevşemeyin, hüzünlenmeyin. Eğer gerçekten iman etmiş kimseler iseniz üstün olan sizlersiniz.",
    kaynak: "Âl-i İmran Suresi, 139. Ayet",
  },
  arnavutluk2: {
    metin: "...Allah, bir güçlükten sonra bir kolaylık yaratacaktır.",
    kaynak: "Talak Suresi, 7. Ayet",
  },
  arnavutlukmerdiven: {
    metin:
      "Bizim uğrumuzda cihad edenler var ya, biz onları mutlaka yollarımıza ileteceğiz. Şüphesiz Allah, mutlaka iyilik yapanlarla beraberdir.",
    kaynak: "Ankebut Suresi, 69. Ayet",
  },
  "img-8195": {
    metin:
      "Şüphesiz 'Rabbimiz Allah'tır' deyip de sonra dosdoğru olanlar var ya, onların üzerine akın akın melekler iner ve derler ki: Korkmayın, üzülmeyin, size vaad edilmekte olan cennetle sevinin!",
    kaynak: "Fussilet Suresi, 30. Ayet",
  },
  ayna: {
    metin:
      "Onlar, inananlar ve kalpleri Allah'ı anmakla huzura kavuşanlardır. Biliniz ki, kalpler ancak Allah'ı anmakla huzur bulur.",
    kaynak: "Ra'd Suresi, 28. Ayet",
  },
  ayna2: {
    metin:
      "Öyleyse yalnız beni anın ki ben de sizi anayım. Bana şükredin, sakın nankörlük etmeyin.",
    kaynak: "Bakara Suresi, 152. Ayet",
  },
  ayna3: {
    metin:
      "Bilesiniz ki, Allah'ın dostlarına hiçbir korku yoktur. Onlar üzülmeyeceklerdir de.",
    kaynak: "Yunus Suresi, 62. Ayet",
  },
  ayna4: {
    metin:
      "Eğer şükreder ve iman ederseniz, Allah size niye azap etsin ki? Allah, şükrün karşılığını verendir; hakkıyla bilendir.",
    kaynak: "Nisa Suresi, 147. Ayet",
  },
  ayna5: {
    metin:
      "...Andolsun, eğer şükrederseniz elbette size nimetimi artırırım...",
    kaynak: "İbrahim Suresi, 7. Ayet",
  },
  helsinki: {
    metin:
      "...Nerede olsanız, O sizinle beraberdir. Allah, bütün yaptıklarınızı hakkıyla görendir.",
    kaynak: "Hadid Suresi, 4. Ayet",
  },
  helsinkii: {
    metin:
      "Korkmayın, çünkü ben sizinle beraberim; işitirim ve görürüm.",
    kaynak: "Taha Suresi, 46. Ayet",
  },
  helsinkikar: {
    metin:
      "...Ancak sabredenlere mükâfatları hesapsız ödenecektir.",
    kaynak: "Zümer Suresi, 10. Ayet",
  },
  sahil: {
    metin:
      "Kullarım, beni senden sorarlarsa, bilsinler ki gerçekten ben onlara çok yakınım. Bana dua edince, dua edenin duasına cevap veririm...",
    kaynak: "Bakara Suresi, 186. Ayet",
  },
  sahilyolu: {
    metin:
      "De ki: Bizim başımıza ancak Allah'ın bizim için yazdığı şeyler gelir. O, bizim yardımcımızdır. Öyleyse müminler yalnız Allah'a güvensinler.",
    kaynak: "Tevbe Suresi, 51. Ayet",
  },
  cami: {
    metin:
      "Rabbiniz şöyle dedi: Bana dua edin, duanıza cevap vereyim...",
    kaynak: "Mü'min Suresi, 60. Ayet",
  },
  dans: {
    metin: "İyiliğin karşılığı, yalnız iyiliktir.",
    kaynak: "Rahman Suresi, 60. Ayet",
  },
  gym: {
    metin:
      "İnsan için ancak çalıştığı vardır. Şüphesiz onun çalışması ileride görülecektir.",
    kaynak: "Necm Suresi, 39-40. Ayetler",
  },
  hastane: {
    metin: "Hastalandığımda O bana şifa verir.",
    kaynak: "Şuara Suresi, 80. Ayet",
  },
  kasli: {
    metin:
      "Sabret! Çünkü Allah, iyilik edenlerin mükâfatını zayi etmez.",
    kaynak: "Hud Suresi, 115. Ayet",
  },
  rusya: {
    metin: "...Allah bize yeter. O ne güzel vekildir.",
    kaynak: "Âl-i İmran Suresi, 173. Ayet",
  },
  vegan: {
    metin:
      "Ey iman edenler! Eğer siz ancak Allah'a kulluk ediyorsanız, size verdiğimiz rızıkların iyi ve temizlerinden yiyin ve Allah'a şükredin.",
    kaynak: "Bakara Suresi, 172. Ayet",
  },
};


// 8 kaset: her kasette bir soru ve o soru bilinince açılan fotoğraf grubu.
// secenekler varsa şık düğmeleri gösterilir; yoksa serbest metin kutusu.
// Cevap karşılaştırması hoşgörülüdür: harf büyüklüğü, boşluk, noktalama sayılmaz.
export const kasetler = [
  {
    soru: "Seninle aynı günde doğan akraba kim?",
    secenekler: ["Erkan", "Nihan", "Hakan", "Mert"],
    cevap: "Nihan",
    fotolar: [
      { dosya: "arnavutluk.jpg", alt: "Arnavutluk gezisinden" },
      { dosya: "arnavutluk2.jpg", alt: "Arnavutluk gezisinden" },
      { dosya: "img-8195.jpg", alt: "Tiran, Skanderbeg Meydanı'nda zıplarken" },
    ],
  },
  {
    soru: "Rahmetli babamın nicki nedir?",
    secenekler: ["Pırtık", "Gariban", "Namıssız"],
    cevap: "Gariban",
    fotolar: [
      { dosya: "ayna.jpg", alt: "Ayna karşısında birlikte" },
      { dosya: "ayna2.jpg", alt: "Ayna karşısında birlikte" },
      { dosya: "ayna3.jpg", alt: "Ayna karşısında birlikte" },
    ],
  },
  {
    soru: "Hangisi dayılarımızdan birinin nickidir?",
    secenekler: ["Gazoz", "Gomaraz", "Gamaroz", "Gamaraz"],
    cevap: "Gamaroz",
    fotolar: [
      { dosya: "helsinki.jpg", alt: "Helsinki'de", yatay: true },
      { dosya: "helsinkii.jpg", alt: "Helsinki'de", yatay: true },
      { dosya: "helsinkikar.jpg", alt: "Helsinki'de karlı bir gün", yatay: true },
    ],
  },
  {
    soru: "Hangisine birlikte gitmedik?",
    secenekler: ["Moskova", "Petersburg", "AlHasan", "Varşova"],
    cevap: "Varşova",
    fotolar: [
      { dosya: "airport.jpg", alt: "Havalimanında beklerken", yatay: true },
      { dosya: "rusya.jpg", alt: "Rusya'da bir kafede, 2017" },
      { dosya: "arnavutlukmerdiven.jpg", alt: "Arnavutluk'ta merdivenlerde" },
    ],
  },
  {
    soru: "Meni (ergenlik) ile alakalı dersi bana ne zaman ve nerede verdin?",
    secenekler: ["Otobüste, 2001", "Tır konteynerında, 1999", "Düldülde, 2000"],
    cevap: "Tır konteynerında, 1999",
    fotolar: [
      { dosya: "gym.jpg", alt: "Spor salonunda" },
      { dosya: "kasli.jpg", alt: "Ayna karşısında kas şov" },
      { dosya: "ayna4.jpg", alt: "Ayna karşısında birlikte" },
    ],
  },
  {
    soru: "Büyük nenemiz Tonyalı Asiye nerede yaşıyordu?",
    secenekler: ["Köyde", "Tonya'da", "Mahallede"],
    cevap: "Mahallede",
    fotolar: [
      { dosya: "sahil.jpg", alt: "Sahilde" },
      { dosya: "sahilyolu.jpg", alt: "Sahil yolunda", yatay: true },
      { dosya: "dans.jpg", alt: "Dans ederken", yatay: true },
    ],
  },
  {
    soru:
      "Ankara'da sen, abin ve ben yolda yürürken abin 'Sami Bolu'da neler yapıyor geldiğinde?' diye sorduğunda ben ne cevap vermiştim?",
    secenekler: [
      "Futbol oynuyor",
      "Aterimiz var, o bozulduğunda onu yapıyor",
      "Karı-kız muhabbeti",
    ],
    cevap: "Aterimiz var, o bozulduğunda onu yapıyor",
    fotolar: [
      { dosya: "cami.jpg", alt: "Cami ziyaretinde" },
      { dosya: "hastane.jpg", alt: "Hastanede" },
    ],
  },
  {
    soru:
      "Borazanlar Mahallesi'nde derenin orada maç yaparken bana çok sinirlenip tekme atmıştın. Sebebi neydi?",
    secenekler: [
      "Seni çalımlayıp gol atmam",
      "Küfür etmem",
      "El hareketi yapmam",
    ],
    cevap: "El hareketi yapmam",
    fotolar: [
      { dosya: "vegan.jpg", alt: "Sofrada" },
      { dosya: "ayna5.jpg", alt: "Ayna karşısında birlikte" },
    ],
  },
];
