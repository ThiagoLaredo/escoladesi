import { createClient } from "contentful";

export type ProgramColor = "blue" | "peach" | "yellow";

export type HomeModuleCard = {
  modulo: string;
  titulo: string;
  frasePoetica: string;
  voceSaiCom: string[];
  formato: string;
  preco?: string;
  href: string;
};

export type Program = {
  name: string;
  subtituloDoCard?: string;
  atividadesData?: string;
  comNome?: string;
  formato?: string;
  description: string;
  color: ProgramColor;
  href: string;
};

export type ActivityContentCard = {
  titulo: string;
  texto: string;
};

export type ActivitySession = {
  etapa: string;
  titulo: string;
  texto: string;
};

export type ActivityPerson = {
  nome: string;
  fotoUrl?: string;
  bio?: string;
  linkedin?: string;
  instagram?: string;
};

export type TeamLink = { type: "instagram" | "linkedin" | "site"; url: string };

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio?: string;
  links: TeamLink[];
};

export type NewsArticle = {
  slug: string;
  title: string;
  imageUrl?: string;
  date: string;
  description: string;
  content: string;
};

export type Testimonial = {
  quote: string;
  author: string;
};

export type PartnerLogo = {
  title: string;
  url: string;
};

export type AgendaActivity = {
  category: "modulo" | "grupo-de-estudos" | "aula-online" | "oficina-presencial";
  categoryLabel: string;
  title: string;
  href: string;
  details: string;
  startsAtIso: string;
  dateLabel?: string;
  badge?: {
    text: string;
    tone: "solid" | "quiet";
  };
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ActivityPage = {
  nomeDaPagina: string;
  slug: string;
  modulo?: string;
  formato?: string;
  titulo: string;
  preco?: string;
  condicaoDeParcelamento?: string;
  proximaTurma?: string;
  proximasTurmas?: string;
  introducao?: string;
  frasePoetica?: string;
  imagemHeroUrl?: string;
  linkInscricao?: string;
  comQuem?: ActivityPerson;
  atividadesData?: string;
  horario?: string;
  restamXxVagas?: string;
  numeroDeAlunos?: number;
  informacoesProgramacao?: string;
  praQuem: string[];
  entregas: ActivityContentCard[];
  encontros: ActivitySession[];
  linhaDoTempo: string[];
  praQuemAindaNao: string[];
  comoE: ActivityContentCard[];
  porQueEssaOficinaExiste: ActivityContentCard[];
  oQueVoceLeva: string[];
  politicaCancelamento?: string;
  perguntaFrequente?: string;
  faqItems: FaqItem[];
  textoDuvidas?: string;
  emailContato?: string;
  seoTitulo?: string;
  seoDescricao?: string;
};

export type StudyGroupPage = {
  nomeDaPagina: string;
  slug: string;
  imagemHeroUrl?: string;
  modulo?: string;
  titulo: string;
  frasePoetica?: string;
  preco?: string;
  introducao?: string;
  linkInscricao?: string;
  datasModulo?: string;
  horario?: string;
  formato?: string;
  comQuem?: ActivityPerson;
  convidadoDoEncontro?: ActivityPerson;
  praQuem: string[];
  praQuemAindaNao: string[];
  proximaTurma?: string;
  faqItems: FaqItem[];
};

export type CapacitacaoPage = {
  nomeDaPagina: string;
  slug: string;
  imagemHeroUrl?: string;
  modulo?: string;
  titulo: string;
  frasePoetica?: string;
  preco?: string;
  introducao?: string;
  linkInscricao?: string;
  datasModulo?: string;
  horario?: string;
  numeroDeAlunos?: number;
  restamXVagas?: string;
  formato?: string;
  comQuem?: ActivityPerson;
  praQuem: string[];
  praQuemAindaNao: string[];
  encontros: ActivitySession[];
  proximaTurma?: string;
  faqItems: FaqItem[];
};

export type FreePage = {
  slug: string;
  titulo: string;
  imagemHeroUrl?: string;
  conteudo: string | ContentfulRichTextNode;
  conteudoTexto: string;
  seoTitulo?: string;
  seoDescricao?: string;
};

type ContentfulProgramFields = {
  name?: string;
  description?: string;
  color?: ProgramColor;
  href?: string;
  atividadesData?: string;
  datasmodulo?: string;
  datasModulo?: string;
};

type ContentfulAssetFields = {
  title?: string;
  file?: {
    url?: string;
  };
};

type ContentfulAsset = {
  fields?: ContentfulAssetFields;
};

type ContentfulPessoaFields = {
  nome?: string;
  foto?: ContentfulAsset;
  bio?: string;
  linkedin?: string;
  linkedIn?: string;
  instagram?: string;
  site?: string;
  role?: string;
};

type ContentfulConteudoFields = {
  titulo?: string;
  texto?: string;
  descricao?: string;
  subtitulo?: string;
  etapa?: string;
  apoio?: string;
  label?: string;
  nome?: string;
  pergunta?: string;
  resposta?: string;
};

type ContentfulEntry<TFields> = {
  fields: TFields;
};

type ContentfulSys = {
  id: string;
};

type ContentfulEntryWithSys<TFields> = {
  fields: TFields;
  sys: ContentfulSys;
};

type ContentfulPaginaDeAtividadeFields = {
  nomeDaPagina?: string;
  nomeDaPgina?: string;
  slug?: string;
  modulo?: string;
  badge?: string;
  formato?: string;
  titulo?: string;
  subtituloDoCard?: string;
  atividadesData?: string;
  datasmodulo?: string;
  datasModulo?: string;
  como?: string;
  preco?: string;
  condicaoDeParcelamento?: string;
  condicaodeparcelamento?: string;
  proximaTurma?: string;
  proximaturma?: string;
  proximasTurmas?: string;
  proximasturmas?: string;
  introducao?: string;
  frasepoetica?: string;
  frasePoetica?: string;
  imagemHero?: ContentfulAsset;
  imagemDoHero?: ContentfulAsset;
  linkInscricao?: string;
  linkDeInscricao?: string;
  comQuem?: ContentfulEntry<ContentfulPessoaFields> | ContentfulPessoaFields;
  datas?: string;
  horario?: string;
  horarios?: string;
  restamXxVagas?: string;
  restamXVagas?: string;
  restamxxvagas?: string;
  numeroDeAlunos?: number;
  informacoesProgramacao?: string;
  praQuem?: string | string[];
  praQuemAindaNao?: string | string[];
  praQuemAindaNo?: string | string[];
  paraQuemAindaNao?: string | string[];
  paraQuemAindaNo?: string | string[];
  entregas?: Array<ContentfulEntry<ContentfulConteudoFields>>;
  encontros?: Array<ContentfulEntry<ContentfulConteudoFields>>;
  linhaDoTempo?: string | string[];
  comoE?: Array<ContentfulEntry<ContentfulConteudoFields>>;
  porQueEssaOficinaExiste?: Array<ContentfulEntry<ContentfulConteudoFields>>;
  oQueVoceLeva?: string | string[];
  voceSaiCom?: string | string[];
  vocesaicom?: string | string[];
  politicaCancelamento?: string;
  perguntaFrequente?: string | Array<ContentfulEntry<ContentfulConteudoFields>>;
  perguntasFrequentes?: string | Array<ContentfulEntry<ContentfulConteudoFields>>;
  textoDuvidas?: string;
  emailContato?: string;
  seoTitulo?: string;
  seoDescricao?: string;
};

type ContentfulModuloFields = {
  slug?: string;
  titulo?: string;
  modulo?: string;
  badge?: string;
  preco?: string;
  introducao?: string;
  frasePoetica?: string;
  frasepoetica?: string;
  voceSaiCom?: string | string[];
  vocesaicom?: string | string[];
  linkDeInscricao?: string;
  linkInscricao?: string;
  formato?: string;
  atividadesData?: string;
  datasModulo?: string;
  datasmodulo?: string;
  statusDaTurma?: string;
  restamXVagas?: string;
  restamXxVagas?: string;
};

type ContentfulGrupoDeEstudosFields = {
  nomeDaPgina?: string;
  nomeDaPagina?: string;
  slug?: string;
  imagemDoHero?: ContentfulAsset;
  modulo?: string;
  badge?: string;
  titulo?: string;
  frasepoetica?: string;
  frasePoetica?: string;
  preco?: string;
  introducao?: string;
  linkDeInscricao?: string;
  linkInscricao?: string;
  datasmodulo?: string;
  datasModulo?: string;
  horarios?: string;
  horario?: string;
  formato?: string;
  comQuem?: ContentfulEntry<ContentfulPessoaFields> | ContentfulPessoaFields;
  convidadoDoEncontro?: ContentfulEntry<ContentfulPessoaFields> | ContentfulPessoaFields;
  praQuem?: string | string[];
  praQuemAindaNo?: string | string[];
  praQuemAindaNao?: string | string[];
  proximaTurma?: string;
  proximaturma?: string;
  atividadesData?: string;
  statusDaTurma?: string;
  restamXVagas?: string;
  restamXxVagas?: string;
  perguntasFrequentes?: Array<ContentfulEntry<ContentfulConteudoFields>> | string;
};

type ContentfulCapacitacaoFields = {
  nomeDaPgina?: string;
  nomeDaPagina?: string;
  slug?: string;
  imagemDoHero?: ContentfulAsset;
  modulo?: string;
  badge?: string;
  titulo?: string;
  frasepoetica?: string;
  frasePoetica?: string;
  preco?: string;
  introducao?: string;
  linkDeInscricao?: string;
  linkInscricao?: string;
  datasmodulo?: string;
  datasModulo?: string;
  horarios?: string;
  horario?: string;
  numeroDeAlunos?: number;
  restamXVagas?: string;
  restamXxVagas?: string;
  formato?: string;
  comQuem?: ContentfulEntry<ContentfulPessoaFields> | ContentfulPessoaFields;
  praQuem?: string | string[];
  praQuemAindaNo?: string | string[];
  praQuemAindaNao?: string | string[];
  encontros?: Array<ContentfulEntry<ContentfulConteudoFields>>;
  proximaTurma?: string;
  proximaturma?: string;
  perguntasFrequentes?: Array<ContentfulEntry<ContentfulConteudoFields>> | string;
};

type ContentfulAgendaActivityFields = {
  slug?: string;
  titulo?: string;
  modulo?: string;
  badge?: string;
  preco?: string;
  formato?: string;
  linkDeInscricao?: string;
  linkInscricao?: string;
  atividadesData?: string;
  datasModulo?: string;
  datasmodulo?: string;
  proximaTurma?: string;
  proximaturma?: string;
  statusDaTurma?: string;
  restamXVagas?: string;
  restamXxVagas?: string;
  restamxxvagas?: string;
};

export type ContentfulRichTextMark = {
  type?: string;
};

type ContentfulRichTextNodeDataTarget = {
  fields?: ContentfulAssetFields;
};

type ContentfulRichTextNodeData = {
  uri?: string;
  target?: ContentfulRichTextNodeDataTarget;
};

export type ContentfulRichTextNode = {
  content?: ContentfulRichTextNode[];
  data?: ContentfulRichTextNodeData;
  marks?: ContentfulRichTextMark[];
  nodeType?: string;
  value?: string;
};

type ContentfulNewsFields = {
  data?: string;
  imagemNews?: ContentfulAsset;
  textoNews?: string | ContentfulRichTextNode;
  tituloNews?: string;
};

type ContentfulTestimonialFields = {
  nomeDepoimento?: string;
  textoDepoimento?: string | ContentfulRichTextNode;
};

type ContentfulPartnerLogosFields = {
  logosClientes?: ContentfulAsset[];
};

type ContentfulPaginaLivreFields = {
  slug?: string;
  titulo?: string;
  imagemHero?: ContentfulAsset;
  conteudo?: string | ContentfulRichTextNode;
  seoTitulo?: string;
  seoDescricao?: string;
};

type ContentfulFaqItemFields = {
  pergunta?: string;
  resposta?: string;
  question?: string;
  answer?: string;
};

const activityContentTypeIds = ["modulo", "paginaDeAtividade", "pginaDeAtividade"] as const;
const newsContentTypeIds = ["news", "noticia", "noticias"] as const;
const testimonialContentTypeIds = ["depoimento", "depoimentos", "testimonial", "testimonials"] as const;

const fallbackPrograms: Program[] = [
  { name: "grupo\n_de estudo", description: "encontros mensais pra conhecer gente interessante e seus jeitos de organizar a vida, o trabalho e sua comunicação.", color: "blue", href: "/grupo-de-estudo" },
  { name: "oficina\nfalar _de si", description: "uma oficina online prática pra escrever, revisar e experimentar apresentações que façam sentido.", color: "peach", href: "/falar-da-gente-mesma" },
  { name: "vender sem\nse vender_", description: "uma aula online prática e também reflexiva sobre comunicar o que você faz de um jeito interessante, confiável e humano.", color: "blue", href: "#contato" },
  { name: "escola\n_offline", description: "uma vivência que vira repertório e que pode sacudir nossas práticas de comunicação SIM!", color: "yellow", href: "#contato" },
];

const fallbackHomeModules: HomeModuleCard[] = [
  {
    modulo: "módulo 01",
    titulo: "apresentação & imagem",
    frasePoetica: "reconhecer trajetória, encontrar palavras e expressar ponto de vista no que diz e mostra",
    voceSaiCom: ["bio base", "apresentação pessoal", "direção de imagem"],
    formato: "3 encontros online",
    preco: "R$ 497,00",
    href: "#",
  },
  {
    modulo: "módulo 02",
    titulo: "canais + conteúdo",
    frasePoetica: "onde estar, como estar e o que dizer, sem virar refém de algoritmo",
    voceSaiCom: ["mapa de canais", "linha editorial", "roteiro de conteúdo"],
    formato: "3 encontros online",
    preco: "R$ 497,00",
    href: "#",
  },
  {
    modulo: "módulo 03",
    titulo: "relações & construção de reputação",
    frasePoetica: "comunicar de gente pra gente e ser lembrada pelas pessoas certas (dentro e fora da internet)",
    voceSaiCom: ["estratégia de presença", "rede de trocas", "plano de relacionamento"],
    formato: "3 encontros online",
    preco: "R$ 497,00",
    href: "#",
  },
  {
    modulo: "módulo 04",
    titulo: "planejamento & produção",
    frasePoetica: "transformar intenção em ação, cabendo em agenda/numa rotina possível de sustentar",
    voceSaiCom: ["plano mensal", "rotina possível", "próximos passos"],
    formato: "3 encontros online",
    preco: "R$ 497,00",
    href: "#",
  },
];

const CONTENTFUL_SPACE_ID_KEY = "CONTENTFUL_SPACE_ID";
const CONTENTFUL_ACCESS_TOKEN_KEY = "CONTENTFUL_ACCESS_TOKEN";

const contentfulSpaceId = process.env[CONTENTFUL_SPACE_ID_KEY];
const contentfulAccessToken = process.env[CONTENTFUL_ACCESS_TOKEN_KEY];

const contentfulClient = contentfulSpaceId && contentfulAccessToken
  ? createClient({
    accessToken: contentfulAccessToken,
    space: contentfulSpaceId,
  })
  : null;

const programColors: ProgramColor[] = ["blue", "peach", "yellow"];

function pickProgramColor(index: number): ProgramColor {
  return programColors[index % programColors.length];
}

function formatMonthYearBadge(value?: string): string | undefined {
  const trimmedValue = value?.trim();
  if (!trimmedValue) return undefined;

  const dateOnlyMatch = trimmedValue.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const parsedDate = dateOnlyMatch
    ? new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]))
    : new Date(trimmedValue);

  if (Number.isNaN(parsedDate.getTime())) return trimmedValue;

  const dayMonth = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  }).format(parsedDate);

  const weekday = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
  }).format(parsedDate).toLowerCase();

  return `${dayMonth}, ${weekday}`;
}

