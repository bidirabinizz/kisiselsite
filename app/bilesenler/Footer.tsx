interface FooterProps {
  dil: 'tr' | 'en';
}

export default function Footer({ dil }: FooterProps) {
  const guncelYil = new Date().getFullYear();

  return (
    <footer className="w-full py-8 mt-auto border-t border-card-border">
      <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>
          © {guncelYil} Bahadır Büyüktopaç
          {dil === 'tr' ? ' · Uzunköprü, Edirne' : ' · Uzunköprü, Turkey'}
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/bidirabinizz"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
