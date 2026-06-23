import CodeBlock from '../components/CodeBlock.jsx'

const INDEX = [
  ['help', 'Get help'],
  ['copy', 'Copy to clipboard'],
  ['force', 'Force include everything'],
  ['size', 'File size control'],
  ['split', 'Output splitting'],
  ['reverse', 'Reverse mode'],
  ['filter', 'Ignore & only'],
  ['txtignore', '.txtignore'],
]

export default function Docs() {
  return (
    <div className="wrap docs-layout">
      <nav className="binder-index">
        {INDEX.map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>

      <div>
        <div className="section-head" style={{ marginBottom: 48 }}>
          <div className="eyebrow">Reference</div>
          <h2>Every flag, what it changes, and why you'd reach for it.</h2>
        </div>

        <div className="flag-entry" id="help">
          <h3>Get help <span className="tab">--help</span></h3>
          <p>Print the full option list with examples, straight from the terminal. <code>-h</code> works as a shorthand, and <code>--version</code> / <code>-v</code> print the installed version.</p>
          <CodeBlock label="help">{`make-folder-txt --help      # show all options and examples\nmake-folder-txt -h          # short version of help\nmake-folder-txt --version   # show version info`}</CodeBlock>
        </div>

        <div className="flag-entry" id="copy">
          <h3>Copy to clipboard <span className="tab">--copy</span></h3>
          <p>Generates the dump and places it straight on the system clipboard instead of only writing a file — paste it directly into an AI chat, an email, or a doc. Works on Windows, macOS, and Linux, though Linux needs <code>xclip</code> or <code>xsel</code> installed.</p>
          <CodeBlock label="copy">{`make-folder-txt --copy\nmake-folder-txt --copy --ignore-folder node_modules`}</CodeBlock>
          <p className="note">Not compatible with --split-method — splitting produces multiple files, and a clipboard only holds one.</p>
        </div>

        <div className="flag-entry" id="force">
          <h3>Force include everything <span className="tab">--force</span></h3>
          <p>Overrides every ignore pattern at once: node_modules, binaries, anything in .txtignore, files past the 500KB limit, system files — all of it goes in. Reach for this when you need a truly complete, unfiltered dump.</p>
          <CodeBlock label="force">{`make-folder-txt --force\nmake-folder-txt --force --copy`}</CodeBlock>
        </div>

        <div className="flag-entry" id="size">
          <h3>File size control <span className="tab">--skip-large / --no-skip</span></h3>
          <p>Files over 500KB are skipped by default. Move that ceiling with --skip-large, accepting B, KB, MB, GB, or TB and decimal values like 1.5MB — or remove the ceiling entirely with --no-skip.</p>
          <CodeBlock label="size">{`make-folder-txt --skip-large 400KB    # more restrictive\nmake-folder-txt --skip-large 10MB     # more permissive\nmake-folder-txt --no-skip             # no limit at all`}</CodeBlock>
        </div>

        <div className="flag-entry" id="split">
          <h3>Output splitting <span className="tab">--split-method</span></h3>
          <p>Once a project outgrows a single printout, split it three ways: <code>folder</code> writes one file per top-level folder, <code>file</code> writes one per source file, and <code>size</code> breaks the output into parts once it crosses a threshold you set with --split-size.</p>
          <CodeBlock label="split">{`make-folder-txt --split-method folder\nmake-folder-txt --split-method file\nmake-folder-txt --split-method size --split-size 5MB`}</CodeBlock>
          <p className="note">Folder method writes projectname-foldername.txt · file method writes projectname-filename.txt · size method writes projectname-part-1.txt, part-2.txt, and so on.</p>
        </div>

        <div className="flag-entry" id="reverse">
          <h3>Reverse mode <span className="tab">--reverse</span></h3>
          <p>Hands you back the original folder. Point it at any dump make-folder-txt produced and it recreates every file inside a new folder named after that dump. Existing files are left alone unless you add --force.</p>
          <CodeBlock label="reverse">{`make-folder-txt --reverse                 # restore from <current-folder>.txt\nmake-folder-txt --reverse my-project.txt  # restore from a specific dump\nmake-folder-txt --reverse my-project.txt --force  # overwrite existing files`}</CodeBlock>
        </div>

        <div className="flag-entry" id="filter">
          <h3>Ignore &amp; only <span className="tab">--ignore-folder / --only-folder</span></h3>
          <p>Name exactly what to leave out, or flip it around and name the only things to keep — everything else gets ignored. Shorthand flags exist for all four: <code>-ifo</code>, <code>-ifi</code>, <code>-ofo</code>, <code>-ofi</code>.</p>
          <CodeBlock label="filter">{`make-folder-txt --ignore-folder examples docs\nmake-folder-txt --ignore-file .env secrets.txt\nmake-folder-txt --only-folder src docs\nmake-folder-txt --only-file package.json README.md`}</CodeBlock>
        </div>

        <div className="flag-entry" id="txtignore">
          <h3>.txtignore file</h3>
          <p>Works exactly like a .gitignore. Drop one in your project root and it's picked up automatically — no flag required. Supports plain names, wildcards like <code>*.log</code> or <code>temp-*</code>, trailing-slash folder patterns, and # comments.</p>
          <CodeBlock label=".txtignore">{`node_modules/\n*.log\n.env\ncoverage/\n# anything after a hash is a comment`}</CodeBlock>
        </div>
      </div>
    </div>
  )
}
