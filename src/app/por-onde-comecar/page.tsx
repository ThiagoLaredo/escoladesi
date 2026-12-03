import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>[etiqueta]</p>
          <h1 class="h1">por onde começar?</h1>
          <div class="stack">
          <p class="lead">[a frase que diz pra que serve, quanto tempo leva e o que acontece depois]</p>
          <div class="ctas"><a class="btn" href="https://escoladesi.com.br/mapa/" target="_blank" rel="noopener">quero responder<span class="sr-only"> (abre em outra aba)</span><span class="icon icon--seta-externa" aria-hidden="true"></span></a></div>
          <p class="micro">6 perguntas</p>
          <p class="placeholder-note">faltam a etiqueta, a frase, a ferramenta e as perguntas: no exemplo, o botão leva pro quiz mapa do agora, que já está no ar (fefe)</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="caminhos">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>caminhos</p>
          <h2 class="sr-only">os caminhos diretos</h2>
        </div>
        <ul class="cards3" role="list">
          <li><a class="card card--sand" href="/capacitacao">
            <p class="tag"><span class="us" aria-hidden="true">_</span>saber de si pra falar de si</p>
            <h3>capacitação em comunicação pessoal</h3>
            <p>4 módulos e um grupo contínuo de encontros de acompanhamento e colaboração</p>
            <p class="card-foot more">conhecer a capacitação <span class="arrow" aria-hidden="true">→</span></p>
          </a></li>
          <li><a class="card card--sand" href="/#agenda">
            <p class="tag"><span class="us" aria-hidden="true">_</span>técnicas, práticas, questionamentos, reflexões</p>
            <h3>próximas atividades</h3>
            <p class="card-foot more">ver a agenda <span class="arrow" aria-hidden="true">→</span></p>
          </a></li>
          <li><a class="card card--sand" href="/escolaflix">
            <p class="tag"><span class="us" aria-hidden="true">_</span>pra aprender e praticar no seu tempo</p>
            <h3>escolaflix</h3>
            <p>imagem, comunicação, bem-estar e planejamento: as aulas complementares da capacitação num streaming, com conteúdos novos a cada estação</p>
            <p class="card-foot more">conhecer o catálogo <span class="arrow" aria-hidden="true">→</span></p>
          </a></li>
        </ul>
      </div>
    </section>

  </main>`;

export default function PorOndeComecarPage() {
  return <V2StaticPage mainHtml={mainHtml} currentNav="por-onde-comecar" />;
}
