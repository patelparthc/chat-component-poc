import React, { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'
import './ChatWindow.css'

const ChatWindow = ({ messages }) => {
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>💬 Chat Messages</h3>
        <span className="message-count">{messages.length} messages</span>
      </div>
      
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💭</div>
            <p>No messages yet</p>
            <p className="empty-subtitle">Click "Add Random Message" to start</p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
    </div>
  )
}

export default ChatWindow