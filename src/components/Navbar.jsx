import { NavLink } from 'react-router-dom'

function Mark() {
  return (
    <svg className="brand-mark" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 6.5h8l2 2h8v10.5H3z" stroke="#1C1B17" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="3" y1="6.5" x2="3" y2="19" stroke="#1C1B17" strokeWidth="1.6" />
      <circle cx="18.5" cy="16" r="2.1" fill="#C1432E" />
    </svg>
  )
}

export default function Navbar() {
  const linkClass = ({ isActive }) => isActive ? 'active' : ''
  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <NavLink to="/" className="brand">
          <Mark />
          make-folder-txt
          <small>CLI</small>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/install" className={linkClass}>Install</NavLink>
          <NavLink to="/docs" className={linkClass}>Docs</NavLink>
          <NavLink to="/output" className={linkClass}>Output</NavLink>
        </nav>
        <a className="nav-cta" href="https://www.npmjs.com/package/make-folder-txt" target="_blank" rel="noreferrer">
          npm install -g
        </a>
      </div>
    </header>
  )
}
