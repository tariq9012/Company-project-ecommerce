import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { legalPages } from '../data/legalData'

/** Shared layout for Terms, Privacy Policy, FAQs and Return Policy ("Table of contents" + content card). */
export default function LegalPage({ page }) {
  const { title, updated, toc, paragraphs } = legalPages[page]
  const [active, setActive] = useState(null)

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-[1240px] px-4 pb-12 pt-6 lg:px-6 lg:pb-7 lg:pt-10">
        <h1 className="text-[32px] font-bold leading-none text-black lg:text-[40px]">{title}</h1>

        <h2 className="mt-8 text-[22px] font-semibold uppercase leading-none text-black lg:mt-[55px] lg:text-[28px]">
          Table of Contents
        </h2>

        <div className="mt-5 flex flex-col gap-6 lg:mt-[26px] lg:grid lg:grid-cols-[390px_1fr] lg:items-start lg:gap-0">
          <nav aria-label="Table of contents" className="border-l-[3px] border-[#8E8E93] pl-5 lg:pl-8">
            <ul>
              {toc.map((item, i) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={active === i ? 'true' : undefined}
                    className={`cursor-pointer whitespace-pre-line text-left text-[15px] font-medium leading-[40px] tracking-[0.03em] transition hover:text-black lg:text-[18px] lg:leading-[56px] ${
                      active === i ? 'text-black' : 'text-[#45475B]'
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <section className="rounded-[20px] bg-[#F4F3FD] px-5 pb-6 pt-5 lg:rounded-[30px] lg:px-[43px] lg:pb-[30px] lg:pt-[22px]">
            <p className="text-[15px] font-semibold leading-[28px] text-black lg:text-[18px] lg:leading-[35px]">
              Last updated on: {updated}
            </p>
            <div className="mt-5 space-y-5 text-[14px] leading-[26px] tracking-[0.01em] text-[#45475B] lg:mt-[35px] lg:space-y-[35px] lg:text-[18px] lg:leading-[35px]">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
