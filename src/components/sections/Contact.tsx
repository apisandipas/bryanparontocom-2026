import { useForm } from '@tanstack/react-form'
import { Send } from 'lucide-react'
import { useState } from 'react'
import { GlassCard } from '../ui/GlassCard'
import { Button } from '../ui/Button'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
    onSubmit: async ({ value }) => {
      console.log('Contact form submitted:', value)
      setSubmitted(true)
    },
  })

  const inputClasses = `w-full px-4 py-3 font-mono text-sm
    bg-ef-bg dark:bg-efd-bg
    border-3 border-ef-fg-strong dark:border-efd-fg
    text-ef-fg-strong dark:text-efd-fg
    placeholder:text-ef-fg/40 dark:placeholder:text-efd-fg/40
    brutal-shadow dark:shadow-[4px_4px_0px_var(--color-efd-fg)]
    transition-all duration-200
    focus:shadow-[2px_2px_0px_var(--color-ef-green)]
    focus:border-ef-green
    dark:focus:shadow-[2px_2px_0px_var(--color-efd-green)]
    dark:focus:border-efd-green
    focus:outline-none`

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2
          text-ef-fg-strong dark:text-efd-fg-strong">
          Get in Touch
        </h2>
        <p className="cursive text-ef-purple dark:text-efd-purple mb-12">
          let&apos;s build something together
        </p>
        <GlassCard shadow="purple">
          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-bold text-ef-fg-strong dark:text-efd-fg-strong">
                Message sent!
              </p>
              <p className="cursive text-sm mt-2 text-ef-green dark:text-efd-green">
                I&apos;ll get back to you soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
              }}
              className="flex flex-col gap-5"
            >
              <form.Field name="name">
                {(field) => (
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-bold font-mono mb-2
                        text-ef-fg-strong dark:text-efd-fg-strong"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="your name"
                      required
                      className={inputClasses}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </div>
                )}
              </form.Field>

              <form.Field name="email">
                {(field) => (
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold font-mono mb-2
                        text-ef-fg-strong dark:text-efd-fg-strong"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className={inputClasses}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </div>
                )}
              </form.Field>

              <form.Field name="message">
                {(field) => (
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-bold font-mono mb-2
                        text-ef-fg-strong dark:text-efd-fg-strong"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="what can I help you with?"
                      required
                      className={`${inputClasses} resize-none`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </div>
                )}
              </form.Field>

              <Button type="submit" variant="primary">
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  )
}
