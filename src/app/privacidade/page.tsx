import V2StaticPage from "../v2-static-page";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>privacidade</p>
          <h1 class="h1">política de privacidade</h1>
          <div class="stack">
            <p class="lead">[a frase que abre a página, na voz dela]</p>
            <p class="meta">atualizado em xx de mês de xxxx</p>
            <p class="placeholder-note">o texto é dela, revisto por quem entende de lei: aqui só a estrutura. faltam a frase de abertura e a data da última mudança (fefe)</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="texto">
      <div class="wrap split split--flip">
        <nav class="toc" aria-label="nesta página">
          <p class="label"><span class="us" aria-hidden="true">_</span>nesta página</p>
          <ul>
              <li><a href="#quem-cuida">quem cuida dos dados</a></li>
              <li><a href="#o-que-guarda">o que a escola guarda e pra quê</a></li>
              <li><a href="#ferramentas">que ferramentas recebem os dados</a></li>
              <li><a href="#quanto-tempo">por quanto tempo</a></li>
              <li><a href="#seus-dados">como ver, corrigir ou apagar</a></li>
              <li><a href="#cookies">cookies e medição</a></li>
              <li><a href="#mudancas">quando esta página mudou</a></li>
          </ul>
        </nav>
        <div class="prose">
            <h2 id="quem-cuida">quem cuida dos dados</h2>
            <p class="placeholder-note">o texto de cada parte é dela, revisto por quem entende de lei: o que está entre colchetes diz o que vai ali (fefe)</p>
            <p>[quem cuida dos dados e por onde falar, escrito por ela e revisto por quem entende de lei] <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a></p>
            <h2 id="o-que-guarda">o que a escola guarda e pra quê</h2>
            <p>[o que a escola guarda de quem preenche um formulário, de quem assina o boletim e de quem só navega pelo site, e pra quê, escrito por ela e revisto por quem entende de lei]</p>
            <h2 id="ferramentas">que ferramentas recebem os dados</h2>
            <ul class="list" role="list">
              <li>woocommerce e paypal: a loja</li>
              <li>hubla: a matrícula</li>
              <li>forminator e google forms: os formulários</li>
              <li>substack: o boletim</li>
              <li>mailchimp: o rastreio da loja</li>
              <li>google: a medição</li>
              <li>o pixel da meta</li>
            </ul>
            <p>[a lista certa é a do dia em que o texto for escrito, com o que cada uma recebe]</p>
            <h2 id="quanto-tempo">por quanto tempo</h2>
            <p>[por quanto tempo cada coisa fica guardada]</p>
            <h2 id="seus-dados">como ver, corrigir ou apagar</h2>
            <p>[como pedir pra ver, corrigir ou apagar os dados, escrito por ela e revisto por quem entende de lei]</p>
            <h2 id="cookies">cookies e medição</h2>
            <p>[o que é medido e o que vem de fora, e o que muda quando a pessoa aceita ou recusa]</p>
            <p><button class="btn btn--ghost" type="button" data-consentimento-abrir>mudar a escolha dos cookies</button></p>
            <h2 id="mudancas">quando esta página mudou</h2>
            <p>[o que mudou na última vez, e quando]</p>
        </div>
      </div>
    </section>

  </main>`;

const afterFooterHtml = `<div class="consent" role="region" aria-label="aviso de cookies" hidden>
    <p>a gente usa cookies pra entender o que funciona por aqui e pra mostrar o que vem de fora, tipo o boletim e os vídeos. pode ser? <a class="link" href="/privacidade">privacidade</a></p>
    <div class="consent-actions">
      <button class="btn btn--ghost btn--small" type="button" data-consentimento="recusar">recusar</button>
      <button class="btn btn--ghost btn--small" type="button" data-consentimento="aceitar">aceitar</button>
    </div>
  </div>`;

export default function PrivacidadePage() {
  return <V2StaticPage mainHtml={mainHtml} currentNav="privacidade" afterFooterHtml={afterFooterHtml} />;
}