function resolveModuleDateLabel(fields: { datasModulo?: string; datasmodulo?: string; atividadesData?: string }): string | undefined {
  const moduleTextDate = fields.datasModulo?.trim() || fields.datasmodulo?.trim();
  if (moduleTextDate) return moduleTextDate;

  return formatMonthYearBadge(fields.atividadesData);
}

function parseAgendaDate(value?: string): number | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const isoDateMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDateMatch) {
    const parsed = new Date(Number(isoDateMatch[1]), Number(isoDateMatch[2]) - 1, Number(isoDateMatch[3]));
    return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
  }

  const brDateMatch = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (brDateMatch) {
    const parsed = new Date(Number(brDateMatch[3]), Number(brDateMatch[2]) - 1, Number(brDateMatch[1]));
    return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
  }

  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
}

function resolveAgendaDateTime(fields: ContentfulAgendaActivityFields): number | null {
  const candidates = [
    fields.datasmodulo,
    fields.datasModulo,
    fields.atividadesData,
    fields.proximaTurma,
    fields.proximaturma,
  ];

  for (const candidate of candidates) {
    const timestamp = parseAgendaDate(candidate);
    if (timestamp !== null) return timestamp;
  }

  return null;
}

function resolveAgendaDateLabel(fields: ContentfulAgendaActivityFields): string | undefined {
  return (
    fields.datasmodulo?.trim()
    || fields.datasModulo?.trim()
    || fields.atividadesData?.trim()
    || fields.proximaTurma?.trim()
    || fields.proximaturma?.trim()
    || undefined
  );
}

