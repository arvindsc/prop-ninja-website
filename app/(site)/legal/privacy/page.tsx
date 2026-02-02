import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Privacy Policy',
  description: 'PropNinja privacy policy. How we collect, use, and protect your personal information.',
  path: '/legal/privacy',
})

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="prose-ninja mx-auto max-w-3xl">
          <h1>Privacy Policy</h1>
          <p><em>Last updated: February 2026</em></p>

          <h2>What we collect</h2>
          <p>When you subscribe to our newsletter or join our waitlist, we collect your email address and (optionally) your name. We also collect basic analytics data about how you use the site.</p>

          <h2>How we use your data</h2>
          <ul>
            <li>To send you the newsletter or waitlist updates you signed up for</li>
            <li>To improve our content and website experience</li>
            <li>To understand aggregate usage patterns (never individual tracking)</li>
          </ul>

          <h2>What we do not do</h2>
          <ul>
            <li>We do not sell your email address or personal data to third parties</li>
            <li>We do not share your data with real estate agents, brokers, or advertisers</li>
            <li>We do not use invasive tracking or fingerprinting</li>
          </ul>

          <h2>Analytics</h2>
          <p>We use privacy-friendly analytics to understand aggregate usage patterns. We do not track individual users across the web.</p>

          <h2>Cookies</h2>
          <p>We use essential cookies for site functionality. We do not use third-party advertising cookies.</p>

          <h2>Your rights</h2>
          <p>You can unsubscribe from emails at any time using the link in any email. To request deletion of your data, email <a href="mailto:privacy@propninja.com.au">privacy@propninja.com.au</a>.</p>

          <h2>Contact</h2>
          <p>For privacy enquiries: <a href="mailto:privacy@propninja.com.au">privacy@propninja.com.au</a></p>
        </div>
      </div>
    </div>
  )
}
