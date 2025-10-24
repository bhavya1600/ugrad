import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// API endpoint to clean up empty chat sessions
// You can call this manually or set it up as a cron job
export async function POST(request: NextRequest) {
  try {
    // Get all sessions
    const { data: sessions, error: sessionsError } = await supabase
      .from('chat_sessions')
      .select('id, user_id')

    if (sessionsError) throw sessionsError

    const emptySessions = []

    // Check each session for messages
    for (const session of sessions || []) {
      const { count } = await supabase
        .from('chat_messages')
        .select('id', { count: 'exact', head: true })
        .eq('session_id', session.id)

      if (!count || count === 0) {
        emptySessions.push(session.id)
      }
    }

    // Delete empty sessions
    if (emptySessions.length > 0) {
      const { error: deleteError } = await supabase
        .from('chat_sessions')
        .delete()
        .in('id', emptySessions)

      if (deleteError) throw deleteError
    }

    return NextResponse.json({
      success: true,
      deletedCount: emptySessions.length,
      message: `Cleaned up ${emptySessions.length} empty session(s)`,
    })
  } catch (error: any) {
    console.error('Error cleaning up sessions:', error)
    return NextResponse.json(
      { 
        error: 'Failed to clean up sessions',
        details: error.message 
      },
      { status: 500 }
    )
  }
}

