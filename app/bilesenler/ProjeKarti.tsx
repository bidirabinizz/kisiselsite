'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

export interface ProjeKartVerisi {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  github_url?: string;
  live_url?: string;
  status: 'completed' | 'in_progress' | 'code_only';
  image_url?: string;
}

interface ProjeKartiProps {
  proje: ProjeKartVerisi;
  sozluk: {
    nav: { home: string };
    projects: {
      filter_iot: string;
      filter_web: string;
      view_code: string;
      view_live: string;
    };
  };
  gorunum?: 'liste' | 'kart';
}

export default function ProjeKarti({ proje, sozluk, gorunum = 'kart' }: ProjeKartiProps) {
  const params = useParams();
  const lang = params?.lang === 'en' ? 'en' : 'tr';
  const tr = lang === 'tr';

  const kategoriEtiketi =
    proje.category === 'iot' ? sozluk.projects.filter_iot : sozluk.projects.filter_web;

  const durumEtiketi =
    proje.status === 'completed'
      ? tr
        ? 'Tamamlandı'
        : 'Completed'
      : proje.status === 'in_progress'
      ? tr
        ? 'Geliştiriliyor'
        : 'In Progress'
      : tr
      ? 'Sadece Kod'
      : 'Code Only';

  if (gorunum === 'liste') {
    return (
      <article className="bg-card-bg md:bg-transparent border md:border-0 border-card-border p-5 md:p-0 md:py-7 group grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-6 items-start">
        <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-2 md:gap-1 md:pt-1">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
            {kategoriEtiketi}
          </span>
          <span className="text-[11px] font-mono text-accent">
            {durumEtiketi}
          </span>
        </div>

        <div className="md:col-span-9 flex flex-col gap-3">
          {proje.image_url ? (
            <Link
              href={`/${lang}/projeler/${proje.id}`}
              className="block overflow-hidden border border-card-border mb-1 bg-surface-subtle"
            >
              <img
                src={proje.image_url}
                alt={proje.title}
                loading="lazy"
                decoding="async"
                className="w-full h-44 sm:h-52 object-cover group-hover:scale-[1.015] transition-transform duration-300"
              />
            </Link>
          ) : null}

          <h3 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors leading-snug">
            <Link href={`/${lang}/projeler/${proje.id}`}>{proje.title}</Link>
          </h3>

          <p className="text-sm text-muted leading-relaxed line-clamp-2">
            {proje.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-card-border/60 md:border-t-0 md:pt-1">
            <div className="flex flex-wrap gap-1.5">
              {proje.tags.slice(0, 4).map((etiket) => (
                <span
                  key={etiket}
                  className="px-2 py-0.5 bg-surface-subtle text-[11px] font-mono text-muted"
                >
                  {etiket}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5 text-xs font-mono uppercase tracking-wider shrink-0 pt-1 sm:pt-0">
              {proje.github_url && (
                <a
                  href={proje.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-muted hover:text-foreground transition-colors"
                >
                  {sozluk.projects.view_code} ↗
                </a>
              )}
              {proje.live_url ? (
                <a
                  href={proje.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-foreground font-semibold hover:text-accent transition-colors"
                >
                  {sozluk.projects.view_live} ↗
                </a>
              ) : (
                <Link
                  href={`/${lang}/projeler/${proje.id}`}
                  className="py-1 text-foreground font-semibold hover:text-accent transition-colors"
                >
                  {tr ? 'İncele →' : 'Read →'}
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flat-kart flat-hover flex flex-col h-full overflow-hidden group">
      {proje.image_url ? (
        <Link
          href={`/${lang}/projeler/${proje.id}`}
          className="block border-b border-card-border overflow-hidden bg-surface-subtle"
        >
          <img
            src={proje.image_url}
            alt={proje.title}
            loading="lazy"
            decoding="async"
            className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </Link>
      ) : null}

      <div className="p-6 flex flex-col flex-grow gap-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider">
          <span className="text-muted">{kategoriEtiketi}</span>
          <span className="text-accent">{durumEtiketi}</span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors leading-snug">
          <Link href={`/${lang}/projeler/${proje.id}`}>{proje.title}</Link>
        </h3>

        <p className="text-sm text-muted line-clamp-3 leading-relaxed flex-grow">
          {proje.description}
        </p>

        <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-mono text-muted pt-1">
          {proje.tags.slice(0, 5).map((etiket, idx) => (
            <span key={etiket}>
              {etiket}
              {idx < Math.min(proje.tags.length, 5) - 1 ? ' ·' : ''}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-card-border mt-auto text-xs font-mono uppercase tracking-wider">
          <a
            href={proje.github_url || 'https://github.com/bidirabinizz'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-foreground transition-colors"
          >
            {sozluk.projects.view_code} ↗
          </a>

          {proje.live_url ? (
            <a
              href={proje.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
            >
              {sozluk.projects.view_live} ↗
            </a>
          ) : (
            <Link
              href={`/${lang}/projeler/${proje.id}`}
              className="text-foreground hover:text-accent transition-colors"
            >
              {tr ? 'İncele →' : 'Read →'}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