function buildAgendaBadge(fields: ContentfulAgendaActivityFields): AgendaActivity["badge"] | undefined {
  const status = (
    fields.statusDaTurma
    || fields.restamXVagas
    || fields.restamXxVagas
    || fields.restamxxvagas
    || ""
  ).trim();

  if (!status) return undefined;

  const normalized = status
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (normalized.includes("esgot")) {
    return { text: "esgotado", tone: "quiet" };
  }

  if (normalized.includes("ultima") || normalized.includes("ultimas")) {
    return { text: "últimas vagas", tone: "solid" };
  }

  return undefined;
}

function buildAgendaDetails(fields: ContentfulAgendaActivityFields, fallback: string): string {
  const format = fields.formato?.trim();
  const price = normalizePriceValue(fields.preco?.trim()) || fields.preco?.trim();
  if (format && price) return `${format} · ${price}`;
  if (format) return format;
  if (price) return price;
  return fallback;
}

function buildAgendaCategoryLabel(fields: ContentfulAgendaActivityFields, fallback: string): string {
  return fields.badge?.trim() || fallback;
}

function buildAgendaHref(fields: ContentfulAgendaActivityFields, fallbackHref: string): string {
  const slug = fields.slug?.trim();
  if (slug) return `/${normalizeSlugValue(slug)}`;

  const explicitLink = (fields.linkInscricao || fields.linkDeInscricao)?.trim();
  if (explicitLink) return explicitLink;

  return fallbackHref;
}

