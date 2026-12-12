'use client';

import { useState } from 'react';

interface IletisimFormuProps {
  sozluk: {
    contact: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      success: string;
      error: string;
    };
  };
}

export default function IletisimFormu({ sozluk }: IletisimFormuProps) {
  const [formVerisi, setFormVerisi] = useState({ isim: '', eposta: '', mesaj: '' });
  const [durum, setDurum] = useState<'beklemede' | 'gonderiliyor' | 'basarili' | 'hata'>('beklemede');

  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formVerisi.isim || !formVerisi.eposta || !formVerisi.mesaj) return;

    setDurum('gonderiliyor');

    setTimeout(() => {
      setDurum('basarili');
      setFormVerisi({ isim: '', eposta: '', mesaj: '' });

      setTimeout(() => {
        setDurum('beklemede');
      }, 5000);
    }, 700);
  };

  return (
    <form onSubmit={gonder} className="flex flex-col gap-5 w-full max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="isim"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            {sozluk.contact.name}
          </label>
          <input
            type="text"
            id="isim"
            required
            value={formVerisi.isim}
            onChange={(e) => setFormVerisi({ ...formVerisi, isim: e.target.value })}
            disabled={durum === 'gonderiliyor'}
            className="w-full px-3.5 py-3 border border-card-border bg-card-bg text-base sm:text-sm text-foreground focus:border-foreground focus:outline-none transition-colors disabled:opacity-50"
          />
        </div>

        <div>
          <label
            htmlFor="eposta"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            {sozluk.contact.email}
          </label>
          <input
            type="email"
            id="eposta"
            required
            value={formVerisi.eposta}
            onChange={(e) => setFormVerisi({ ...formVerisi, eposta: e.target.value })}
            disabled={durum === 'gonderiliyor'}
            className="w-full px-3.5 py-3 border border-card-border bg-card-bg text-base sm:text-sm text-foreground focus:border-foreground focus:outline-none transition-colors disabled:opacity-50"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="mesaj"
          className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
        >
          {sozluk.contact.message}
        </label>
        <textarea
          id="mesaj"
          rows={5}
          required
          value={formVerisi.mesaj}
          onChange={(e) => setFormVerisi({ ...formVerisi, mesaj: e.target.value })}
          disabled={durum === 'gonderiliyor'}
          className="w-full px-3.5 py-3 border border-card-border bg-card-bg text-base sm:text-sm text-foreground focus:border-foreground focus:outline-none transition-colors disabled:opacity-50 resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={durum === 'gonderiliyor'}
          className="w-full sm:w-auto px-6 py-3.5 sm:py-3 bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity disabled:opacity-60 cursor-pointer"
        >
          {durum === 'gonderiliyor' ? sozluk.contact.sending : sozluk.contact.send}
        </button>

        {durum === 'basarili' && (
          <p className="text-xs font-medium text-foreground">{sozluk.contact.success}</p>
        )}
        {durum === 'hata' && (
          <p className="text-xs font-medium text-accent">{sozluk.contact.error}</p>
        )}
      </div>
    </form>
  );
}
