import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { faqContactLabel, faqContactUrl, faqSectionLabel, getFaqPage } from '../data/faqs';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(true);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

const QUESTION_LINK_CLASSES = "font-['MaisonNeue'] text-[14px] leading-[1.45]";

export default function FaqSection({ pageKey }: { pageKey: string }) {
  const page = getFaqPage(pageKey);
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [selected, setSelected] = useState(0);
  // Sur mobile aucune réponse n'est ouverte au premier affichage (les réponses
  // restent dans le DOM, fermées via l'attribut hidden) ; sur desktop la
  // première question reste sélectionnée.
  const [mobileOpened, setMobileOpened] = useState<number | null>(null);

  if (!page) return null;

  const questionId = (index: number) => `faq-${page.key}-question-${index}`;
  const answerId = (index: number) => `faq-${page.key}-reponse-${index}`;

  const answerParagraphs = (item: { a: string[] }, tight: boolean) =>
    item.a.map((paragraph, paragraphIndex) => (
      <p
        key={paragraphIndex}
        className={`font-['MaisonNeue'] font-light text-[14px] text-[#2A2320] ${tight ? 'leading-[1.75]' : 'leading-[1.8]'} ${paragraphIndex < item.a.length - 1 ? 'mb-3' : ''}`}
      >
        {paragraph}
      </p>
    ));

  const renderAnswers = () =>
    page.qs.map((item, index) => (
      <div
        key={index}
        id={answerId(index)}
        role="region"
        aria-labelledby={questionId(index)}
        hidden={isDesktop ? index !== selected : mobileOpened !== index}
      >
        {answerParagraphs(item, !isDesktop)}
      </div>
    ));

  return (
    <section className="bg-[#F8F4F0] px-6 py-14 md:px-12 md:py-20">
      <div className="max-w-[1152px] mx-auto">
        <div>
          <p className="font-['MaisonNeue'] font-bold text-[10px] uppercase tracking-[2px] text-[#A0716B]">{faqSectionLabel}</p>
          <h2 className="mt-4 font-['FreeSerif'] font-black text-[28px] md:text-[36px] leading-[1.08] text-[var(--moka)]">{page.title}</h2>
          <div className="mt-4 w-16 h-[2px] bg-[#A0716B]" aria-hidden="true" />
        </div>

        <div
          className="mt-12 grid items-start gap-12"
          style={isDesktop ? { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)', columnGap: '48px' } : undefined}
        >
          <ol className="border-t border-[#E3D6CC]">
            {page.qs.map((item, index) => {
              const isSelected = index === selected;
              return (
                <li key={index} className="border-b border-[#E3D6CC]">
                  <h3>
                    <button
                      type="button"
                      id={questionId(index)}
                      aria-expanded={isDesktop ? isSelected : mobileOpened === index}
                      aria-controls={answerId(index)}
                      onClick={() => {
                        if (isDesktop) {
                          setSelected(index);
                        } else {
                          setMobileOpened((current) => (current === index ? null : index));
                        }
                      }}
                      className={`w-full text-left py-4 pr-3 cursor-pointer border-0 bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-[#A0716B] ${
                        isSelected
                          ? 'pl-3.5 text-[var(--moka)]'
                          : 'pl-0 text-[#4A3F3A] hover:text-[var(--moka)]'
                      }`}
                      style={isSelected && isDesktop ? { boxShadow: 'inset 2px 0 0 #A0716B' } : undefined}
                    >
                      <span className={`flex items-center ${isSelected && isDesktop ? 'font-normal' : 'font-light'}`}>
                        <span className={`${QUESTION_LINK_CLASSES} flex-1 pr-3`}>{item.q}</span>
                        {isDesktop && isSelected && <span className="text-[14px] text-[#A0716B]" aria-hidden="true">→</span>}
                        {!isDesktop && <ChevronDown size={16} strokeWidth={2.2} aria-hidden="true" className={`shrink-0 text-[#A0716B] transition-transform duration-200 ${mobileOpened === index ? 'rotate-180' : ''}`} />}
                      </span>
                    </button>
                  </h3>
                  {!isDesktop && (
                    <div
                      id={answerId(index)}
                      role="region"
                      aria-labelledby={questionId(index)}
                      hidden={!isDesktop || mobileOpened !== index}
                      className="bg-white p-5 mt-0 mb-4"
                    >
                      {answerParagraphs(item, true)}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {isDesktop && (
            <div
              className="bg-white flex flex-col gap-5 sticky top-8"
              style={{ padding: '48px 52px 44px', minHeight: 340 }}
            >
              <p className="font-['FreeSerif'] font-black text-[26px] leading-[1.2] text-[var(--moka)]">{page.qs[selected].q}</p>
              <div className="w-12 h-px bg-[#A0716B]" aria-hidden="true" />
              <div className="flex-1">{renderAnswers()}</div>
              <div className="border-t border-[#EAD9D5] pt-5 flex items-center justify-between gap-4">
                <span className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)]">Une autre question ?</span>
                <Link
                  to={faqContactUrl}
                  className="font-['MaisonNeue'] font-bold text-[10px] uppercase tracking-[2.5px] text-[var(--moka)] underline decoration-[#A0716B] underline-offset-[5px]"
                >
                  {faqContactLabel}
                </Link>
              </div>
            </div>
          )}
        </div>

        {!isDesktop && (
          <div className="mt-8 flex flex-col items-center gap-1 text-center">
            <span className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)] py-1.5">Une autre question ?</span>
            <Link
              to={faqContactUrl}
              className="font-['MaisonNeue'] font-bold text-[10px] uppercase tracking-[2.5px] text-[var(--moka)] underline decoration-[#A0716B] underline-offset-[5px] py-1.5"
            >
              {faqContactLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
