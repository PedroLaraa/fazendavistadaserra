import { Head, Html, Main, NextScript } from "next/document";

export default function Documento() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta name="theme-color" content="#6e3b26" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
