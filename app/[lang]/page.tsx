import { notFound } from 'next/navigation';
import { sozlukGetir, dilKontrolEt } from './dictionaries';
import ProjeKarti, { type ProjeKartVerisi } from '../bilesenler/ProjeKarti';
import IletisimFormu from '../bilesenler/IletisimFormu';
import Link from 'next/link';
import { projeleriGetir } from '../actions/projectActions';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const dogrulanmisDil = lang === 'tr' ? 'tr' : 'en';

  if (!dilKontrolEt(dogrulanmisDil)) notFound();

  const sozluk = await sozlukGetir(dogrulanmisDil);
  const tr = dogrulanmisDil === 'tr';

  const yetenekGruplari = [
    {
      baslik: sozluk.skills.frontend,
      ogeler: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Redux'],
    },
    {
      baslik: sozluk.skills.backend,
      ogeler: ['Node.js', 'Express', 'NestJS', 'Go', 'Fastify', 'GraphQL'],
    },
    {
      baslik: sozluk.skills.iot,
      ogeler: ['ESP32 / ESP8266', 'C / C++', 'MQTT', 'FreeRTOS', 'Raspberry Pi', 'PCB / Arduino'],
    },
    {
      baslik: sozluk.skills.tools,
      ogeler: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Git', 'Vercel / AWS'],
    },
  ];

  const dbProjeler = await projeleriGetir(false);
  const secilmisProjeler: ProjeKartVerisi[] = dbProjeler.slice(0, 4).map((p) => ({
    id: p.id!,
    title: tr ? p.title_tr : p.title_en,
    description: tr ? p.description_tr : p.description_en,
    category: p.category,
    tags: p.tags,
    github_url: p.github_url,
    live_url: p.live_url,
    status: p.status,
    image_url: p.image_url,
  }));

  const jsonLd = tr
    ? {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Bahadır Büyüktopaç',
        jobTitle: 'Full-Stack Geliştirici & IoT Mühendisi',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Uzunköprü',
          addressRegion: 'Edirne',
          addressCountry: 'TR',
        },
        description:
          'Uzunköprü ve Edirne bölgesinde profesyonel web tasarım, yazılım geliştirme, full-stack geliştirme ve IoT çözümleri sunan serbest (freelance) yazılımcı Bahadır Büyüktopaç.',
        url: 'https://bahadirbuyuktopac.com',
        sameAs: ['https://github.com/bidirabinizz', 'https://linkedin.com'],
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Bahadir Buyuktopac',
        jobTitle: 'Full-Stack Developer & IoT Engineer',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Edirne',
          addressCountry: 'TR',
        },
        description:
          'Personal portfolio of Bahadır Büyüktopaç, Full-stack developer and IoT engineer.',
        url: 'https://bahadirbuyuktopac.com',
      };

  return (
    <div className="flex flex-col gap-14 sm:gap-20 lg:gap-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="sr-only">
        <h2>Uzunköprü Yazılımcı - Bahadır Büyüktopaç</h2>
        <p>
          Uzunköprü web yazılım, web tasarım, mobil yazılım entegrasyonu, gömülü sistemler ve
          endüstriyel IIoT projeleri geliştirme.
        </p>
      </div>

      {/* 1. SEÇİLİ ÇALIŞMALAR */}
      <section id="projeler" className="scroll-mt-20 flex flex-col gap-5 sm:gap-6">
        <div className="flex items-center justify-between border-b border-card-border pb-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
            {sozluk.projects.title}
          </h2>
          <Link
            href={`/${dogrulanmisDil}/projeler`}
            className="text-xs font-mono uppercase tracking-wider text-foreground hover:text-accent transition-colors"
          >
            {tr ? 'Tüm Arşiv →' : 'Full Archive →'}
          </Link>
        </div>

        {secilmisProjeler.length === 0 ? (
          <p className="text-sm text-muted py-6">
            {tr ? 'Henüz proje eklenmedi.' : 'No projects added yet.'}
          </p>
        ) : (
          <div className="flex flex-col gap-4 md:gap-0 md:divide-y md:divide-card-border md:border-b md:border-card-border">
            {secilmisProjeler.map((proje) => (
              <ProjeKarti key={proje.id} proje={proje} sozluk={sozluk} gorunum="liste" />
            ))}
          </div>
        )}
      </section>

      {/* 2. HAKKIMDA */}
      <section id="hakkimda" className="scroll-mt-20 flex flex-col gap-5 sm:gap-6">
        <div className="flex items-center justify-between border-b border-card-border pb-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
            {sozluk.about.title}
          </h2>
          <span className="hidden sm:inline text-xs font-mono text-muted">
            {tr ? 'Web · Mobil · IoT' : 'Web · Mobile · IoT'}
          </span>
        </div>

        <div className="flex flex-col gap-4 bg-card-bg md:bg-transparent border md:border-0 border-card-border p-5 md:p-0">
          <p className="text-base sm:text-xl md:text-2xl font-medium tracking-[-0.015em] leading-relaxed text-foreground">
            {sozluk.about.p1}
          </p>

          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            {sozluk.about.p2}
          </p>
        </div>
      </section>

      {/* 3. TEKNOLOJİLER */}
      <section id="yetenekler" className="scroll-mt-20 flex flex-col gap-5 sm:gap-6">
        <div className="flex items-center justify-between border-b border-card-border pb-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
            {sozluk.skills.title}
          </h2>
          <span className="hidden sm:inline text-xs font-mono text-muted">
            {sozluk.skills.subtitle}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-x-10 sm:gap-y-8">
          {yetenekGruplari.map((grup) => (
            <div
              key={grup.baslik}
              className="flex flex-col gap-3 bg-card-bg sm:bg-transparent border sm:border-0 border-card-border p-4 sm:p-0"
            >
              <h3 className="text-sm font-semibold text-foreground tracking-tight">
                {grup.baslik}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {grup.ogeler.map((oge) => (
                  <li
                    key={oge}
                    className="px-2.5 py-1 bg-surface-subtle text-xs font-mono text-foreground/85"
                  >
                    {oge}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. İLETİŞİM */}
      <section id="iletisim" className="scroll-mt-20 flex flex-col gap-5 sm:gap-6 pb-4 lg:pb-8">
        <div className="flex items-center justify-between border-b border-card-border pb-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
            {sozluk.contact.title}
          </h2>
          <span className="hidden sm:inline text-xs font-mono text-muted">
            {sozluk.contact.subtitle}
          </span>
        </div>

        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
          {tr
            ? 'Yeni bir web uygulaması, mobil proje veya özel IoT donanımı üzerine konuşmak isterseniz mesaj bırakabilirsiniz.'
            : 'If you want to talk about a web app, mobile build, or custom IoT hardware, leave a message below.'}
        </p>

        <IletisimFormu sozluk={sozluk} />
      </section>
    </div>
  );
}
