'use client'
import React, { FormEvent, useMemo, useState } from 'react'
import { useGlobalContext } from '@/context/GlobalContext'
import Button from '@/Components/botones/Button'
import { contactFieldLimits, type ContactFormData } from '@/models/contact'

type SubmissionStatus = 'idle' | 'success' | 'invalid' | 'rateLimited' | 'error'

const initialForm: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: ''
}

const Contact: React.FC = () => {
  const { darkMode, language } = useGlobalContext()
  const [formData, setFormData] = useState<ContactFormData>(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>('idle')

  const copy = useMemo(
    () => ({
      title: language === 'es' ? 'Contacto' : 'Contact',
      subtitle:
        language === 'es'
          ? 'Enviame un mensaje y te respondo por correo.'
          : 'Send me a message and I will reply by email.',
      name: language === 'es' ? 'Nombre' : 'Name',
      email: 'Email',
      subject: language === 'es' ? 'Asunto' : 'Subject',
      message: language === 'es' ? 'Mensaje' : 'Message',
      submit: language === 'es' ? 'Enviar mensaje' : 'Send message',
      sending: language === 'es' ? 'Enviando...' : 'Sending...',
      success:
        language === 'es'
          ? 'Mensaje enviado. Gracias por contactarme.'
          : 'Message sent. Thanks for reaching out.',
      invalid:
        language === 'es'
          ? 'Revisa los campos y vuelve a intentarlo.'
          : 'Check the form fields and try again.',
      rateLimited:
        language === 'es'
          ? 'Se alcanzó el límite de envíos. Intenta de nuevo en unos minutos.'
          : 'The sending limit has been reached. Try again in a few minutes.',
      error:
        language === 'es'
          ? 'No se pudo enviar el mensaje. Intenta de nuevo.'
          : 'Message could not be sent. Please try again.'
    }),
    [language]
  )

  const handleChange =
    (field: keyof ContactFormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData(prev => ({ ...prev, [field]: event.target.value }))
      setStatus('idle')
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        if (response.status === 429) setStatus('rateLimited')
        else if ([400, 413, 415].includes(response.status)) setStatus('invalid')
        else setStatus('error')
        return
      }

      const result = await response.json()
      if (result?.ok !== true) {
        setStatus('error')
        return
      }
      setFormData(initialForm)
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='w-full max-w-3xl mx-auto space-y-6'>
      <div className='text-center space-y-2'>
        <h3 className='text-2xl md:text-3xl font-semibold'>{copy.title}</h3>
        <p className={darkMode ? 'text-gray-200' : 'text-gray-700'}>{copy.subtitle}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`rounded-xl border p-4 sm:p-6 space-y-4 ${
          darkMode ? 'bg-black/35 border-gray-600' : 'bg-white/90 border-gray-200'
        }`}
      >
        <input
          type='text'
          name='company'
          maxLength={contactFieldLimits.company}
          value={formData.company}
          onChange={handleChange('company')}
          className='hidden'
          tabIndex={-1}
          autoComplete='off'
          aria-hidden='true'
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
          <label className='space-y-1.5'>
            <span className='text-sm font-semibold'>{copy.name}</span>
            <input
              type='text'
              required
              maxLength={contactFieldLimits.name}
              value={formData.name}
              onChange={handleChange('name')}
              className={`w-full rounded-md border px-3 py-2 text-sm ${
                darkMode
                  ? 'bg-black/40 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-black'
              }`}
            />
          </label>

          <label className='space-y-1.5'>
            <span className='text-sm font-semibold'>{copy.email}</span>
            <input
              type='email'
              required
              maxLength={contactFieldLimits.email}
              value={formData.email}
              onChange={handleChange('email')}
              className={`w-full rounded-md border px-3 py-2 text-sm ${
                darkMode
                  ? 'bg-black/40 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-black'
              }`}
            />
          </label>
        </div>

        <label className='space-y-1.5 block'>
          <span className='text-sm font-semibold'>{copy.subject}</span>
          <input
            type='text'
            required
            maxLength={contactFieldLimits.subject}
            value={formData.subject}
            onChange={handleChange('subject')}
            className={`w-full rounded-md border px-3 py-2 text-sm ${
              darkMode
                ? 'bg-black/40 border-gray-600 text-white'
                : 'bg-white border-gray-300 text-black'
            }`}
          />
        </label>

        <label className='space-y-1.5 block'>
          <span className='text-sm font-semibold'>{copy.message}</span>
          <textarea
            required
            maxLength={contactFieldLimits.message}
            rows={5}
            value={formData.message}
            onChange={handleChange('message')}
            className={`w-full rounded-md border px-3 py-2 text-sm resize-none ${
              darkMode
                ? 'bg-black/40 border-gray-600 text-white'
                : 'bg-white border-gray-300 text-black'
            }`}
          />
        </label>

        <div className='pt-1'>
          <Button type='submit' disabled={isSubmitting} className='w-full sm:w-auto'>
            {isSubmitting ? copy.sending : copy.submit}
          </Button>
          <p
            role='status'
            className={`mt-3 text-sm font-semibold empty:mt-0 ${
              status === 'success' ? 'text-emerald-500' : 'text-red-500'
            }`}
          >
            {status === 'idle' ? '' : copy[status]}
          </p>
        </div>
      </form>
    </div>
  )
}

export default Contact
