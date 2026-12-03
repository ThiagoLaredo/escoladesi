import type { ReactNode } from "react";

type NavKey =
  | "capacitacao"
  | "pesquisa"
  | "empresas"
  | "escolaflix"
  | "sobre"
  | "consultoria"
  | "por-onde-comecar"
  | "privacidade";

type HeaderCta = {
  href: string;
  label: string;
};

type V2StaticPageProps = {
  mainHtml: string;
  currentNav?: NavKey;
  headerCta?: HeaderCta;
  afterFooterHtml?: string;
  faqSection?: ReactNode;
};

const FAQ_SECTION_PATTERN = /<section class="section bg-white" id="(?:duvidas|perguntas)">[\s\S]*?<\/section>/;

const NAV_ITEMS: Array<{ href: string; key: NavKey | "agenda"; label: string }> = [
  { href: "/capacitacao", key: "capacitacao", label: "capacitação" },
  { href: "/pesquisa", key: "pesquisa", label: "pesquisa" },
  { href: "/empresas", key: "empresas", label: "empresas" },
  { href: "/escolaflix", key: "escolaflix", label: "escolaflix" },
  { href: "/#agenda", key: "agenda", label: "agenda" },
  { href: "/sobre", key: "sobre", label: "sobre" },
];

function navLink(href: string, label: string, isCurrent: boolean) {
  return `<a href="${href}"${isCurrent ? ' aria-current="page"' : ""}>${label}</a>`;
}

function buildPrimaryHeader(currentNav?: NavKey, headerCta?: HeaderCta) {
  if (headerCta) {
    return `<header class="site-header">
    <div class="wrap">
      <a class="logo" href="/"><img src="/marca/logo/logo-horizontal-vermelho.svg" alt="escola de si" width="177" height="30"></a>
      <a class="btn btn--small" href="${headerCta.href}">${headerCta.label}</a>
    </div>
  </header>`;
  }

  const links = NAV_ITEMS.map((item) => navLink(item.href, item.label, item.key === currentNav)).join("\n        ");
  const ctaCurrent = currentNav === "por-onde-comecar" ? ' aria-current="page"' : "";

  return `<header class="site-header">
    <div class="wrap">
      <a class="logo" href="/"><img src="/marca/logo/logo-horizontal-vermelho.svg" alt="escola de si" width="177" height="30"></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="icon icon--menu" aria-hidden="true"></span><span class="nav-toggle-label">menu</span></button>
      <nav id="site-nav" class="site-nav" aria-label="principal">
        ${links}
        <a class="btn btn--small" href="/por-onde-comecar"${ctaCurrent}>por onde começar?</a>
      </nav>
    </div>
  </header>`;
}

function buildFooter(currentNav?: NavKey) {
  const footerLink = (href: string, label: string, key?: NavKey) =>
    `<li><a href="${href}"${key && key === currentNav ? ' aria-current="page"' : ""}>${label}</a></li>`;

  return `<footer class="site-footer">
    <div class="wrap">
      <div><img class="foot-logo" src="/marca/logo/logo-vertical-branco.svg" alt="escola de si" width="208" height="151" loading="lazy" decoding="async"></div>
      <nav aria-label="rodapé">
        <h2>a escola</h2>
        <ul>
          ${footerLink("/capacitacao", "capacitação", "capacitacao")}
          ${footerLink("/pesquisa", "pesquisa", "pesquisa")}
          ${footerLink("/empresas", "empresas", "empresas")}
          ${footerLink("/escolaflix", "escolaflix", "escolaflix")}
          ${footerLink("/#agenda", "agenda")}
          ${footerLink("/sobre", "sobre", "sobre")}
          ${footerLink("/consultoria", "consultoria", "consultoria")}
          ${footerLink("/por-onde-comecar", "por onde começar?", "por-onde-comecar")}
        </ul>
      </nav>
      <div>
        <h2>redes</h2>
        <ul>
          <li><a href="https://www.instagram.com/escoladesi_/" rel="noopener">instagram</a></li>
          <li><a href="https://www.linkedin.com/company/escoladesi/" rel="noopener">linkedin</a></li>
          <li><a href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a></li>
        </ul>
      </div>
      <div>
        <h2>newsletter</h2>
        <a class="btn" href="https://newsdaescola.substack.com">assinar</a>
      </div>
      <div class="footer-bottom">
        <span>escola de si<span class="us" aria-hidden="true">_</span>fazer companhia &gt; fazer campanha</span>
        <a href="/privacidade"${currentNav === "privacidade" ? ' aria-current="page"' : ""}>privacidade</a>
      </div>
    </div>
  </footer>`;
}

export default function V2StaticPage({ mainHtml, currentNav, headerCta, afterFooterHtml, faqSection }: V2StaticPageProps) {
  const faqMatch = faqSection ? FAQ_SECTION_PATTERN.exec(mainHtml) : null;

  if (faqSection && faqMatch && faqMatch.index !== undefined) {
    const beforeFaq = mainHtml.slice(0, faqMatch.index);
    const afterFaq = mainHtml.slice(faqMatch.index + faqMatch[0].length);

    const beforeHtml = `<a class="skip" href="#conteudo">pular pro conteúdo</a>

  ${buildPrimaryHeader(currentNav, headerCta)}

  ${beforeFaq}`;

    const afterHtml = `${afterFaq}

  ${buildFooter(currentNav)}
  ${afterFooterHtml ?? ""}`;

    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: beforeHtml }} />
        {faqSection}
        <div dangerouslySetInnerHTML={{ __html: afterHtml }} />
      </>
    );
  }

  const pageHtml = `<a class="skip" href="#conteudo">pular pro conteúdo</a>

  ${buildPrimaryHeader(currentNav, headerCta)}

  ${mainHtml}

  ${buildFooter(currentNav)}
  ${afterFooterHtml ?? ""}`;

  return <div dangerouslySetInnerHTML={{ __html: pageHtml }} />;
}
