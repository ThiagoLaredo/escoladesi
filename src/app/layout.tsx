import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const designSystemCssHref = process.env.NODE_ENV === "development"
  ? "/css/escola-de-si.css"
  : "/css/escola-de-si.min.css";

export const metadata: Metadata = {
  title: "escola de si",
  description: "pra quem faz um bom trabalho e trava na hora de falar disso",
  icons: {
    icon: "/brand/favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="stylesheet" href="/fontes/sora.css" />
        <link rel="stylesheet" href={designSystemCssHref} />
      </head>
      <body className={sora.className}>
        {children}
        <Script src="/js/escola-de-si.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
