import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { sozlukGetir, dilKontrolEt } from '../../dictionaries';
import { projeGetir, projeleriGetir } from '../../../actions/projectActions';

interface ProjectDetailPageProps {
  params: Promise<{ lang: string; id: string }>;
}

// SEO ve Arama Motorları İçin Dinamik Metadata Üretimi
export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const dogrulanmisDil = lang === 'tr' ? 'tr' : 'en';

  const proje = await projeGetir(id);
  if (!proje || !proje.visible) {
    return {
      title: 'Proje Bulunamadı | Project Not Found',
    };
  }

  const baslik = dogrulanmisDil === 'tr' ? proje.title_tr : proje.title_en;
  const aciklama = dogrulanmisDil === 'tr' ? proje.description_tr : proje.description_en;

  return {
    title: `${baslik} | Bahadır Büyüktopaç`,
    description: aciklama.slice(0, 160),
    keywords: [baslik, proje.category, ...proje.tags, 'Bahadır Büyüktopaç', 'yazılımcı'],
  };
}

// Next.js static generation optimization
export async function generateStaticParams() {
  const projeler = await projeleriGetir(false);
  const paramsList: { lang: string; id: string }[] = [];

  for (const proje of projeler) {
    if (proje.id) {
      paramsList.push({ lang: 'tr', id: proje.id });
      paramsList.push({ lang: 'en', id: proje.id });
    }
  }

  return paramsList;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { lang, id } = await params;
  const dogrulanmisDil = lang === 'tr' ? 'tr' : 'en';

  if (!dilKontrolEt(dogrulanmisDil)) notFound();

  const sozluk = await sozlukGetir(dogrulanmisDil);
  const proje = await projeGetir(id);

  // Proje bulunamazsa veya görünür değilse 404 sayfasına yönlendir
  if (!proje || !proje.visible) {
    notFound();
  }

  const title = dogrulanmisDil === 'tr' ? proje.title_tr : proje.title_en;
  const description = dogrulanmisDil === 'tr' ? proje.description_tr : proje.description_en;
  const kategoriEtiketi = proje.category === 'iot' ? sozluk.projects.filter_iot : sozluk.projects.filter_web;

  // Açıklama alanındaki satır atlamalarını korumak için paragraflara bölüyoruz
  const paragraflar = description.split('\n').filter((p) => p.trim() !== '');

  return (
    <div className="flex flex-col gap-7 sm:gap-8 w-full max-w-3xl">
      {/* Geri Dön Butonu */}
      <div>
        <Link
          href={`/${dogrulanmisDil}/projeler`}
          className="inline-flex items-center gap-2 py-1 text-xs font-mono uppercase tracking-wider text-muted hover:text-foreground transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          {dogrulanmisDil === 'tr' ? 'Çalışmalara Geri Dön' : 'Back to Works'}
        </Link>
      </div>

      {/* Proje Başlık & Durum Bölümü */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-card-border pb-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-muted">
            {kategoriEtiketi}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-foreground">
            {title}
          </h1>
        </div>

        {/* Durum Rozeti */}
        <div className="flex items-center shrink-0">
          <span className="text-xs font-mono uppercase tracking-wider text-accent">
            {proje.status === 'completed'
              ? (dogrulanmisDil === 'tr' ? 'Tamamlandı' : 'Completed')
              : proje.status === 'in_progress'
              ? (dogrulanmisDil === 'tr' ? 'Geliştiriliyor' : 'In Progress')
              : (dogrulanmisDil === 'tr' ? 'Sadece Kod' : 'Code Only')}
          </span>
        </div>
      </div>

      {/* Proje Banner Görseli */}
      {proje.image_url ? (
        <div className="flat-kart overflow-hidden">
          <img
            src={proje.image_url}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-[260px] md:h-[380px] object-cover"
          />
        </div>
      ) : null}

      {/* Teknolojik Etiketler */}
      <div className="flex flex-wrap gap-2">
        {proje.tags.map((etiket) => (
          <span
            key={etiket}
            className="text-xs font-mono px-3 py-1 rounded-md bg-accent/5 text-accent dark:bg-accent/10 dark:text-accent/80 border border-accent/10"
          >
            {etiket}
          </span>
        ))}
      </div>

      {/* Proje İçeriği ve Açıklama */}
      <div className="flex flex-col gap-6 text-base md:text-lg text-muted leading-relaxed max-w-none">
        {paragraflar.map((paragraf, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraf}
          </p>
        ))}
      </div>

      {/* Aksiyon Bağlantıları (Butonlar) */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-6 border-t border-card-border mt-2">
        {proje.github_url && (
          <a
            href={proje.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 border border-card-border bg-card-bg text-foreground text-xs font-mono uppercase tracking-wider hover:border-foreground transition-colors flex items-center justify-center gap-2"
          >
            {sozluk.projects.view_code} ↗
          </a>
        )}

        {proje.live_url && (
          <a
            href={proje.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity flex items-center justify-center gap-2"
          >
            {sozluk.projects.view_live} ↗
          </a>
        )}
      </div>
    </div>
  );
}
