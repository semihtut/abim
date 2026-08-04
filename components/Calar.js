"use client";

import { useRef, useState } from "react";
import Image from "next/image";

// The song lives inside the cassette artwork: tapping the cassette
// starts or pauses playback. Never plays automatically. Playback state
// is carried by the status line, so it works without any animation.
export default function Calar({ metinler }) {
  const sesRef = useRef(null);
  const [caliyor, setCaliyor] = useState(false);
  const [hata, setHata] = useState(false);

  // Lyrics stay hidden while still the exact placeholder text
  // (real lyrics may legitimately start with a [Bölüm 1] marker)
  const sozlerHazir =
    Boolean(metinler.sarkiSozleri) &&
    metinler.sarkiSozleri.trim() !== "[şarkı sözleri]";

  async function calDurdur() {
    const ses = sesRef.current;
    if (!ses) return;
    try {
      if (ses.paused) {
        await ses.play();
      } else {
        ses.pause();
      }
      setHata(false);
    } catch (calmaHatasi) {
      setHata(true);
    }
  }

  return (
    <div className="calar">
      <audio
        ref={sesRef}
        src={metinler.sarkiDosyasi}
        preload="metadata"
        onPlay={() => setCaliyor(true)}
        onPause={() => setCaliyor(false)}
        onEnded={() => setCaliyor(false)}
      />

      <button
        type="button"
        className="calar-kaset"
        onClick={calDurdur}
        aria-pressed={caliyor}
        aria-label={caliyor ? "Şarkıyı durdur" : "Şarkıyı çal"}
      >
        <Image
          src={metinler.sarkiGorseli}
          alt=""
          width={1200}
          height={900}
          sizes="(min-width: 720px) 480px, 100vw"
          priority
        />
      </button>

      <p className="calar-durum" aria-live="polite">
        {caliyor ? metinler.sarkiCaliyorMetni : metinler.sarkiDavet}
      </p>

      {hata && (
        <p className="cevap-hata" role="alert">
          Şarkı başlatılamadı — bir daha dene.
        </p>
      )}

      {sozlerHazir && (
        <details className="sozler">
          <summary>{metinler.sarkiSozleriBaslik}</summary>
          <p className="sozler-metin">{metinler.sarkiSozleri}</p>
        </details>
      )}
    </div>
  );
}
