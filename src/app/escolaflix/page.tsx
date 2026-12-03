import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";
import { getActivityPageBySlug } from "../../lib/contentful";

const fallbackMainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>pra aprender e praticar no seu tempo</p>
          <h1 class="h1">escolaflix</h1>
          <p class="lead">imagem, comunicação, bem-estar e planejamento: as aulas complementares da capacitação num streaming, com conteúdos novos a cada estação</p>
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima abertura" data-oferta="em-breve">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima abertura</p>
          <p><span class="pill pill--quiet">em breve</span></p>
          <p>deixe seu contato pra saber das próximas datas :)</p>
          <a class="btn btn--block" href="/confirmacao-lista">tenho interesse!</a>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="como-funciona">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como funciona</p>
          <h2 class="sr-only">como funciona</h2>
        </div>
        <div class="stack">
          <ul class="list" role="list">
            <li>[como se entra e onde ficam as aulas]</li>
            <li>[quanto tempo tem cada aula]</li>
            <li>[por quanto tempo o acesso fica aberto]</li>
          </ul>
          <p class="placeholder-note">falta como funciona a escolaflix (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section flix" id="catalogo">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>catálogo</p>
          <h2 class="flix-logo">escola<b>flix</b></h2>
        </div>
        <div class="stack">
          <ul class="posters" role="list" data-trilho>
            <li><a class="poster" href="#matricula"><div class="art band-canais"><span>como não ser chata online</span></div><div class="meta">com fefe resende</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-planejamento"><span>se vestir pra ser ouvida</span></div><div class="meta">com fefe resende</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-relacoes"><span>IA como espelho, não como solução pronta</span></div><div class="meta">com [nome de quem dá a aula]</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-apresentacao"><span>menos like, mais laço</span></div><div class="meta">com fefe resende</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-planejamento"><span>roupa pra trabalhar no calorão</span></div><div class="meta">com fefe resende</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-canais"><span>auto-percepção &amp; afinação do sistema nervoso</span></div><div class="meta">com [nome de quem dá a aula]</div></a></li>
            <li><a class="poster" href="#matricula"><div class="art band-relacoes"><span>planejamento pras 4 estações do ano</span></div><div class="meta">com fefe resende</div></a></li>
          </ul>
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
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul><li>[pra quem é, numa frase]</li><li>[mais uma]</li></ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul><li>[pra quem ainda não é, numa frase gentil]</li><li>[mais uma]</li></ul></div>
          </div>
          <p class="placeholder-note">falta dizer pra quem é a escolaflix e pra quem ela ainda não é (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="acesso">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>acesso</p>
          <h2 class="sr-only">acesso</h2>
        </div>
        <div class="stack">
          <dl class="facts">
            <div><dt>onde</dt><dd>ambiente fechado no hubla</dd></div>
            <div><dt>valor</dt><dd>R$&nbsp;000,00</dd></div>
            <div><dt>acesso</dt><dd>[por quanto tempo, e o que entra]</dd></div>
          </dl>
          <p class="placeholder-note">faltam o valor e as condições de acesso (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="duvidas">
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

    <section class="section section--tight bg-lilac" id="proxima-abertura">
      <div class="wrap band">
        <div>
          <h2 class="band-h">escolaflix</h2>
          <p>deixe seu contato pra saber das próximas datas :)</p>
        </div>
        <a class="btn" href="#matricula">tenho interesse!</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><span class="pill pill--quiet">em breve</span></p>
      <a class="btn btn--small" href="/confirmacao-lista">tenho interesse!</a>
    </div>

  </main>`;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function splitParagraphs(value?: string): string[] {
  if (!value) return [];

  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function listMarkup(items: string[]): string {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function buildMainHtmlFromContentful(page: NonNullable<Awaited<ReturnType<typeof getActivityPageBySlug>>>): string {
  const introParagraphs = splitParagraphs(page.introducao);
  const lead = introParagraphs[0]
    || "imagem, comunicação, bem-estar e planejamento: as aulas complementares da capacitação num streaming, com conteúdos novos a cada estação";
  const introBody = introParagraphs.slice(1).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
  const formato = page.formato?.trim() || "online";
  const price = page.preco?.trim() || "R$ 0,00";
  const registerHref = page.linkInscricao?.trim() || "/confirmacao-lista";
  const registerRel = registerHref.startsWith("http") ? ' rel="noopener noreferrer" target="_blank"' : "";
  const praQuem = page.praQuem.length > 0 ? page.praQuem : ["pra quem quer aprender e praticar comunicação no próprio ritmo"];
  const praQuemAindaNao = page.praQuemAindaNao.length > 0 ? page.praQuemAindaNao : ["pra quem procura fórmula pronta sem processo"];
  const outcomes = page.oQueVoceLeva.length > 0
    ? page.oQueVoceLeva
    : ["acesso a aulas praticas", "repertorio para comunicar com mais clareza", "apoio para montar rotina possivel"];

  return `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>pra aprender e praticar no seu tempo</p>
          <h1 class="h1">${escapeHtml(page.titulo)}</h1>
          <p class="lead">${escapeHtml(lead)}</p>
          ${introBody}
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima abertura" data-oferta="em-breve">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima abertura</p>
          <p><span class="pill pill--quiet">em breve</span></p>
          <p>deixe seu contato pra saber das próximas datas :)</p>
          <a class="btn btn--block" href="${escapeHtml(registerHref)}"${registerRel}>tenho interesse!</a>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="como-funciona">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como funciona</p>
          <h2 class="sr-only">como funciona</h2>
        </div>
        <div class="stack">
          <ul class="list" role="list">
            ${listMarkup(outcomes.slice(0, 3))}
          </ul>
        </div>
      </div>
    </section>

    <section class="section flix" id="catalogo">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>catálogo</p>
          <h2 class="flix-logo">escola<b>flix</b></h2>
        </div>
        <div class="stack">
          <ul class="posters" role="list" data-trilho>
            ${outcomes.map((item, index) => (`<li><a class="poster" href="#matricula"><div class="art ${index % 2 === 0 ? "band-canais" : "band-planejamento"}"><span>${escapeHtml(item)}</span></div><div class="meta">${escapeHtml(formato)}</div></a></li>`)).join("")}
          </ul>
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
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul>${listMarkup(praQuem)}</ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul>${listMarkup(praQuemAindaNao)}</ul></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="acesso">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>acesso</p>
          <h2 class="sr-only">acesso</h2>
        </div>
        <div class="stack">
          <dl class="facts">
            <div><dt>onde</dt><dd>${escapeHtml(formato)}</dd></div>
            <div><dt>valor</dt><dd>${escapeHtml(price)}</dd></div>
            <div><dt>acesso</dt><dd>conteúdos novos a cada estação</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="duvidas">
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
          </div>
        </div>
        <p class="faq-contact"><span class="us" aria-hidden="true">_</span>escreve pra <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos :)</p>
      </div>
    </section>

    <section class="section section--tight bg-lilac" id="proxima-abertura">
      <div class="wrap band">
        <div>
          <h2 class="band-h">${escapeHtml(page.titulo)}</h2>
          <p>deixe seu contato pra saber das próximas datas :)</p>
        </div>
        <a class="btn" href="#matricula">tenho interesse!</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><span class="pill pill--quiet">em breve</span></p>
      <a class="btn btn--small" href="${escapeHtml(registerHref)}"${registerRel}>tenho interesse!</a>
    </div>

  </main>`;
}

export default async function EscolaflixPage() {
  const [page, sharedFaq] = await Promise.all([
    getActivityPageBySlug("escolaflix"),
    getSharedFaqSectionData(),
  ]);

  const faqItems = page?.faqItems?.length ? page.faqItems : sharedFaq.items;

  return (
    <V2StaticPage
      faqSection={<FaqSection contactEmail={sharedFaq.contactEmail} items={faqItems} source={sharedFaq.source} title="pra não ter dúvida!" />}
      mainHtml={page ? buildMainHtmlFromContentful(page) : fallbackMainHtml}
      currentNav="escolaflix"
    />
  );
}