function mapModuloAgendaItem(fields: ContentfulModuloFields): AgendaActivity | null {
  const title = fields.titulo?.trim();
  const timestamp = resolveAgendaDateTime(fields);
  if (!title) return null;

  const moduloLabel = fields.badge?.trim() || fields.modulo?.trim() || "módulo";

  return {
    badge: buildAgendaBadge(fields),
    category: "modulo",
    categoryLabel: buildAgendaCategoryLabel(fields, `${moduloLabel} · capacitação`),
    dateLabel: resolveAgendaDateLabel(fields),
    details: buildAgendaDetails(fields, "3 encontros online"),
    href: buildAgendaHref(fields, "/capacitacao"),
    startsAtIso: timestamp === null ? "" : new Date(timestamp).toISOString(),
    title,
  };
}

function mapStudyGroupAgendaItem(fields: ContentfulGrupoDeEstudosFields): AgendaActivity | null {
  const title = fields.titulo?.trim();
  const timestamp = resolveAgendaDateTime(fields);
  if (!title) return null;

  return {
    badge: buildAgendaBadge(fields),
    category: "grupo-de-estudos",
    categoryLabel: buildAgendaCategoryLabel(fields, "grupo de estudos"),
    dateLabel: resolveAgendaDateLabel(fields),
    details: buildAgendaDetails(fields, "online, ao vivo, aberto, gratuito"),
    href: buildAgendaHref(fields, "/grupo-de-estudos"),
    startsAtIso: timestamp === null ? "" : new Date(timestamp).toISOString(),
    title,
  };
}

function mapPageAgendaItem(
  fields: ContentfulAgendaActivityFields,
  category: AgendaActivity["category"],
): AgendaActivity | null {
  const title = fields.titulo?.trim();
  const timestamp = resolveAgendaDateTime(fields);
  if (!title) return null;

  const categoryLabel = category === "aula-online"
    ? "aula online"
    : "oficina presencial";

  const fallbackDetails = category === "aula-online"
    ? "aula online/ao vivo"
    : "presencial";

  const fallbackHref = category === "aula-online"
    ? "/aula-avulsa"
    : "/oficina-presencial";

  return {
    badge: buildAgendaBadge(fields),
    category,
    categoryLabel: buildAgendaCategoryLabel(fields, categoryLabel),
    dateLabel: resolveAgendaDateLabel(fields),
    details: buildAgendaDetails(fields, fallbackDetails),
    href: buildAgendaHref(fields, fallbackHref),
    startsAtIso: timestamp === null ? "" : new Date(timestamp).toISOString(),
    title,
  };
}

