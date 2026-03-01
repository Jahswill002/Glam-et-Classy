import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import resend from '@/lib/resend'

export async function POST(request: NextRequest) {
  try {
    const { subject, message, featured_collection_id } = await request.json()

    if (!subject || !message) {
      return NextResponse.json(
        { error: 'Subject and message are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Get all active subscribers
    const { data: subscribers, error: subscriberError } = await supabase
      .from('subscribers')
      .select('email')
      .eq('active', true)

    if (subscriberError) throw subscriberError

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ message: 'No active subscribers' })
    }

    // Prepare email list
    const emails = subscribers.map((sub: { email: string }) => sub.email)

    // Build email content
    let emailContent = `
      <h2>${subject}</h2>
      <div>${message.replace(/\n/g, '<br>')}</div>
    `

    if (featured_collection_id) {
      const { data: collection } = await supabase
        .from('collections')
        .select('*')
        .eq('id', featured_collection_id)
        .single()

      if (collection) {
        emailContent += `
          <hr>
          <h3>${collection.name}</h3>
          <p>${collection.story || ''}</p>
        `
      }
    }

    // Send emails via Resend
    const response = await resend.emails.send({
      from: 'lookbookletter@glametclassy.com',
      to: emails,
      subject: subject,
      html: emailContent,
    })

    return NextResponse.json({
      message: `Email sent to ${emails.length} subscribers`,
      id: response.id,
    })
  } catch (error) {
    console.error('Error sending lookbook:', error)
    return NextResponse.json(
      { error: 'Failed to send lookbook letter' },
      { status: 500 }
    )
  }
}
