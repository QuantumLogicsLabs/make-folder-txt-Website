import CodeBlock from '../components/CodeBlock.jsx'

const STEPS = [
  {
    n: '01',
    title: 'Check your Node version',
    body: 'make-folder-txt needs Node.js v14.0.0 or higher and nothing else — no runtime dependencies to install alongside it.',
    code: 'node -v',
    label: 'check',
  },
  {
    n: '02',
    title: 'Install it globally',
    body: 'One install, available from any project on the machine afterward.',
    code: 'npm install -g make-folder-txt',
    label: 'install',
  },
  {
    n: '03',
    title: 'Run it from your project root',
    body: 'No arguments needed. It reads the current folder and writes a .txt file named after it, right next to it.',
    code: 'cd my-project\nmake-folder-txt',
    label: 'run',
  },
  {
    n: '04',
    title: 'Tell it what to skip (optional)',
    body: 'Drop a .txtignore in the project root. It reads the same way a .gitignore does — names, wildcards, trailing-slash folder patterns, comments with #.',
    code: 'echo "node_modules/" > .txtignore\necho "*.log" >> .txtignore\necho ".env" >> .txtignore',
    label: '.txtignore',
  },
  {
    n: '05',
    title: 'Confirm it landed',
    body: 'Print the full option list any time you forget a flag name.',
    code: 'make-folder-txt --help',
    label: 'verify',
  },
]

export default function Install() {
  return (
    <section className="wrap block" style={{ maxWidth: 760 }}>
      <div className="section-head">
        <div className="eyebrow">Installation</div>
        <h2>Five steps, in order, start to finish.</h2>
        <p>Each one builds on the last — follow them top to bottom the first time through.</p>
      </div>

      <div className="steps">
        {STEPS.map((s) => (
          <div className="step" key={s.n}>
            <div className="step-num">{s.n}</div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <CodeBlock label={s.label}>{s.code}</CodeBlock>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
