'use client'

import { useState, useRef, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatProps {
  user: any
  currentSessionId: string | null
  onSessionCreated: (sessionId: string) => void
}

export default function Chat({ user, currentSessionId, onSessionCreated }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [isNewSession, setIsNewSession] = useState(true)

  useEffect(() => {
    if (currentSessionId) {
      loadChatHistory(currentSessionId)
      setIsNewSession(false)
    } else {
      setMessages([])
      setIsNewSession(true)
    }
  }, [currentSessionId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadChatHistory = async (sessionId: string) => {
    setLoadingHistory(true)
    try {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true })

      if (error) throw error

      const loadedMessages: Message[] = (data || [])
        .filter(msg => msg.role !== 'system')
        .map(msg => ({
          id: msg.id,
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
          timestamp: new Date(msg.created_at),
        }))

      setMessages(loadedMessages)
    } catch (error) {
      console.error('Error loading chat history:', error)
    } finally {
      setLoadingHistory(false)
    }
  }

  const createNewSession = async (): Promise<string | null> => {
    try {
      const { data, error } = await supabase
        .from('chat_sessions')
        .insert({
          user_id: user.id,
          title: 'New Chat',
          updated_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (error) throw error
      if (data) {
        onSessionCreated(data.id)
        return data.id
      }
      return null
    } catch (error) {
      console.error('Error creating session:', error)
      return null
    }
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || loading) return

    let sessionId = currentSessionId

    // Create new session only when sending first message
    if (!sessionId && isNewSession) {
      sessionId = await createNewSession()
      if (!sessionId) {
        alert('Failed to create chat session')
        return
      }
      setIsNewSession(false)
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      // Save user message to database
      await supabase.from('chat_messages').insert({
        user_id: user.id,
        session_id: sessionId,
        role: 'user',
        content,
      })

      // Send to AI API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages.map(m => ({ role: m.role, content: m.content })),
          newMessage: content,
          sessionId,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      // Save assistant message to database
      await supabase.from('chat_messages').insert({
        user_id: user.id,
        session_id: sessionId,
        role: 'assistant',
        content: data.message,
        tokens_used: data.tokensUsed,
      })

      // Update session title if it's the first message
      if (messages.length === 0) {
        const title = content.slice(0, 50) + (content.length > 50 ? '...' : '')
        await supabase
          .from('chat_sessions')
          .update({ title, updated_at: new Date().toISOString() })
          .eq('id', sessionId)
      } else {
        // Just update the timestamp
        await supabase
          .from('chat_sessions')
          .update({ updated_at: new Date().toISOString() })
          .eq('id', sessionId)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  if (loadingHistory) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading chat history...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-4">
            <div className="text-center max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Welcome to UGrad Advisor! 🎓
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Your AI companion for studying abroad. I'm here to help Indian students navigate their journey to international education.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">💼 Career Guidance</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get advice on programs, universities, and career prospects in your field of interest.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">📝 Application Help</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Learn about requirements, deadlines, SOPs, LORs, and application strategies.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">💰 Financial Planning</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Explore scholarships, financial aid, and cost of living in different countries.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🌍 Country Insights</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Compare universities and programs across USA, UK, Canada, Australia, and more.
                  </p>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-8">
                Ask me anything to get started!
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {loading && (
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
                  <span className="text-white text-sm">AI</span>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <ChatInput onSend={handleSendMessage} disabled={loading} />
        </div>
      </div>
    </div>
  )
}
