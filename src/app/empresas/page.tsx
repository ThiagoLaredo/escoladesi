import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";
import { getPartnerLogos, type PartnerLogo } from "../../lib/contentful";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderPartnerLogos(logos: PartnerLogo[]): string {
  if (logos.length === 0) {
    return "<li>[logo]</li><li>[logo]</li><li>[logo]</li><li>[logo]</li>";
  }

  return logos
    .map((logo) => {
      const title = escapeHtml(logo.title || "empresa parceira");
      const url = escapeHtml(logo.url);
      return `<li><img src="${url}" alt="${title}" loading="lazy" decoding="async"></li>`;
    })
    .join("");
}

function buildMainHtml(logosMarkup: string, hasPartnerLogos: boolean): string {
  return `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>sob medida/pra empresas</p>
          <h1 class="h1">da pesquisa pra sua empresa</h1>
          <p class="lead">os caminhos pra onde a pesquisa aponta viram prática com a equipe: a mesma metodologia da capacitação, em três formatos</p>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="formatos">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>formatos</p>
          <h2 class="h2">vivências co-criadas in company</h2>
          <p class="lead">um caminho alinhado às novas diretrizes de saúde mental no trabalho (NR-1), para marcas e empresas que entendem comunicação como prática viva de cultura e reputação</p>
        </div>
        <div class="stack">
          <ul class="cards3" role="list">
            <li class="card card--sand">
              <p class="tag">1h30<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>presencial ou online</p>
              <h3>palestra de awareness</h3>
              <p>os dados da pesquisa e o método da escola numa conversa de abrir os olhos e sacudir: como a gente pode comunicar menos, mas melhor</p>
            </li>
            <li class="card card--sand">
              <p class="tag">2 períodos de 4 horas<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>até 20 pessoas por turma</p>
              <h3>oficina</h3>
              <p>mão na massa com método: identidade, canais, relações e ritmo; aplicadas à realidade da equipe</p>
            </li>
            <li class="card card--sand">
              <p class="tag">encontros semanais<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>8 a 16 semanas</p>
              <h3>programa de capacitação</h3>
              <p>nosso carro-chefe adaptado ao contexto da empresa; com tarefas, acompanhamento e medição antes-e-depois</p>
            </li>
          </ul>
          <p class="placeholder-note">falta o detalhe de cada formato (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section research" id="pesquisa">
      <div class="wrap">
        <p class="label"><span class="us" aria-hidden="true">_</span>pesquisa LIKE-SE</p>
        <h2 class="mega">quando comunicar o próprio trabalho vira mais trabalho</h2>
          <ul class="findings" role="list">
            <li class="finding"><b>84%</b><span>associam o sucesso profissional à imagem online</span></li>
            <li class="finding"><b>75%</b><span>já desativaram as redes sociais ou tiveram muita vontade de fazer isso</span></li>
            <li class="finding"><b>56%</b><span>passam mais de uma hora pensando numa publicação (ou desistem de publicar!)</span></li>
          </ul>
          <p class="micro">*dados pr’além dos que existem sobre influenciadoras, que tem a internet como o próprio trabalho</p>
          <p class="placeholder-note">falta a base de cada número: quem respondeu, quantas pessoas e quando (fefe)</p>
        <p><a class="link" href="/pesquisa">conhecer a pesquisa LIKE-SE <span class="arrow" aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <section class="section bg-white" id="exemplos">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>exemplos</p>
          <h2 class="sr-only">exemplos</h2>
        </div>
        <div class="stack stack--block">
          <div class="stack">
            <div class="quotes">
              <blockquote class="quote"><p>“[o que a empresa disse, com as palavras de quem disse]”</p><footer><span><b>[nome da empresa]</b></span></footer></blockquote>
              <blockquote class="quote"><p>“[o que a empresa disse]”</p><footer><span><b>[nome da empresa]</b></span></footer></blockquote>
            </div>
            <p class="placeholder-note">faltam exemplos de verdade, com o que cada empresa disse (fefe)</p>
          </div>
          <div class="stack">
            <p class="label"><span class="us" aria-hidden="true">_</span>empresas com quem já trabalhamos</p>
            <ul class="logos" role="list">${logosMarkup}</ul>
            ${hasPartnerLogos ? "" : '<p class="placeholder-note">faltam os logos, e cada um só entra com autorização por escrito da empresa (fefe)</p>'}
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="proposta">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>escola de si_sob medida</p>
          <h2 class="h2">pedir proposta</h2>
        </div>
        <div class="stack">
          <p class="micro">*quer conhecer formatos sob medida, co-criar vivências pro seu escritório ou pra sua empresa? escreve pra <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos!</p>
          <form class="form" action="#proposta" method="post" data-validar>
            <div class="field">
              <label class="field-label" for="proposta-nome">seu nome</label>
              <input class="input" id="proposta-nome" name="nome" type="text" autocomplete="name" autocapitalize="words" required>
            </div>
            <div class="field">
              <label class="field-label" for="proposta-email">seu email</label>
              <input class="input" id="proposta-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required>
            </div>
            <div class="field">
              <label class="field-label" for="proposta-empresa">sua empresa</label>
              <input class="input" id="proposta-empresa" name="empresa" type="text" autocomplete="organization" required>
            </div>
            <fieldset class="fieldset">
              <legend class="field-label">formato de preferência</legend>
              <label class="check"><input class="check-input" type="radio" name="formato" value="palestra" required> <span class="check-label">palestra de awareness</span></label>
              <label class="check"><input class="check-input" type="radio" name="formato" value="oficina"> <span class="check-label">oficina</span></label>
              <label class="check"><input class="check-input" type="radio" name="formato" value="programa"> <span class="check-label">programa de capacitação</span></label>
            </fieldset>
            <div class="field">
              <label class="field-label" for="proposta-conta">tem sugestões? :) <span class="field-opt">(opcional)</span></label>
              <textarea class="input" id="proposta-conta" name="sugestoes"></textarea>
            </div>
            <fieldset class="fieldset">
              <legend class="field-label">letrinhas miúdas pra aceitar</legend>
              <label class="check"><input class="check-input" type="checkbox" name="politicas" required> <span class="check-label">sim, eu aceito as políticas de privacidade (<a class="link" href="/privacidade" target="_blank" rel="noopener">política de privacidade<span class="sr-only"> (abre em outra aba)</span></a>)</span></label>
            </fieldset>
            <div class="form-actions">
              <button class="btn" type="submit" data-carregando="enviando">pedir proposta</button>
            </div>
            <div class="form-done" role="status" tabindex="-1">
              <span class="icon icon--check icon--lg" aria-hidden="true"></span>
              <p>obrigada :) a gente responde em até 48h :)</p>
            </div>
          </form>
          <p class="micro">*a gente responde em até 48h :)</p>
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

    <section class="section section--tight bg-lilac" id="pedir">
      <div class="wrap band">
        <div>
          <h2 class="band-h">somos muito boas de criar junto!</h2>
        </div>
        <a class="btn" href="#proposta">pedir proposta</a>
      </div>
    </section>

  </main>`;
}

export default async function EmpresasPage() {
  const [faq, partnerLogos] = await Promise.all([
    getSharedFaqSectionData(),
    getPartnerLogos(),
  ]);

  const mainHtml = buildMainHtml(renderPartnerLogos(partnerLogos), partnerLogos.length > 0);

  return <V2StaticPage faqSection={<FaqSection contactEmail={faq.contactEmail} id="perguntas" items={faq.items} source={faq.source} title="pra não ter dúvida!" />} mainHtml={mainHtml} currentNav="empresas" />;
}
