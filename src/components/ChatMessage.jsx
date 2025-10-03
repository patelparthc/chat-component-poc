import React from 'react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'
import './ChatMessage.css'

const ChatMessage = ({ message }) => {
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return ''
    return new Date(timestamp).toLocaleTimeString()
  }

  // Custom renderer for code blocks
  const renderers = {
    code: ({ node, inline, className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '')
      const language = match ? match[1] : 'text'
      
      return !inline ? (
        <SyntaxHighlighter
          style={oneLight}
          language={language}
          PreTag="div"
          showLineNumbers={true}
          wrapLines={true}
          customStyle={{
            margin: '8px 0',
            borderRadius: '6px',
            fontSize: '12px'
          }}
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code className="inline-code" {...props}>
          {children}
        </code>
      )
    },
    // Custom link renderer that opens links in new window
    a: ({ href, children, ...props }) => {
      const isEmail = href?.startsWith('mailto:') || href?.includes('@')
      const isExternal = href?.startsWith('http')
      
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : '_self'}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className={isEmail ? 'email-link' : 'external-link'}
          {...props}
        >
          {children}
        </a>
      )
    }
  }

  // Function to detect and linkify URLs and emails in plain text
  const linkifyText = (text) => {
    // URL regex
    const urlRegex = /(https?:\/\/[^\s]+)/g
    // Email regex
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
    
    return text
      .split(urlRegex)
      .map((part, index) => {
        if (part.match(urlRegex)) {
          return (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="external-link"
            >
              {part}
            </a>
          )
        }
        // Check for emails in non-URL parts
        return part.split(emailRegex).map((emailPart, emailIndex) => {
          if (emailPart.match(emailRegex)) {
            return (
              <a
                key={`${index}-${emailIndex}`}
                href={`mailto:${emailPart}`}
                className="email-link"
              >
                {emailPart}
              </a>
            )
          }
          return emailPart
        })
      })
      .flat()
  }

  const renderContent = () => {
    switch (message.type) {
      case 'markdown':
        return (
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkBreaks]}
            components={renderers}
            className="markdown-content"
          >
            {message.content}
          </ReactMarkdown>
        )
      
      case 'code':
        return (
          <SyntaxHighlighter
            language={message.language || 'text'}
            style={oneLight}
            showLineNumbers={true}
            wrapLines={true}
            customStyle={{
              margin: 0,
              borderRadius: '6px',
              fontSize: '12px'
            }}
          >
            {message.content}
          </SyntaxHighlighter>
        )
      
      case 'plain':
      default:
        return (
          <div className="plain-content">
            {message.content.split('\n').map((line, index) => (
              <div key={index} className="plain-line">
                {linkifyText(line)}
              </div>
            ))}
          </div>
        )
    }
  }

  const getMessageTypeIcon = () => {
    switch (message.type) {
      case 'markdown':
        return '📝'
      case 'code':
        return '💻'
      case 'plain':
      default:
        return '💬'
    }
  }

  const getSenderIcon = () => {
    return message.sender === 'user' ? '👤' : '🤖'
  }

  const getSenderLabel = () => {
    return message.sender === 'user' ? 'You' : 'Assistant'
  }

  return (
    <div className={`chat-message ${message.type} ${message.sender || 'system'}`}>
      <div className="message-header">
        <div className="message-type">
          <span className="sender-icon">{getSenderIcon()}</span>
          <span className="sender-label">{getSenderLabel()}</span>
          <span className="type-icon">{getMessageTypeIcon()}</span>
          <span className="type-label">{message.type}</span>
        </div>
        {message.timestamp && (
          <span className="timestamp">{formatTimestamp(message.timestamp)}</span>
        )}
      </div>
      
      <div className="message-content">
        {renderContent()}
      </div>
    </div>
  )
}

export default ChatMessage