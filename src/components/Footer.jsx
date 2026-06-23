export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="perforation" />
      <div className="wrap footer-inner">
        <div className="stamp">
          MAKE-FOLDER-TXT · MIT LICENSE · BUILT BY MUHAMMAD SAAD AMIN · PRINTED{" "}
          {new Date().getFullYear()}
        </div>
        <div className="footer-links">
          <a
            href="https://www.npmjs.com/package/make-folder-txt"
            target="_blank"
            rel="noreferrer"
          >
            npm
          </a>
          <a
            href="https://github.com/SENODROOM/make-folder-txt"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            license
          </a>
        </div>
      </div>
    </footer>
  );
}
