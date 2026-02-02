import { generateSEO } from '@/lib/seo'
import { NewsletterCTA } from '@/components/NewsletterCTA'

export const metadata = generateSEO({
  title: 'About PropNinja',
  description:
    'PropNinja is building a data-driven property intelligence platform for Australian investors. Learn about our mission and roadmap.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">About PropNinja</h1>

          <div className="prose-ninja mt-8">
            <h2>The problem</h2>
            <p>
              Australian property is the largest asset class most people will ever interact with. Yet most buyers and investors make decisions based on gut feel, media hype, or advice from people with a financial interest in the outcome.
            </p>
            <p>
              The data exists. It is just locked behind expensive institutional tools, scattered across dozens of sources, or presented in ways that require a finance degree to interpret.
            </p>

            <h2>What we are building</h2>
            <p>
              PropNinja takes publicly available property data and turns it into clear, actionable suburb scores and insights. Every suburb gets a Boom Score, Risk Score, and Stability Score based on 9 weighted metrics.
            </p>
            <p>
              Right now, we are a free insights platform publishing data-driven analysis every day. Our roadmap leads to a full software platform where you can track suburbs, compare markets, run portfolio scenarios, and get alerts when conditions change.
            </p>

            <h2>What &ldquo;data-driven&rdquo; means to us</h2>
            <ul>
              <li>Every claim is backed by a number or a methodology reference</li>
              <li>We use probability language — &ldquo;likely&rdquo;, &ldquo;tends to&rdquo;, &ldquo;historically correlated&rdquo; — not certainty</li>
              <li>We publish our methodology and explain how scores are computed</li>
              <li>We include a &ldquo;how we measured this&rdquo; block wherever metrics are shown</li>
              <li>We never tell you what to buy — we give you the framework to decide</li>
            </ul>

            <h2>Roadmap</h2>
            <div className="not-prose">
              <div className="space-y-4">
                {[
                  { phase: 'Phase 1 (Now)', items: ['Free insights published daily', 'Suburb scorecards for major markets', 'Decision frameworks and guides'] },
                  { phase: 'Phase 2 (Coming)', items: ['Full platform launch', 'Saved suburb watchlists', 'Compare suburbs side by side', 'Real-time alerts'] },
                  { phase: 'Phase 3 (Future)', items: ['Portfolio scenario planner', 'API access for developers', 'Mobile app', 'Premium data tiers'] },
                ].map((phase) => (
                  <div key={phase.phase} className="rounded-lg border border-slate-200 p-6">
                    <h3 className="font-bold text-slate-900">{phase.phase}</h3>
                    <ul className="mt-2 space-y-1">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-0.5 text-emerald-500">&#10003;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <NewsletterCTA
              heading="Follow the journey"
              description="Get weekly updates on new suburb data, platform development, and property market insights."
              source="about"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
