"use client";

import { useState } from "react";
import Image from "next/image";
import { ayetler, sayfaMetinleri } from "../content/paketler";

// Per-cassette label tilt, deterministic so it never shifts between renders.
// Values stay within the 0.6deg limit set by the visual direction.
const ETIKET_DONUSLERI = [
  -0.5, 0.35, -0.25, 0.55, -0.4, 0.2, -0.6, 0.45, -0.15, 0.5,
];

// Muted tint per cassette, blended over the shared cassette artwork.
// Low saturation on purpose — red stays the page's only loud color.
const KASET_TONLARI = [
  "transparent",
  "rgba(96, 118, 148, 0.85)",
  "rgba(146, 108, 82, 0.85)",
  "rgba(100, 124, 102, 0.85)",
  "rgba(134, 90, 86, 0.85)",
  "rgba(114, 104, 136, 0.85)",
  "rgba(84, 118, 124, 0.85)",
  "rgba(120, 118, 88, 0.85)",
];

// Looks up the verse paired with a photo via its file name
function fotoAyeti(dosya) {
  return ayetler[dosya.replace(/\.[^.]+$/, "")] || null;
}

// Normalizes free-text answers for tolerant comparison:
// Turkish-aware lowercase, punctuation and extra spaces ignored
function cevapNormalle(metin) {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/[.,;:!?'"()\-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// The answer field accepts a single string or a list of accepted answers
function cevapDogruMu(deneme, cevap) {
  const kabulEdilenler = Array.isArray(cevap) ? cevap : [cevap];
  return kabulEdilenler.some(
    (dogru) => cevapNormalle(deneme) === cevapNormalle(dogru)
  );
}

// A cassette guarding a group of photos behind a question:
// tap -> question appears -> correct answer -> lid hinges open and the
// whole photo group is revealed, each photo with its own verse.
// Tapping the open cassette body lowers the lid back down; a solved
// cassette never asks its question again.
export default function Paket({ kaset, sira, acik, kasetiDegistir }) {
  const donus = ETIKET_DONUSLERI[sira % ETIKET_DONUSLERI.length];

  // The gate is dormant while the question is still a [placeholder]
  const soruAktif = Boolean(kaset.soru) && !kaset.soru.startsWith("[");
  const [cozuldu, setCozuldu] = useState(false);
  const [soruGorunur, setSoruGorunur] = useState(false);
  const [deneme, setDeneme] = useState("");
  const [hatali, setHatali] = useState(false);
  const [yanlisSecenekler, setYanlisSecenekler] = useState([]);

  const kilitli = soruAktif && !cozuldu;

  // Locked cassette shows its question; unlocked one opens directly
  function kapakTiklandi() {
    if (kilitli) {
      setSoruGorunur((onceki) => !onceki);
      return;
    }
    kasetiDegistir();
  }

  function dogruBilindi() {
    setCozuldu(true);
    setSoruGorunur(false);
    setHatali(false);
    kasetiDegistir();
  }

  // Multiple choice: a wrong option is dimmed and disabled
  function secenekSecildi(secenek) {
    if (cevapDogruMu(secenek, kaset.cevap)) {
      dogruBilindi();
      return;
    }
    setHatali(true);
    setYanlisSecenekler((onceki) =>
      onceki.includes(secenek) ? onceki : [...onceki, secenek]
    );
  }

  // Free text fallback for questions without options
  function cevapGonder(olay) {
    olay.preventDefault();
    if (cevapDogruMu(deneme, kaset.cevap)) {
      dogruBilindi();
    } else {
      setHatali(true);
    }
  }

  return (
    <li>
      <article
        className={`paket ${acik ? "paket-acik" : ""} ${
          soruGorunur && !acik ? "paket-soru" : ""
        } ${sira % 2 === 1 ? "ton-saka" : ""}`}
      >
        <div className="kaset-sahne">
          <button
            type="button"
            className="kaset-govde"
            onClick={kasetiDegistir}
            aria-label="Kaseti kapat"
            aria-hidden={!acik}
            tabIndex={acik ? 0 : -1}
          >
            <span className="pencere">
              <span className="serit" />
              <span className="tekerlek">
                <span className="rulo" />
                <span className="makara" />
              </span>
              <span className="tekerlek">
                <span className="rulo rulo-kucuk" />
                <span className="makara" />
              </span>
            </span>
          </button>

          <button
            type="button"
            className="kapak"
            onClick={kapakTiklandi}
            aria-expanded={acik || soruGorunur}
            aria-label="Kaseti aç"
            tabIndex={acik ? -1 : 0}
            style={{ "--donus": `${donus}deg` }}
          >
            <Image
              src={sayfaMetinleri.kasetGorseli}
              alt=""
              fill
              sizes="(min-width: 1080px) 33vw, (min-width: 720px) 50vw, 100vw"
              className="kaset-gorsel"
            />
            <span
              className="kaset-ton"
              aria-hidden="true"
              style={{ background: KASET_TONLARI[sira % KASET_TONLARI.length] }}
            />
            <span className="etiket" aria-hidden="true">
              {(kaset.fotolar || []).length} {sayfaMetinleri.kasetEtiketSonek}
            </span>
          </button>
        </div>

        <div className="paket-icerik" aria-hidden={!acik && !soruGorunur}>
          <div className="paket-icerik-ic">
            {kilitli ? (
              <div className="soru-kutu">
                <p className="soru-metin">{kaset.soru}</p>

                {kaset.secenekler ? (
                  <div className="secenek-listesi">
                    {kaset.secenekler.map((secenek) => {
                      const yanlis = yanlisSecenekler.includes(secenek);
                      return (
                        <button
                          key={secenek}
                          type="button"
                          className={`secenek-dugme ${
                            yanlis ? "secenek-yanlis" : ""
                          }`}
                          onClick={() => secenekSecildi(secenek)}
                          disabled={yanlis}
                        >
                          {secenek}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <form onSubmit={cevapGonder}>
                    <label className="gorunmez" htmlFor={`cevap-${sira}`}>
                      Cevabın
                    </label>
                    <input
                      id={`cevap-${sira}`}
                      className="cevap-girisi"
                      type="text"
                      value={deneme}
                      onChange={(olay) => {
                        setDeneme(olay.target.value);
                        setHatali(false);
                      }}
                      autoComplete="off"
                      placeholder="Cevabın..."
                    />
                    <button type="submit" className="cevap-dugme">
                      Cevapla
                    </button>
                  </form>
                )}

                {hatali && (
                  <p className="cevap-hata" role="alert">
                    Olmadı — bir daha düşün.
                  </p>
                )}
              </div>
            ) : (
              (kaset.fotolar || []).map((foto, fotoSira) => {
                const ayet = fotoAyeti(foto.dosya);
                return (
                  <figure className="paket-foto" key={foto.dosya}>
                    <Image
                      src={`/fotolar/${foto.dosya}`}
                      alt={foto.alt}
                      width={foto.yatay ? 1600 : 1200}
                      height={foto.yatay ? 1200 : 1600}
                      sizes="(min-width: 1080px) 33vw, (min-width: 720px) 50vw, 100vw"
                      loading={sira === 0 && fotoSira === 0 ? "eager" : "lazy"}
                    />
                    {ayet && (
                      <figcaption className="foto-ayet">
                        <p className="ayet-metin">&ldquo;{ayet.metin}&rdquo;</p>
                        <p className="ayet-kaynak">{ayet.kaynak}</p>
                      </figcaption>
                    )}
                  </figure>
                );
              })
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
