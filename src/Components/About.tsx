'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { GraduationCap } from 'lucide-react'
import { useGlobalContext } from '@/context/GlobalContext'
import { aboutTextMockData } from '@/services/aboutTextMockData'

const About: React.FC = () => {
  const { language, darkMode } = useGlobalContext()
  const { title, paragraphs, education } = aboutTextMockData[language]

  return (
    <motion.section
      id='about'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className='w-full flex flex-col text-center md:text-left px-4 sm:px-6 md:px-12 lg:px-20 items-center'
    >
      <h2
        className={`uppercase tracking-[6px] sm:tracking-[10px] text-2xl font-semibold mb-6 sm:mb-8 transition-colors duration-500 ${
          darkMode ? 'text-gray-400' : 'text-black'
        }`}
      >
        {title}
      </h2>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center w-full max-w-6xl'>
        {/* Imagen con animación */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className='flex justify-center items-center'
        >
          <Image
            src='/Photo/Fer.jpg'
            alt='Foto de perfil'
            width={400}
            height={500}
            className='rounded-full md:rounded-lg w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-96 lg:w-[400px] lg:h-[500px] object-cover shadow-lg'
            priority={false}
            loading='lazy'
          />
        </motion.div>

        {/* Texto */}
        <div className='space-y-3.5 md:space-y-5 max-w-md md:max-w-none mx-auto'>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={`text-xs sm:text-sm md:text-base transition-colors duration-500 ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}
            >
              {p}
            </p>
          ))}
          <div
            className={`flex gap-3 items-start rounded-lg border p-4 text-left ${
              darkMode ? 'border-gray-600 bg-black/30' : 'border-gray-200 bg-white/85'
            }`}
          >
            <GraduationCap aria-hidden='true' className='mt-1 size-6 shrink-0 text-blue-500' />
            <div className='min-w-0'>
              <h3 className='text-sm font-semibold opacity-75'>{education.title}</h3>
              <p className='mt-1 font-semibold'>{education.degree}</p>
              <p className='mt-1 text-sm opacity-80'>{education.institution}</p>
              <p className='mt-1 text-xs opacity-75'>{education.period}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About
