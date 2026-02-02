import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Contact',
  description: 'Get in touch with the PropNinja team. Partnership enquiries, media requests, and general questions.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Contact</h1>
          <p className="mt-4 text-slate-600">
            Got a question, partnership proposal, or media enquiry? We would like to hear from you.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="card p-6">
              <h3 className="font-semibold text-slate-900">General Enquiries</h3>
              <p className="mt-2 text-sm text-slate-600">
                Questions about our data, methodology, or content.
              </p>
              <a href="mailto:hello@propninja.com.au" className="mt-3 inline-block text-sm font-medium text-emerald-600">
                hello@propninja.com.au
              </a>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold text-slate-900">Partnerships</h3>
              <p className="mt-2 text-sm text-slate-600">
                Data partnerships, API access, and media collaborations.
              </p>
              <a href="mailto:partners@propninja.com.au" className="mt-3 inline-block text-sm font-medium text-emerald-600">
                partners@propninja.com.au
              </a>
            </div>
          </div>

          <div className="mt-12 card p-8">
            <h2 className="text-lg font-bold text-slate-900">Send us a message</h2>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                  <input
                    id="name"
                    type="text"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700">Subject</label>
                <input
                  id="subject"
                  type="text"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="Your message..."
                />
              </div>
              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
