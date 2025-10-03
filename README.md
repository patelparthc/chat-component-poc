# Chat Component POC

A React-based chat component demonstration that showcases markdown rendering, syntax highlighting, and various message types.

## Features

✅ **Multiple Message Types**

- **Markdown messages** - Full markdown support with GFM (GitHub Flavored Markdown)
- **Code blocks** - Syntax highlighting for multiple programming languages
- **Plain text** - Preserves indentation and whitespace

✅ **Syntax Highlighting**

- Powered by `react-syntax-highlighter` with Prism
- Line numbers for code blocks
- Support for JavaScript, Python, JSON, CSS, HTML, and more

✅ **Smart Link Detection**

- Auto-detects URLs and makes them clickable
- Email addresses become mailto links
- External links open in new windows
- Proper link styling and hover effects

✅ **Responsive Design**

- Mobile-friendly chat window
- Smooth animations and transitions
- Gradient backgrounds and modern UI

✅ **Text Formatting**

- Respects pre-indented spaces in plain text
- Preserves line breaks and formatting
- Monospace font for plain text content

## Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **react-markdown** - Markdown rendering with plugin support
- **react-syntax-highlighter** - Code syntax highlighting
- **remark-gfm** - GitHub Flavored Markdown support
- **remark-breaks** - Line break support

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

## Usage

- Click **"➕ Add Random Message"** to generate different types of sample messages
- Click **"🗑️ Clear All Messages"** to clear the chat window
- Messages display with type indicators and timestamps
- Hover over messages for subtle animations

## Message Types

### Markdown Messages 📝

- Headers, lists, tables, blockquotes
- **Bold**, _italic_, `inline code`
- Links and email addresses
- Code blocks with syntax highlighting

### Code Messages 💻

- Pure code content with syntax highlighting
- Line numbers and proper formatting
- Language detection and styling

### Plain Text Messages 💬

- Preserves indentation and whitespace
- Auto-detects and linkifies URLs/emails
- Monospace font for better readability

## Customization

The component is highly customizable:

- **Themes**: Modify CSS files for different color schemes
- **Syntax highlighting**: Change the style in `ChatMessage.jsx`
- **Message types**: Add new message types in the sample data
- **Styling**: Update CSS for different layouts and animations

## Browser Support

- Modern browsers with ES6+ support
- Mobile Safari and Chrome
- Desktop Chrome, Firefox, Safari, Edge

## License

MIT License - feel free to use in your projects!
