import { useState } from 'react'

export default function CodeBlock({ label = 'terminal', code, children }) {
  const [copied, setCopied] = useState(false)
  const text = code ?? children

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(text).trim())
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="code-block">
      <div className="code-block-bar">
        <span>{label}</span>
        <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopy}>
          {copied ? 'copied ✓' : 'copy'}
        </button>
      </div>
      <pre>{text}</pre>
    </div>
  )
}
