import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Disclaimer',
  description: 'PropNinja disclaimer. General information only — not financial advice.',
  path: '/legal/disclaimer',
})

export default function DisclaimerPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="prose-ninja mx-auto max-w-3xl">
          <h1>Disclaimer</h1>
          <p><em>Last updated: February 2026</em></p>

          <div className="not-prose rounded-xl bg-amber-50 p-6">
            <p className="text-base font-semibold text-amber-900">
              General information only. Not financial advice. Consider your own circumstances and seek licensed professional advice before making property decisions.
            </p>
          </div>

          <h2>No financial advice</h2>
          <p>The information on PropNinja, including suburb scores, market analysis, and investment frameworks, is general in nature and does not take into account your personal financial situation, objectives, or needs.</p>
          <p>PropNinja is not a licensed financial adviser, mortgage broker, or real estate agent. Nothing on this site should be interpreted as a recommendation to buy, sell, or hold any property.</p>

          <h2>Data limitations</h2>
          <ul>
            <li>Suburb scores are computed from historical data and do not predict future performance</li>
            <li>Data is sourced from third parties and may contain errors or delays</li>
            <li>Low-volume suburbs may have less reliable metrics</li>
            <li>Scores are updated monthly and may not reflect very recent market changes</li>
          </ul>

          <h2>Investment risk</h2>
          <p>Property investment carries significant financial risk. Property values can fall as well as rise. Past performance is not a reliable indicator of future returns. You could lose some or all of your investment.</p>

          <h2>Seek professional advice</h2>
          <p>Before making any property decision, we strongly recommend you:</p>
          <ul>
            <li>Consult a licensed financial adviser</li>
            <li>Speak with a qualified mortgage broker</li>
            <li>Engage a solicitor or conveyancer</li>
            <li>Obtain independent property valuations</li>
            <li>Conduct your own due diligence</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
