import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import { contact, faqs } from '../data/site.js'
import { whatsappLink } from '../lib/format.js'
import './Faq.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Questions
          </Reveal>
          <Reveal as="h2" id="faq-title" className="h2" delay={0.05}>
            Asked often, <em>answered honestly.</em>
          </Reveal>
        </div>

        <ul className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`} delay={i * 0.04} y={12}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {item.q}
                    <span className="faq__icon" aria-hidden="true">
                      <ChevronDown size={20} strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="faq__more">
          <p>Something else on your mind?</p>
          <a
            href={whatsappLink(contact.whatsapp, 'Hello ALBA, I have a question about a dental treatment.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn--soft"
          >
            <MessageCircle size={18} strokeWidth={1.75} />
            Chat with us on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  )
}
