import { Space_Grotesk, Courier_Prime, Karla } from "next/font/google";
import { sayfaMetinleri } from "../content/paketler";
import "./globals.css";

// Heading face — confident, tight-set grotesque (latin-ext covers ı ğ ş ç ö ü İ)
const baslikFontu = Space_Grotesk({
  subsets: ["latin-ext"],
  weight: ["700"],
  variable: "--font-baslik",
  display: "swap",
});

// Typewriter face for cassette labels and the counter
const etiketFontu = Courier_Prime({
  subsets: ["latin-ext"],
  weight: ["400", "700"],
  variable: "--font-etiket",
  display: "swap",
});

// Body face for memory texts
const govdeFontu = Karla({
  subsets: ["latin-ext"],
  weight: ["400"],
  variable: "--font-govde",
  display: "swap",
});

export const metadata = {
  title: sayfaMetinleri.baslik,
  description: "Kaset arşivi — kişiye özel bir doğum günü sayfası",
};

// Root layout: wires fonts and the global noise-textured background
export default function KokYerlesim({ children }) {
  return (
    <html lang="tr">
      <body
        className={`${baslikFontu.variable} ${etiketFontu.variable} ${govdeFontu.variable} zemin`}
      >
        {children}
      </body>
    </html>
  );
}
