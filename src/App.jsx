import React, { useState } from 'react'
import ChatWindow from './components/ChatWindow'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    // Start with a few demo messages
    {
      id: 1,
      type: 'plain',
      sender: 'user',
      content: `Hi! Can you help me understand markdown?`,
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    },
    {
      id: 2,
      type: 'markdown',
      sender: 'system',
      content: `# Hello! 👋

I'd be happy to help you with **markdown**! Here are some basics:

- **Bold text**: \`**text**\`
- *Italic text*: \`*text*\`
- \`Inline code\`: \`\\\`code\\\`\`
- [Links](https://example.com): \`[text](url)\`

> Markdown makes formatting text easy and readable!`,
      timestamp: new Date(Date.now() - 240000) // 4 minutes ago
    }
  ])

  // Sample messages with different content types
  const sampleMessages = [
    {
      id: 1,
      type: 'plain',
      sender: 'user',
      content: `Hi! Can you help me understand markdown?`
    },
    {
      id: 2,
      type: 'markdown',
      sender: 'system',
      content: `# Hello! 👋

I'd be happy to help you with **markdown**! Here are some basics:

- **Bold text**: \`**text**\`
- *Italic text*: \`*text*\`
- \`Inline code\`: \`\\\`code\\\`\`
- [Links](https://example.com): \`[text](url)\`

> Markdown makes formatting text easy and readable!`
    },
    {
      id: 3,
      type: 'plain',
      sender: 'user',
      content: `Great! Can you show me a code example?`
    },
    {
      id: 4,
      type: 'code',
      sender: 'system',
      content: `function greetUser(name) {
    const message = \`Hello, \${name}!\`;
    console.log(message);
    return message;
}

// Usage
greetUser("Developer");`,
      language: 'javascript'
    },
    {
      id: 5,
      type: 'plain',
      sender: 'user',
      content: `Perfect! What about preserving indentation?
    
    Like this:
        - Level 1
            - Level 2
                - Level 3
    
    And links: https://github.com
    Email: test@example.com`
    },
    {
      id: 6,
      type: 'markdown',
      sender: 'system',
      content: `## Text Formatting ✨

Yes! The chat preserves **indentation** and automatically detects:

### Links & Emails:
- URLs become clickable links
- Email addresses become mailto links
- External links open in new tabs

### Code Blocks:
\`\`\`python
def calculate_sum(a, b):
    """Calculate sum of two numbers."""
    result = a + b
    print(f"Sum of {a} and {b} is {result}")
    return result

# Example usage
total = calculate_sum(10, 20)
\`\`\`

### Features:
- ✅ Syntax highlighting
- ✅ Line numbers
- ✅ Multiple languages supported`
    },
    {
      id: 7,
      type: 'plain',
      sender: 'user',
      content: `Awesome! This looks great 😊`
    },
    {
      id: 8,
      type: 'markdown',
      sender: 'system',
      content: `## JSON Configuration Example

Here's how you might configure this chat component:

\`\`\`json
{
  "chatConfig": {
    "theme": "modern",
    "features": {
      "markdown": true,
      "syntaxHighlighting": true,
      "linkDetection": true,
      "preserveWhitespace": true
    },
    "ui": {
      "showTimestamps": true,
      "showSenderInfo": true,
      "maxHeight": "600px"
    }
  }
}
\`\`\`

📧 **Contact**: support@chatpoc.com  
🌐 **Website**: https://chatpoc.example.com`
    }
  ]

  const addRandomMessage = () => {
    const randomMessage = sampleMessages[Math.floor(Math.random() * sampleMessages.length)]
    const newMessage = {
      ...randomMessage,
      id: Date.now(),
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const clearMessages = () => {
    setMessages([])
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Chat Component POC</h1>
        <p>A demonstration of markdown rendering with syntax highlighting</p>
      </div>
      
      <div className="controls">
        <button onClick={addRandomMessage} className="add-button">
          💬 Send Random Message
        </button>
        <button onClick={clearMessages} className="clear-button">
          🗑️ Clear Chat
        </button>
      </div>

      <ChatWindow messages={messages} />
    </div>
  )
}

export default App