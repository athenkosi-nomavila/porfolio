import { Fraunces, Outfit } from "next/font/google";
import "@/styles/globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export default function App({ Component, pageProps }) {
  return (
    <div className={`${fraunces.variable} ${outfit.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
