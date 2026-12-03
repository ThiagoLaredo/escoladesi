import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>sobre a escola</p>
          <h1 class="h1">saber de si pra falar de si</h1>
          <p class="lead">uma escola de autoconhecimento pra comunicação pessoal!</p>
        </div>
        <figure class="photo photo--portrait"><img src="/paginas/img/fefe-retrato.jpg" alt="fefe resende, fundadora da escola de si" width="1200" height="1500" fetchpriority="high"></figure>
      </div>
    </section>

    <section class="section bg-white" id="proposta">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>proposta</p>
          <h2 class="sr-only">a proposta</h2>
        </div>
        <div class="stack">
          <div class="prose">
            <p>comunicação como verbo, em movimento, e não como substantivo!</p>
            <p>[a proposta da escola, nas palavras dela, em dois ou três parágrafos]</p>
          </div>
          <p class="placeholder-note">falta o texto da proposta: o manifesto que hoje abre a página /quem/ (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-lilac" id="metodo">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>metodologia</p>
          <h2 class="sr-only">o método</h2>
        </div>
        <div class="stack">
          <ol class="sessions" role="list">
            <li><span class="n">encontro 1 · investigar</span><b>[o que a turma descobre]</b><span>[o que cada pessoa leva pra casa]</span></li>
            <li><span class="n">encontro 2 · construir</span><b>[o que a turma monta]</b><span>[o que cada pessoa leva pra casa]</span></li>
            <li><span class="n">encontro 3 · colocar no mundo</span><b>[o que vai pro ar]</b><span>[o plano pronto pra executar]</span></li>
          </ol>
          <p class="placeholder-note">falta o método nas palavras dela: os pilares que estão na página /metodologia/ (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="principios">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>princípios</p>
          <h2 class="sr-only">princípios</h2>
        </div>
        <div class="stack">
          <ul class="cards3" role="list">
            <li class="card card--sand"><h3>fazer companhia &gt; fazer campanha</h3><p>[o que isso quer dizer, nas palavras dela]</p></li>
            <li class="card card--sand"><h3>gente &gt; internet</h3><p>[o que isso quer dizer]</p></li>
            <li class="card card--sand"><h3>comunidade &gt; audiência</h3><p>[o que isso quer dizer]</p></li>
          </ul>
          <p class="placeholder-note">faltam os princípios e o que cada um quer dizer; no exemplo, três frases dela (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-peach" id="trajetoria">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>trajetória</p>
          <h2 class="sr-only">trajetória</h2>
        </div>
        <div class="stack">
          <ol class="timeline">
            <li><b>2001</b><span>[o começo]</span></li>
            <li><b>xxxx</b><span>[um marco]</span></li>
            <li><b>2023</b><span>gente &gt; internet</span></li>
            <li><b>2025</b><span>[um marco]</span></li>
          </ol>
          <p class="placeholder-note">faltam os marcos da trajetória, que hoje estão no carrossel da página /quem/ (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="fefe">
      <div class="wrap stack stack--block">
        <h2 class="sr-only">fefe resende</h2>
        <div class="teacher">
          <div class="photo photo--square"><img src="/paginas/img/fefe-quadrado.jpg" alt="fefe resende" width="800" height="800" loading="lazy" decoding="async"></div>
          <div>
            <p class="label"><span class="us" aria-hidden="true">_</span>fundadora da escola de si</p>
            <h3>fefe resende</h3>
            <p>fefe resende trabalha há mais de 20 anos com identidade e autoexpressão. [o resto da apresentação, do jeito que está na página /quem/]</p>
            <p><a class="link" href="https://www.linkedin.com/in/feferesende/" rel="noopener">+ linkedin</a> · <a class="link" href="https://www.instagram.com/feferesende/" rel="noopener">+ instagram</a></p>
          </div>
        </div>
        <p class="placeholder-note">falta o resto da apresentação da fefe (fefe)</p>
      </div>
    </section>

    <section class="section section--tight bg-lilac" id="comecar">
      <div class="wrap band">
        <div>
          <h2 class="band-h">vem pra escola!</h2>
        </div>
        <a class="btn" href="/por-onde-comecar">por onde começar?</a>
      </div>
    </section>

  </main>`;

export default function SobrePage() {
  return <V2StaticPage mainHtml={mainHtml} currentNav="sobre" />;
}
