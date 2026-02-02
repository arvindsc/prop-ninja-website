import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, type = 'newsletter', source = 'unknown' } = body

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 })
    }

    const payload = await getPayloadClient()

    // Check if subscriber already exists
    const existing = await payload.find({
      collection: 'subscribers',
      where: { email: { equals: email.toLowerCase().trim() } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      const subscriber = existing.docs[0] as any
      // Update type if upgrading from newsletter to waitlist or both
      if (type === 'waitlist' && subscriber.type === 'newsletter') {
        await payload.update({
          collection: 'subscribers',
          id: subscriber.id,
          data: { type: 'both' },
        })
      } else if (type === 'newsletter' && subscriber.type === 'waitlist') {
        await payload.update({
          collection: 'subscribers',
          id: subscriber.id,
          data: { type: 'both' },
        })
      }
      return NextResponse.json({ success: true, message: 'Already subscribed.' })
    }

    await payload.create({
      collection: 'subscribers',
      data: {
        email: email.toLowerCase().trim(),
        type,
        source,
        subscribedAt: new Date().toISOString(),
      },
    })

    return NextResponse.json({ success: true, message: 'Subscribed successfully.' })
  } catch (error) {
    console.error('Newsletter signup error:', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
