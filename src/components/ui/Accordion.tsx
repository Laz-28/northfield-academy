import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="border-t border-[var(--brand-rule)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border-b border-[var(--brand-rule)]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group"
            >
              <span className="font-serif text-[1.25rem] sm:text-[1.5rem] leading-[1.25] text-[var(--brand-primary)] group-hover:text-[var(--brand-ink)] transition-colors">
                {item.question}
              </span>
              <span className="mt-1 shrink-0 text-[var(--brand-primary)] min-w-[24px] flex justify-end">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[15px] leading-[1.75] text-[var(--brand-ink-muted)] max-w-[68ch]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
