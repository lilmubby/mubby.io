function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Mubarak Yahaya</p>
        <a href="#top" className="font-mono text-xs transition-colors duration-200 hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

export default Footer;
