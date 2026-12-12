import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '../globals.css';
import { sozlukGetir } from './dictionaries';
import SidebarNav from '../bilesenler/SidebarNav';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'tr' }];
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  const dogrulanmisDil = lang === 'tr' ? 'tr' : 'en';

  if (dogrulanmisDil === 'tr') {
    return {
      title: 'Bahadır Büyüktopaç — Yazılımcı & Donanım Geliştirici',
      description:
        "Uzunköprü ve Edirne bölgesinde profesyonel Web Yazılımcı, Mobil Yazılımcı ve Bilgisayar Programlama hizmetleri sunan Bahadır Büyüktopaç'ın kişisel portföyü.",
      keywords: [
        'Bahadır Büyüktopaç',
        'Uzunköprü Yazılımcı',
        'Mobil Yazılımcı',
        'Web Yazılımcı',
        'Bilgisayar Programlama',
        'Uzunköprü web tasarım',
        'Uzunköprü yazılım',
        'Edirne yazılımcı',
        'IoT',
      ],
    };
  }

  return {
    title: 'Bahadir Buyuktopac — Developer & Hardware Engineer',
    description:
      'Personal portfolio of Bahadır Büyüktopaç, specializing in web development and IoT embedded systems.',
    keywords: [
      'Full-stack developer',
      'IoT engineer',
      'Next.js developer',
      'TypeScript',
      'Edirne developer',
    ],
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  const dogrulanmisDil = lang === 'tr' ? 'tr' : 'en';
  const sozluk = await sozlukGetir(dogrulanmisDil);

  return (
    <html
      lang={dogrulanmisDil}
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('theme');
                  if (t === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <SidebarNav dil={dogrulanmisDil} sozluk={sozluk}>
          {children}
        </SidebarNav>
      </body>
    </html>
  );
}
