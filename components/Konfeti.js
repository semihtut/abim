// Paper-scrap confetti for the closing moment. Falls once, then stays gone.
// Piece layout is deterministic (index math) to avoid hydration mismatches.

// Palette rule: red is the only saturated color and stays rare —
// most scraps are label paper and chrome tones.
const PARCA_RENKLERI = [
  "var(--renk-etiket)",
  "var(--renk-etiket-alt)",
  "var(--renk-krom)",
  "var(--renk-etiket)",
  "var(--renk-krom-sonuk)",
  "var(--renk-kirmizi)",
];

const parcalar = Array.from({ length: 24 }, (bos, sira) => ({
  sol: (sira * 41 + 7) % 100,
  gecikme: (sira * 137) % 900,
  sure: 2200 + ((sira * 263) % 1400),
  donus: 140 + ((sira * 83) % 260),
  renk: PARCA_RENKLERI[sira % PARCA_RENKLERI.length],
}));

// Fixed overlay of falling scraps; purely decorative, hidden from readers
export default function Konfeti() {
  return (
    <div className="konfeti" aria-hidden="true">
      {parcalar.map((parca, sira) => (
        <span
          key={sira}
          className="konfeti-parca"
          style={{
            left: `${parca.sol}%`,
            background: parca.renk,
            "--kd-sure": `${parca.sure}ms`,
            "--kd-gecikme": `${parca.gecikme}ms`,
            "--kd-donus": `${parca.donus}deg`,
          }}
        />
      ))}
    </div>
  );
}
