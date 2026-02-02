import { NewsletterForm } from './NewsletterForm'

interface NewsletterCTAProps {
  heading?: string
  description?: string
  source?: string
}

export function NewsletterCTA({
  heading = 'Get the weekly data drop',
  description = 'Every week, we break down the numbers behind Australia\'s property market. No hype. No fluff. Just data and what it means for your next move.',
  source = 'cta-block',
}: NewsletterCTAProps) {
  return (
    <section className="rounded-2xl bg-slate-900 p-8 text-white md:p-12">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold md:text-3xl">{heading}</h2>
        <p className="mt-3 text-slate-300">{description}</p>
        <div className="mx-auto mt-6 max-w-md">
          <NewsletterForm source={source} variant="inline" />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Free. Weekly. Unsubscribe any time.
        </p>
      </div>
    </section>
  )
}
