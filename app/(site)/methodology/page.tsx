import { generateSEO } from '@/lib/seo'
import { NewsletterCTA } from '@/components/NewsletterCTA'

export const metadata = generateSEO({
  title: 'Methodology',
  description:
    'How PropNinja scores suburbs. Our data pipeline, scoring methodology, and the 9 key metrics behind every Boom Score, Risk Score, and Stability Score.',
  path: '/methodology',
})

export default function MethodologyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            How We Score Suburbs
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Every PropNinja suburb score is computed from publicly available data using a weighted, rules-based model. Here is exactly how it works.
          </p>

          <div className="prose-ninja mt-8">
            <h2>The Three Scores</h2>
            <p>Every suburb gets three scores, each on a 0–100 scale:</p>

            <div className="not-prose my-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-emerald-50 p-6 text-center">
                <p className="text-3xl font-black text-emerald-600">Boom</p>
                <p className="mt-2 text-sm text-slate-600">Growth momentum. How likely is this suburb to see price appreciation in the near term?</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-6 text-center">
                <p className="text-3xl font-black text-amber-600">Risk</p>
                <p className="mt-2 text-sm text-slate-600">Investment safety. Higher = riskier. Factors in vacancy, supply, economic concentration.</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-6 text-center">
                <p className="text-3xl font-black text-blue-600">Stability</p>
                <p className="mt-2 text-sm text-slate-600">Market consistency. How predictable are returns? Low volatility = high stability.</p>
              </div>
            </div>

            <h2>The 9 Input Metrics</h2>
            <p>Each score is derived from a weighted combination of these data points:</p>

            <table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>What It Measures</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Median Price</strong></td>
                  <td>Current market value</td>
                  <td>Sales data</td>
                </tr>
                <tr>
                  <td><strong>Median Rent</strong></td>
                  <td>Weekly rental price</td>
                  <td>Rental listings</td>
                </tr>
                <tr>
                  <td><strong>Yield</strong></td>
                  <td>Annual rent / price ratio</td>
                  <td>Computed</td>
                </tr>
                <tr>
                  <td><strong>12-Month Growth</strong></td>
                  <td>Price change over 12 months</td>
                  <td>Sales data</td>
                </tr>
                <tr>
                  <td><strong>Vacancy Rate</strong></td>
                  <td>Percentage of unlet properties</td>
                  <td>Rental data</td>
                </tr>
                <tr>
                  <td><strong>Days on Market</strong></td>
                  <td>Average selling speed</td>
                  <td>Sales data</td>
                </tr>
                <tr>
                  <td><strong>Supply Index</strong></td>
                  <td>New stock relative to existing</td>
                  <td>Development approvals</td>
                </tr>
                <tr>
                  <td><strong>Demand Index</strong></td>
                  <td>Buyer activity and enquiry volume</td>
                  <td>Market activity</td>
                </tr>
                <tr>
                  <td><strong>Affordability Index</strong></td>
                  <td>Price relative to income</td>
                  <td>ABS income data</td>
                </tr>
              </tbody>
            </table>

            <h2>Weighting and Computation</h2>
            <p>Each metric is normalised to a 0–100 scale based on national distribution. The three scores use different weightings:</p>
            <ul>
              <li><strong>Boom Score</strong> weights growth, demand, and days on market most heavily</li>
              <li><strong>Risk Score</strong> weights vacancy, supply pipeline, and economic concentration</li>
              <li><strong>Stability Score</strong> weights price variance, yield consistency, and affordability</li>
            </ul>
            <p>Exact weights are proprietary but the model is transparent in its inputs and methodology.</p>

            <h2>Data Freshness</h2>
            <p>Metrics are updated monthly from the most recent available data. Some indicators (vacancy, days on market) update more frequently than others (median price, which requires sufficient sales volume).</p>

            <h2>Limitations</h2>
            <ul>
              <li>Scores are backward-looking indicators derived from historical data</li>
              <li>They do not predict future performance with certainty</li>
              <li>Low-volume suburbs may have less reliable metrics</li>
              <li>Local factors (flooding, specific developments) may not be captured</li>
            </ul>

            <h2>How to Use the Scores</h2>
            <p>The scores are designed to be a starting point for research, not a buy/sell signal. Use them to:</p>
            <ul>
              <li>Shortlist suburbs that match your investment criteria</li>
              <li>Compare suburbs across states on a consistent basis</li>
              <li>Identify trends and momentum before they hit mainstream media</li>
              <li>Supplement (not replace) your own due diligence</li>
            </ul>
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
            General information only. Not financial advice. Scores are indicative and should not be the sole basis for investment decisions.
          </div>

          <div className="mt-12">
            <NewsletterCTA source="methodology" />
          </div>
        </div>
      </div>
    </div>
  )
}
