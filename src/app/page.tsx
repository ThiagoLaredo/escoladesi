import V2StaticPage from "./v2-static-page";
import { getHomeAgendaActivities, getHomeModules, getPartnerLogos, getTestimonials, type AgendaActivity, type HomeModuleCard, type PartnerLogo, type Testimonial } from "../lib/contentful";
import FaqSection from "../components/FaqSection";
import { getSharedFaqSectionData } from "../lib/faq-section-data";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHomeModuleCards(modules: HomeModuleCard[]): string {
  const moduleBandClasses = ["band-apresentacao", "band-canais", "band-relacoes", "band-planejamento"] as const;

  return modules.map((module, index) => {
    const badge = module.modulo?.trim() || "[falta cadastrar o id badge no Contentful]";
    const titulo = module.titulo?.trim() || "[falta cadastrar o id titulo no Contentful]";
    const introducao = module.frasePoetica?.trim() || "[falta cadastrar o id introducao no Contentful]";
    const formato = module.formato?.trim() || "[falta cadastrar o id formato no Contentful]";
    const preco = module.preco?.trim() || "[falta cadastrar o id preco no Contentful]";
    const hasSlug = module.href?.startsWith("/");
    const href = escapeHtml(hasSlug ? module.href : "#capacitacao");
    const cta = hasSlug ? "ver o módulo" : "[falta cadastrar o id slug no Contentful]";
    const bandClass = moduleBandClasses[index % moduleBandClasses.length];

    return `<a class="mod" href="${href}">
            <div class="mod-band ${bandClass}"><span>${escapeHtml(badge)}</span></div>
            <div class="mod-body">
              <h3>${escapeHtml(titulo)}</h3>
              <p class="one">${escapeHtml(introducao)}</p>
              <div class="mod-meta"><span>${escapeHtml(formato)}</span><span class="price">${escapeHtml(preco)}</span></div>
              <span class="more">${escapeHtml(cta)} <span class="arrow" aria-hidden="true">→</span></span>
            </div>
          </a>`;
  }).join("\n");
}

function renderPartnerLogos(logos: PartnerLogo[]): string {
  if (logos.length === 0) {
    return "<li>[logo]</li><li>[logo]</li><li>[logo]</li><li>[logo]</li><li>[logo]</li><li>[logo]</li>";
  }

  return logos
    .map((logo) => {
      const title = escapeHtml(logo.title || "empresa parceira");
      const url = escapeHtml(logo.url);
      return `<li><img src="${url}" alt="${title}" loading="lazy" decoding="async"></li>`;
    })
    .join("");
}

function renderTestimonials(testimonials: Testimonial[]): string {
  if (testimonials.length === 0) {
    return `<blockquote class="quote"><p>“fefe tem o talento de dar ordem às ideias, trazer novas e transformar tudo em um plano de ação factível para colocar o trabalho no mundo!”</p><footer><span><b>cliente da consultoria</b></span></footer></blockquote>
              <blockquote class="quote"><p>“a metodologia mudou profundamente a minha maneira de me comunicar. não imaginei que fotos + imagem pessoal + textos com palavras-chaves teriam tanto alcance.”</p><footer><span><b>cliente da consultoria</b></span></footer></blockquote>
              <blockquote class="quote"><p>“trabalhar com a fê é dinâmico e também profundo, ela olha amplo e faz a gente olhar também, com realidade e sonho, prática, teoria, resultado e clareza.”</p><footer><span><b>cliente da consultoria</b></span></footer></blockquote>`;
  }

  return testimonials
    .map((testimonial) => {
      const quote = escapeHtml(testimonial.quote);
      const author = escapeHtml(testimonial.author);
      return `<blockquote class="quote"><p>“${quote}”</p><footer><span><b>${author}</b></span></footer></blockquote>`;
    })
    .join("\n");
}

function formatAgendaDateParts(isoDate: string, rawLabel?: string): { day: string; monthWeekday: string } {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    if (rawLabel?.trim()) {
      return { day: rawLabel.trim(), monthWeekday: "" };
    }

    return { day: "xx", monthWeekday: "mês · dia da semana" };
  }

  return {
    day: new Intl.DateTimeFormat("pt-BR", { day: "2-digit" }).format(parsed),
    monthWeekday: `${new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(parsed).toLowerCase()} · ${new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(parsed).toLowerCase()}`,
  };
}

