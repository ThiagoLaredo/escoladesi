export type FaqSectionItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  contactEmail: string;
  source?: string;
  items?: FaqSectionItem[];
  id?: string;
  title?: string;
};

function splitParagraphs(value?: string): string[] {
  if (!value) return [];
  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export default function FaqSection({ contactEmail, source, items, id = "duvidas", title = "tem dúvidas?" }: FaqSectionProps) {
  const paragraphs = splitParagraphs(source);
  const faqItems: FaqSectionItem[] = [];

  for (const item of items ?? []) {
    const question = item.question?.trim();
    const answer = item.answer?.trim();
    if (question && answer) faqItems.push({ question, answer });
  }

  if (faqItems.length === 0) {
    for (let index = 0; index < paragraphs.length; index += 2) {
      const question = paragraphs[index];
      const answer = paragraphs[index + 1] || "[resposta curta]";
      if (question) faqItems.push({ question, answer });
    }
  }

  if (faqItems.length === 0) {
    faqItems.push({ question: "[pergunta frequente]", answer: "[resposta curta, em até três linhas]" });
  }

  return (
    <section className="bg-white section" id={id}>
      <div className="wrap">
        <div className="head">
          <p className="label"><span aria-hidden="true" className="us">_</span>{title}</p>
          <h2 className="sr-only">perguntas frequentes</h2>
        </div>
        <div className="stack">
          <div className="faq">
            {faqItems.map((item, index) => (
              <details key={`faq_${index}`} open={index === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <p className="faq-contact">
          <span aria-hidden="true" className="us">_</span>
          escreve pra <a className="link" href={`mailto:${contactEmail}`}>{contactEmail}</a> e seguimos :)
        </p>
      </div>
    </section>
  );
}