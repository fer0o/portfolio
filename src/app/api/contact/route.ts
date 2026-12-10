import { isIP } from 'node:net'
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { contactFieldLimits } from '@/models/contact'

export const runtime = 'nodejs'

const maxBodyBytes = 24 * 1024
const emailPattern = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i
const rateWindowMs = 10 * 60 * 1000
const maxAttemptsPerIp = 5
const maxAttemptsPerInstance = 30
const attemptsByIp = new Map<string, number>()
let windowEndsAt = 0
let attempts = 0

function consumeSendAttempt(request: Request) {
  const now = Date.now()
  if (now >= windowEndsAt) {
    windowEndsAt = now + rateWindowMs
    attempts = 0
    attemptsByIp.clear()
  }

  // Only use a client address supplied by a trusted hosting platform.
  const forwardedIp = process.env.VERCEL === '1'
    ? request.headers.get('x-vercel-forwarded-for')
    : null
  const ip = forwardedIp && isIP(forwardedIp) ? forwardedIp : null
  const ipAttempts = ip ? attemptsByIp.get(ip) ?? 0 : 0

  if (attempts >= maxAttemptsPerInstance || ipAttempts >= maxAttemptsPerIp) {
    return Math.ceil((windowEndsAt - now) / 1000)
  }

  // Reserve the attempt before sending so concurrent requests share the limit.
  attempts += 1
  if (ip) attemptsByIp.set(ip, ipAttempts + 1)
  return 0
}

async function readContactBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return { status: 400 } as const

  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let json = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      bytes += value.byteLength
      if (bytes > maxBodyBytes) {
        await reader.cancel().catch(() => {})
        return { status: 413 } as const
      }

      json += decoder.decode(value, { stream: true })
    }

    const body: unknown = JSON.parse(json + decoder.decode())
    return { body }
  } catch {
    return { status: 400 } as const
  } finally {
    reader.releaseLock()
  }
}

function readField(value: unknown, maxLength: number) {
  return typeof value === 'string' && value.length <= maxLength ? value.trim() : ''
}

function mailError() {
  return NextResponse.json({ error: 'Message could not be sent.' }, { status: 500 })
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') {
    return NextResponse.json({ error: 'Expected JSON.' }, { status: 415 })
  }

  const parsed = await readContactBody(request)
  if (parsed.status === 413) {
    return NextResponse.json({ error: 'Request body is too large.' }, { status: 413 })
  }

  const body = parsed.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid contact data.' }, { status: 400 })
  }

  const fields = body as Record<string, unknown>
  const company = Object.hasOwn(fields, 'company') ? fields.company : ''
  if (typeof company !== 'string' || company.length > contactFieldLimits.company) {
    return NextResponse.json({ error: 'Invalid contact data.' }, { status: 400 })
  }
  // Silently discard submissions that fill the honeypot.
  if (company.trim()) return NextResponse.json({ ok: true })

  const name = readField(fields.name, contactFieldLimits.name)
  const email = readField(fields.email, contactFieldLimits.email)
  const subject = readField(fields.subject, contactFieldLimits.subject)
  const message = readField(fields.message, contactFieldLimits.message)

  if (!name || !emailPattern.test(email) || !subject || /[\r\n]/.test(subject) || !message) {
    return NextResponse.json({ error: 'Invalid contact data.' }, { status: 400 })
  }

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT)
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? smtpUser

  if (!smtpHost || !smtpUser || !smtpPass || !toEmail || !fromEmail ||
      !Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    console.error('[contact] Missing or invalid SMTP configuration.')
    return mailError()
  }

  const retryAfter = consumeSendAttempt(request)
  if (retryAfter) {
    return NextResponse.json({ error: 'Too many messages.' }, {
      status: 429,
      headers: { 'Retry-After': String(retryAfter) }
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    })

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    })

    return NextResponse.json({ ok: true })
  } catch {
    console.error('[contact] SMTP delivery failed.')
    return mailError()
  }
}
