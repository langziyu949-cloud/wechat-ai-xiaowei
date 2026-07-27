import { Plus } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '../data'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const isOpen = index === openIndex
        return (
          <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <Plus size={20} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              className="faq-answer"
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
