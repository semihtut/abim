"use client";

import { useState } from "react";
import Paket from "../components/Paket";
import Konfeti from "../components/Konfeti";
import Calar from "../components/Calar";
import { kasetler, sayfaMetinleri } from "../content/paketler";

// Page skeleton: heading, cassette list, mechanical counter, closing section.
// Opened state lives only in memory — every visit starts fresh, by design.
export default function Sayfa() {
  // Currently open lids; a cassette can be closed and reopened freely
  const [acikKasetler, setAcikKasetler] = useState([]);
  // Every cassette opened at least once — drives the counter and the closing
  const [gorulenKasetler, setGorulenKasetler] = useState([]);
  const hepsiAcik = gorulenKasetler.length === kasetler.length;

  // Toggles a cassette's lid; remembers it was seen either way
  function kasetiDegistir(sira) {
    setAcikKasetler((onceki) =>
      onceki.includes(sira)
        ? onceki.filter((acikSira) => acikSira !== sira)
        : [...onceki, sira]
    );
    setGorulenKasetler((onceki) =>
      onceki.includes(sira) ? onceki : [...onceki, sira]
    );
  }

  return (
    <main className="sayfa">
      <header className="baslik-alani">
        <h1 className="sayfa-baslik">{sayfaMetinleri.baslik}</h1>
        <p className="yonerge">{sayfaMetinleri.yonerge}</p>
        <p className="sayac" aria-live="polite">
          <span className="sayac-rakam">
            {gorulenKasetler.length} / {kasetler.length}
          </span>{" "}
          {sayfaMetinleri.sayacEtiket}
        </p>
        <Calar metinler={sayfaMetinleri} />
      </header>

      <ul className="paket-listesi">
        {kasetler.map((kaset, sira) => (
          <Paket
            key={sira}
            kaset={kaset}
            sira={sira}
            acik={acikKasetler.includes(sira)}
            kasetiDegistir={() => kasetiDegistir(sira)}
          />
        ))}
      </ul>

      {hepsiAcik && (
        <section className="kapanis">
          <Konfeti />
          <h2 className="kapanis-baslik">{sayfaMetinleri.kapanisBaslik}</h2>
          <p className="kapanis-metin">{sayfaMetinleri.kapanisMetin}</p>
        </section>
      )}
    </main>
  );
}
