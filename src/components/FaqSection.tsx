import { useState } from 'react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    '01': true,
  });

  const toggleItem = (num: string) => {
    setOpenItems((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <section className="band band-mist" id="faq">
      <div className="container">
        <p className="section-eyebrow">05 / Questions</p>
        <h2 className="section-title">
          Everything dealers ask <em>before sending lot photos.</em>
        </h2>
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openItems[item.num]);
            return (
              <div
                key={item.num}
                className={`faq-item${isOpen ? ' open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.num)}
                >
                  <span className="faq-q-left">
                    <span className="faq-num">{item.num}</span>
                    <span>{item.question}</span>
                  </span>
                  <span className="faq-sign">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-a">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
