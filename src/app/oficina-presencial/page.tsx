import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";

const mainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>oficina presencial</p>
          <h1 class="h1">saber de si pra comunicar</h1>
          <p class="poetic">um dia inteiro juntas</p>
          <div class="stack">
            <p class="lead">encontrar um jeito possível de fazer, com a sua cara &lt;3</p>
            <p class="placeholder-note">faltam a data, o horário e o endereço (fefe)</p>
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima turma" data-oferta="esgotada">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima turma</p>
          <p><span class="pill pill--quiet">esgotado</span></p>
          <dl class="facts">
            <div><dt>data</dt><dd>xx/xx, dia da semana</dd></div>
            <div><dt>horário</dt><dd>xhxx às xxhxx</dd></div>
            <div><dt>onde</dt><dd>presencial em SP</dd></div>
            <div><dt>endereço</dt><dd>[endereço da oficina]</dd></div>
          </dl>
          <p class="price">R$&nbsp;1.200,00</p>
          <a class="btn btn--block" href="/confirmacao-lista">entrar na lista de espera</a>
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
          <p class="label" aria-hidden="true"><span class="us">_</span>programação</p>
          <h2 class="sr-only">programação</h2>
        </div>
        <div class="stack">
          <ol class="timeline">
            <li><b>xhxx</b><span>[o começo do dia]</span></li>
            <li><b>xxhxx</b><span>[o que acontece no meio do dia]</span></li>
            <li><b>xxhxx</b><span>pra fechar o dia, vamos organizar objetivos, ações, ritmos e tarefas num plano de comunicação ponta-firme, que se conecta ao próprio trabalho, com cronograma de planejamento e produção cabendo em agenda, prontinho pra experimentar :)</span></li>
          </ol>
          <p class="placeholder-note">faltam os horários e os momentos do dia (fefe)</p>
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
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul><li>precisa de um plano que caiba na agenda, possível de executar sozinha</li><li>se confunde com as fórmulas das influenciadoras, lançamentos e a ideia (maluca) de produção constante</li></ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul><li>[pra quem a oficina ainda não é, numa frase gentil]</li><li>[mais uma]</li></ul></div>
          </div>
          <p class="placeholder-note">falta pra quem a oficina ainda não é (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="como-e">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como é</p>
          <h2 class="sr-only">como é</h2>
        </div>
        <div class="stack">
          <p>[como é o dia, em duas ou três linhas]</p>
          <ul class="list" role="list">
            <li>[o que levar]</li>
            <li>[como chegar]</li>
          </ul>
          <p class="placeholder-note">falta como é o dia, o que levar e como chegar (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="o-que-voce-leva">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>o que você leva dessa experiência</p>
          <h2 class="sr-only">o que você leva dessa experiência</h2>
        </div>
        <div class="stack">
          <ul class="list list--check" role="list">
            <li>[o que a turma leva da oficina]</li>
            <li>[mais um]</li>
            <li>[mais um]</li>
          </ul>
          <p class="placeholder-note">falta o que a turma leva da oficina (fefe)</p>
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
          <h2 class="band-h">saber de si pra comunicar</h2>
          <p>xx/xx, dia da semana <span class="placeholder-note">falta a data (fefe)</span></p>
        </div>
        <a class="btn" href="#matricula">entrar na lista de espera</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><span class="pill pill--quiet">esgotado</span></p>
      <a class="btn btn--small" href="/confirmacao-lista">entrar na lista</a>
    </div>

  </main>`;

export default async function OficinaPresencialPage() {
  const faq = await getSharedFaqSectionData();
  return <V2StaticPage faqSection={<FaqSection contactEmail={faq.contactEmail} items={faq.items} source={faq.source} />} mainHtml={mainHtml} headerCta={{ href: "#matricula", label: "entrar na lista" }} />;
}
