import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Terms of Use',
  description: 'PropNinja terms of use. Conditions for accessing and using propninja.com.au.',
  path: '/legal/terms',
})

export default function TermsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="prose-ninja mx-auto max-w-3xl">
          <h1>Terms of Use</h1>
          <p><em>Last updated: February 2026</em></p>

          <h2>Acceptance</h2>
          <p>By accessing propninja.com.au, you agree to these terms. If you do not agree, please do not use the site.</p>

          <h2>Content</h2>
          <p>All content on PropNinja is for general informational purposes only. It does not constitute financial, investment, legal, or tax advice. Always seek independent professional advice before making property decisions.</p>

          <h2>Data accuracy</h2>
          <p>We strive for accuracy but do not guarantee that all data, scores, or metrics are error-free or complete. Property data is sourced from third parties and may contain inaccuracies. Suburb scores are computed models, not predictions.</p>

          <h2>Use of the site</h2>
          <ul>
            <li>You may browse and read content for personal, non-commercial use</li>
            <li>You may not scrape, copy, or republish our content without permission</li>
            <li>You may not use our data to build competing products without a data licence</li>
          </ul>

          <h2>Intellectual property</h2>
          <p>All content, scoring methodologies, and branding on PropNinja are the intellectual property of PropNinja Pty Ltd. Our data models and scoring systems are proprietary.</p>

          <h2>Limitation of liability</h2>
          <p>PropNinja is not liable for any losses, damages, or costs arising from your use of information on this site. Property investment carries inherent risks. Past performance is not indicative of future results.</p>

          <h2>Changes</h2>
          <p>We may update these terms from time to time. Continued use of the site constitutes acceptance of updated terms.</p>

          <h2>Governing law</h2>
          <p>These terms are governed by the laws of New South Wales, Australia.</p>
        </div>
      </div>
    </div>
  )
}
