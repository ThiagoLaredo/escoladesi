import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>pesquisa LIKE-SE</p>
          <h1 class="h1">quando comunicar o próprio trabalho vira mais trabalho</h1>
          <p class="lead">a 1ª pesquisa nacional da escola de si :)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="motivacao">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>motivação</p>
          <h2 class="h2">LIKE-SE: comunicação pessoal &amp; bem-estar</h2>
        </div>
        <div class="stack">
          <div class="prose">
            <p>a escola de si investiga como a pressão de comunicar o próprio trabalho na internet afeta o bem-estar e o desenvolvimento profissional. mais tempo online não garante menos exaustão; e só acompanhar também não livra do desgaste mental:</p>
            <p>[por que a pesquisa nasceu, nas palavras dela, em um ou dois parágrafos]</p>
          </div>
          <p class="placeholder-note">falta o texto da motivação (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-lilac" id="como-foi-feita">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como foi feita</p>
          <h2 class="sr-only">como foi feita</h2>
        </div>
        <div class="stack stack--block">
          <ul class="nums" role="list">
            <li><b>xxx</b><span>participantes</span></li>
            <li><b>xx</b><span>perguntas</span></li>
          </ul>
          <ol class="list list--num" role="list">
            <li>[como a pesquisa foi feita, primeiro passo]</li>
            <li>[segundo passo]</li>
            <li>[terceiro passo]</li>
          </ol>
          <p class="placeholder-note">faltam quantas pessoas participaram, quantas perguntas e como a pesquisa foi feita (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="equipe">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>equipe</p>
          <h2 class="sr-only">equipe</h2>
        </div>
        <div class="stack stack--loose">
          <div class="person">
            <span class="avatar" aria-hidden="true">n</span>
            <div><h3>[nome da pessoa]</h3><p class="meta">[o que ela fez na pesquisa]</p><p>[duas ou três linhas sobre ela]</p></div>
          </div>
          <div class="person">
            <span class="avatar" aria-hidden="true">n</span>
            <div><h3>[nome da pessoa]</h3><p class="meta">[o que ela fez na pesquisa]</p><p>[duas ou três linhas sobre ela]</p></div>
          </div>
          <p class="placeholder-note">faltam os nomes, as fotos e o papel de quem fez a pesquisa (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section research" id="resultados">
      <div class="wrap">
        <p class="label"><span class="us" aria-hidden="true">_</span>resultados</p>
        <h2 class="mega">a pesquisa aponta necessidade de método e companhia</h2>
          <ul class="findings" role="list">
            <li class="finding"><b>84%</b><span>associam o sucesso profissional à imagem online</span></li>
            <li class="finding"><b>75%</b><span>já desativaram as redes sociais ou tiveram muita vontade de fazer isso</span></li>
            <li class="finding"><b>56%</b><span>passam mais de uma hora pensando numa publicação (ou desistem de publicar!)</span></li>
          </ul>
          <p class="micro">*dados pr’além dos que existem sobre influenciadoras, que tem a internet como o próprio trabalho</p>
        <div class="research-close">
          <p>a escola propõe um caminho: fazer o trabalho circular e, enquanto isso, ganhar intimidade com as próprias ideias, confiança nas escolhas e cultivar relações pr’além das plataformas</p>
          <p><b>a boa notícia é que a gente não precisa comunicar mais, mas comunicar de um jeito que faça sentido pra quem a gente é, pro trabalho e pra vida!</b></p>
        </div>
        <div class="ctas"><a class="btn" href="/empresas#formatos">ver os formatos em detalhe</a></div>
      </div>
    </section>

    <section class="section bg-white" id="relatorio">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>relatório</p>
          <h2 class="sr-only">relatório</h2>
        </div>
        <div class="stack">
          <a class="download" href="#relatorio" aria-disabled="true"><span class="icon icon--baixar" aria-hidden="true"></span><span><span class="download-title">relatório da pesquisa LIKE-SE</span> <span class="meta">em breve · pdf</span></span></a>
          <p class="placeholder-note">falta o arquivo do relatório (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section section--tight bg-lilac" id="proximo-passo">
      <div class="wrap band">
        <div>
          <h2 class="band-h">da pesquisa pra sua empresa</h2>
          <p>os caminhos pra onde a pesquisa aponta viram prática com a equipe: a mesma metodologia da capacitação, em três formatos</p>
        </div>
        <a class="btn" href="/empresas#formatos">ver os formatos em detalhe</a>
      </div>
    </section>

  </main>`;

export default function PesquisaPage() {
  return <V2StaticPage mainHtml={mainHtml} currentNav="pesquisa" />;
}
