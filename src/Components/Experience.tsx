'use client'
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { useGlobalContext } from '@/context/GlobalContext'
import { ExperienceItem, ExperienceView } from '@/models/experience'
import { experienceMockData } from '@/services/experienceMockData'
import Button, { getButtonClassName } from '@/Components/botones/Button'

const Experience: React.FC = () => {
  const { darkMode, language } = useGlobalContext()
  const [activeView, setActiveView] = useState<ExperienceView>('work')
  const [selectedItem, setSelectedItem] = useState<ExperienceItem | null>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const experienceRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogTriggerRef = useRef<HTMLButtonElement | null>(null)

  const closeModal = () => {
    setSelectedItem(null)
  }

  const filteredItems = useMemo(
    () => experienceMockData.filter(item => item.view === activeView),
    [activeView]
  )

  useLayoutEffect(() => {
    const section = experienceRef.current
    if (!section) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(section)

    media.add('(prefers-reduced-motion: no-preference)', context => {
      const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-experience-reveal]'))
      gsap.set(cards, { opacity: 0, y: 24 })

      const reveal = context.add('reveal', (elements: Element[]) => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.1,
          overwrite: 'auto',
          clearProps: 'opacity,transform'
        })
      })

      ScrollTrigger.batch(cards, {
        start: 'top 90%',
        once: true,
        onEnter: elements => reveal(elements),
        onEnterBack: elements => reveal(elements)
      })
    })

    return () => media.revert()
  }, [activeView, language])

  const title = language === 'es' ? 'Experiencia' : 'Experience'
  const workLabel = language === 'es' ? 'Experiencia laboral' : 'Work'
  const projectsLabel = language === 'es' ? 'Proyectos personales' : 'Personal projects'
  const contributionsLabel = language === 'es' ? 'Aportes por producto' : 'Contributions by product'
  const closeLabel = language === 'es' ? 'Cerrar' : 'Close'
  const repoLabel = language === 'es' ? 'Ver repositorio en GitHub' : 'View repository on GitHub'
  const siteLabel = language === 'es' ? 'Ver sitio público' : 'Visit website'
  const cardLabel = language === 'es' ? 'Ver detalles' : 'View details'
  const prevLabel = language === 'es' ? 'Anterior' : 'Previous'
  const nextLabel = language === 'es' ? 'Siguiente' : 'Next'
  const viewCvLabel = language === 'es' ? 'Ver CV' : 'View CV'
  const downloadCvLabel = language === 'es' ? 'Descargar CV' : 'Download CV'
  const cvHref = language === 'es' ? '/cv/cv-es.pdf' : '/cv/cv-en.pdf'
  const cvFileName =
    language === 'es'
      ? 'Fernando-Medellin-CV-ES.pdf'
      : 'Fernando-Medellin-CV-EN.pdf'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!selectedItem || !dialog) return

    const trigger = dialogTriggerRef.current
    dialog.showModal()
    dialog.scrollTop = 0
    closeButtonRef.current?.focus({ preventScroll: true })
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = originalOverflow
      trigger?.focus({ preventScroll: true })
    }
  }, [selectedItem])

  useEffect(() => {
    const handleViewChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ view?: ExperienceView }>
      const nextView = customEvent.detail?.view

      if (nextView === 'work' || nextView === 'projects') {
        setActiveView(nextView)
      }
    }

    window.addEventListener('experience:view-change', handleViewChange)
    return () => {
      window.removeEventListener('experience:view-change', handleViewChange)
    }
  }, [])

  const updateScrollState = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const maxScrollLeft = container.scrollWidth - container.clientWidth
    setCanScrollPrev(container.scrollLeft > 4)
    setCanScrollNext(container.scrollLeft < maxScrollLeft - 4)
  }, [])

  const getScrollStep = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return 320

    const firstSlide = container.querySelector(
      '[data-experience-slide]'
    ) as HTMLElement | null

    if (!firstSlide) return 320

    return firstSlide.getBoundingClientRect().width + 20
  }, [])

  const handlePrev = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return

    container.scrollBy({ left: -getScrollStep(), behavior: 'smooth' })
  }, [getScrollStep])

  const handleNext = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return

    container.scrollBy({ left: getScrollStep(), behavior: 'smooth' })
  }, [getScrollStep])

  useEffect(() => {
    updateScrollState()
    const handleResize = () => updateScrollState()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [updateScrollState, activeView])

  const renderCard = (item: ExperienceItem) => (
    <div key={item.id} data-experience-reveal className='h-full min-w-0'>
      <button
        type='button'
        aria-haspopup='dialog'
        onClick={event => {
          dialogTriggerRef.current = event.currentTarget
          setSelectedItem(item)
        }}
        className={`relative hover:z-10 min-h-64 h-full w-full text-left rounded-lg border p-4 sm:p-5 shadow-lg transition hover:-translate-y-1 flex flex-col ${
          darkMode
            ? 'bg-black/40 border-gray-600'
            : 'bg-white/90 border-gray-200'
        }`}
      >
        {item.imageUrl && (
          <div className='mb-4 flex justify-center'>
            <div
              className={`h-14 w-14 rounded-xl border overflow-hidden flex items-center justify-center ${
                darkMode ? 'border-gray-600 bg-white/90' : 'border-gray-300 bg-white'
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title[language]}
                width={56}
                height={56}
                className='h-full w-full object-contain p-2'
              />
            </div>
          </div>
        )}
        {item.period && <p className='text-sm text-gray-400'>{item.period[language]}</p>}
        <h3 className='text-lg font-bold mt-1'>{item.title[language]}</h3>
        <p className='text-sm mt-1 text-blue-500 font-semibold'>
          {item.subtitle[language]}
        </p>
        <p
          className={`text-sm mt-3 ${
            darkMode ? 'text-gray-200' : 'text-gray-700'
          }`}
        >
          {item.summary[language]}
        </p>
        <div className='mt-auto pt-4'>
          <div className='flex flex-wrap gap-2 max-h-20 overflow-y-auto no-scrollbar pr-1'>
            {item.stack.map(tech => (
              <span
                key={tech}
                className={`text-xs px-2 py-1 rounded-full border ${
                  darkMode
                    ? 'border-gray-500 text-gray-200'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
          <span className='mt-4 inline-block text-sm font-semibold underline underline-offset-4'>
            {cardLabel}
          </span>
        </div>
      </button>
    </div>
  )

  return (
    <section
      ref={experienceRef}
      id='experience'
      className='w-full px-4 sm:px-6 md:px-12 lg:px-20 py-12 md:py-16'
    >
      <div className='max-w-6xl mx-auto space-y-8'>
        <div className='text-center space-y-2'>
          <h2
            className={`uppercase tracking-[6px] sm:tracking-[10px] text-2xl font-semibold ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            {title}
          </h2>
        </div>

        <div className='mx-auto grid max-w-sm grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center md:flex-nowrap'>
          <Button
            onClick={() => setActiveView('work')}
            active={activeView === 'work'}
            label={workLabel}
          />
          <Button
            onClick={() => setActiveView('projects')}
            active={activeView === 'projects'}
            label={projectsLabel}
          />
          <a
            href={cvHref}
            target='_blank'
            rel='noreferrer'
            className={getButtonClassName(darkMode, { size: 'sm' })}
          >
            {viewCvLabel}
          </a>
          <a
            href={cvHref}
            download={cvFileName}
            className={getButtonClassName(darkMode, { size: 'sm' })}
          >
            {downloadCvLabel}
          </a>
        </div>

        {activeView === 'work' || filteredItems.length <= 2 ? (
          <div className={`mx-auto grid gap-5 ${filteredItems.length > 1 ? 'max-w-5xl grid-cols-1 sm:grid-cols-2' : 'max-w-xl grid-cols-1'}`}>
            {filteredItems.map(renderCard)}
          </div>
        ) : filteredItems.length > 1 && (
          <>
            <div className='flex justify-center gap-2'>
              <Button
                onClick={handlePrev}
                label={prevLabel}
                size='sm'
                disabled={!canScrollPrev}
                className='disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0'
              />
              <Button
                onClick={handleNext}
                label={nextLabel}
                size='sm'
                disabled={!canScrollNext}
                className='disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0'
              />
            </div>

            <div
              ref={scrollContainerRef}
              onScroll={updateScrollState}
              className={`overflow-x-auto pb-2 scrollbar-thin scrollbar-track-transparent ${
                darkMode
                  ? 'scrollbar-thumb-zinc-600'
                  : 'scrollbar-thumb-gray-300'
              } overflow-y-visible snap-x snap-mandatory pt-2 -mx-4 px-4 sm:mx-0 sm:px-0`}
            >
              <div className='flex gap-5 pr-6'>
                {filteredItems.map(item => (
                  <div
                    key={item.id}
                    data-experience-slide
                    className='w-[16rem] min-[380px]:w-[18rem] sm:w-[320px] md:w-[340px] shrink-0 snap-start py-1'
                  >
                    {renderCard(item)}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby='experience-dialog-title'
        className={`fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border p-4 sm:p-6 backdrop:bg-black/70 ${
          darkMode ? 'bg-zinc-900 border-zinc-700 text-white' : 'bg-white border-gray-200 text-black'
        }`}
        onCancel={event => {
          event.preventDefault()
          closeModal()
        }}
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
            closeModal()
          }
        }}
      >
        {selectedItem && (
          <>
            <div className='flex items-start justify-between gap-3'>
              <div>
                {selectedItem.period && (
                  <p className={darkMode ? 'text-sm text-gray-400' : 'text-sm text-gray-600'}>
                    {selectedItem.period[language]}
                  </p>
                )}
                <h3 id='experience-dialog-title' className='text-2xl font-bold mt-1'>
                  {selectedItem.title[language]}
                </h3>
                <p className={`text-sm mt-1 font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
                  {selectedItem.subtitle[language]}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type='button'
                onClick={closeModal}
                className='min-h-11 shrink-0 rounded-md px-2 text-sm underline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                {closeLabel}
              </button>
            </div>

            {selectedItem.imageUrl && (
              <div className='mt-4 flex justify-center'>
                <div
                  className={`h-20 w-20 rounded-xl border overflow-hidden flex items-center justify-center ${
                    darkMode ? 'border-gray-600 bg-white/90' : 'border-gray-300 bg-white'
                  }`}
                >
                  <Image
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title[language]}
                    width={80}
                    height={80}
                    className='h-full w-full object-contain p-2'
                  />
                </div>
              </div>
            )}

            <p className={`mt-4 whitespace-pre-line ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {selectedItem.details[language]}
            </p>

            {!!selectedItem.contributions?.length && (
              <section className='mt-8' aria-labelledby='experience-contributions'>
                <h4 id='experience-contributions' className='text-lg font-semibold'>
                  {contributionsLabel}
                </h4>
                <div className={`mt-3 divide-y border-y ${darkMode ? 'divide-gray-700 border-gray-700' : 'divide-gray-200 border-gray-200'}`}>
                  {selectedItem.contributions.map(contribution => (
                    <details key={contribution.id} className='group'>
                      <summary className='flex cursor-pointer list-none items-start justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden'>
                        <span className='min-w-0'>
                          <span className='block font-semibold'>{contribution.title[language]}</span>
                          <span className='block text-sm opacity-75'>{contribution.subtitle[language]}</span>
                          <span className='mt-2 block text-sm'>{contribution.summary[language]}</span>
                        </span>
                        <ChevronDown
                          aria-hidden='true'
                          className='mt-1 h-4 w-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform'
                        />
                      </summary>
                      <div className='space-y-3 pb-4 text-sm'>
                        {contribution.period && <p className='opacity-75'>{contribution.period[language]}</p>}
                        <p className='whitespace-pre-line'>{contribution.details[language]}</p>
                        <ul className='flex flex-wrap gap-2'>
                          {contribution.stack.map(technology => (
                            <li key={technology} className='rounded-full border px-2 py-1 text-xs'>
                              {technology}
                            </li>
                          ))}
                        </ul>
                        {contribution.siteUrl && (
                          <a
                            href={contribution.siteUrl}
                            target='_blank'
                            rel='noreferrer'
                            className={getButtonClassName(darkMode, { size: 'sm' })}
                          >
                            {siteLabel}
                          </a>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className='mt-6 space-y-3'>
              {selectedItem.siteUrl && (
                <a
                  href={selectedItem.siteUrl}
                  target='_blank'
                  rel='noreferrer'
                  className={getButtonClassName(darkMode, { size: 'sm' })}
                >
                  {siteLabel}
                </a>
              )}

              {selectedItem.repoUrl && (
                <div className='pt-2 border-t border-gray-500/30'>
                  <a
                    href={selectedItem.repoUrl}
                    target='_blank'
                    rel='noreferrer'
                    className={getButtonClassName(darkMode, { size: 'sm' })}
                  >
                    {repoLabel}
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Experience
