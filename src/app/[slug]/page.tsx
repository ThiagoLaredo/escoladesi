import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import SiteFooter from "../site-footer";
import FaqSection from "../../components/FaqSection";
import { getSharedFaqSectionData, type FaqSectionData } from "../../lib/faq-section-data";
import {
  getActivityPageBySlug,
  getAllActivityPages,
  getAllFreePages,
  getFreePageBySlug,
  getHomeModules,
  type ActivityPage,
  type ContentfulRichTextNode,
  type FreePage,
  type HomeModuleCard,
} from "../../lib/contentful";

type ActivityRouteProps = {
  params: Promise<{ slug: string }>;
};

function splitParagraphs(value?: string): string[] {
  if (!value) return [];

  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function normalizeComparableSlug(value?: string): string {
  if (!value) return "";

  return decodeURIComponent(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatPriceWithTwoDecimals(value?: string): string {
  if (!value) return "";

  const trimmed = value.trim();
  const normalized = trimmed
    .replace(/\s+/g, "")
    .replace(/^R\$/i, "")
    .replace(/\./g, "")
    .replace(",", ".");

  const match = normalized.match(/-?\d+(?:\.\d+)?/);
  if (!match) return trimmed;

  const numericValue = Number(match[0]);
  if (!Number.isFinite(numericValue)) return trimmed;

  return `R$ ${numericValue.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function toEmbeddedAsset(node?: ContentfulRichTextNode): { title?: string; url?: string } | null {
  const fields = node?.data?.target?.fields;
  if (!fields) return null;

  const url = fields.file?.url?.startsWith("//") ? `https:${fields.file.url}` : fields.file?.url;
  return { title: fields.title?.trim(), url };
}

function renderRichTextMarks(value: string, marks?: Array<{ type?: string }>): ReactNode {
  return (marks ?? []).reduce<ReactNode>((content, mark, index) => {
    const key = `${mark.type ?? "mark"}_${index}`;
    if (mark.type === "bold") return <strong key={key}>{content}</strong>;
    if (mark.type === "italic") return <em key={key}>{content}</em>;
    if (mark.type === "underline") return <u key={key}>{content}</u>;
    if (mark.type === "code") return <code key={key}>{content}</code>;
    return content;
  }, value);
}

function renderRichTextNodes(nodes?: ContentfulRichTextNode[], keyPrefix = "node"): ReactNode[] {
  return (nodes ?? []).map((node, index) => renderRichTextNode(node, `${keyPrefix}_${index}`)).filter((node) => node !== null);
}

function renderRichTextNode(node?: ContentfulRichTextNode, key = "node"): ReactNode | null {
  if (!node) return null;

  if (node.nodeType === "text") {
    if (!node.value) return null;
    return <Fragment key={key}>{renderRichTextMarks(node.value, node.marks)}</Fragment>;
  }

  const children = renderRichTextNodes(node.content, key);

  switch (node.nodeType) {
    case "document":
      return <Fragment key={key}>{children}</Fragment>;
    case "paragraph":
      return <p key={key}>{children}</p>;
    case "heading-1":
      return <h2 key={key}>{children}</h2>;
    case "heading-2":
      return <h3 key={key}>{children}</h3>;
    case "heading-3":
      return <h4 key={key}>{children}</h4>;
    case "unordered-list":
      return <ul key={key}>{children}</ul>;
    case "ordered-list":
      return <ol key={key}>{children}</ol>;
    case "list-item":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "hr":
      return <hr key={key} />;
    case "hyperlink":
      return <a key={key} href={node.data?.uri} rel="noopener noreferrer" target="_blank">{children}</a>;
    case "embedded-asset-block": {
      const asset = toEmbeddedAsset(node);
      if (!asset?.url) return null;

      return (
        <figure className="free-page-figure" key={key}>
          <img alt={asset.title ?? ""} className="free-page-inline-image" loading="lazy" src={asset.url} />
          {asset.title ? <figcaption>{asset.title}</figcaption> : null}
        </figure>
      );
    }
    default:
      return children.length > 0 ? <Fragment key={key}>{children}</Fragment> : null;
  }
}

function RootPageHeader({ activeLabel }: { activeLabel: string }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="escola de si, início">
          <img src="/brand/logo-horizontal.png" alt="escola de si" width={177} height={30} />
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="site-nav"
          aria-label="abrir o menu"
        >
          <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
            <path d="M1 2h24M1 10h24M1 18h24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="principal">
          <Link aria-current={activeLabel === "capacitacao" ? "page" : undefined} href="/capacitacao" scroll={true}>capacitação</Link>
          <Link aria-current={activeLabel === "pesquisa" ? "page" : undefined} href="/pesquisa">pesquisa</Link>
          <Link aria-current={activeLabel === "empresas" ? "page" : undefined} href="/empresas">empresas</Link>
          <Link aria-current={activeLabel === "escolaflix" ? "page" : undefined} href="/escolaflix">escolaflix</Link>
          <Link aria-current={activeLabel === "agenda" ? "page" : undefined} href="/#agenda">agenda</Link>
          <Link aria-current={activeLabel === "sobre" ? "page" : undefined} href="/sobre">sobre</Link>
          <Link className="btn" href="/por-onde-comecar">por onde começar?</Link>
        </nav>
      </div>
    </header>
  );
}

function ActivityPageView({ page, modules, sharedFaq }: { page: ActivityPage; modules: HomeModuleCard[]; sharedFaq: FaqSectionData }) {
  const introParagraphs = splitParagraphs(page.introducao);
  const leadLabel = introParagraphs[0] || "reconhecer trajetória, encontrar palavras e expressar ponto de vista no que diz e mostra";
  const contactEmail = page.emailContato?.trim() || "ola@escoladesi.com.br";
  const registrationHref = page.linkInscricao?.trim() || `mailto:${contactEmail}`;
  const registrationTarget = page.linkInscricao ? "_blank" : undefined;
  const registrationRel = page.linkInscricao ? "noopener noreferrer" : undefined;
  const entregaCards = page.entregas.length > 0
    ? page.entregas
    : page.oQueVoceLeva.map((item, index) => ({ titulo: item, texto: `entrega ${index + 1}` }));
  const finalEntregaCards = entregaCards.length > 0
    ? entregaCards
    : [
      { titulo: "[entrega principal do módulo]", texto: "[resultado concreto da entrega]" },
      { titulo: "[segunda entrega]", texto: "[resultado concreto da entrega]" },
      { titulo: "[terceira entrega]", texto: "[resultado concreto da entrega]" },
      { titulo: "[quarta entrega]", texto: "[resultado concreto da entrega]" },
    ];
  const encontrosFixos = [
    {
      etapa: "encontro 1 · investigar",
      titulo: "[o que a turma descobre]",
      texto: "[o que cada pessoa leva pra casa]",
    },
    {
      etapa: "encontro 2 · construir",
      titulo: "[o que a turma monta]",
      texto: "[o que cada pessoa leva pra casa]",
    },
    {
      etapa: "encontro 3 · colocar no mundo",
      titulo: "[o que vai pro ar]",
      texto: "[o plano pronto pra executar]",
    },
  ];
  const praQuemItems = page.praQuem.length > 0 ? page.praQuem : ["[perfil principal de quem aproveita esse módulo]"];
  const praQuemAindaNaoItems = page.praQuemAindaNao.length > 0
    ? page.praQuemAindaNao
    : [
      "[quem procura fórmula pronta pra crescer em seguidores]",
      "[quem procura um processo terapêutico]",
    ];
  const dataLabel = page.atividadesData || "xx, xx e xx de mês";
  const horarioLabel = page.horario || "xxhxx às xxhxx";
  const formatoLabel = page.formato || "online, ao vivo";
  const turmaLabel = page.numeroDeAlunos ? `até ${page.numeroDeAlunos} pessoas` : "até xx pessoas";
  const seatsRawLabel = page.restamXxVagas?.trim();
  const seatsLabel = seatsRawLabel
    ? (/(restam|vaga)/i.test(seatsRawLabel) ? seatsRawLabel : `restam ${seatsRawLabel} vagas`)
    : "restam xx vagas";
  const displayPrice = formatPriceWithTwoDecimals(page.preco);
  const installmentLabel = page.condicaoDeParcelamento?.trim();
  const nextCohortsLabel = page.proximaTurma?.trim() || page.proximasTurmas?.trim();
  const moduloLabel = page.modulo || "módulo";
  const currentSlug = normalizeComparableSlug(page.slug);
  const currentTitle = normalizeComparableSlug(page.titulo);
  const otherModules = modules.filter((module) => {
    if (!module.href.startsWith("/")) return false;

    const hrefPath = module.href.replace(/^\//, "").split(/[?#]/)[0];
    const hrefSegments = hrefPath.split("/").filter(Boolean);
    const hrefSlug = normalizeComparableSlug(hrefSegments[hrefSegments.length - 1]);
    const moduleTitle = normalizeComparableSlug(module.titulo);

    if (!hrefSlug) return false;
    if (hrefSlug === currentSlug) return false;
    if (moduleTitle === currentTitle) return false;
    return true;
  });
  const moduleBandClasses = ["band-apresentacao", "band-canais", "band-relacoes", "band-planejamento"] as const;
  const poeticLabel = page.frasePoetica?.trim() || "saber de si pra falar de si";
  const sessionItems = page.encontros.length > 0
    ? page.encontros.map((encontro, index) => ({
      etapa: encontro.etapa || `encontro ${index + 1}`,
      titulo: encontro.titulo || "[o que acontece neste encontro]",
      texto: encontro.texto || "[o que cada pessoa leva pra casa]",
    }))
    : encontrosFixos;
  const moduloOutcomes = page.oQueVoceLeva.length > 0
    ? page.oQueVoceLeva
    : finalEntregaCards.map((item) => item.titulo).filter(Boolean);
  const finalOutcomes = moduloOutcomes.length > 0
    ? moduloOutcomes
    : ["[o que a turma leva, até 4 itens]", "[mais um]", "[mais um]"];
  const infoCards = page.comoE.length > 0 ? page.comoE : [];
  const howItWorksText = page.informacoesProgramacao?.trim() || infoCards[0]?.texto || "[como são os encontros, em duas ou três linhas]";
  const durationCard = infoCards.find((item) => /dur|encontro|tempo|dura/i.test(`${item.titulo} ${item.texto}`));
  const platformCard = infoCards.find((item) => /onde|plataforma|zoom|meet|online/i.test(`${item.titulo} ${item.texto}`));
  const recordingCard = infoCards.find((item) => /grava|replay|acesso/i.test(`${item.titulo} ${item.texto}`));
  const durationLabel = durationCard?.texto || durationCard?.titulo || `3 encontros de ${horarioLabel}`;
  const platformLabel = platformCard?.texto || platformCard?.titulo || formatoLabel;
  const recordingLabel = recordingCard?.texto || recordingCard?.titulo || "[se tem gravação, e por quanto tempo]";
  const cancelamentoParagraphs = splitParagraphs(page.politicaCancelamento);

  return (
    <>
      <a className="skip" href="#conteudo">pular pro conteúdo</a>

      <main className="activity-page" id="conteudo">
      <RootPageHeader activeLabel="capacitacao" />

      <section className="page-hero bg-sand" aria-labelledby="activity-title">
        <div className="wrap split">
          <div>
            <nav aria-label="você está aqui" className="crumb"><ol><li><Link href="/capacitacao" scroll={true}>capacitação</Link></li><li aria-current="page">{moduloLabel}</li></ol></nav>
            <p className="label"><span aria-hidden="true" className="us">_</span>{moduloLabel}</p>
            <h1 className="h1" id="activity-title">{page.titulo}</h1>
            <p className="poetic">{poeticLabel}</p>
            <div className="stack">
              <p className="lead">{leadLabel}</p>
            </div>
          </div>

          <aside className="buybox" aria-label="próxima turma" id="matricula">
            <p className="label"><span aria-hidden="true" className="us">_</span>próxima turma</p>
            <dl className="facts">
              <div><dt>datas</dt><dd>{dataLabel}</dd></div>
              <div><dt>horário</dt><dd>{horarioLabel}</dd></div>
              <div><dt>onde</dt><dd>{formatoLabel}</dd></div>
              <div><dt>turma</dt><dd>{turmaLabel}</dd></div>
            </dl>
            {displayPrice ? (
              <p className="price">
                {displayPrice}
              </p>
            ) : null}
            {installmentLabel ? <p className="price-note">{installmentLabel}</p> : null}
            <a className="btn btn--block" href={registrationHref} rel={registrationRel} target={registrationTarget}>quero me matricular!<span aria-hidden="true" className="icon icon--seta-externa"></span></a>
            <p className="micro">*o link chega por email na confirmação da matrícula :) o pagamento é feito na hubla. <a className="link" href="#cancelamentos">cancelamentos e reembolsos</a></p>
            <span className="seats">{seatsLabel}</span>
            <p className="credit">faz parte da formação: se você seguir pros outros módulos, o valor vira crédito.</p>
            {nextCohortsLabel ? <p className="also">Próximas turmas: {nextCohortsLabel}</p> : null}
          </aside>
        </div>
      </section>

      {page.comQuem ? (
        <section className="bg-white section" id="com-quem">
          <div className="stack stack--block wrap">
            <h2 className="sr-only">com quem</h2>
            <div className="teacher">
              <div className="photo photo--square">
                {page.comQuem.fotoUrl ? (
                  <Image alt={page.comQuem.nome} height={800} loading="lazy" src={page.comQuem.fotoUrl} width={800} />
                ) : null}
              </div>
              <div>
                <p className="label"><span aria-hidden="true" className="us">_</span>com quem</p>
                <h3>{page.comQuem.nome}</h3>
                {page.comQuem.bio ? <p>{page.comQuem.bio}</p> : null}
                {(page.comQuem.linkedin || page.comQuem.instagram) ? (
                  <p>
                    {page.comQuem.linkedin ? <a className="link" href={page.comQuem.linkedin} rel="noopener" target="_blank">+ linkedin</a> : null}
                    {page.comQuem.linkedin && page.comQuem.instagram ? " · " : null}
                    {page.comQuem.instagram ? <a className="link" href={page.comQuem.instagram} rel="noopener" target="_blank">+ instagram</a> : null}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-lilac section" id="programacao">
        <div className="wrap">
          <div className="head">
            <p aria-hidden="true" className="label"><span className="us">_</span>programação</p>
            <h2 className="sr-only">programação</h2>
          </div>
          <div className="stack">
            <ol className="sessions" role="list">
              {sessionItems.map((encontro, index) => (
                <li key={`encontro_${index}`}>
                  <span className="n">{encontro.etapa}</span>
                  <b>{encontro.titulo}</b>
                  <span>{encontro.texto}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white section" id="pra-quem">
        <div className="wrap">
          <div className="module-frame">
            <div className="head">
              <p aria-hidden="true" className="label"><span className="us">_</span>pra quem</p>
              <h2 className="sr-only">pra quem</h2>
            </div>
            <div className="who">
              <div className="stack yes">
                <h3 className="h3">pra quem é</h3>
                <ul>
                  {praQuemItems.map((item, index) => <li key={`pra_quem_${index}`}>{item}</li>)}
                </ul>
              </div>
              <div className="stack no">
                <h3 className="h3">pra quem ainda não é</h3>
                <ul>
                  {praQuemAindaNaoItems.map((item, index) => <li key={`pra_quem_nao_${index}`}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mint section" id="como-e">
        <div className="wrap">
          <div className="head">
            <p aria-hidden="true" className="label"><span className="us">_</span>como é</p>
            <h2 className="sr-only">como é</h2>
          </div>
          <div className="stack">
            <p>{howItWorksText}</p>
            <dl className="facts">
              <div><dt>duração</dt><dd>{durationLabel}</dd></div>
              <div><dt>onde</dt><dd>{platformLabel}</dd></div>
              <div><dt>gravação</dt><dd>{recordingLabel}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white section" id="o-que-voce-leva">
        <div className="wrap">
          <div className="head">
            <p aria-hidden="true" className="label"><span className="us">_</span>o que você leva dessa experiência</p>
            <h2 className="sr-only">o que você leva dessa experiência</h2>
          </div>
          <div className="stack">
            <ul className="list list--check" role="list">
              {finalOutcomes.map((item, index) => <li key={`outcome_${index}`}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand section" id="cancelamentos">
        <div className="wrap">
          <div className="head">
            <p aria-hidden="true" className="label"><span className="us">_</span>cancelamentos e reembolsos</p>
            <h2 className="sr-only">cancelamentos e reembolsos</h2>
          </div>
          <div className="stack">
            {cancelamentoParagraphs.length > 0 ? (
              cancelamentoParagraphs.map((paragraph, index) => <p key={`cancelamento_${index}`}>{paragraph}</p>)
            ) : (
              <>
                <p>seguimos a legislação brasileira pra compras online + nosso jeito cuidadoso de organizar as aulas:</p>
                <ul className="list" role="list">
                  <li>em cancelamentos até 10 dias antes do encontro devolvemos 100% do valor pago</li>
                  <li>em cancelamentos nos 10 dias anteriores à aula não fazemos reembolso, mas é possível ceder sua vaga para uma amiga. pedimos que avise o quanto antes no <a className="link" href={`mailto:${contactEmail}`}>{contactEmail}</a> pra reorganização interna e envio de link/orientações pra nova participante.</li>
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <FaqSection contactEmail={sharedFaq.contactEmail || contactEmail} items={sharedFaq.items} source={sharedFaq.source} />

      {otherModules.length > 0 ? (
        <section className="bg-sand section" id="outros-modulos">
          <div className="wrap">
            <div className="head">
              <p className="label"><span aria-hidden="true" className="us">_</span>capacitação em comunicação pessoal</p>
              <h2 className="h2">faça um, faça todos, na ordem que fizer sentido pra você</h2>
            </div>
            <div className="stack">
              <div className="mods">
                {otherModules.map((module, index) => (
                  <a className="mod" href={module.href} key={`${module.modulo}_${module.titulo}`}>
                    <div className={`mod-band ${moduleBandClasses[index % moduleBandClasses.length]}`}><span>{module.modulo}</span></div>
                    <div className="mod-body">
                      <h3>{module.titulo}</h3>
                      <p className="one">{module.frasePoetica}</p>
                      <div className="mod-meta"><span>{module.formato || "3 encontros online"}</span><span className="price">{module.preco || "R$ 497,00"}</span></div>
                      <span className="more">ver o módulo <span aria-hidden="true" className="arrow">→</span></span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-lilac section section--tight" id="proxima-turma">
        <div className="band wrap">
          <div>
            <h2 className="band-h">{page.titulo}</h2>
            <p>próxima turma: {nextCohortsLabel || "em breve"}</p>
          </div>
          <a className="btn" href="#matricula">quero me matricular!</a>
        </div>
      </section>

      <div className="buybar" data-compra="#matricula" hidden>
        <p className="buybar-info"><b className="price">{displayPrice || "R$ 497,00"}</b><span>{dataLabel}</span></p>
        <a className="btn btn--small" href={registrationHref} rel={registrationRel} target={registrationTarget}><span>quero<span className="sr-only"> me matricular</span>!</span></a>
      </div>

      <SiteFooter />
      </main>
    </>
  );
}

function FreePageView({ page }: { page: FreePage }) {
  const contentParagraphs = typeof page.conteudo === "string" ? splitParagraphs(page.conteudo) : [];

  return (
    <main className="free-page">
      <RootPageHeader activeLabel="página" />

      <section className="free-page-hero" aria-labelledby="free-page-title">
        {page.imagemHeroUrl ? (
          <Image
            alt=""
            aria-hidden="true"
            className="free-page-hero-image"
            fill
            priority
            sizes="100vw"
            src={page.imagemHeroUrl}
          />
        ) : null}
        <h1 id="free-page-title">{page.titulo}</h1>
      </section>

      <section className="free-page-body" aria-label="Conteúdo da página">
        <div className="free-page-rich-text">
          {typeof page.conteudo === "string"
            ? contentParagraphs.map((paragraph, index) => <p key={`free_page_paragraph_${index}`}>{paragraph}</p>)
            : renderRichTextNode(page.conteudo, "free_page_content")}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export async function generateMetadata({ params }: ActivityRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const activityPage = await getActivityPageBySlug(slug);

  if (activityPage) {
    return {
      description: activityPage.seoDescricao ?? activityPage.introducao,
      title: activityPage.seoTitulo ?? activityPage.titulo,
    };
  }

  const freePage = await getFreePageBySlug(slug);

  if (freePage) {
    return {
      description: freePage.seoDescricao ?? freePage.conteudoTexto,
      title: freePage.seoTitulo ?? freePage.titulo,
    };
  }

  return {};
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const [activityPages, freePages] = await Promise.all([
    getAllActivityPages(),
    getAllFreePages(),
  ]);

  const seenSlugs = new Set<string>();

  return [...activityPages, ...freePages].flatMap((page) => {
    if (!page.slug || seenSlugs.has(page.slug)) return [];
    seenSlugs.add(page.slug);
    return [{ slug: page.slug }];
  });
}

export default async function ActivityPageBySlug({ params }: ActivityRouteProps) {
  const { slug } = await params;
  const activityPage = await getActivityPageBySlug(slug);
  if (activityPage) {
    const [modules, sharedFaq] = await Promise.all([getHomeModules(), getSharedFaqSectionData()]);
    return (
      <>
        <ActivityPageView page={activityPage} modules={modules} sharedFaq={sharedFaq} />
        <Script src="/js/escola-de-si.js" strategy="afterInteractive" />
      </>
    );
  }

  const freePage = await getFreePageBySlug(slug);
  if (freePage) {
    return (
      <>
        <FreePageView page={freePage} />
        <Script src="/js/escola-de-si.js" strategy="afterInteractive" />
      </>
    );
  }

  notFound();
}