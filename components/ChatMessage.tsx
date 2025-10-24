'use client'

import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex items-start space-x-3 message-slide-in ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser 
          ? 'bg-gray-300 dark:bg-gray-700' 
          : 'bg-primary-600'
      }`}>
        <span className="text-white text-sm font-medium">
          {isUser ? 'U' : 'AI'}
        </span>
      </div>

      <div className={`flex-1 ${isUser ? 'flex justify-end' : ''}`}>
        <div className={`rounded-lg p-4 max-w-3xl ${
          isUser
            ? 'bg-primary-600 text-white'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
        }`}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none 
                          prose-headings:font-semibold prose-headings:mt-4 prose-headings:mb-2
                          prose-p:my-2 prose-p:leading-relaxed
                          prose-ul:my-2 prose-ul:list-disc prose-ul:pl-5
                          prose-ol:my-2 prose-ol:list-decimal prose-ol:pl-5
                          prose-li:my-1
                          prose-strong:font-semibold prose-strong:text-gray-900 dark:prose-strong:text-gray-100
                          prose-code:text-primary-600 dark:prose-code:text-primary-400
                          prose-code:bg-gray-200 dark:prose-code:bg-gray-700
                          prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                          prose-pre:bg-gray-900 prose-pre:text-gray-100">
              <ReactMarkdown
                components={{
                  code(props) {
                    const { node, inline, className, children, ...rest } = props as any
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        {...rest}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...rest}>
                        {children}
                      </code>
                    )
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
          <div className={`text-xs mt-2 ${isUser ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'}`}>
            {message.timestamp.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  )
}

