import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { getConfig } from '@/lib/config'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { messages, newMessage, sessionId } = await request.json()
    const config = getConfig()

    // Prepare the messages for the API
    const apiMessages = [
      {
        role: 'system',
        content: config.system_prompt,
      },
      ...messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
      {
        role: 'user',
        content: newMessage,
      },
    ]

    // Call OpenRouter API
    const response = await axios.post(
      config.api.url,
      {
        model: config.api.model,
        messages: apiMessages,
        temperature: config.parameters.temperature,
        max_tokens: config.parameters.max_tokens,
        top_p: config.parameters.top_p,
        frequency_penalty: config.parameters.frequency_penalty,
        presence_penalty: config.parameters.presence_penalty,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
          'X-Title': config.app.name,
        },
      }
    )

    const assistantMessage = response.data.choices[0].message.content
    const tokensUsed = response.data.usage?.total_tokens || 0
    const promptTokens = response.data.usage?.prompt_tokens || 0
    const completionTokens = response.data.usage?.completion_tokens || 0

    // Get user from authorization header or session
    const authHeader = request.headers.get('authorization')
    let userId = null

    if (authHeader) {
      const token = authHeader.replace('Bearer ', '')
      const { data: { user } } = await supabase.auth.getUser(token)
      userId = user?.id
    }

    // Store token usage in database if we have userId and sessionId
    if (userId && sessionId) {
      await supabase.from('token_usage').insert({
        user_id: userId,
        session_id: sessionId,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: tokensUsed,
      })
    }

    return NextResponse.json({
      message: assistantMessage,
      tokensUsed,
    })
  } catch (error: any) {
    console.error('Error in chat API:', error.response?.data || error.message)
    return NextResponse.json(
      { 
        error: 'Failed to get response from AI',
        details: error.response?.data?.error?.message || error.message 
      },
      { status: 500 }
    )
  }
}

