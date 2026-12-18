'use client'
import React from 'react'
import Image from 'next/image'
import { Webhook } from 'lucide-react'
import { useGlobalContext } from '@/context/GlobalContext'
import { skillsMockData } from '@/services/skillsMockData'

const SkillIcons = ({ icons, compact = false }: { icons: string[]; compact?: boolean }) => (
  <span className='inline-flex shrink-0 items-center gap-1.5' aria-hidden='true'>
    {icons.map(icon => (
      <span
        key={icon}
        className={`flex items-center justify-center rounded-lg border border-gray-200 bg-white ${compact ? 'size-7 p-1' : 'size-11 p-2'}`}
      >
        {icon === 'webhook' ? (
          <Webhook className='size-full text-indigo-600' />
        ) : (
          <Image
            src={`/skills/${icon}.svg`}
            alt=''
            width={compact ? 20 : 28}
            height={compact ? 20 : 28}
            className='size-full object-contain'
            unoptimized
          />
        )}
      </span>
    ))}
  </span>
)

const Skills: React.FC = () => {
  const { darkMode, language } = useGlobalContext()

  return (
    <section id='skills' className='w-full px-4 sm:px-6 md:px-12 lg:px-20 py-12 md:py-16'>
      <div className='max-w-6xl mx-auto space-y-8'>
        <div className='text-center space-y-2'>
          <h2
            className={`uppercase tracking-[6px] sm:tracking-[10px] text-2xl font-semibold ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            {skillsMockData.title[language]}
          </h2>
        </div>

        <div
          className={`overflow-x-auto pb-2 scrollbar-thin scrollbar-track-transparent ${
            darkMode ? 'scrollbar-thumb-zinc-600' : 'scrollbar-thumb-gray-300'
          } -mx-4 px-4 sm:mx-0 sm:px-0`}
        >
          <div className='flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
            {skillsMockData.core.map(skill => (
              <article
                key={skill.id}
                className={`w-[16rem] sm:w-auto shrink-0 rounded-lg border p-4 shadow-lg ${
                  darkMode
                    ? 'bg-black/40 border-gray-600'
                    : 'bg-white/90 border-gray-200'
                }`}
              >
                <SkillIcons icons={skill.icons} />
                <p className='mt-3 text-lg font-bold'>{skill.name[language]}</p>
                <p className='text-sm mt-2 opacity-80'>{skill.usage[language]}</p>
                {skill.certificateId && (
                  <a
                    href={`#certificate-${skill.certificateId}`}
                    className='mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4'
                  >
                    {language === 'es' ? 'Ver formación' : 'View education'}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className='space-y-4'>
          <h3 className='text-lg md:text-xl font-semibold text-center'>
            {skillsMockData.domainsTitle[language]}
          </h3>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {skillsMockData.domains.map(domain => (
              <article
                key={domain.id}
                className={`rounded-lg border p-4 ${
                  darkMode ? 'bg-black/30 border-gray-600' : 'bg-white/85 border-gray-200'
                }`}
              >
                <h4 className='font-semibold'>{domain.title[language]}</h4>
                <ul className='mt-3 space-y-3 text-sm'>
                  {domain.items.map(item => (
                    <li key={item.label.en} className={`flex flex-wrap items-center gap-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                      <SkillIcons icons={item.icons} compact />
                      <span>{item.label[language]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
