import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { DOWNLOAD_URL, RELEASES_URL, REPO_URL } from "../site";

export function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/favicon.svg" width="36" height="36" alt="" />
      DevClip
    </a>
  );
}

export function DownloadButton({ small = false }: { small?: boolean }) {
  return (
    <a className="download" href={DOWNLOAD_URL}>
      {small ? (
        <Download size={17} />
      ) : (
        <span className="windows" aria-hidden />
      )}
      {small ? "Download free" : "Download for Windows"}
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <nav
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <Brand />
        <div
          className="links"
          data-open={open}
          id="navigation"
          onClick={() => setOpen(false)}
        >
          <a href="#features">Features</a>
          <a href="#screen">Ask screen</a>
          <a href="#focus">Focus Grove</a>
          <a href="#faq">FAQ</a>
          <a href={RELEASES_URL}>Changelog</a>
        </div>
        <div className="nav-end">
          <a className="source" href={REPO_URL}>
            GitHub ↗
          </a>
          <DownloadButton small />
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
