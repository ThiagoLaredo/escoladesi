import { getActivityPageBySlug, getFaqItems, type FaqItem } from "./contentful";

type GetFaqSectionDataOptions = {
  slug: string;
  fallbackEmail?: string;
  fallbackItems?: FaqItem[];
};

type GetSharedFaqSectionDataOptions = {
  fallbackEmail?: string;
  fallbackItems?: FaqItem[];
};

export type FaqSectionData = {
  contactEmail: string;
  items: FaqItem[];
  source?: string;
};

const defaultFaqItems: FaqItem[] = [
  { question: "[pergunta frequente 1]", answer: "[resposta curta, em até três linhas]" },
  { question: "[pergunta frequente 2]", answer: "[resposta curta]" },
  { question: "[pergunta frequente 3]", answer: "[resposta curta]" },
];

export const SHARED_STATIC_FAQ_SLUG = "faq-geral";

function splitParagraphs(value?: string): string[] {
  if (!value) return [];

  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function buildFaqItems(items?: FaqItem[], source?: string): FaqItem[] {
  const normalizedItems: FaqItem[] = [];

  for (const item of items ?? []) {
    const question = item.question?.trim();
    const answer = item.answer?.trim();
    if (question && answer) normalizedItems.push({ question, answer });
  }

  if (normalizedItems.length > 0) return normalizedItems;

  const paragraphs = splitParagraphs(source);
  for (let index = 0; index < paragraphs.length; index += 2) {
    const question = paragraphs[index];
    const answer = paragraphs[index + 1] || "[resposta curta]";
    if (question) normalizedItems.push({ question, answer });
  }

  return normalizedItems;
}

export async function getFaqSectionData({
  slug,
  fallbackEmail = "ola@escoladesi.com.br",
  fallbackItems,
}: GetFaqSectionDataOptions): Promise<FaqSectionData> {
  const activityPage = await getActivityPageBySlug(slug);

  const contactEmail = activityPage?.emailContato?.trim() || fallbackEmail;
  const items = activityPage?.faqItems?.length
    ? activityPage.faqItems
    : (fallbackItems ?? defaultFaqItems);
  const faqItems = buildFaqItems(items, activityPage?.textoDuvidas);

  return {
    contactEmail,
    items: faqItems.length > 0 ? faqItems : [defaultFaqItems[0]],
    source: activityPage?.textoDuvidas,
  };
}

export async function getSharedFaqSectionData(options: GetSharedFaqSectionDataOptions = {}): Promise<FaqSectionData> {
  const contentfulFaqItems = await getFaqItems();

  return getFaqSectionData({
    slug: SHARED_STATIC_FAQ_SLUG,
    fallbackEmail: options.fallbackEmail,
    fallbackItems: contentfulFaqItems.length > 0 ? contentfulFaqItems : options.fallbackItems,
  });
}
