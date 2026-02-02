import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { collection, slug, secret } = body

    // Verify revalidation secret
    if (secret !== process.env.PAYLOAD_SECRET) {
      return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
    }

    // Revalidate relevant paths based on collection
    switch (collection) {
      case 'posts':
        revalidatePath('/')
        revalidatePath('/insights')
        if (slug) revalidatePath(`/insights/${slug}`)
        break
      case 'suburbs':
        revalidatePath('/')
        revalidatePath('/suburbs')
        if (slug) {
          // Revalidate the state page and suburb detail
          revalidatePath(`/suburbs/[state]`, 'page')
          revalidatePath(`/suburbs/[state]/${slug}`, 'page')
        }
        break
      case 'categories':
      case 'tags':
        revalidatePath('/insights')
        break
      default:
        revalidatePath('/')
    }

    return NextResponse.json({ revalidated: true })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json({ error: 'Revalidation failed' }, { status: 500 })
  }
}
