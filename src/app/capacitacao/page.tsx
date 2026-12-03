import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import ScrollToTopOnMount from "../../components/ScrollToTopOnMount";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";
import { getCapacitacaoPageBySlug, getHomeModules, type HomeModuleCard } from "../../lib/contentful";

const fallbackMainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>saber de si pra falar de si</p>
          <h1 class="h1">capacitação em comunicação pessoal</h1>
          <div class="stack">
            <p class="lead">4 módulos e um grupo contínuo de encontros de acompanhamento e colaboração</p>
            <p class="placeholder-note">faltam as datas, o horário e o tamanho da próxima turma, o valor da capacitação completa e o parcelamento (fefe)</p>
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima turma" data-oferta="aberta">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima turma</p>
          <dl class="facts">
            <div><dt>datas</dt><dd>xx de mês a xx de mês</dd></div>
            <div><dt>horário</dt><dd>xxhxx às xxhxx</dd></div>
            <div><dt>onde</dt><dd>online</dd></div>
            <div><dt>turma</dt><dd>até xx pessoas</dd></div>
          </dl>
          <p class="price">R$&nbsp;0.000,00</p>
          <p class="price-note">[condição de parcelamento]</p>
          <a class="btn btn--block" href="/confirmacao">quero me matricular!<span class="icon icon--seta-externa" aria-hidden="true"></span></a>
          <p class="micro">*o link chega por email na confirmação da matrícula :) o pagamento é feito na hubla. <a class="link" href="#cancelamentos">cancelamentos e reembolsos</a></p>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="metodologia">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>metodologia</p>
          <h2 class="h2">cada módulo tem 3 encontros e termina com planos prontos pra executar!</h2>
        </div>
        <div class="stack">
          <ol class="sessions" role="list">
            <li><span class="n">encontro 1 · investigar</span><b>[o que a turma descobre]</b><span>[o que cada pessoa leva pra casa]</span></li>
            <li><span class="n">encontro 2 · construir</span><b>[o que a turma monta]</b><span>[o que cada pessoa leva pra casa]</span></li>
            <li><span class="n">encontro 3 · colocar no mundo</span><b>[o que vai pro ar]</b><span>[o plano pronto pra executar]</span></li>
          </ol>
          <p class="placeholder-note">faltam os temas dos três encontros de cada módulo (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-sand" id="modulos">
      <div class="wrap">
        <div class="head">
          <h2 class="h2">faça um, faça todos, na ordem que fizer sentido pra você</h2>
        </div>
        <div class="stack">
        <div class="mods">
          <a class="mod" href="/modulo-apresentacao-e-imagem">
            <div class="mod-band band-apresentacao"><span>módulo 01</span></div>
            <div class="mod-body">
              <h3>apresentação &amp; imagem</h3>
              <p class="one">reconhecer trajetória, encontrar palavras e expressar ponto de vista no que diz e mostra</p>
              <div class="mod-meta"><span>3 encontros online</span><span class="price">R$&nbsp;497,00</span></div>
              <span class="more">ver o módulo <span class="arrow" aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="mod" href="#modulos">
            <div class="mod-band band-canais"><span>módulo 02</span></div>
            <div class="mod-body">
              <h3>canais + conteúdo</h3>
              <p class="one">onde estar, como estar e o que dizer, sem virar refém de algoritmo</p>
              <div class="mod-meta"><span>3 encontros online</span><span class="price">R$&nbsp;497,00</span></div>
              <span class="more">ver o módulo <span class="arrow" aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="mod" href="#modulos">
            <div class="mod-band band-relacoes"><span>módulo 03</span></div>
            <div class="mod-body">
              <h3>relações &amp; construção de reputação</h3>
              <p class="one">comunicar de gente pra gente e ser lembrada pelas pessoas certas (dentro e fora da internet)</p>
              <div class="mod-meta"><span>3 encontros online</span><span class="price">R$&nbsp;497,00</span></div>
              <span class="more">ver o módulo <span class="arrow" aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="mod" href="#modulos">
            <div class="mod-band band-planejamento"><span>módulo 04</span></div>
            <div class="mod-body">
              <h3>planejamento &amp; produção</h3>
              <p class="one">transformar intenção em ação, cabendo em agenda/numa rotina possível de sustentar</p>
              <div class="mod-meta"><span>3 encontros online</span><span class="price">R$&nbsp;497,00</span></div>
              <span class="more">ver o módulo <span class="arrow" aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
        <p class="placeholder-note">faltam as páginas dos módulos 02 a 04 (a do 01 é o modelo): no exemplo, os cartões deles voltam pra cá (fefe)</p>
        </div>
        <div class="integ">
          <div>
            <b>entre os módulos<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>encontros online semanais de produção coletiva e suporte</b>
            <p>a turma segue junta: compartilhando o que tá produzindo, pedindo olhar, trocando referências e mantendo o ritmo até o módulo seguinte</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="valores">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>valores</p>
          <h2 class="sr-only">valores</h2>
        </div>
        <div class="stack stack--block">
          <div class="table-wrap" role="region" aria-labelledby="t-valores" tabindex="0">
            <table class="table">
              <caption id="t-valores"><span class="us" aria-hidden="true">_</span>valores</caption>
              <thead><tr><th scope="col">o quê</th><th scope="col">como é</th><th scope="col" class="tnum">valor</th></tr></thead>
              <tbody>
                <tr><th scope="row">apresentação &amp; imagem</th><td>3 encontros online</td><td class="tnum">R$&nbsp;497,00</td></tr>
                <tr><th scope="row">canais + conteúdo</th><td>3 encontros online</td><td class="tnum">R$&nbsp;497,00</td></tr>
                <tr><th scope="row">relações &amp; construção de reputação</th><td>3 encontros online</td><td class="tnum">R$&nbsp;497,00</td></tr>
                <tr><th scope="row">planejamento &amp; produção</th><td>3 encontros online</td><td class="tnum">R$&nbsp;497,00</td></tr>
                <tr><th scope="row">capacitação completa</th><td>4 módulos e um grupo contínuo de encontros de acompanhamento e colaboração</td><td class="tnum">R$&nbsp;0.000,00</td></tr>
              </tbody>
            </table>
          </div>
          <div class="stack">
            <p class="eq"><span>capacitação completa R$&nbsp;0.000,00</span> − <span>módulo feito R$&nbsp;497,00</span> = <span class="res">falta R$&nbsp;0.000,00</span></p>
            <p class="placeholder-note">falta o valor da capacitação completa, e se o módulo feito vira crédito nela (fefe)</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-peach" id="com-quem">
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

    <section class="section bg-white" id="pra-quem">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>pra quem</p>
          <h2 class="h2">você não precisa virar produtora de conteúdo; precisa comunicar o seu trabalho</h2>
        </div>
        <div class="stack">
          <div class="who">
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul><li>[pra quem é, numa frase]</li><li>[mais uma]</li><li>[mais uma]</li></ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul><li>[pra quem ainda não é, numa frase gentil]</li><li>[mais uma]</li></ul></div>
          </div>
          <p class="placeholder-note">falta dizer pra quem é a capacitação e pra quem ela ainda não é (fefe)</p>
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
          <h2 class="band-h">capacitação em comunicação pessoal</h2>
          <p>próxima turma: xx de mês <span class="placeholder-note">falta a data (fefe)</span></p>
        </div>
        <a class="btn" href="#matricula">quero me matricular!</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><b class="price">R$&nbsp;0.000,00</b><span>xx de mês a xx de mês</span></p>
      <a class="btn btn--small" href="/confirmacao"><span>quero<span class="sr-only"> me matricular</span>!</span></a>
    </div>

  </main>`;

const defaultComQuemBio = "fefe resende trabalha há mais de 20 anos com identidade e autoexpressão.";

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

function buildModuleCards(modules: HomeModuleCard[]): string {
  const moduleBandClasses = ["band-apresentacao", "band-canais", "band-relacoes", "band-planejamento"] as const;
  const cards = modules.slice(0, 4);

  if (cards.length === 0) {
    return `<div class="mods">
      <a class="mod" href="#modulos">
        <div class="mod-band band-apresentacao"><span>[falta cadastrar o id badge no Contentful]</span></div>
        <div class="mod-body">
          <h3>[falta cadastrar o id titulo no Contentful]</h3>
          <p class="one">[falta cadastrar o id introducao no Contentful]</p>
          <div class="mod-meta"><span>[falta cadastrar o id formato no Contentful]</span><span class="price">[falta cadastrar o id preco no Contentful]</span></div>
          <span class="more">[falta cadastrar o id slug no Contentful] <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </a>
    </div>`;
  }

  return `<div class="mods">${cards.map((module, index) => {
    const bandClass = moduleBandClasses[index % moduleBandClasses.length];
    const hasSlug = module.href?.trim().startsWith("/");
    const href = hasSlug ? module.href.trim() : "#modulos";
    const badge = module.modulo?.trim() || "[falta cadastrar o id badge no Contentful]";
    const title = module.titulo?.trim() || "[falta cadastrar o id titulo no Contentful]";
    const intro = module.frasePoetica?.trim() || "[falta cadastrar o id introducao no Contentful]";
    const format = module.formato?.trim() || "[falta cadastrar o id formato no Contentful]";
    const price = module.preco?.trim() || "[falta cadastrar o id preco no Contentful]";
    const cta = hasSlug ? "ver o módulo" : "[falta cadastrar o id slug no Contentful]";

    return `<a class="mod" href="${escapeHtml(href)}">
      <div class="mod-band ${bandClass}"><span>${escapeHtml(badge)}</span></div>
      <div class="mod-body">
        <h3>${escapeHtml(title)}</h3>
        <p class="one">${escapeHtml(intro)}</p>
        <div class="mod-meta"><span>${escapeHtml(format)}</span><span class="price">${escapeHtml(price)}</span></div>
        <span class="more">${escapeHtml(cta)} <span class="arrow" aria-hidden="true">→</span></span>
      </div>
    </a>`;
  }).join("")}</div>`;
}

function buildEncontrosMarkup(items: Array<{ etapa: string; titulo: string; texto: string }>): string {
  const normalized = items.length > 0
    ? items
    : [
      { etapa: "encontro 1 · investigar", titulo: "[o que a turma descobre]", texto: "[o que cada pessoa leva pra casa]" },
      { etapa: "encontro 2 · construir", titulo: "[o que a turma monta]", texto: "[o que cada pessoa leva pra casa]" },
      { etapa: "encontro 3 · colocar no mundo", titulo: "[o que vai pro ar]", texto: "[o plano pronto pra executar]" },
    ];

  return normalized.map((item) => (
    `<li><span class="n">${escapeHtml(item.etapa)}</span><b>${escapeHtml(item.titulo)}</b><span>${escapeHtml(item.texto)}</span></li>`
  )).join("");
}

function buildMainHtmlFromContentful(
  page: NonNullable<Awaited<ReturnType<typeof getCapacitacaoPageBySlug>>>,
  modules: HomeModuleCard[],
): string {
  const introParagraphs = splitParagraphs(page.introducao);
  const lead = page.frasePoetica?.trim() || introParagraphs[0] || "4 módulos e um grupo contínuo de encontros de acompanhamento e colaboração";
  const heroBody = introParagraphs.slice(1).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
  const dataLabel = page.datasModulo?.trim() || page.proximaTurma?.trim() || "a definir";
  const horarioLabel = page.horario?.trim() || "horário a definir";
  const formatoLabel = page.formato?.trim() || "online";
  const turmaLabel = page.numeroDeAlunos ? `até ${page.numeroDeAlunos} pessoas` : "turma reduzida";
  const seatsLabel = page.restamXVagas?.trim() || "vagas limitadas";
  const priceLabel = page.preco?.trim() || "R$ 0,00";
  const registerHref = page.linkInscricao?.trim() || "/confirmacao";
  const registerRel = registerHref.startsWith("http") ? ' rel="noopener noreferrer" target="_blank"' : "";
  const comQuem = page.comQuem;
  const teacherImage = comQuem?.fotoUrl || page.imagemHeroUrl || "/paginas/img/fefe-quadrado.jpg";
  const teacherName = comQuem?.nome || "fefe resende";
  const teacherBio = comQuem?.bio || defaultComQuemBio;
  const teacherLinks = [
    comQuem?.linkedin ? `<a class="link" href="${escapeHtml(comQuem.linkedin)}" rel="noopener noreferrer" target="_blank">+ linkedin</a>` : "",
    comQuem?.instagram ? `<a class="link" href="${escapeHtml(comQuem.instagram)}" rel="noopener noreferrer" target="_blank">+ instagram</a>` : "",
  ].filter(Boolean).join(" · ");
  const praQuem = page.praQuem.length > 0 ? page.praQuem : ["pra quem quer comunicar o próprio trabalho com método e consistência"];
  const praQuemAindaNao = page.praQuemAindaNao.length > 0 ? page.praQuemAindaNao : ["pra quem busca fórmula pronta sem processo"];
  const encontros = page.encontros.map((item, index) => ({
    etapa: item.etapa || `encontro ${index + 1}`,
    titulo: item.titulo || "[o que acontece no encontro]",
    texto: item.texto || "[o que cada pessoa leva pra casa]",
  }));

  return `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>${escapeHtml(page.modulo || "saber de si pra falar de si")}</p>
          <h1 class="h1">${escapeHtml(page.titulo)}</h1>
          <div class="stack">
            <p class="lead">${escapeHtml(lead)}</p>
            ${heroBody}
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próxima turma" data-oferta="aberta">
          <p class="label"><span class="us" aria-hidden="true">_</span>próxima turma</p>
          <dl class="facts">
            <div><dt>datas</dt><dd>${escapeHtml(dataLabel)}</dd></div>
            <div><dt>horario</dt><dd>${escapeHtml(horarioLabel)}</dd></div>
            <div><dt>onde</dt><dd>${escapeHtml(formatoLabel)}</dd></div>
            <div><dt>turma</dt><dd>${escapeHtml(turmaLabel)}</dd></div>
          </dl>
          <p class="price">${escapeHtml(priceLabel)}</p>
          <a class="btn btn--block" href="${escapeHtml(registerHref)}"${registerRel}>quero me matricular!<span class="icon icon--seta-externa" aria-hidden="true"></span></a>
          <p class="seats">Restam apenas ${escapeHtml(seatsLabel)} vagas</p>
          <p class="micro">*o link chega por email na confirmação da matrícula :) o pagamento é feito na hubla. <a class="link" href="#cancelamentos">cancelamentos e reembolsos</a></p>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="metodologia">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>metodologia</p>
          <h2 class="h2">cada módulo tem 3 encontros e termina com planos prontos pra executar!</h2>
        </div>
        <div class="stack">
          <ol class="sessions" role="list">${buildEncontrosMarkup(encontros)}</ol>
        </div>
      </div>
    </section>

    <section class="section bg-sand" id="modulos">
      <div class="wrap">
        <div class="head">
          <h2 class="h2">faça um, faça todos, na ordem que fizer sentido pra você</h2>
        </div>
        <div class="stack">
          ${buildModuleCards(modules)}
        </div>
        <div class="integ">
          <div>
            <b>entre os módulos<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>encontros online semanais de produção coletiva e suporte</b>
            <p>a turma segue junta: compartilhando o que tá produzindo, pedindo olhar, trocando referências e mantendo o ritmo até o módulo seguinte</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-peach" id="com-quem">
      <div class="wrap stack stack--block">
        <h2 class="sr-only">com quem</h2>
        <div class="teacher">
          <div class="photo photo--square"><img src="${escapeHtml(teacherImage)}" alt="${escapeHtml(teacherName)}" width="800" height="800" loading="lazy" decoding="async"></div>
          <div>
            <p class="label"><span class="us" aria-hidden="true">_</span>com quem</p>
            <h3>${escapeHtml(teacherName)}</h3>
            <p>${escapeHtml(teacherBio)}</p>
            ${teacherLinks ? `<p>${teacherLinks}</p>` : ""}
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white" id="pra-quem">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>pra quem</p>
          <h2 class="h2">você não precisa virar produtora de conteúdo; precisa comunicar o seu trabalho</h2>
        </div>
        <div class="stack">
          <div class="who">
            <div class="stack yes"><h3 class="h3">pra quem é</h3><ul>${listMarkup(praQuem)}</ul></div>
            <div class="stack no"><h3 class="h3">pra quem ainda não é</h3><ul>${listMarkup(praQuemAindaNao)}</ul></div>
          </div>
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
            <li>em cancelamentos nos 10 dias anteriores à aula não fazemos reembolso, mas é possível ceder sua vaga para uma amiga. pedimos que avise o quanto antes no <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a>.</li>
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
          </div>
        </div>
        <p class="faq-contact"><span class="us" aria-hidden="true">_</span>escreve pra <a class="link" href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a> e seguimos :)</p>
      </div>
    </section>

    <section class="section section--tight bg-lilac" id="proxima-turma">
      <div class="wrap band">
        <div>
          <h2 class="band-h">${escapeHtml(page.titulo)}</h2>
          <p>próxima turma: ${escapeHtml(page.proximaTurma?.trim() || dataLabel)}</p>
        </div>
        <a class="btn" href="${escapeHtml(registerHref)}"${registerRel}>quero me matricular!</a>
      </div>
    </section>

    <div class="buybar" data-compra="#matricula" hidden>
      <p class="buybar-info"><b class="price">${escapeHtml(priceLabel)}</b><span>${escapeHtml(dataLabel)}</span></p>
      <a class="btn btn--small" href="${escapeHtml(registerHref)}"${registerRel}><span>quero<span class="sr-only"> me matricular</span>!</span></a>
    </div>

  </main>`;
}

export default async function CapacitacaoPage() {
  const [page, sharedFaq, modules] = await Promise.all([
    getCapacitacaoPageBySlug("capacitacao"),
    getSharedFaqSectionData(),
    getHomeModules(),
  ]);

  const faqItems = page?.faqItems?.length ? page.faqItems : sharedFaq.items;

  return (
    <>
      <ScrollToTopOnMount />
      <V2StaticPage
        faqSection={<FaqSection contactEmail={sharedFaq.contactEmail} items={faqItems} source={sharedFaq.source} />}
        mainHtml={page ? buildMainHtmlFromContentful(page, modules) : fallbackMainHtml}
        currentNav="capacitacao"
      />
    </>
  );
}
