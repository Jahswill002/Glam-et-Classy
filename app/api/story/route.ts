import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('designer_story').select('*').single()

    if (error) {
      // Return empty story if none exists
      if (error.code === 'PGRST116') {
        return NextResponse.json({
          designer_name: null,
          tagline: 'Her story lives here.',
          story_body: null,
          quote: null,
          portrait_url: null,
        })
      }
      throw error
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching story:', error)
    return NextResponse.json(
      { error: 'Failed to fetch story' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { designer_name, tagline, story_body, quote, portrait_url } = await request.json()

    const supabase = await createClient()

    // Check if story exists
    const { data: existingStory, error: selectError } = await supabase
      .from('designer_story')
      .select('id')
      .single()

    if (selectError && selectError.code === 'PGRST116') {
      // No story exists, create one
      const { data, error } = await supabase
        .from('designer_story')
        .insert([
          {
            designer_name,
            tagline,
            story_body,
            quote,
            portrait_url,
          },
        ])
        .select()

      if (error) throw error
      return NextResponse.json(data[0])
    } else if (selectError) {
      throw selectError
    }

    // Story exists, update it
    const { data, error } = await supabase
      .from('designer_story')
      .update({
        designer_name,
        tagline,
        story_body,
        quote,
        portrait_url,
      })
      .eq('id', existingStory.id)
      .select()

    if (error) throw error

    return NextResponse.json(data[0])
  } catch (error) {
    console.error('Error updating story:', error)
    return NextResponse.json(
      { error: 'Failed to update story' },
      { status: 500 }
    )
  }
}
