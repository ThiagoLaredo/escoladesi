import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="section bg-sand" id="obrigada">
      <div class="wrap">
        <div class="confirm">
          <h1 class="h2">obrigada :)</h1>
          <ul class="list" role="list">
            <li>dá uma olhada em seu email: assim que o pagamento for confirmado, chegam lá as orientações de chegada pro nosso encontro!
              <p class="micro">*se não chegar email, vale tentar resgatar a gente da aba ‘promoções’, do spam ou da lixeira ;-)</p></li>
            <li>e se precisar de ajuda ou tiver qualquer dúvida, escreve pra <a href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos! &lt;3</li>
          </ul>
          <p><a class="link" href="/#agenda">ver a agenda <span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </div>
    </section>

  </main>`;

export default function ConfirmacaoPage() {
  return <V2StaticPage mainHtml={mainHtml} />;
}
