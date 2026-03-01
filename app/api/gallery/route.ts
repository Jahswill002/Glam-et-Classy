import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('gallery_images')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching gallery images:', error)
    return NextResponse.json(
      { error: 'Failed to fetch gallery images' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { url, caption, is_hero, collection_id } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    const supabase = await createClient()

    // If this is a hero image, disable hero on all others
    if (is_hero) {
      await supabase
        .from('gallery_images')
        .update({ is_hero: false })
        .eq('is_hero', true)
    }

    const { data, error } = await supabase
      .from('gallery_images')
      .insert([
        {
          url,
          caption,
          is_hero: is_hero || false,
          collection_id,
        },
      ])
      .select()

    if (error) throw error

    return NextResponse.json(data[0], { status: 201 })
  } catch (error) {
    console.error('Error creating gallery image:', error)
    return NextResponse.json(
      { error: 'Failed to create gallery image' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { imageid } = await request.json()

    if (!imageid) {
      return NextResponse.json({ error: 'Image ID is required' }, { status: 400 })
    }

    const supabase = await createClient()
    const { error } = await supabase.from('gallery_images').delete().eq('id', imageid)

    if (error) throw error

    return NextResponse.json({ message: 'Image deleted' })
  } catch (error) {
    console.error('Error deleting image:', error)
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    )
  }
}
