import Link from 'next/link'
import { NewsletterForm } from './NewsletterForm'

const footerLinks = {
  Explore: [
    { label: 'Suburbs', href: '/suburbs' },
    { label: 'Insights', href: '/insights' },
    { label: 'Guides', href: '/guides' },
    { label: 'Methodology', href: '/methodology' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Waitlist', href: '/waitlist' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/legal/privacy' },
    { label: 'Terms of Use', href: '/legal/terms' },
    { label: 'Disclaimer', href: '/legal/disclaimer' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-site py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 font-bold text-white">
                P
              </div>
              <span className="text-xl font-bold text-slate-900">
                Prop<span className="text-emerald-600">Ninja</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-600">
              Data-driven property insights for Australian investors. Every suburb scored, every decision backed by numbers.
            </p>
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-slate-900">Get the weekly data drop</p>
              <NewsletterForm source="footer" variant="inline" />
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-slate-900">{heading}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-emerald-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} PropNinja. All rights reserved.
            </p>
            <p className="max-w-xl text-center text-xs text-slate-400">
              General information only. Not financial advice. Consider your own circumstances and seek licensed professional advice before making property decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