function uniqueAgendaItems(items: AgendaActivity[]): AgendaActivity[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = `${item.href}::${item.title}::${item.startsAtIso}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function getHomeAgendaActivities(limit = 4): Promise<AgendaActivity[]> {
  if (!contentfulClient) return [];

  const items: AgendaActivity[] = [];

  try {
    const modulesResponse = await contentfulClient.getEntries({
      content_type: "modulo",
      limit: 100,
      include: 1,
    });

    items.push(
      ...modulesResponse.items
        .map((item) => mapModuloAgendaItem(item.fields as unknown as ContentfulModuloFields))
        .filter((entry): entry is AgendaActivity => entry !== null),
    );
  } catch {
    // ignore
  }

  try {
    const groupsResponse = await contentfulClient.getEntries({
      content_type: "grupoDeEstudos",
      limit: 100,
      include: 1,
    });

    items.push(
      ...groupsResponse.items
        .map((item) => mapStudyGroupAgendaItem(item.fields as unknown as ContentfulGrupoDeEstudosFields))
        .filter((entry): entry is AgendaActivity => entry !== null),
    );
  } catch {
    // ignore
  }

  const agendaPageSources: Array<{ contentTypeId: string; category: AgendaActivity["category"] }> = [
    { contentTypeId: "aulaOnline", category: "aula-online" },
    { contentTypeId: "oficinaPresencial", category: "oficina-presencial" },
  ];

  for (const source of agendaPageSources) {
    try {
      const response = await contentfulClient.getEntries({
        content_type: source.contentTypeId,
        limit: 100,
        include: 1,
      });

      items.push(
        ...response.items
          .map((item) => mapPageAgendaItem(item.fields as unknown as ContentfulAgendaActivityFields, source.category))
          .filter((entry): entry is AgendaActivity => entry !== null),
      );
    } catch {
      // ignore missing content types while they are being created
    }
  }

  // Temporary compatibility: read legacy pages while dedicated content types are being created.
  try {
    const legacyResponse = await contentfulClient.getEntries({
      content_type: "paginaDeAtividade",
      limit: 200,
      include: 1,
    });

    for (const item of legacyResponse.items) {
      const fields = item.fields as unknown as ContentfulAgendaActivityFields;
      const normalizedSlug = normalizeSlugValue(fields.slug || "");
      const inferredCategory = normalizedSlug === "aula-avulsa"
        ? "aula-online"
        : normalizedSlug === "oficina-presencial"
          ? "oficina-presencial"
          : null;
      if (!inferredCategory) continue;

      const mapped = mapPageAgendaItem(fields, inferredCategory);
      if (mapped) items.push(mapped);
    }
  } catch {
    // ignore
  }

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const floorTime = now.getTime();

  return uniqueAgendaItems(items)
    .filter((item) => {
      const timestamp = new Date(item.startsAtIso).getTime();
      if (Number.isNaN(timestamp)) return true;
      return timestamp >= floorTime;
    })
    .sort((left, right) => {
      const leftTime = new Date(left.startsAtIso).getTime();
      const rightTime = new Date(right.startsAtIso).getTime();
      const leftValid = !Number.isNaN(leftTime);
      const rightValid = !Number.isNaN(rightTime);

      if (leftValid && rightValid) return leftTime - rightTime;
      if (leftValid) return -1;
      if (rightValid) return 1;
      return left.title.localeCompare(right.title, "pt-BR");
    })
    .slice(0, Math.max(1, limit));
}

export async function getPrograms(): Promise<Program[]> {
  if (!contentfulClient) return fallbackPrograms;

  for (const contentTypeId of activityContentTypeIds) {
    try {
      const response = await contentfulClient.getEntries({
        content_type: contentTypeId,
        limit: 100,
        include: 2,
      });

      const programsFromActivities = response.items.flatMap((item, index) => {
        const fields = item.fields as unknown as ContentfulPaginaDeAtividadeFields;
        const nome = fields.titulo?.trim();
        const slug = fields.slug?.trim();
        if (!nome || !slug) return [];

        const descriptionSource = fields.introducao?.trim() || fields.informacoesProgramacao?.trim();
        if (!descriptionSource) return [];

        const comNome = normalizePerson(fields.comQuem)?.nome;
        const formato = fields.formato?.trim();

        return [{
          color: pickProgramColor(index),
          description: descriptionSource,
          href: `/${normalizeSlugValue(slug)}`,
          name: nome,
          atividadesData: resolveModuleDateLabel(fields),
          comNome,
          formato,
          subtituloDoCard: fields.subtituloDoCard?.trim() || undefined,
        }];
      });

      if (programsFromActivities.length > 0) return programsFromActivities;
    } catch {
      continue;
    }
  }

  try {
    const response = await contentfulClient.getEntries({ content_type: "program" });
    const programs = response.items.flatMap((entry) => {
      const fields = entry.fields as unknown as ContentfulProgramFields;
      if (!fields.name || !fields.description || !fields.href) return [];

      return [{
        color: fields.color ?? "blue",
        description: fields.description,
        href: fields.href,
        name: fields.name,
        atividadesData: resolveModuleDateLabel(fields),
      }];
    });

    return programs.length > 0 ? programs : fallbackPrograms;
  } catch {
    return fallbackPrograms;
  }
}

function moduloSortKey(value?: string): number {
  if (!value) return Number.MAX_SAFE_INTEGER;
  const match = value.match(/(\d+)/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  return Number.parseInt(match[1], 10);
}

export async function getHomeModules(): Promise<HomeModuleCard[]> {
  if (!contentfulClient) return fallbackHomeModules;

  try {
    const response = await contentfulClient.getEntries({
      content_type: "modulo",
      limit: 10,
      include: 2,
      order: ["sys.createdAt"],
    });

    const modules = response.items
      .map((item) => item.fields as unknown as ContentfulModuloFields)
      .map((fields) => {
        const titulo = fields.titulo?.trim() || "";
        const frasePoetica = fields.introducao?.trim()
          || fields.frasePoetica?.trim()
          || fields.frasepoetica?.trim()
          || "";
        const voceSaiCom = normalizeList(fields.voceSaiCom ?? fields.vocesaicom);
        const formato = fields.formato?.trim() || "";
        const slug = fields.slug?.trim();

        const modulo = fields.badge?.trim() || fields.modulo?.trim() || "";
        const href = slug ? `/capacitacao/${normalizeSlugValue(slug)}` : "";

        return {
          modulo,
          titulo,
          frasePoetica,
          voceSaiCom,
          formato,
          preco: normalizePriceValue(fields.preco?.trim()),
          href,
        };
      })
      .sort((left, right) => moduloSortKey(left.modulo) - moduloSortKey(right.modulo))
      .slice(0, 4);

    return modules.length > 0 ? modules : fallbackHomeModules;
  } catch {
    return fallbackHomeModules;
  }
}

function toAssetUrl(asset?: ContentfulAsset): string | undefined {
  const url = asset?.fields?.file?.url;
  if (!url) return undefined;
  if (url.startsWith("//")) return `https:${url}`;
  return url;
}

function normalizePriceValue(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;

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

function normalizeList(value?: string | string[]): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);

  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeContentCards(
  entries?: Array<ContentfulEntry<ContentfulConteudoFields>>,
): ActivityContentCard[] {
  if (!entries) return [];

  return entries.flatMap((entry) => {
    const titulo = entry.fields?.titulo?.trim();
    const texto = entry.fields?.texto?.trim();
    if (!titulo || !texto) return [];
    return [{ titulo, texto }];
  });
}

function pickFirstFieldText(fields: ContentfulConteudoFields, keys: Array<keyof ContentfulConteudoFields>): string | undefined {
  for (const key of keys) {
    const value = fields[key];
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed) return trimmed;
    }
  }
  return undefined;
}

function normalizeEntregaCards(entries?: Array<ContentfulEntry<ContentfulConteudoFields>>): ActivityContentCard[] {
  if (!entries) return [];

  return entries.flatMap((entry) => {
    const fields = entry.fields ?? {};
    const titulo = pickFirstFieldText(fields, ["titulo", "nome", "label", "subtitulo"]);
    const texto = pickFirstFieldText(fields, ["texto", "descricao", "apoio", "subtitulo"]);
    if (!titulo || !texto) return [];
    return [{ titulo, texto }];
  });
}

function normalizeEncontros(entries?: Array<ContentfulEntry<ContentfulConteudoFields>>): ActivitySession[] {
  if (!entries) return [];

  return entries.flatMap((entry, index) => {
    const fields = entry.fields ?? {};
    const etapa = pickFirstFieldText(fields, ["etapa", "label", "nome"])
      || `encontro ${index + 1}`;
    const titulo = pickFirstFieldText(fields, ["titulo", "subtitulo", "nome"]);
    const texto = pickFirstFieldText(fields, ["texto", "descricao", "apoio"]);

    if (!titulo || !texto) return [];

    return [{ etapa, titulo, texto }];
  });
}

function normalizeFaqItems(value?: string | Array<ContentfulEntry<ContentfulConteudoFields>>): FaqItem[] {
  if (!value) return [];

  if (typeof value === "string") {
    const paragraphs = value
      .split(/\r?\n\r?\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

    const faqItems: FaqItem[] = [];
    for (let index = 0; index < paragraphs.length; index += 2) {
      const question = paragraphs[index];
      const answer = paragraphs[index + 1] || "[resposta curta]";
      if (question) faqItems.push({ question, answer });
    }

    return faqItems;
  }

  return value.flatMap((entry) => {
    const fields = entry.fields ?? {};
    const question = pickFirstFieldText(fields, ["pergunta", "titulo", "nome", "label", "subtitulo"]);
    const answer = pickFirstFieldText(fields, ["resposta", "texto", "descricao", "apoio", "subtitulo"]);
    if (!question || !answer) return [];

    return [{ question, answer }];
  });
}

function normalizePerson(entry?: ContentfulEntry<ContentfulPessoaFields> | ContentfulPessoaFields): ActivityPerson | undefined {
  const fields = entry && 'fields' in entry ? entry.fields : entry;
  if (!fields) return undefined;

  const nome = fields?.nome?.trim();
  if (!nome) return undefined;

  return {
    nome,
    fotoUrl: toAssetUrl(fields.foto),
    bio: fields.bio?.trim(),
    instagram: fields.instagram?.trim(),
    linkedin: (fields.linkedin || fields.linkedIn)?.trim(),
  };
}

function normalizeSlugValue(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function collectRichTextValue(node?: ContentfulRichTextNode): string {
  if (!node) return "";
  if (typeof node.value === "string") return node.value;

  return (node.content ?? []).map((child) => collectRichTextValue(child)).join("");
}

function normalizeLongText(value?: string | ContentfulRichTextNode): string {
  if (!value) return "";
  if (typeof value === "string") return value.trim();

  const paragraphs = (value.content ?? [])
    .map((node) => {
      const text = collectRichTextValue(node).trim();
      return text;
    })
    .filter(Boolean);

  return paragraphs.join("\n\n");
}

function splitTextParagraphs(value?: string): string[] {
  if (!value) return [];

  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function buildNewsDescription(content: string): string {
  const firstParagraph = splitTextParagraphs(content)[0] ?? content;
  const compact = firstParagraph.replace(/\s+/g, " ").trim();
  if (compact.length <= 180) return compact;
  return `${compact.slice(0, 177).trimEnd()}...`;
}

function mapNewsEntry(
  entry: ContentfulEntryWithSys<ContentfulNewsFields>,
  usedSlugs: Set<string>,
): NewsArticle | null {
  const title = entry.fields.tituloNews?.trim();
  const date = entry.fields.data?.trim();
  const content = normalizeLongText(entry.fields.textoNews);
  if (!title || !date || !content) return null;

  const baseSlug = normalizeSlugValue(title);
  if (!baseSlug) return null;

  const slug = usedSlugs.has(baseSlug)
    ? `${baseSlug}-${entry.sys.id.slice(-6).toLowerCase()}`
    : baseSlug;

  usedSlugs.add(slug);

  return {
    content,
    date,
    description: buildNewsDescription(content),
    imageUrl: toAssetUrl(entry.fields.imagemNews),
    slug,
    title,
  };
}

function sortNewsArticles(items: NewsArticle[]): NewsArticle[] {
  return [...items].sort((left, right) => {
    const leftTime = Number.isNaN(Date.parse(left.date)) ? 0 : Date.parse(left.date);
    const rightTime = Number.isNaN(Date.parse(right.date)) ? 0 : Date.parse(right.date);
    return rightTime - leftTime;
  });
}

function mapTestimonialEntry(entry: ContentfulEntry<ContentfulTestimonialFields>): Testimonial | null {
  const quote = normalizeLongText(entry.fields.textoDepoimento);
  const author = entry.fields.nomeDepoimento?.trim();
  if (!quote || !author) return null;

  return { author, quote };
}

function mapPartnerLogosEntry(entry: ContentfulEntry<ContentfulPartnerLogosFields>): PartnerLogo[] {
  const assets = entry.fields.logosClientes;
  if (!assets || assets.length === 0) return [];

  return assets.flatMap((asset, index) => {
    const url = toAssetUrl(asset);
    if (!url) return [];
    const title = asset.fields?.title?.trim();

    return [{
      title: title || `logo cliente ${index + 1}`,
      url,
    }];
  });
}

function mapFreePageEntry(fields: ContentfulPaginaLivreFields): FreePage | null {
  const slug = fields.slug?.trim();
  const titulo = fields.titulo?.trim();
  const conteudo = fields.conteudo;
  const conteudoTexto = normalizeLongText(fields.conteudo);

  if (!slug || !titulo || !conteudoTexto) return null;

  return {
    slug,
    titulo,
    imagemHeroUrl: toAssetUrl(fields.imagemHero),
    conteudo: conteudo ?? conteudoTexto,
    conteudoTexto,
    seoTitulo: fields.seoTitulo?.trim(),
    seoDescricao: fields.seoDescricao?.trim(),
  };
}

async function fetchNewsEntriesByContentType(contentTypeId: string): Promise<ContentfulEntryWithSys<ContentfulNewsFields>[]> {
  if (!contentfulClient) return [];

  try {
    const response = await contentfulClient.getEntries({
      content_type: contentTypeId,
      include: 2,
      limit: 100,
    });

    return response.items as Array<ContentfulEntryWithSys<ContentfulNewsFields>>;
  } catch {
    return [];
  }
}

async function fetchFallbackNewsEntries(): Promise<ContentfulEntryWithSys<ContentfulNewsFields>[]> {
  if (!contentfulClient) return [];
  try {
    const response = await contentfulClient.getEntries({
      include: 2,
      limit: 200,
    });

    return (response.items as Array<ContentfulEntryWithSys<ContentfulNewsFields>>).filter((item) => {
      const fields = item.fields;
      return Boolean(fields?.tituloNews && fields?.textoNews && fields?.data);
    });
  } catch {
    return [];
  }
}

export async function getNewsArticles(): Promise<NewsArticle[]> {
  if (!contentfulClient) return [];

  const usedSlugs = new Set<string>();

  for (const contentTypeId of newsContentTypeIds) {
    const entries = await fetchNewsEntriesByContentType(contentTypeId);
    if (entries.length === 0) continue;

    const items = entries
      .map((entry) => mapNewsEntry(entry, usedSlugs))
      .filter((entry): entry is NewsArticle => entry !== null);

    if (items.length > 0) return sortNewsArticles(items);
  }

  const fallbackEntries = await fetchFallbackNewsEntries();
  return sortNewsArticles(
    fallbackEntries
      .map((entry) => mapNewsEntry(entry, usedSlugs))
      .filter((entry): entry is NewsArticle => entry !== null),
  );
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
  const items = await getNewsArticles();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!contentfulClient) return [];

  for (const contentTypeId of testimonialContentTypeIds) {
    try {
      const response = await contentfulClient.getEntries({
        content_type: contentTypeId,
        include: 2,
        limit: 100,
      });

      const testimonials = response.items
        .map((item) => mapTestimonialEntry(item as ContentfulEntry<ContentfulTestimonialFields>))
        .filter((item): item is Testimonial => item !== null);

      if (testimonials.length > 0) return testimonials;
    } catch {
      continue;
    }
  }

  try {
    const response = await contentfulClient.getEntries({
      include: 2,
      limit: 200,
    });

    const testimonials = response.items
      .filter((item) => {
        const fields = item.fields as ContentfulTestimonialFields;
        return Boolean(fields?.textoDepoimento && fields?.nomeDepoimento);
      })
      .map((item) => mapTestimonialEntry(item as ContentfulEntry<ContentfulTestimonialFields>))
      .filter((item): item is Testimonial => item !== null);

    return testimonials;
  } catch {
    return [];
  }
}

export async function getPartnerLogos(): Promise<PartnerLogo[]> {
  if (!contentfulClient) return [];

  try {
    const response = await contentfulClient.getEntries({
      content_type: "logosClientes",
      include: 2,
      limit: 1,
    });

    const entry = response.items[0] as ContentfulEntry<ContentfulPartnerLogosFields> | undefined;
    if (entry) return mapPartnerLogosEntry(entry);
  } catch {
    // Falls back to broad scan for compatibility with legacy spaces/content models.
  }

  try {
    const response = await contentfulClient.getEntries({
      include: 2,
      limit: 200,
    });

    for (const item of response.items) {
      const logos = mapPartnerLogosEntry(item as ContentfulEntry<ContentfulPartnerLogosFields>);
      if (logos.length > 0) return logos;
    }

    return [];
  } catch {
    return [];
  }
}

export async function getActivityPageBySlug(slug: string): Promise<ActivityPage | null> {
  if (!contentfulClient) return null;

  const normalizedSlug = normalizeSlugValue(slug);

  for (const contentTypeId of activityContentTypeIds) {
    try {
      const response = await contentfulClient.getEntries({
        content_type: contentTypeId,
        limit: 100,
        include: 2,
      });

      const page = response.items
        .map((item) => mapActivityEntryToPage(item.fields as unknown as ContentfulPaginaDeAtividadeFields))
        .find((entry) => entry !== null && normalizeSlugValue(entry.slug) === normalizedSlug);

      if (page) return page;
    } catch {
      continue;
    }
  }

  return null;
}

export async function getFreePageBySlug(slug: string): Promise<FreePage | null> {
  if (!contentfulClient) return null;

  const normalizedSlug = normalizeSlugValue(slug);

  try {
    const response = await contentfulClient.getEntries({
      content_type: "paginaLivre",
      limit: 100,
      include: 2,
    });

    const page = response.items
      .map((item) => mapFreePageEntry(item.fields as unknown as ContentfulPaginaLivreFields))
      .find((entry) => entry !== null && normalizeSlugValue(entry.slug) === normalizedSlug);

    return page ?? null;
  } catch {
    return null;
  }
}

export async function getAllFreePages(): Promise<FreePage[]> {
  if (!contentfulClient) return [];

  try {
    const response = await contentfulClient.getEntries({
      content_type: "paginaLivre",
      limit: 100,
      include: 2,
    });

    return response.items
      .map((item) => mapFreePageEntry(item.fields as unknown as ContentfulPaginaLivreFields))
      .filter((entry): entry is FreePage => entry !== null);
  } catch {
    return [];
  }
}

export async function getAllActivityPages(): Promise<ActivityPage[]> {
  if (!contentfulClient) return [];

  const pages: ActivityPage[] = [];

  for (const contentTypeId of activityContentTypeIds) {
    try {
      const response = await contentfulClient.getEntries({
        content_type: contentTypeId,
        limit: 100,
        include: 2,
      });

      for (const item of response.items) {
        const page = mapActivityEntryToPage(item.fields as unknown as ContentfulPaginaDeAtividadeFields);
        if (page) pages.push(page);
      }
    } catch {
      continue;
    }
  }

  return pages;
}

export async function getFaqItems(): Promise<FaqItem[]> {
  if (!contentfulClient) return [];

  try {
    const response = await contentfulClient.getEntries({
      content_type: "faqItem",
      limit: 200,
      include: 1,
      order: ["sys.createdAt"],
    });

    return response.items.flatMap((item) => {
      const fields = item.fields as unknown as ContentfulFaqItemFields;
      const question = (fields.pergunta || fields.question)?.trim();
      const answer = (fields.resposta || fields.answer)?.trim();
      if (!question || !answer) return [];
      return [{ question, answer }];
    });
  } catch {
    return [];
  }
}

function mapStudyGroupEntryToPage(fields: ContentfulGrupoDeEstudosFields): StudyGroupPage | null {
  const nomeDaPagina = (fields.nomeDaPagina ?? fields.nomeDaPgina)?.trim();
  const slug = fields.slug?.trim();
  const titulo = fields.titulo?.trim();

  if (!nomeDaPagina || !slug || !titulo) return null;

  return {
    nomeDaPagina,
    slug,
    imagemHeroUrl: toAssetUrl(fields.imagemDoHero),
    modulo: fields.badge?.trim() || fields.modulo?.trim(),
    titulo,
    frasePoetica: fields.frasepoetica?.trim() || fields.frasePoetica?.trim(),
    preco: normalizePriceValue(fields.preco?.trim()),
    introducao: fields.introducao?.trim(),
    linkInscricao: fields.linkDeInscricao?.trim() || fields.linkInscricao?.trim(),
    datasModulo: fields.datasmodulo?.trim() || fields.datasModulo?.trim(),
    horario: fields.horarios?.trim() || fields.horario?.trim(),
    formato: fields.formato?.trim(),
    comQuem: normalizePerson(fields.comQuem),
    convidadoDoEncontro: normalizePerson(fields.convidadoDoEncontro),
    praQuem: normalizeList(fields.praQuem),
    praQuemAindaNao: normalizeList(fields.praQuemAindaNo ?? fields.praQuemAindaNao),
    proximaTurma: fields.proximaturma?.trim() || fields.proximaTurma?.trim(),
    faqItems: normalizeFaqItems(fields.perguntasFrequentes),
  };
}

export async function getStudyGroupPageBySlug(slug: string): Promise<StudyGroupPage | null> {
  if (!contentfulClient) return null;

  const normalizedSlug = normalizeSlugValue(slug);

  try {
    const response = await contentfulClient.getEntries({
      content_type: "grupoDeEstudos",
      include: 2,
      limit: 100,
    });

    const page = response.items
      .map((item) => mapStudyGroupEntryToPage(item.fields as unknown as ContentfulGrupoDeEstudosFields))
      .find((entry) => entry !== null && normalizeSlugValue(entry.slug) === normalizedSlug);

    return page ?? null;
  } catch {
    return null;
  }
}

function mapCapacitacaoEntryToPage(fields: ContentfulCapacitacaoFields): CapacitacaoPage | null {
  const nomeDaPagina = (fields.nomeDaPagina ?? fields.nomeDaPgina)?.trim();
  const slug = fields.slug?.trim();
  const titulo = fields.titulo?.trim();

  if (!nomeDaPagina || !slug || !titulo) return null;

  return {
    nomeDaPagina,
    slug,
    imagemHeroUrl: toAssetUrl(fields.imagemDoHero),
    modulo: fields.badge?.trim() || fields.modulo?.trim(),
    titulo,
    frasePoetica: fields.frasepoetica?.trim() || fields.frasePoetica?.trim(),
    preco: normalizePriceValue(fields.preco?.trim()),
    introducao: fields.introducao?.trim(),
    linkInscricao: fields.linkDeInscricao?.trim() || fields.linkInscricao?.trim(),
    datasModulo: fields.datasmodulo?.trim() || fields.datasModulo?.trim(),
    horario: fields.horarios?.trim() || fields.horario?.trim(),
    numeroDeAlunos: typeof fields.numeroDeAlunos === "number" ? fields.numeroDeAlunos : undefined,
    restamXVagas: fields.restamXVagas?.trim() || fields.restamXxVagas?.trim(),
    formato: fields.formato?.trim(),
    comQuem: normalizePerson(fields.comQuem),
    praQuem: normalizeList(fields.praQuem),
    praQuemAindaNao: normalizeList(fields.praQuemAindaNo ?? fields.praQuemAindaNao),
    encontros: normalizeEncontros(fields.encontros),
    proximaTurma: fields.proximaturma?.trim() || fields.proximaTurma?.trim(),
    faqItems: normalizeFaqItems(fields.perguntasFrequentes),
  };
}

export async function getCapacitacaoPageBySlug(slug: string): Promise<CapacitacaoPage | null> {
  if (!contentfulClient) return null;

  const normalizedSlug = normalizeSlugValue(slug);

  try {
    const response = await contentfulClient.getEntries({
      content_type: "capacitao",
      include: 2,
      limit: 100,
    });

    const page = response.items
      .map((item) => mapCapacitacaoEntryToPage(item.fields as unknown as ContentfulCapacitacaoFields))
      .find((entry) => entry !== null && normalizeSlugValue(entry.slug) === normalizedSlug);

    return page ?? null;
  } catch {
    return null;
  }
}

function mapActivityEntryToPage(fields: ContentfulPaginaDeAtividadeFields): ActivityPage | null {
  const nomeDaPagina = (fields.nomeDaPagina ?? fields.nomeDaPgina)?.trim();
  const slug = fields.slug?.trim();
  const titulo = fields.titulo?.trim();
  if (!nomeDaPagina || !slug || !titulo) return null;

  return {
    nomeDaPagina,
    slug,
    modulo: fields.badge?.trim() || fields.modulo?.trim(),
    formato: fields.formato?.trim(),
    titulo,
    preco: normalizePriceValue(fields.preco?.trim()),
    condicaoDeParcelamento: fields.condicaoDeParcelamento?.trim() || fields.condicaodeparcelamento?.trim(),
    proximaTurma:
      fields.proximaTurma?.trim()
      || fields.proximaturma?.trim()
      || fields.proximasTurmas?.trim()
      || fields.proximasturmas?.trim(),
    proximasTurmas:
      fields.proximasTurmas?.trim()
      || fields.proximasturmas?.trim()
      || fields.proximaTurma?.trim()
      || fields.proximaturma?.trim(),
    introducao: fields.introducao?.trim(),
    frasePoetica: fields.frasepoetica?.trim() || fields.frasePoetica?.trim(),
    imagemHeroUrl: toAssetUrl(fields.imagemHero ?? fields.imagemDoHero),
    linkInscricao: fields.linkInscricao?.trim() || fields.linkDeInscricao?.trim(),
    comQuem: normalizePerson(fields.comQuem),
    atividadesData: resolveModuleDateLabel(fields),
    horario: fields.horario?.trim() || fields.horarios?.trim(),
    restamXxVagas: fields.restamXxVagas?.trim() || fields.restamXVagas?.trim() || fields.restamxxvagas?.trim(),
    numeroDeAlunos: typeof fields.numeroDeAlunos === "number" ? fields.numeroDeAlunos : undefined,
    informacoesProgramacao: fields.informacoesProgramacao?.trim(),
    praQuem: normalizeList(fields.praQuem),
    praQuemAindaNao: normalizeList(
      fields.praQuemAindaNao
      ?? fields.praQuemAindaNo
      ?? fields.paraQuemAindaNao
      ?? fields.paraQuemAindaNo,
    ),
    entregas: normalizeEntregaCards(fields.entregas),
    encontros: normalizeEncontros(fields.encontros),
    linhaDoTempo: normalizeList(fields.linhaDoTempo),
    comoE: normalizeContentCards(fields.comoE),
    porQueEssaOficinaExiste: normalizeContentCards(fields.porQueEssaOficinaExiste),
    oQueVoceLeva: normalizeList(fields.oQueVoceLeva ?? fields.voceSaiCom ?? fields.vocesaicom),
    politicaCancelamento: fields.politicaCancelamento?.trim(),
    faqItems: normalizeFaqItems(fields.perguntasFrequentes ?? fields.perguntaFrequente),
    textoDuvidas: fields.textoDuvidas?.trim(),
    emailContato: fields.emailContato?.trim(),
    seoTitulo: fields.seoTitulo?.trim(),
    seoDescricao: fields.seoDescricao?.trim(),
  };
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!contentfulClient) return [];

  try {
    const response = await contentfulClient.getEntries({
      content_type: "pessoa",
      limit: 100,
      include: 1,
      order: ['sys.createdAt'],
    });

    const teamMembers = response.items.flatMap((item) => {
      const fields = item.fields as unknown as ContentfulPessoaFields;
      const nome = fields.nome?.trim();
      const role = fields.role?.trim();
      const bio = fields.bio?.trim();
      const imageUrl = toAssetUrl(fields.foto);

      if (!nome || !imageUrl) return [];

      const links: TeamLink[] = [];
      if (fields.instagram) links.push({ type: "instagram", url: fields.instagram.trim() });
      if (fields.linkedin || fields.linkedIn) links.push({ type: "linkedin", url: (fields.linkedin || fields.linkedIn)!.trim() });
      if (fields.site) links.push({ type: "site", url: fields.site.trim() });

      return [{
        name: nome,
        role: role || "",
        image: imageUrl,
        bio: bio || undefined,
        links,
      }];
    });

    return teamMembers;
  } catch {
    return [];
  }
}