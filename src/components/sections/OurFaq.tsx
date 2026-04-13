import { useState } from "react"
import { FiPlus, FiMinus } from "react-icons/fi"
import { FAQ } from "../../data/faq"
import type { FaqItem } from "../../data/faq"
import HeaderSection from "../ui/HeaderSection"
import "./ourFaq.css"

const OurFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  const half = Math.ceil(FAQ.length / 2)
  const col1 = FAQ.slice(0, half)
  const col2 = FAQ.slice(half)

  const renderColumn = (items: FaqItem[], offset: number) => {
    return items.map((item, i) => {
      const index = offset + i
      const isOpen = openIndex === index

      return (
        <div
          key={item.id}
          className={`faq__item ${isOpen ? "faq__item--open" : ""}`}
        >
          <div className="faq__row" onClick={() => toggle(index)}>
            <div className="faq__content">
              <h3 className="faq__question">{item.question}</h3>
              {isOpen && <p className="faq__answer">{item.answer}</p>}
            </div>
            <span className="faq__icon">
              {isOpen ? <FiMinus /> : <FiPlus />}
            </span>
          </div>
        </div>
      )
    })
  }

  return (
    <section className="faq">
      <HeaderSection
        badge="Solutions For The Doubts"
        title="Frequently Asked Questions"
        description="Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education."
      />

      <div className="faq__grid">
        <div className="faq__column">{renderColumn(col1, 0)}</div>
        <div className="faq__column">{renderColumn(col2, half)}</div>
      </div>
    </section>
  )
}

export default OurFaq