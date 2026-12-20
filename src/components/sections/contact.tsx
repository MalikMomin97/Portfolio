import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, Loader2, RotateCcw } from 'lucide-react'
import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { EASE, Magnetic, Reveal, SplitReveal } from '@/components/motion/primitives'
import { useCopy, useLocalTime } from '@/hooks/use-misc'
import { resumeUrl } from '@/lib/assets'
import { profile, socials } from '@/lib/constants'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  subject: z.string().trim().min(5, 'Subject must be at least 5 characters'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
  /** honeypot — real visitors never see or fill this */
  company: z.string().max(0).optional(),
})

type ContactFormValues = z.infer<typeof contactSchema>
type Status = 'idle' | 'sending' | 'sent' | 'handoff' | 'error'

/**
 * Optional form backend (e.g. Formspree, Web3Forms, your own API) that
 * accepts a JSON POST. Without it the form opens the visitor's email client
 * with everything pre-filled, so it always works.
 */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || undefined

/* ------------------------------- field ------------------------------- */

type FieldProps = {
  label: string
  registration: UseFormRegisterReturn
  error?: FieldError
  multiline?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'>

function Field({ label, registration, error, multiline, className, ...rest }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    placeholder: ' ',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: cn(
      'peer block w-full resize-none border-0 border-b bg-transparent px-0 pb-3 pt-7 text-lg text-ink outline-none transition-colors placeholder:text-transparent focus:outline-none focus-visible:outline-none',
      error ? 'border-destructive' : 'border-line-strong focus:border-ink',
    ),
  }
  return (
    <div className={cn('group relative', className)}>
      {multiline ? (
        <textarea rows={4} {...shared} {...registration} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input {...shared} {...registration} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 origin-left font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint transition-all duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:font-sans peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:font-mono peer-focus:text-[0.7rem] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-signal"
      >
        {label}
      </label>
      {/* animated underline */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[var(--ease-out-expo)] peer-focus:scale-x-100"
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            className="mt-2 text-sm text-destructive"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {error.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------- section ------------------------------- */

export default function Contact() {
  const { copied, copy } = useCopy()
  const time = useLocalTime(profile.timeZone)
  const [status, setStatus] = useState<Status>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', company: '' },
  })

  const onSubmit = async (data: ContactFormValues) => {
    if (data.company) {
      setStatus('sent') // bot filled the honeypot; pretend success
      return
    }
    setStatus('sending')

    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
          }),
        })
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        setStatus('sent')
        reset()
      } catch {
        setStatus('error')
      }
      return
    }

    const body = `${data.message}\n\n— ${data.name}\n${data.email}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      data.subject,
    )}&body=${encodeURIComponent(body)}`
    setStatus('handoff')
    reset()
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[80%] bg-[radial-gradient(ellipse_50%_40%_at_50%_45%,var(--aurora-1),transparent_70%)] opacity-60" />
      <div className="container-x">
        <Reveal className="eyebrow flex gap-3 border-t border-line pt-6" y={12}>
          <span className="text-signal">(07)</span>
          <span>Contact</span>
        </Reveal>

        <h2
          id="contact-title"
          className="mt-10 text-[clamp(3rem,10vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.055em]"
        >
          <SplitReveal text="Let's build" />
          <br />
          <SplitReveal text="something" delay={0.1} />{' '}
          <SplitReveal
            text="reliable."
            delay={0.2}
            wordClassName="font-serif font-normal italic tracking-[-0.03em] text-ink-soft"
          />
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          {/* -------- details -------- */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-ink-soft">
                Let&apos;s discuss opportunities and projects. I&apos;m{' '}
                {profile.availability.charAt(0).toLowerCase() + profile.availability.slice(1)}{' '}
                and I&apos;ll get back to you as soon as possible.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <p className="eyebrow mb-3">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[clamp(1.25rem,2.4vw,1.75rem)] tracking-tight underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-signal"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={() => copy(profile.email)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'y' : 'n'}
                      className="inline-flex items-center gap-1.5"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm">
                <div>
                  <dt className="eyebrow mb-2">Phone</dt>
                  <dd>
                    <a href={`tel:+91${profile.phone}`} className="hover:text-signal">
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow mb-2">Local time</dt>
                  <dd className="tabular-nums">{time} IST</dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow mb-2">Location</dt>
                  <dd>
                    {profile.location} — {profile.postalCode}
                  </dd>
                </div>
              </dl>
            </Reveal>

            {(socials.length > 0 || resumeUrl) && (
              <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm hover:border-line-strong"
                  >
                    {s.label} <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    download="Malik-Momin-Amin-Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm hover:border-line-strong"
                  >
                    <Download className="size-3.5" /> Résumé
                  </a>
                )}
              </Reveal>
            )}
          </div>

          {/* -------- form -------- */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="relative rounded-[1.75rem] border border-line bg-surface/70 p-6 backdrop-blur-sm md:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' || status === 'handoff' ? (
                  <motion.div
                    key="done"
                    role="status"
                    className="flex min-h-[26rem] flex-col items-start justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <motion.span
                      className="grid size-14 place-items-center rounded-full bg-signal text-signal-ink"
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
                    >
                      <Check className="size-6" />
                    </motion.span>
                    <h3 className="mt-8 text-3xl tracking-tight">
                      {status === 'sent' ? 'Message sent.' : 'Almost there.'}
                    </h3>
                    <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">
                      {status === 'sent'
                        ? "Thanks for reaching out — I'll get back to you as soon as possible."
                        : `Your email app should have opened with the message ready to send. If it didn't, write to ${profile.email} directly.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-8 inline-flex items-center gap-2 text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                    >
                      <RotateCcw className="size-3.5" /> Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-7"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <div className="grid gap-7 sm:grid-cols-2">
                      <Field label="Name" autoComplete="name" registration={register('name')} error={errors.name} />
                      <Field
                        label="Email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        registration={register('email')}
                        error={errors.email}
                      />
                    </div>
                    <Field label="Subject" registration={register('subject')} error={errors.subject} />
                    <Field label="Message" multiline registration={register('message')} error={errors.message} />

                    {/* honeypot */}
                    <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                      <label>
                        Company
                        <input tabIndex={-1} autoComplete="off" {...register('company')} />
                      </label>
                    </div>

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.p
                          role="alert"
                          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          Something went wrong sending your message. Please try again or email{' '}
                          <a className="underline" href={`mailto:${profile.email}`}>
                            {profile.email}
                          </a>
                          .
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-ink-faint">
                        {CONTACT_ENDPOINT
                          ? 'Your message goes straight to my inbox.'
                          : 'Opens your email app with the message ready to send.'}
                      </p>
                      <Magnetic>
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="group inline-flex h-13 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-sm font-medium text-canvas transition-opacity disabled:opacity-60"
                        >
                          {status === 'sending' ? 'Sending…' : 'Send message'}
                          <span className="grid size-9 place-items-center rounded-full bg-signal text-signal-ink transition-transform duration-500 group-hover:rotate-45">
                            {status === 'sending' ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <ArrowUpRight className="size-4" />
                            )}
                          </span>
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
