import { generateSEO } from '@/lib/seo'
import { NewsletterForm } from '@/components/NewsletterForm'

export const metadata = generateSEO({
  title: 'Join the Waitlist',
  description:
    'Get early access to PropNinja — the data-driven property intelligence platform for Australian investors. Suburb scorecards, alerts, and portfolio tools.',
  path: '/waitlist',
})

export default function WaitlistPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            Coming Soon
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            The full PropNinja platform is coming
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            We are building the property intelligence tool we wished existed. Suburb scorecards, real-time alerts, portfolio tracking, and comparison tools — all powered by the same data pipeline behind our insights.
          </p>

          <div className="mt-8 text-left">
            <h2 className="mb-4 text-lg font-bold text-slate-900">What you will get:</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                'Full suburb scorecards with 9 metrics',
                'Real-time alerts when suburbs move',
                'Saved watchlist of suburbs',
                'Compare suburbs side by side',
                'Portfolio scenario planner',
                'Deeper historical data access',
                'Priority email support',
                'Early access pricing',
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-2">
                  <span className="mt-0.5 text-emerald-500">&#10003;</span>
                  <span className="text-sm text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-xl bg-slate-50 p-8">
            <h3 className="text-lg font-bold text-slate-900">Join the waitlist</h3>
            <p className="mt-2 text-sm text-slate-600">
              Be first to know when we launch. Early access members get founding pricing locked in.
            </p>
            <div className="mx-auto mt-6 max-w-sm">
              <NewsletterForm source="waitlist" type="waitlist" buttonText="Join the Waitlist" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
