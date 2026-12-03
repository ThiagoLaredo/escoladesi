import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="section bg-sand" id="erro">
      <div class="wrap oops">
        <div class="stack">
          <p class="label"><span class="us" aria-hidden="true">_</span>erro 404</p>
          <h1 class="h1">essa página não existe (ainda)</h1>
          <p class="lead">a página que você tá procurando não existe ou foi excluída, tenta de novo ou volta pro início ;)</p>
          <div class="ctas"><a class="btn" href="/">voltar pro início</a><a class="btn btn--ghost" href="/#agenda">ver a agenda</a></div>
        </div>
        <div class="oops-art" aria-hidden="true"><span>404</span></div>
      </div>
    </section>

  </main>`;

export default function NotFoundStaticPage() {
  return <V2StaticPage mainHtml={mainHtml} />;
}
