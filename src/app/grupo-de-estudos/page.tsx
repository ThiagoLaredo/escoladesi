import V2StaticPage from "../v2-static-page";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData } from "../../lib/faq-section-data";
import { getStudyGroupPageBySlug } from "../../lib/contentful";

const fallbackMainHtml = `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <nav class="crumb" aria-label="você está aqui"><ol><li><a href="/capacitacao">capacitação</a></li><li aria-current="page">grupo de estudos</li></ol></nav>
          <p class="label"><span class="us" aria-hidden="true">_</span>online, ao vivo, aberto, gratuito</p>
          <h1 class="h1">grupo de estudos</h1>
          <div class="stack">
            <p class="lead">pra lembrar que ‘a prática melhora todas as práticas’, se manter curiosa e ativa :)</p>
            <p class="placeholder-note">falta a data do próximo encontro (fefe)</p>
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próximo encontro" data-oferta="aberta">
          <p class="label"><span class="us" aria-hidden="true">_</span>próximo encontro</p>
          <dl class="facts">
            <div><dt>quando</dt><dd>uma vez por mês, de 19h às 20h</dd></div>
            <div><dt>próximo</dt><dd>xx/xx, dia da semana</dd></div>
            <div><dt>onde</dt><dd>online/ao vivo via zoom</dd></div>
          </dl>
          <p class="price">aberto, gratuito</p>
          <a class="btn btn--block" href="#inscricao">quero participar</a>
          <p class="micro">o acesso ao encontro do grupo de estudos vai ser compartilhado na nossa ante_sala/no whatsapp no dia de nosso encontro</p>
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
        <div class="person">
          <span class="avatar" aria-hidden="true">c</span>
          <div><h3>[nome da convidada do encontro]</h3><p class="meta">[o que ela faz]</p><p>[duas ou três linhas sobre ela]</p></div>
        </div>
        <p class="placeholder-note">falta quem é a convidada de cada encontro (fefe)</p>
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
            <li><b>xx de mês</b><span>encontro ao vivo</span></li>
            <li><b>xx de mês</b><span>ante_sala aberta</span></li>
          </ol>
          <p class="placeholder-note">faltam as datas do encontro e da ante_sala aberta (fefe)</p>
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
          <p class="placeholder-note">falta dizer pra quem é o grupo e pra quem ele ainda não é (fefe)</p>
        </div>
      </div>
    </section>

    <section class="section bg-mint" id="como-e">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como é</p>
          <h2 class="sr-only">como é</h2>
        </div>
        <ul class="list" role="list">
          <li>fazer menos, fazer melhor, e a partir dos próprios parâmetros</li>
          <li>comunicar o trabalho no gerúndio, com ritmo</li>
        </ul>
      </div>
    </section>

    <section class="section bg-white" id="diferenca">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>grupo de estudos x acompanhamento da capacitação</p>
          <h2 class="sr-only">o grupo de estudos e o acompanhamento da capacitação</h2>
        </div>
        <ul class="cards2" role="list">
          <li class="card card--sand"><p class="tag">grupo de estudos</p><h3>uma vez por mês, de 19h às 20h</h3><p>online, ao vivo, aberto, gratuito</p></li>
          <li class="card card--sand"><p class="tag">entre os módulos</p><h3>encontros online semanais de produção coletiva e suporte</h3><p>a turma segue junta: compartilhando o que tá produzindo, pedindo olhar, trocando referências e mantendo o ritmo até o módulo seguinte</p></li>
        </ul>
      </div>
    </section>

    <section class="section bg-sand" id="inscricao">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>ante_sala</p>
          <h2 class="h2">comunidade de experimentação em comunicação pessoal</h2>
        </div>
        <div class="stack">
        <p class="micro">*preenche aqui pra receber o link da nossa ante_sala (no whatsapp), onde o link do grupo de estudos vai ser compartilhado no dia de nosso encontro :)</p>
        <form class="form" action="#inscricao" method="post" data-validar>
          <div class="form-row">
            <div class="field">
              <label class="field-label" for="grupo-nome">nome</label>
              <input class="input" id="grupo-nome" name="nome" type="text" autocomplete="given-name" autocapitalize="words" required>
            </div>
            <div class="field">
              <label class="field-label" for="grupo-sobrenome">sobrenome <span class="field-opt">(opcional)</span></label>
              <input class="input" id="grupo-sobrenome" name="sobrenome" type="text" autocomplete="family-name" autocapitalize="words">
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="grupo-email">email</label>
            <input class="input" id="grupo-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required>
          </div>
          <div class="field">
            <label class="field-label" for="grupo-whatsapp">whatsapp</label>
            <input class="input" id="grupo-whatsapp" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" required>
          </div>
          <div class="field">
            <label class="field-label" for="grupo-nervoso">qual o maior nervoso que ce tem passado com a comunicação pessoal? <span class="field-opt">(opcional)</span></label>
            <textarea class="input" id="grupo-nervoso" name="nervoso"></textarea>
          </div>
          <fieldset class="fieldset">
            <legend class="field-label">consentimento</legend>
            <label class="check"><input class="check-input" type="checkbox" name="consentimento" required> <span class="check-label">aceito receber emails da escola de si porque confio que só vou receber mensagens relevantes sobre temas e atividades da escola 😉 (<a class="link" href="/privacidade" target="_blank" rel="noopener">política de privacidade<span class="sr-only"> (abre em outra aba)</span></a>)</span></label>
          </fieldset>
          <div class="form-actions">
            <button class="btn" type="submit" data-carregando="enviando">vem pra ante_sala 🪑</button>
          </div>
          <div class="form-done" role="status" tabindex="-1">
            <span class="icon icon--check icon--lg" aria-hidden="true"></span>
            <p>o acesso ao encontro do grupo de estudos vai ser compartilhado na nossa ante_sala/no whatsapp no dia de nosso encontro</p>
          </div>
        </form>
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
          <h2 class="band-h">grupo de estudos</h2>
          <p>próximo encontro: xx/xx, dia da semana <span class="placeholder-note">falta a data (fefe)</span></p>
        </div>
        <a class="btn" href="#matricula">quero participar</a>
      </div>
    </section>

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

function buildMainHtmlFromContentful(page: NonNullable<Awaited<ReturnType<typeof getStudyGroupPageBySlug>>>): string {
  const introParagraphs = splitParagraphs(page.introducao);
  const lead = page.frasePoetica?.trim() || introParagraphs[0] || "pra lembrar que a prática melhora todas as práticas, se manter curiosa e ativa :)";
  const heroBody = introParagraphs.slice(1).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
  const dataLabel = page.datasModulo?.trim() || page.proximaTurma?.trim() || "a definir";
  const horarioLabel = page.horario?.trim() || "uma vez por mês";
  const formatoLabel = page.formato?.trim() || "online/ao vivo";
  const priceLabel = page.preco?.trim() || "aberto, gratuito";
  const registerHref = page.linkInscricao?.trim() || "#inscricao";
  const registerRel = registerHref.startsWith("http") ? ' rel="noopener noreferrer" target="_blank"' : "";
  const comQuem = page.comQuem;
  const convidado = page.convidadoDoEncontro;
  const praQuem = page.praQuem.length > 0 ? page.praQuem : ["pra quem quer comunicar o próprio trabalho com mais clareza e consistência"];
  const praQuemAindaNao = page.praQuemAindaNao.length > 0 ? page.praQuemAindaNao : ["pra quem procura fórmula pronta sem processo"];
  const teacherImage = comQuem?.fotoUrl || page.imagemHeroUrl || "/paginas/img/fefe-quadrado.jpg";
  const teacherName = comQuem?.nome || "fefe resende";
  const teacherBio = comQuem?.bio || defaultComQuemBio;
  const teacherLinks = [
    comQuem?.linkedin ? `<a class="link" href="${escapeHtml(comQuem.linkedin)}" rel="noopener noreferrer" target="_blank">+ linkedin</a>` : "",
    comQuem?.instagram ? `<a class="link" href="${escapeHtml(comQuem.instagram)}" rel="noopener noreferrer" target="_blank">+ instagram</a>` : "",
  ].filter(Boolean).join(" · ");

  const guestBlock = convidado
    ? `<div class="person">
          <span class="avatar" aria-hidden="true">${escapeHtml((convidado.nome[0] || "c").toLowerCase())}</span>
          <div>
            <h3>${escapeHtml(convidado.nome)}</h3>
            ${convidado.bio ? `<p>${escapeHtml(convidado.bio)}</p>` : ""}
          </div>
        </div>`
    : "";

  return `<main id="conteudo">

    <section class="page-hero bg-sand">
      <div class="wrap split">
        <div>
          <nav class="crumb" aria-label="você está aqui"><ol><li><a href="/capacitacao">capacitação</a></li><li aria-current="page">grupo de estudos</li></ol></nav>
          <p class="label"><span class="us" aria-hidden="true">_</span>${escapeHtml(page.formato || "online, ao vivo, aberto")}</p>
          <h1 class="h1">${escapeHtml(page.titulo)}</h1>
          <div class="stack">
            <p class="lead">${escapeHtml(lead)}</p>
            ${heroBody}
          </div>
        </div>
        <aside class="buybox" id="matricula" aria-label="próximo encontro" data-oferta="aberta">
          <p class="label"><span class="us" aria-hidden="true">_</span>próximo encontro</p>
          <dl class="facts">
            <div><dt>quando</dt><dd>${escapeHtml(horarioLabel)}</dd></div>
            <div><dt>proximo</dt><dd>${escapeHtml(dataLabel)}</dd></div>
            <div><dt>onde</dt><dd>${escapeHtml(formatoLabel)}</dd></div>
          </dl>
          <p class="price">${escapeHtml(priceLabel)}</p>
          <a class="btn btn--block" href="${escapeHtml(registerHref)}"${registerRel}>quero participar</a>
          <p class="micro">o acesso ao encontro do grupo de estudos vai ser compartilhado na nossa ante_sala/no whatsapp no dia do nosso encontro</p>
        </aside>
      </div>
    </section>

    <section class="section bg-white" id="com-quem">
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
        ${guestBlock}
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
            <li><b>${escapeHtml(dataLabel)}</b><span>encontro ao vivo</span></li>
            <li><b>${escapeHtml(horarioLabel)}</b><span>ante_sala aberta</span></li>
          </ol>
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

    <section class="section bg-mint" id="como-e">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>como é</p>
          <h2 class="sr-only">como é</h2>
        </div>
        <ul class="list" role="list">
          <li>fazer menos, fazer melhor, e a partir dos próprios parâmetros</li>
          <li>comunicar o trabalho no gerúndio, com ritmo</li>
        </ul>
      </div>
    </section>

    <section class="section bg-white" id="diferenca">
      <div class="wrap">
        <div class="head">
          <p class="label" aria-hidden="true"><span class="us">_</span>grupo de estudos x acompanhamento da capacitação</p>
          <h2 class="sr-only">o grupo de estudos e o acompanhamento da capacitação</h2>
        </div>
        <ul class="cards2" role="list">
          <li class="card card--sand"><p class="tag">grupo de estudos</p><h3>${escapeHtml(horarioLabel)}</h3><p>${escapeHtml(formatoLabel)}</p></li>
          <li class="card card--sand"><p class="tag">entre os módulos</p><h3>encontros online semanais de produção coletiva e suporte</h3><p>a turma segue junta: compartilhando o que tá produzindo, pedindo olhar, trocando referências e mantendo o ritmo até o módulo seguinte</p></li>
        </ul>
      </div>
    </section>

    <section class="section bg-sand" id="inscricao">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>ante_sala</p>
          <h2 class="h2">comunidade de experimentação em comunicação pessoal</h2>
        </div>
        <div class="stack">
          <p class="micro">*preenche aqui pra receber o link da nossa ante_sala (no whatsapp), onde o link do grupo de estudos vai ser compartilhado no dia do nosso encontro :)</p>
          <form class="form" action="#inscricao" method="post" data-validar>
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="grupo-nome">nome</label>
                <input class="input" id="grupo-nome" name="nome" type="text" autocomplete="given-name" autocapitalize="words" required>
              </div>
              <div class="field">
                <label class="field-label" for="grupo-sobrenome">sobrenome <span class="field-opt">(opcional)</span></label>
                <input class="input" id="grupo-sobrenome" name="sobrenome" type="text" autocomplete="family-name" autocapitalize="words">
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="grupo-email">email</label>
              <input class="input" id="grupo-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required>
            </div>
            <div class="field">
              <label class="field-label" for="grupo-whatsapp">whatsapp</label>
              <input class="input" id="grupo-whatsapp" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" required>
            </div>
            <div class="field">
              <label class="field-label" for="grupo-nervoso">qual o maior nervoso que cê tem passado com a comunicação pessoal? <span class="field-opt">(opcional)</span></label>
              <textarea class="input" id="grupo-nervoso" name="nervoso"></textarea>
            </div>
            <fieldset class="fieldset">
              <legend class="field-label">consentimento</legend>
              <label class="check"><input class="check-input" type="checkbox" name="consentimento" required> <span class="check-label">aceito receber emails da escola de si porque confio que só vou receber mensagens relevantes sobre temas e atividades da escola (<a class="link" href="/privacidade" target="_blank" rel="noopener">política de privacidade<span class="sr-only"> (abre em outra aba)</span></a>)</span></label>
            </fieldset>
            <div class="form-actions">
              <button class="btn" type="submit" data-carregando="enviando">vem pra ante_sala</button>
            </div>
            <div class="form-done" role="status" tabindex="-1">
              <span class="icon icon--check icon--lg" aria-hidden="true"></span>
              <p>o acesso ao encontro do grupo de estudos vai ser compartilhado na nossa ante_sala/no whatsapp no dia do nosso encontro</p>
            </div>
          </form>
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
          <p>próximo encontro: ${escapeHtml(page.proximaTurma?.trim() || dataLabel)}</p>
        </div>
        <a class="btn" href="${escapeHtml(registerHref)}"${registerRel}>quero participar</a>
      </div>
    </section>

  </main>`;
}

export default async function GrupoDeEstudosPage() {
  const [page, sharedFaq] = await Promise.all([
    getStudyGroupPageBySlug("grupo-de-estudos"),
    getSharedFaqSectionData(),
  ]);

  const faqItems = page?.faqItems?.length ? page.faqItems : sharedFaq.items;

  return (
    <V2StaticPage
      faqSection={<FaqSection contactEmail={sharedFaq.contactEmail} items={faqItems} source={sharedFaq.source} />}
      mainHtml={page ? buildMainHtmlFromContentful(page) : fallbackMainHtml}
      currentNav="capacitacao"
    />
  );
}
