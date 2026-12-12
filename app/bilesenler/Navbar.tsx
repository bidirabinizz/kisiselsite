'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

interface NavbarProps {
  dil: 'tr' | 'en';
  sozluk: {
    nav: {
      home: string;
      projects: string;
      about: string;
      contact: string;
    };
  };
}

export default function Navbar({ dil, sozluk }: NavbarProps) {
  const [tema, setTema] = useState<'dark' | 'light'>('dark');
  const yolIsmi = usePathname();
  const yonlendirici = useRouter();

  useEffect(() => {
    const kayitliTema = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const varsayilanTema =
      kayitliTema ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    setTema(varsayilanTema);
    document.documentElement.classList.toggle('dark', varsayilanTema === 'dark');
  }, []);

  const temaDegistir = () => {
    const yeniTema = tema === 'dark' ? 'light' : 'dark';
    setTema(yeniTema);
    localStorage.setItem('theme', yeniTema);
    document.documentElement.classList.toggle('dark', yeniTema === 'dark');
  };

  const dilDegistir = () => {
    const hedefDil = dil === 'tr' ? 'en' : 'tr';
    document.cookie = `NEXT_LOCALE=${hedefDil};path=/;max-age=${60 * 60 * 24 * 365}`;

    const parcalar = yolIsmi.split('/');
    if (parcalar[1] === 'tr' || parcalar[1] === 'en') {
      parcalar[1] = hedefDil;
    } else {
      parcalar.unshift('', hedefDil);
    }

    yonlendirici.push(parcalar.join('/') || `/${hedefDil}`);
  };

  const linkAktifMi = (yol: string) => {
    const dilsizYol = yolIsmi.replace(/^\/(tr|en)/, '') || '/';
    if (yol === '/') return dilsizYol === '/';
    return dilsizYol.startsWith(yol);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-nav-bg backdrop-blur-sm border-b border-card-border">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href={`/${dil}`}
          className="text-sm font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity"
        >
          bahadır büyüktopaç
        </Link>

        <div className="flex items-center gap-5 text-xs sm:text-sm">
          <nav className="flex items-center gap-4 sm:gap-5">
            <Link
              href={`/${dil}/projeler`}
              className={`transition-colors ${
                linkAktifMi('/projeler')
                  ? 'text-foreground font-medium'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {sozluk.nav.projects}
            </Link>
            <Link
              href={`/${dil}#hakkimda`}
              className="text-muted hover:text-foreground transition-colors hidden sm:inline"
            >
              {sozluk.nav.about}
            </Link>
            <Link
              href={`/${dil}#iletisim`}
              className="text-muted hover:text-foreground transition-colors"
            >
              {sozluk.nav.contact}
            </Link>
          </nav>

          <span className="h-3.5 w-px bg-card-border" aria-hidden="true" />

          <div className="flex items-center gap-3">
            <button
              onClick={dilDegistir}
              className="font-mono text-xs text-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label={dil === 'tr' ? 'Switch to English' : "Türkçe'ye geç"}
            >
              {dil === 'tr' ? 'EN' : 'TR'}
            </button>

            <button
              onClick={temaDegistir}
              className="text-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label={dil === 'tr' ? 'Temayı değiştir' : 'Toggle theme'}
            >
              {tema === 'dark' ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