function renderAgendaCards(activities: AgendaActivity[]): string {
  if (activities.length === 0) {
    return `<a class="ev-card" href="/grupo-de-estudos">
            <div class="ev-date"><b>[datasmodulo]</b><span>[datasmodulo]</span></div>
            <span class="meta">[tipo de atividade (badge)]</span>
            <h3>[nome da atividade (titulo)]</h3>
            <p>[formato] · [valor (preco)]</p>
            <span class="more">ver e se inscrever <span class="arrow" aria-hidden="true">→</span></span>
          </a>
          <a class="ev-card" href="/modulo-apresentacao-e-imagem">
            <div class="ev-date"><b>[datasmodulo]</b><span>[datasmodulo]</span></div>
            <span class="meta">[tipo de atividade (badge)]</span>
            <h3>[nome da atividade (titulo)]</h3>
            <p>[formato] · [valor (preco)]</p>
            <span class="more">ver e se inscrever <span class="arrow" aria-hidden="true">→</span></span>
          </a>
          <a class="ev-card" href="/aula-avulsa">
            <div class="ev-date"><b>[datasmodulo]</b><span>[datasmodulo]</span></div>
            <span class="pill pill--solid">[status opcional]</span>
            <span class="meta">[tipo de atividade (badge)]</span>
            <h3>[nome da atividade (titulo)]</h3>
            <p>[formato] · [valor (preco)]</p>
            <span class="more">ver e se inscrever <span class="arrow" aria-hidden="true">→</span></span>
          </a>
          <a class="ev-card" href="/oficina-presencial">
            <div class="ev-date"><b>[datasmodulo]</b><span>[datasmodulo]</span></div>
            <span class="pill pill--quiet">[status opcional]</span>
            <span class="meta">[tipo de atividade (badge)]</span>
            <h3>[nome da atividade (titulo)]</h3>
            <p>[formato] · [valor (preco)]</p>
            <span class="more">ver e se inscrever <span class="arrow" aria-hidden="true">→</span></span>
          </a>`;
  }

  return activities.map((activity) => {
    const dateParts = formatAgendaDateParts(activity.startsAtIso, activity.dateLabel);
    const href = escapeHtml(activity.href);
    const categoryLabel = escapeHtml(activity.categoryLabel);
    const title = escapeHtml(activity.title);
    const details = escapeHtml(activity.details);
    const badge = activity.badge
      ? `<span class="pill pill--${activity.badge.tone}">${escapeHtml(activity.badge.text)}</span>`
      : "";

    return `<a class="ev-card" href="${href}">
            <div class="ev-date"><b>${escapeHtml(dateParts.day)}</b>${dateParts.monthWeekday ? `<span>${escapeHtml(dateParts.monthWeekday)}</span>` : ""}</div>
            ${badge}
            <span class="meta">${categoryLabel}</span>
            <h3>${title}</h3>
            <p>${details}</p>
            <span class="more">ver e se inscrever <span class="arrow" aria-hidden="true">→</span></span>
          </a>`;
  }).join("\n");
}

