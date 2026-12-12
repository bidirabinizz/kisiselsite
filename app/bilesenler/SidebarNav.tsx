'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

interface SidebarNavProps {
  dil: 'tr' | 'en';
  sozluk: {
    nav: {
      home: string;
      projects: string;
      about: string;
      contact: string;
    };
    hero: {
      role: string;
      description: string;
      cta_contact: string;
    };
  };
  children: React.ReactNode;
}

export default function SidebarNav({ dil, sozluk, children }: SidebarNavProps) {
  const [tema, setTema] = useState<'dark' | 'light'>('light');
  const [aktifBolum, setAktifBolum] = useState<string>('projeler');
  const [mobilMenuAcik, setMobilMenuAcik] = useState(false);
  const yolIsmi = usePathname();
  const yonlendirici = useRouter();
  const tr = dil === 'tr';

  const adminSayfasiMi = yolIsmi.includes('/admin');
  const anaSayfaMi = yolIsmi === `/${dil}` || yolIsmi === `/${dil}/`;
  const projelerSayfasiMi = yolIsmi.includes('/projeler');

  useEffect(() => {
    const kayitliTema = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const varsayilanTema = kayitliTema || 'light';
    setTema(varsayilanTema);
    document.documentElement.classList.toggle('dark', varsayilanTema === 'dark');
  }, []);

  useEffect(() => {
    if (!mobilMenuAcik) return;
    const escDinle = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobilMenuAcik(false);
    };
    window.addEventListener('keydown', escDinle);
    return () => window.removeEventListener('keydown', escDinle);
  }, [mobilMenuAcik]);

  useEffect(() => {
    if (!anaSayfaMi) return;

    const bolumler = ['projeler', 'hakkimda', 'yetenekler', 'iletisim'];
    const gozlemci = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAktifBolum(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 }
    );

    bolumler.forEach((id) => {
      const el = document.getElementById(id);
      if (el) gozlemci.observe(el);
    });

    return () => gozlemci.disconnect();
  }, [anaSayfaMi]);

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

    setMobilMenuAcik(false);
    yonlendirici.push(parcalar.join('/') || `/${hedefDil}`);
  };

  if (adminSayfasiMi) {
    return (
      <main className="min-h-screen w-full max-w-6xl mx-auto px-6 py-8 sm:py-10">
        {children}
      </main>
    );
  }

  const navLinkleri = [
    { id: 'projeler', etiket: sozluk.nav.projects, href: `/${dil}#projeler` },
    { id: 'hakkimda', etiket: sozluk.nav.about, href: `/${dil}#hakkimda` },
    { id: 'yetenekler', etiket: tr ? 'Teknolojiler' : 'Tech Stack', href: `/${dil}#yetenekler` },
    { id: 'iletisim', etiket: sozluk.nav.contact, href: `/${dil}#iletisim` },
  ];

  const guncelYil = new Date().getFullYear();

  return (
    <div className="min-h-screen w-full max-w-[1440px] mx-auto flex flex-col lg:grid lg:grid-cols-12">
      {/* Mobil & Tablet Sade Tek Satır Üst Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-nav-bg backdrop-blur-md border-b border-card-border">
        <div className="px-6 sm:px-8 h-14 flex items-center justify-between">
          <Link
            href={`/${dil}`}
            onClick={() => setMobilMenuAcik(false)}
            className="text-sm font-mono font-semibold tracking-tight text-foreground"
          >
            B.B.
          </Link>

          <button
            onClick={() => setMobilMenuAcik(!mobilMenuAcik)}
            className="h-9 px-3.5 border border-card-border bg-background text-xs font-mono uppercase tracking-wider text-foreground hover:border-foreground transition-colors cursor-pointer"
            aria-expanded={mobilMenuAcik}
            aria-label={tr ? 'Menü' : 'Menu'}
          >
            {mobilMenuAcik ? (tr ? 'Kapat' : 'Close') : tr ? 'Menü' : 'Menu'}
          </button>
        </div>

        {/* Mobil/Tablet Açılır Menü */}
        {mobilMenuAcik && (
          <>
            <div
              className="fixed inset-0 top-14 bg-black/30 z-30"
              onClick={() => setMobilMenuAcik(false)}
              aria-hidden="true"
            />
            <div className="relative z-40 bg-background border-b border-card-border px-6 sm:px-8 py-6 flex flex-col gap-5 shadow-xl">
              <nav className="flex flex-col">
                {navLinkleri.map((item) => {
                  const aktif =
                    (anaSayfaMi && aktifBolum === item.id) ||
                    (projelerSayfasiMi && item.id === 'projeler');
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobilMenuAcik(false)}
                      className={`py-3.5 text-base border-b border-card-border/70 flex items-center justify-between ${
                        aktif ? 'text-accent font-semibold' : 'text-foreground font-medium'
                      }`}
                    >
                      <span>{item.etiket}</span>
                      <span className="text-xs font-mono text-muted">→</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={dilDegistir}
                  className="py-2.5 border border-card-border text-xs font-mono uppercase tracking-wider text-foreground cursor-pointer"
                >
                  {dil === 'tr' ? 'Dil: EN' : 'Lang: TR'}
                </button>
                <button
                  onClick={temaDegistir}
                  className="py-2.5 border border-card-border text-xs font-mono uppercase tracking-wider text-foreground cursor-pointer"
                >
                  {tema === 'dark'
                    ? tr
                      ? 'Tema: Açık'
                      : 'Theme: Light'
                    : tr
                    ? 'Tema: Koyu'
                    : 'Theme: Dark'}
                </button>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Sol Panel (Masaüstünde Sabit, Tablette 2 Sütunlu Üst Blok, Mobilde Ferah Giriş) */}
      <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-0 lg:h-screen border-b lg:border-b-0 lg:border-r border-card-border flex flex-col justify-between px-6 sm:px-8 lg:px-12 pt-10 pb-10 sm:py-12 lg:py-14">
        <div className="flex flex-col gap-8">
          {/* Masaüstü Üst Meta */}
          <div className="hidden lg:flex items-center justify-between text-xs font-mono text-muted">
            <span>UZUNKÖPRÜ / EDİRNE</span>
            <div className="flex items-center gap-3">
              <button
                onClick={dilDegistir}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                {dil === 'tr' ? 'EN' : 'TR'}
              </button>
              <span className="text-card-border">/</span>
              <button
                onClick={temaDegistir}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                {tema === 'dark' ? (tr ? 'AÇIK' : 'LIGHT') : tr ? 'KOYU' : 'DARK'}
              </button>
            </div>
          </div>

          {/* İsim & Rol — Tablette (md) 2 sütunlu, mobilde temiz dikey */}
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-1 gap-7 md:gap-8 lg:gap-3 items-end lg:items-start">
            <div className="md:col-span-7 lg:col-span-1 flex flex-col gap-3">
              <span className="lg:hidden text-[11px] font-mono uppercase tracking-[0.12em] text-muted">
                Uzunköprü / Edirne
              </span>
              <Link href={`/${dil}`} className="inline-block">
                <h1 className="text-[34px] sm:text-4xl lg:text-[42px] xl:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-foreground">
                  {tr ? 'Bahadır' : 'Bahadir'}
                  <br />
                  {tr ? 'Büyüktopaç' : 'Buyuktopac'}
                </h1>
              </Link>
              <p className="text-sm font-medium text-foreground/90 pt-0.5">
                {sozluk.hero.role}
              </p>
              <p className="text-sm text-muted leading-relaxed max-w-md lg:max-w-sm">
                {sozluk.hero.description}
              </p>
            </div>

            {/* Mobil & Tablet Aksiyon Butonları */}
            <div className="md:col-span-5 lg:hidden grid grid-cols-2 sm:flex sm:flex-wrap md:justify-end items-center gap-3">
              <a
                href="/bahadircv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center px-4 py-3 bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity"
              >
                {sozluk.hero.cta_contact} ↗
              </a>
              <Link
                href={`/${dil}/projeler`}
                className="text-center px-4 py-3 border border-card-border text-foreground text-xs font-mono uppercase tracking-wider hover:border-foreground transition-colors"
              >
                {tr ? 'Arşiv' : 'Archive'}
              </Link>
            </div>
          </div>

          {/* Masaüstü Dikey Navigasyon */}
          <nav className="hidden lg:flex flex-col gap-2.5 pt-4" aria-label="Bölümler">
            {navLinkleri.map((item) => {
              const aktif =
                (anaSayfaMi && aktifBolum === item.id) ||
                (projelerSayfasiMi && item.id === 'projeler');

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group flex items-center gap-3 text-sm transition-colors py-1 ${
                    aktif ? 'text-foreground font-semibold' : 'text-muted hover:text-foreground'
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-200 ${
                      aktif
                        ? 'w-10 bg-accent'
                        : 'w-5 bg-card-border group-hover:w-8 group-hover:bg-foreground'
                    }`}
                  />
                  <span>{item.etiket}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Masaüstü Alt Aksiyonlar & Sosyal Linkler */}
        <div className="hidden lg:flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/bahadircv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity"
            >
              {sozluk.hero.cta_contact} ↗
            </a>
            <Link
              href={`/${dil}/projeler`}
              className="px-4 py-2 border border-card-border text-foreground text-xs font-mono uppercase tracking-wider hover:border-foreground transition-colors"
            >
              {tr ? 'Arşiv' : 'Archive'}
            </Link>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-card-border text-xs font-mono text-muted">
            <div className="flex items-center gap-4">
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
            <span>© {guncelYil}</span>
          </div>
        </div>
      </aside>

      {/* Sağ Geniş İçerik Akışı */}
      <main className="lg:col-span-7 xl:col-span-8 flex-grow px-6 sm:px-8 lg:px-14 xl:px-20 py-12 sm:py-14 lg:py-16 min-w-0">
        {children}
      </main>

      {/* Mobil & Tablet Alt Footer */}
      <footer className="lg:hidden border-t border-card-border px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted">
        <span>© {guncelYil} Bahadır Büyüktopaç</span>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/bidirabinizz"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 hover:text-foreground transition-colors"
          >
            X
          </a>
        </div>
      </footer>
    </div>
  );
}
