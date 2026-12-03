import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <div class="stack">
            <p><a class="link" href="/#agenda"><span class="arrow arrow--back" aria-hidden="true">←</span> agenda</a></p>
            <p class="label"><span class="us" aria-hidden="true">_</span>aula online</p>
          </div>
          <h1 class="h1">comunicação como parte do trabalho</h1>
          <div class="stack">
            <p class="lead">uma visita guiada pela metodologia da escola de si :)</p>
            <p class="placeholder-note">faltam a data, o horário e o número de vagas que restam (fefe)</p>
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima turma" data-oferta="ultimas">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima turma</p>
          <p><span class="pill pill--solid">últimas vagas</span></p>
          <dl class="facts">
            <div><dt>data</dt><dd>xx/xx, dia da semana</dd></div>
            <div><dt>horário</dt><dd>xxhxx às xxhxx</dd></div>
            <div><dt>onde</dt><dd>online/ao vivo</dd></div>
          </dl>
          <p class="price">R$&nbsp;98,00</p>
          <a class="btn btn--block" href="/confirmacao">quero participar<span class="icon icon--seta-externa" aria-hidden="true"></span></a>
          <p class="seats">restam xx vagas</p>
          <p class="micro">*o link chega por email na confirmação da matrícula :) o pagamento é feito na hubla. <a class="link" href="#cancelamentos">cancelamentos e reembolsos</a></p>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="com-quem">
      <div class="wrap stack stack--block">
        <h2 class="sr-only">com quem</h2>
        <div class="teacher">
          <div class="photo photo--square"><img src="/paginas/img/fefe-quadrado.jpg" alt="fefe resende" width="800" height="800" loading="lazy" decoding="async"></div>
          <div>
            <p class="label"><span class="us" aria-hidden="true">_</span>com quem</p>
            <h3>fefe resende</h3>
            <p>fefe resende trabalha há mais de 20 anos com identidade e autoexpressão. [o resto da apresentação, do jeito que está no _com quem das páginas de venda]</p>
            <p><a class="link" href="https://www.linkedin.com/in/feferesende/" rel="noopener">+ linkedin</a> · <a class="link" href="https://www.instagram.com/feferesende/" rel="noopener">+ instagram</a></p>
          </div>
        </div>
        <p class="placeholder-note">falta o resto da apresentação da fefe (fefe)</p>
      </div>
    </section>

    <section class="section bg-lilac" id="programacao">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>ao longo da aula, vamos</p>
          <h2 class="sr-only">programação</h2>
        </div>
        <div class="stack">
          <ol class="timeline">
            <li><b>xxhxx</b><span>[o primeiro momento da aula]</span></li>
            <li><b>xxhxx</b><span>[o segundo momento]</span></li>
            <li><b>xxhxx</b><span>[o fechamento]</span></li>
          </ol>
          <p class="placeholder-note">faltam os horários e o roteiro da aula (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="pra-quem">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>pra quem</p>
          <h2 class="sr-only">pra quem</h2>
        </div>
        <div class="stack">
          <div class="who">
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul><li>tem a sensação de que comunicar virou um trabalho à parte</li><li>fica perdida entre tantas estratégias, fórmulas e opiniões</li></ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul><li>[pra quem a aula ainda não é, numa frase gentil]</li><li>[mais uma]</li></ul></div>
          </div>
          <p class="placeholder-note">falta pra quem a aula ainda não é (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="como-e">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>o que queremos</p>
          <h2 class="sr-only">como é</h2>
        </div>
        <div class="stack">
          <p>[o que a aula quer, em duas ou três linhas]</p>
          <dl class="facts">
            <div><dt>duração</dt><dd>xhxx</dd></div>
            <div><dt>onde</dt><dd>online/ao vivo</dd></div>
            <div><dt>gravação</dt><dd>leve também o acesso à gravação por mais 3 meses :)</dd></div>
          </dl>
          <p class="placeholder-note">falta o que a aula quer e quanto tempo ela dura (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="o-que-voce-leva">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>potenciais resultados</p>
          <h2 class="sr-only">o que você leva</h2>
        </div>
        <div class="stack">
          <ul class="list list--check" role="list">
            <li>[um resultado possível]</li>
            <li>[mais um]</li>
            <li>[mais um]</li>
          </ul>
          <p class="placeholder-note">faltam os resultados que a aula pode trazer (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-sand" id="cancelamentos">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>cancelamentos e reembolsos</p>
          <h2 class="sr-only">cancelamentos e reembolsos</h2>
        </div>
        <div class="stack">
          <p>seguimos a legislação brasileira pra compras online + nosso jeito cuidadoso de organizar as aulas:</p>
          <ul class="list" role="list">
            <li>em cancelamentos até 10 dias antes do encontro devolvemos 100% do valor pago</li>
            <li>em cancelamentos nos 10 dias anteriores à aula não fazemos reembolso, mas é possível ceder sua vaga para uma amiga. pedimos que avise o quanto antes no <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> pra reorganização interna e envio de link/orientações pra nova participante.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="duvidas">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>tem dúvidas?</p>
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

    <section class="section section--tight bg-lilac" id="proxima-turma">
      <div class="wrap band">
        <div>
          <h2 class="band-h">comunicação como parte do trabalho</h2>
          <p>xx/xx, dia da semana <span class="placeholder-note">falta a data (fefe)</span></p>
        </div>
        <a class="btn" href="#matricula">quero participar</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><b class="price">R$&nbsp;98,00</b><span>restam xx vagas</span></p>
      <a class="btn btn--small" href="/confirmacao"><span>quero<span class="sr-only"> participar</span>!</span></a>
    </div>

  </main>`;

export default async function AulaAvulsaPage() {
  const faq = await getSharedFaqSectionData();
  return <V2StaticPage faqSection={<FaqSection contactEmail={faq.contactEmail} items={faq.items} source={faq.source} />} mainHtml={mainHtml} />;
}
