import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock.jsx'
import PrinterHero from '../components/PrinterHero.jsx'
import VideoEmbed from '../components/VideoEmbed.jsx'

const FEATURES = [
  { glyph: '$_', title: 'One command, no setup', body: 'Run it from inside any project folder. No flags, no config file, no arguments required to get a clean dump.' },
  { glyph: '#!', title: '.txtignore support', body: 'Drop a .txtignore in your root and it behaves exactly like .gitignore — wildcards, comments, folder patterns, all of it.' },
  { glyph: '±', title: 'Size control', body: 'Skip anything over 500KB by default, raise the ceiling with --skip-large, or pull in everything with --no-skip.' },
  { glyph: '‖', title: 'Output splitting', body: 'Break one giant dump into pieces by folder, by file, or by size — useful once a project outgrows a single printout.' },
  { glyph: '⇄', title: 'Reverse mode', body: 'Hand it a dump it made earlier and --reverse rebuilds the original folder structure, files and all.' },
  { glyph: '⧉', title: 'Straight to clipboard', body: '--copy skips the file entirely and puts the dump right where you need it — ready to paste into a chat.' },
]

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="eyebrow">Zero-dependency CLI</div>
          <h1>
            Turn any folder into<br />one readable <span className="hl">printout.</span>
          </h1>
          <p className="sub">
            make-folder-txt walks your project, skips the junk, and prints every file into a single
            .txt — ready to paste into an AI chat, a teammate's inbox, or a code review.
          </p>

          <div style={{ marginTop: 24, maxWidth: 380 }}>
            <CodeBlock label="install">npm install -g make-folder-txt</CodeBlock>
          </div>

          <div className="hero-actions">
            <Link to="/docs" className="stamp-btn">Read the docs</Link>
            <Link to="/install" className="stamp-btn ghost">Installation guide</Link>
          </div>

          <div className="stat-row">
            <div className="stat"><b>0</b><span>runtime deps</span></div>
            <div className="stat"><b>3</b><span>platforms</span></div>
            <div className="stat"><b>500KB</b><span>default cutoff</span></div>
          </div>
        </div>

        <PrinterHero />
      </section>

      <div className="perforation" />

      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">What it does</div>
          <h2>Built for the parts of sharing code that actually hurt.</h2>
          <p>No zipping, no granting repo access, no copy-pasting forty files one at a time.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="glyph">{f.glyph}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="perforation" />

      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">Try it now</div>
          <h2>A few commands worth knowing on day one.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <CodeBlock label="copy to clipboard">make-folder-txt --copy</CodeBlock>
          <CodeBlock label="include everything">make-folder-txt --force</CodeBlock>
          <CodeBlock label="raise the size limit">make-folder-txt --skip-large 5MB</CodeBlock>
          <CodeBlock label="split by folder">make-folder-txt --split-method folder</CodeBlock>
        </div>
      </section>

      <div className="perforation" />

      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">Watch it run</div>
          <h2>Prefer to watch? Here's the walkthrough.</h2>
          <p>A full pass through installing the CLI and running it against a real project.</p>
        </div>
        <VideoEmbed videoId="-Vd3DJZWKEE" start={73} title="make-folder-txt video guide" />
      </section>

      <div className="perforation" />

      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">Real-world examples</div>
          <h2>Same command, every operating system.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div className="term-window">
            <div className="term-titlebar">
              <span className="dot" /><span className="dot" /><span className="dot" />
              <span>powershell — windows</span>
            </div>
            <div className="term-body">
              <div><span className="prompt">PS&gt;</span> cd "C:\Web Development\my-app\backend"</div>
              <div><span className="prompt">PS&gt;</span> make-folder-txt</div>
              <div className="out"># → backend.txt created, ready to paste into any AI chat</div>
            </div>
          </div>
          <div className="term-window">
            <div className="term-titlebar">
              <span className="dot" /><span className="dot" /><span className="dot" />
              <span>zsh — macos / linux</span>
            </div>
            <div className="term-body">
              <div><span className="prompt">$</span> cd /home/user/projects/my-app</div>
              <div><span className="prompt">$</span> make-folder-txt</div>
              <div className="out"># → my-app.txt created</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