function buildMainHtml(modulesMarkup: string, agendaMarkup: string, logosMarkup: string, testimonialsMarkup: string): string {
  return `<main id="conteudo">

    <section class="hero">
      <div class="wrap">
        <div>
          <p class="label"><span class="us" aria-hidden="true">_</span>escola de comunicação pessoal</p>
          <h1 class="h1">pra quem faz um bom trabalho e trava na hora de falar disso</h1>
          <p class="lead">aulas, grupo de estudo e consultoria pra dizer quem você é, o que faz e por que isso importa :) e se reconhecer nesse processo; com método, companhia e um plano que parte dos seus objetivos e cabe na sua vida</p>
          <div class="ctas"><a class="btn" href="#capacitacao">conhecer a capacitação</a><a class="btn btn--ghost" href="/por-onde-comecar">por onde começar?</a></div>
          <p class="proof"><b>fefe resende</b><span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>mais de 20 anos em imagem e comunicação pessoal, 5 livros, mais de 400 consultoras de imagem formadas, mais de xxxx alunas de comunicação pessoal.</p>
        </div>
        <figure class="photo photo--portrait"><img src="/paginas/img/fefe-retrato.jpg" alt="fefe resende, fundadora da escola de si" width="1200" height="1500" fetchpriority="high"></figure>
      </div>
    </section>

    <section class="section bg-white" id="pra-quem">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>pra quem é</p>
          <h2 class="h2 h2--ink">você não precisa virar produtora de conteúdo; precisa comunicar o seu trabalho</h2>
        </div>
        <ul class="pains" role="list">
          <li>você trava quando perguntam “e você, faz o quê?”</li>
          <li>posta sem saber pra quê (ou parou de postar e sente culpa!)</li>
          <li>sente que seu trabalho é maior do que seus perfis online mostram</li>
          <li>não quer virar influenciadora pra ser levada a sério</li>
        </ul>
        <p class="resolve"><b><span class="us" aria-hidden="true">_</span>bora!</b> comunicar o próprio trabalho com identidade e autonomia, incluindo essa tarefa como parte do próprio trabalho: sem precisar estar em todo lugar o tempo todo, numa rotina possível</p>
      </div>
    </section>

    <section class="section bg-sand" id="capacitacao">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>saber de si pra falar de si</p>
          <h2 class="h2">capacitação em comunicação pessoal</h2>
          <p class="lead">4 módulos e um grupo contínuo de encontros de acompanhamento e colaboração; cada módulo tem 3 encontros e termina com planos prontos pra executar! faça um, faça todos, na ordem que fizer sentido pra você</p>
        </div>
        <div class="stack">
        <div class="mods">
          ${modulesMarkup}
        </div>
        </div>
        <div class="integ">
          <div>
            <b>entre os módulos<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>encontros online semanais de produção coletiva e suporte</b>
            <p>a turma segue junta: compartilhando o que tá produzindo, pedindo olhar, trocando referências e mantendo o ritmo até o módulo seguinte</p>
          </div>
        </div>
        <p class="aside-line"><span class="us" aria-hidden="true">_</span>pra empresas, a mesma metodologia vira <a class="link" href="#empresas">palestra, oficinas ou programa continuado de capacitação interna</a></p>
      </div>
    </section>

    <section class="section bg-lilac" id="agenda">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>técnicas, práticas, questionamentos, reflexões</p>
          <h2 class="h2">próximas atividades</h2>
        </div>
        <div class="evs" data-agenda data-limit="4">
          ${agendaMarkup}
        </div>
      </div>
    </section>

    <section class="section research" id="pesquisa">
      <div class="wrap">
        <p class="label"><span class="us" aria-hidden="true">_</span>pesquisa LIKE-SE</p>
        <h2 class="mega">quando comunicar o próprio trabalho vira mais trabalho</h2>
        <p class="lead">a escola de si investiga como a pressão contemporânea de comunicar o próprio trabalho na internet afeta nossa relação com a prática da autoexpressão, o desenvolvimento profissional e o bem-estar</p>
        <ul class="findings" role="list">
          <li class="finding"><b>84%</b><span>associam o sucesso profissional à imagem online</span></li>
          <li class="finding"><b>75%</b><span>já desativaram as redes sociais ou tiveram muita vontade de fazer isso</span></li>
          <li class="finding"><b>56%</b><span>passam mais de uma hora pensando numa publicação (ou desistem de publicar!)</span></li>
        </ul>
        <p class="micro">*dados pr’além dos que existem sobre influenciadoras, que tem a internet como o próprio trabalho</p>
        <div class="research-close">
          <p>a pesquisa aponta necessidade de método e companhia, a escola propõe um caminho: fazer o trabalho circular e, enquanto isso, ganhar intimidade com as próprias ideias, confiança nas escolhas e cultivar relações pr’além das plataformas</p>
          <p><b>a boa notícia é que a gente não precisa comunicar mais, mas comunicar de um jeito que faça sentido pra quem a gente é, pro trabalho e pra vida!</b></p>
        </div>
        <div class="ctas"><a class="btn" href="/pesquisa">conhecer a pesquisa LIKE-SE</a></div>
      </div>
    </section>

    <section class="section bg-mint" id="empresas">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>sob medida/pra empresas</p>
          <h2 class="h2">da pesquisa pra sua empresa</h2>
          <p class="lead">os caminhos pra onde a pesquisa aponta viram prática com a equipe: a mesma metodologia da capacitação, em três formatos</p>
        </div>
        <ul class="cards3" role="list">
          <li class="card">
            <p class="tag">1h30<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>presencial ou online</p>
            <h3>palestra de awareness</h3>
            <p>os dados da pesquisa e o método da escola numa conversa de abrir os olhos e sacudir: como a gente pode comunicar menos, mas melhor</p>
          </li>
          <li class="card">
            <p class="tag">2 períodos de 4 horas<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>até 20 pessoas por turma</p>
            <h3>oficina</h3>
            <p>mão na massa com método: identidade, canais, relações e ritmo; aplicadas à realidade da equipe</p>
          </li>
          <li class="card">
            <p class="tag">encontros semanais<span class="us" aria-hidden="true">_</span><span class="sr-only">, </span>8 a 16 semanas</p>
            <h3>programa de capacitação</h3>
            <p>nosso carro-chefe adaptado ao contexto da empresa; com tarefas, acompanhamento e medição antes-e-depois</p>
          </li>
        </ul>
        <div class="ctas"><a class="btn" href="/empresas#proposta">pedir proposta</a><a class="btn btn--ghost" href="/empresas#formatos">ver os formatos em detalhe</a></div>
        <p class="micro">*a gente responde em até 48h :)</p>
      </div>
    </section>

    <section class="section flix" id="escolaflix">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>pra aprender e praticar no seu tempo</p>
          <h2 class="flix-logo">escola<b>flix</b></h2>
          <p class="lead">imagem, comunicação, bem-estar e planejamento: as aulas complementares da capacitação num streaming, com conteúdos novos a cada estação</p>
        </div>
        <ul class="posters" role="list" data-trilho>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-canais"><span>como não ser chata online</span></div><div class="meta">com fefe resende</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-planejamento"><span>se vestir pra ser ouvida</span></div><div class="meta">com fefe resende</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-relacoes"><span>IA como espelho, não como solução pronta</span></div><div class="meta">com [nome de quem dá a aula]</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-apresentacao"><span>menos like, mais laço</span></div><div class="meta">com fefe resende</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-planejamento"><span>roupa pra trabalhar no calorão</span></div><div class="meta">com fefe resende</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-canais"><span>auto-percepção &amp; afinação do sistema nervoso</span></div><div class="meta">com [nome de quem dá a aula]</div></a></li>
          <li><a class="poster" href="/escolaflix#catalogo"><div class="art band-relacoes"><span>planejamento pras 4 estações do ano</span></div><div class="meta">com fefe resende</div></a></li>
        </ul>
        <div class="ctas"><a class="btn" href="/confirmacao-lista">entrar na lista da próxima abertura</a><a class="btn btn--ghost" href="/escolaflix#catalogo">conhecer o catálogo</a></div>
      </div>
    </section>

    <section class="section bg-white" id="o-que-muda">
      <div class="wrap">
        <div class="head">
          <p class="label"><span class="us" aria-hidden="true">_</span>o que muda</p>
          <h2 class="statement"><span>a gente se reconhece</span><span>organiza as ideias</span><span>e faz acontecer</span></h2>
        </div>
        <div class="stack stack--block">
          <div class="stack">
            <div class="quotes">
              ${testimonialsMarkup}
            </div>
          </div>
          <div class="stack">
            <p class="label"><span class="us" aria-hidden="true">_</span>empresas com quem já trabalhamos</p>
            <ul class="logos" role="list">${logosMarkup}</ul>
          </div>
          <div class="stack">
            <ul class="nums" role="list">
              <li><b>20+</b><span>anos de trabalho</span></li>
              <li><b>5</b><span>livros</span></li>
              <li><b>400+</b><span>consultoras formadas</span></li>
              <li><b>xx</b><span>turmas de capacitação</span></li>
              <li><b>xxxx</b><span>leitoras na newsletter</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-peach" id="consultoria">
      <div class="wrap feature">
        <div class="photo photo--portrait"><img src="/paginas/img/fefe-consultoria.jpg" alt="fefe resende numa consultoria individual" width="1200" height="1500" loading="lazy" decoding="async"></div>
        <div class="stack">
          <p class="label"><span class="us" aria-hidden="true">_</span>consultoria individual com fefe resende</p>
          <h2 class="h2">seu jeito de dizer, seu jeito de vestir</h2>
          <p>consultorias de imagem pessoal e de comunicação online pra aproximar como você se vê de como se apresenta e quer ser reconhecida;</p>
          <p>um trabalho feito a quatro mãos, a partir da sua vida, do seu trabalho e do que você precisa agora: do guarda-roupa aos textos e perfis, construímos juntas escolhas e soluções pra usar no dia a dia</p>
          <a class="btn" href="/consultoria#escopos">conhecer escopos e valores</a>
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

  </main>`;
}

export default async function HomePage() {
  const [modules, agendaActivities, partnerLogos, testimonials, faq] = await Promise.all([
    getHomeModules(),
    getHomeAgendaActivities(4),
    getPartnerLogos(),
    getTestimonials(),
    getSharedFaqSectionData(),
  ]);

  const mainHtml = buildMainHtml(
    renderHomeModuleCards(modules),
    renderAgendaCards(agendaActivities),
    renderPartnerLogos(partnerLogos),
    renderTestimonials(testimonials),
  );

  return <V2StaticPage faqSection={<FaqSection contactEmail={faq.contactEmail} id="perguntas" items={faq.items} source={faq.source} title="pra não ter dúvida!" />} mainHtml={mainHtml} />;
}
