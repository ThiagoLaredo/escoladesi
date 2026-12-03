import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="section bg-sand" id="obrigada">
      <div class="wrap">
        <div class="confirm">
          <p class="label"><span class="us" aria-hidden="true">_</span>lista de espera</p>
          <h1 class="h2">obrigada! já já a gente tá junta &lt;3</h1>
          <p>a gente já já te avisa de matrículas :)</p>
          <p>e se precisar de ajuda ou tiver qualquer dúvida, escreve pra <a href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos! &lt;3</p>
          <p><a class="link" href="/#agenda">ver a agenda <span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </div>
    </section>

  </main>`;

export default function ConfirmacaoListaPage() {
  return <V2StaticPage mainHtml={mainHtml} />;
}
