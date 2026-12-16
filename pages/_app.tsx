import type { AppProps } from "next/app";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import "@/styles/globals.css";

// Fontes baixadas no build e servidas pelo próprio site, com font-display: swap
// e 3 pesos no total (PERF-08). Licença SIL OFL (LICENSES.md).
const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  variable: "--fonte-alegreya",
});
const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--fonte-alegreya-sans",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`raiz ${alegreya.variable} ${alegreyaSans.variable}`}>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Component {...pageProps} />
    </div>
  );
}
