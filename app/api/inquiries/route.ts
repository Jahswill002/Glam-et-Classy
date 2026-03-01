import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import resend from '@/lib/resend'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching inquiries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch inquiries' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message, city } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save to database
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('inquiries')
      .insert([
        {
          name,
          email,
          subject: subject || 'General Inquiry',
          message,
          city,
          status: 'unread',
        },
      ])
      .select()

    if (error) throw error

    // Send email notification to designer
    try {
      await resend.emails.send({
        from: 'inquiries@glametclassy.com',
        to: process.env.ADMIN_EMAIL || 'designer@glametclassy.com',
        subject: `New Inquiry: ${subject || 'General Inquiry'}`,
        html: `
          <h2>New Inquiry from ${name}</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>City:</strong> ${city || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      })
    } catch (emailError) {
      console.error('Error sending notification email:', emailError)
      // Don't fail the inquiry creation if email fails
    }

    return NextResponse.json(data[0], { status: 201 })
  } catch (error) {
    console.error('Error creating inquiry:', error)
    return NextResponse.json(
      { error: 'Failed to submit inquiry' },
      { status: 500 }
    )
  }
}
