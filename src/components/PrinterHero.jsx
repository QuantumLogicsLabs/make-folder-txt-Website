const LINES = [
  { t: 'my-app/', c: 'ink' },
  { t: '├── src/', c: '' },
  { t: '│   ├── index.js', c: '' },
  { t: '│   └── utils/', c: '' },
  { t: '├── node_modules/  [skipped]', c: 'faint' },
  { t: '└── package.json', c: '' },
  { t: '', c: '' },
  { t: '--------------------------------', c: 'faint' },
  { t: 'FILE: /src/index.js', c: 'tag' },
  { t: '--------------------------------', c: 'faint' },
  { t: "const app = require('express')()", c: 'ink' },
  { t: 'app.listen(3000)', c: 'ink' },
]

export default function PrinterHero() {
  return (
    <div className="printer">
      <div className="sprocket-rail" aria-hidden="true" />
      <div className="printer-feed">
        {LINES.map((line, i) => (
          <div
            key={i}
            className={`printer-line ${line.c}`}
            style={{ animationDelay: `${0.25 + i * 0.16}s` }}
          >
            {line.t || '\u00A0'}
          </div>
        ))}
        <span className="cursor" style={{ animationDelay: `${0.25 + LINES.length * 0.16}s` }} />
      </div>
      <div className="sprocket-rail" aria-hidden="true" />
    </div>
  )
}
