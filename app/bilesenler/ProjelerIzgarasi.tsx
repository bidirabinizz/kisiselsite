'use client';

import { useState } from 'react';
import ProjeKarti, { type ProjeKartVerisi } from './ProjeKarti';

interface ProjelerIzgarasiProps {
  projeler: ProjeKartVerisi[];
  sozluk: {
    nav: { home: string; projects: string };
    projects: {
      filter_all: string;
      filter_web: string;
      filter_iot: string;
      view_code: string;
      view_live: string;
    };
  };
}

export default function ProjelerIzgarasi({ projeler, sozluk }: ProjelerIzgarasiProps) {
  const [aktifFiltre, setAktifFiltre] = useState<'all' | 'web' | 'iot'>('all');

  const filtrelenmisProjeler = projeler.filter((proje) => {
    if (aktifFiltre === 'all') return true;
    return proje.category === aktifFiltre;
  });

  const kategoriler = [
    { id: 'all', etiket: sozluk.projects.filter_all },
    { id: 'web', etiket: sozluk.projects.filter_web },
    { id: 'iot', etiket: sozluk.projects.filter_iot },
  ] as const;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border pb-4">
        <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider">
          {kategoriler.map((kat) => (
            <button
              key={kat.id}
              onClick={() => setAktifFiltre(kat.id)}
              className={`cursor-pointer transition-colors pb-1 ${
                aktifFiltre === kat.id
                  ? 'text-foreground font-semibold border-b-2 border-accent'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {kat.etiket}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-muted">
          {filtrelenmisProjeler.length}
        </span>
      </div>

      {filtrelenmisProjeler.length === 0 ? (
        <p className="text-sm text-muted py-10">
          {aktifFiltre === 'all'
            ? sozluk.nav.home === 'Ana Sayfa'
              ? 'Henüz proje eklenmedi.'
              : 'No projects added yet.'
            : sozluk.nav.home === 'Ana Sayfa'
            ? 'Bu kategoride proje bulunmamaktadır.'
            : 'No projects found in this category.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtrelenmisProjeler.map((proje) => (
            <ProjeKarti key={proje.id} proje={proje} sozluk={sozluk} gorunum="kart" />
          ))}
        </div>
      )}
    </div>
  );
}
