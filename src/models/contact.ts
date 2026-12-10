export type ContactFormData = {
  name: string
  email: string
  subject: string
  message: string
  company: string
}

export const contactFieldLimits = {
  name: 120,
  email: 254,
  subject: 160,
  message: 3000,
  company: 120
} as const satisfies Record<keyof ContactFormData, number>
