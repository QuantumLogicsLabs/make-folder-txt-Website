const MANIFEST = [
  ['Folders', 'node_modules, .git, .next, dist, build, .cache'],
  ['Binary files', 'Images, fonts, video, executables'],
  ['Archives', '.zip, .tar, .gz, .rar, .7z'],
  ['Font files', '.woff, .woff2, .ttf, .eot, .otf'],
  ['Lock files', 'package-lock.json, yarn.lock'],
  ['Large files', 'Anything over 500KB by default'],
  ['System files', '.DS_Store, Thumbs.db, desktop.ini'],
  ['Output file', 'The generated foldername.txt itself, to avoid infinite loops'],
  ['.txtignore', 'Whatever you list in your own .txtignore'],
]

export default function Output() {
  return (
    <>
      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">Output format</div>
          <h2>One file, two sections: the map, then the contents.</h2>
          <p>A folder tree up top so you can see the shape of the project at a glance, then every file's contents below it, clearly labeled.</p>
        </div>

        <div className="printer">
          <div className="sprocket-rail" aria-hidden="true" />
          <div className="printer-feed" style={{ minHeight: 'auto' }}>
            <div className="ink">================================================================</div>
            <div className="tag">PROJECT STRUCTURE</div>
            <div className="ink">================================================================</div>
            <div className="faint">Root: /home/user/my-project</div>
            <div>{'\u00A0'}</div>
            <div className="ink">my-project/</div>
            <div>├── src/</div>
            <div>│   ├── controllers/</div>
            <div>│   │   └── userController.js</div>
            <div>│   ├── models/</div>
            <div>│   │   └── User.js</div>
            <div>│   └── index.js</div>
            <div className="faint">├── node_modules/  [skipped]</div>
            <div>├── package.json</div>
            <div>└── README.md</div>
            <div>{'\u00A0'}</div>
            <div className="faint">Total files: 5</div>
            <div>{'\u00A0'}</div>
            <div className="ink">================================================================</div>
            <div className="tag">FILE CONTENTS</div>
            <div className="ink">================================================================</div>
            <div>{'\u00A0'}</div>
            <div className="faint">----------------------------------------------------------------</div>
            <div className="tag">FILE: /src/index.js</div>
            <div className="faint">----------------------------------------------------------------</div>
            <div className="ink">const express = require('express');</div>
            <div className="faint">...</div>
          </div>
          <div className="sprocket-rail" aria-hidden="true" />
        </div>
      </section>

      <div className="perforation" />

      <section className="wrap block">
        <div className="section-head">
          <div className="eyebrow">What gets skipped</div>
          <h2>The tool is opinionated about clutter, on purpose.</h2>
          <p>Anything left out is still noted in the dump as <code>[binary / skipped]</code>, so the printout never hides what it left behind.</p>
        </div>

        <table className="manifest">
          <thead>
            <tr><th>Category</th><th>What it covers</th></tr>
          </thead>
          <tbody>
            {MANIFEST.map(([cat, detail]) => (
              <tr key={cat}>
                <td className="cat">{cat}</td>
                <td>{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
