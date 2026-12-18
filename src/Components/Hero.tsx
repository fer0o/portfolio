'use client'
import Image from 'next/image'
import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useTypewriter } from 'react-simple-typewriter'
import Button, { getButtonClassName } from './botones/Button'
import { useGlobalContext } from '@/context/GlobalContext'
import { heroTextMockData } from '@/services/heroTextMockData'

const Hero: React.FC = () => {
  const { darkMode, language } = useGlobalContext()
  const heroRef = useRef<HTMLDivElement>(null)
  const { greeting, role, typewriterText, buttons } = heroTextMockData[language]
  const viewCvLabel = language === 'es' ? 'Ver CV' : 'View CV'
  const cvHref = language === 'es' ? '/cv/cv-es.pdf' : '/cv/cv-en.pdf'

  const [text] = useTypewriter({
    words: 
      typewriterText,
    loop: true,
    delaySpeed: 3000,
    typeSpeed: 80,
    deleteSpeed: 80
  })

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const media = gsap.matchMedia(hero)

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } })
        .from('[data-hero-photo]', { opacity: 0, scale: 0.96, duration: 0.85 }, 0)
        .from('[data-hero-greeting]', { opacity: 0, y: 20 }, 0.08)
        .from('[data-hero-role]', { opacity: 0, y: 16 }, 0.22)
        .from('[data-hero-action]', { opacity: 0, y: 12, stagger: 0.07 }, 0.4)
    })

    return () => media.revert()
  }, [])

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    if (!section) return
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleClickButton = (label: string) => {
    const normalizedLabel = label
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

    if (
      normalizedLabel.includes('experience') ||
      normalizedLabel.includes('experiencia')
    ) {
      window.dispatchEvent(
        new CustomEvent('experience:view-change', {
          detail: { view: 'work' }
        })
      )
      scrollToSection('experience')
      return
    }

    if (
      normalizedLabel.includes('projects') ||
      normalizedLabel.includes('proyectos')
    ) {
      window.dispatchEvent(
        new CustomEvent('experience:view-change', {
          detail: { view: 'projects' }
        })
      )
      scrollToSection('experience')
      return
    }

    if (normalizedLabel.includes('about') || normalizedLabel.includes('sobre')) {
      scrollToSection('about')
      return
    }

    if (
      normalizedLabel.includes('skills') ||
      normalizedLabel.includes('habilidades')
    ) {
      scrollToSection('skills')
    }
  }

  return (
    <div ref={heroRef} className='w-full grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-4 md:gap-2 p-2'>
      <div className='flex flex-col items-center justify-center space-y-4 h-full md:order-1 order-2 px-4 sm:px-6 md:px-4 lg:px-12 xl:px-16'>
        {/* saludo con el nombre */}
        <div data-hero-greeting>
          <h1
            className={`text-center text-lg sm:text-xl md:text-3xl font-bold transition-colors duration-500 text-wrap ${
              darkMode ? 'text-yellow-400' : 'text-blue-800'
            }`}
          >
            {greeting}
          </h1>
        </div>

        <div data-hero-role className='text-center space-y-2'>
          <p className='text-lg sm:text-xl md:text-2xl font-semibold'>{role}</p>
          <p className='min-h-6 text-sm sm:text-base opacity-80'>{text}</p>
        </div>

        {/* grid de los botones */}
        <div className='w-full max-w-[24rem] sm:max-w-[26rem] md:max-w-[34rem] lg:max-w-none grid md:grid-rows-1 grid-cols-2 max-[300px]:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3'>
          {buttons.map((label: string) => (
            <div key={label} data-hero-action>
              <Button
                label={label}
                fullWidth
                className='text-sm sm:text-base py-2.5 md:py-3'
                onClick={() => handleClickButton(label)}
              />
            </div>
          ))}
        </div>

        <div data-hero-action>
          <a
            href={cvHref}
            target='_blank'
            rel='noreferrer'
            className={getButtonClassName(darkMode, {
              className: 'text-sm sm:text-base py-2.5 md:py-3'
            })}
          >
            {viewCvLabel}
          </a>
        </div>
        <div data-hero-action>
          <a
            href='#education'
            className='inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'
          >
            {language === 'es' ? 'Formación y certificados' : 'Education & certificates'}
          </a>
        </div>
      </div>

      <div data-hero-photo className='flex items-center justify-center h-full md:order-2 order-1 md:px-4 lg:px-0'>
        <Image
          src='/Photo/Fer.jpg'
          alt='Foto de perfil'
          width={400}
          height={500}
          className='object-cover rounded-md w-52 h-60 max-[360px]:w-44 max-[360px]:h-52 sm:w-60 sm:h-72 md:w-full md:max-w-96 md:h-auto md:aspect-[4/5] shadow-lg'
          priority={false}
          loading='lazy'
        />
      </div>
    </div>
  )
}

export default Hero
