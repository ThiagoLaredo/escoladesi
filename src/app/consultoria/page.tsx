import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>consultoria individual com fefe resende</p>
          <h1 class="h1">seu jeito de dizer, seu jeito de se posicionar</h1>
          <div class="stack">
            <p class="lead">consultoria de comunicação online & imagem pessoal pra aproximar como você se vê de como se apresenta e quer ser reconhecida;</p>
            <p>um trabalho feito a quatro mãos, a partir da sua vida, do seu trabalho e do que você precisa agora: do guarda-roupa aos textos e perfis, construímos juntas escolhas e soluções pra usar no dia a dia</p>
            <div class="ctas"><a class="btn" href="mailto:ei@feferesende.com.br">quero um papinho inicial, sem custo</a></div>
            <p class="proof"><b>fefe resende</b><span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>mais de 20 anos em imagem e comunicação pessoal, 5 livros, mais de 400 consultoras de imagem formadas, mais de xxxx alunas de comunicação pessoa</p>
          </div>
        </div>
        <figure class="photo photo--portrait"><img src="/paginas/img/fefe-consultoria.jpg" alt="fefe resende numa consultoria individual" width="1200" height="1500" fetchpriority="high"></figure>
      </div>
    </section>

    <section class="section bg-white" id="escopos">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>escopos</p>
          <h2 class="sr-only">escopos e valores</h2>
        </div>
        <div class="stack">
          <ul class="cards2" role="list">
            <li class="card card--sand"><p class="tag"><span class="us" aria-hidden="true">_</span>consultoria</p><h3>imagem pessoal</h3><p>[o que esse escopo entrega, quanto tempo dura e como é]</p><p class="card-foot price">R$&nbsp;000,00</p></li>
            <li class="card card--sand"><p class="tag"><span class="us" aria-hidden="true">_</span>consultoria</p><h3>comunicação online</h3><p>[o que esse escopo entrega, quanto tempo dura e como é]</p><p class="card-foot price">R$&nbsp;000,00</p></li>
          </ul>
          <p class="micro"><span class="us" aria-hidden="true">_</span>valores e formas de pagamento: a partir de r$ 9.800, à vista com 5% de desconto via pix, ou em até 10x sem juros via paypal</p>
          <p class="placeholder-note">faltam os escopos e o valor de cada um; a linha de cima é a que está hoje na página /fefe/ (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-peach" id="como-funciona">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como funciona</p>
          <h2 class="sr-only">como funciona</h2>
        </div>
        <div class="stack">
          <ol class="steps-next">
            <li><span><b>um papinho inicial, sem custo</b>[como marcar, e quanto tempo leva]</span></li>
            <li><span><b>[a proposta]</b>[o que chega, e quando]</span></li>
            <li><span><b>eu conduzo e construo junto</b>escrevemos, organizamos e estruturamos durante o processo</span></li>
          </ol>
          <p class="placeholder-note">falta o que acontece entre o papinho e a proposta (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="perguntas">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>pra não ter dúvida!</p>
          <h2 class="sr-only">perguntas frequentes</h2>
        </div>
        <div class="stack">
          <div class="faq">
            <details open>
              <summary>[pergunta frequente]</summary>
              <p>[resposta curta, em até três linhas]</p>
            </details>
            <details>
              <summary>[pergunta frequente]</summary>
              <p>[resposta curta]</p>
            </details>
            <details>
              <summary>[pergunta frequente]</summary>
              <p>[resposta curta]</p>
            </details>
          </div>
          <p class="placeholder-note">faltam as perguntas e as respostas (fefe)</p>
        </div>
        <p class="faq-contact"><span class="us" aria-hidden="true">_</span>escreve pra <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos :)</p>
      </div>
    </section>

    <section class="section section--tight bg-lilac" id="papinho">
      <div class="wrap band">
        <div>
          <h2 class="band-h">vamos conversar?</h2>
        </div>
        <a class="btn" href="mailto:ei@feferesende.com.br">quero um papinho inicial, sem custo</a>
      </div>
    </section>

  </main>`;

export default async function ConsultoriaPage() {
  const faq = await getSharedFaqSectionData();

  return <V2StaticPage faqSection={<FaqSection contactEmail={faq.contactEmail} id="perguntas" items={faq.items} source={faq.source} title="pra não ter dúvida!" />} mainHtml={mainHtml} currentNav="consultoria" />;
}
