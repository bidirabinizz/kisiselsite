'use server';

import { cookies } from 'next/headers';
import { supabase } from '../../lib/supabase';
import { revalidatePath } from 'next/cache';

export interface Proje {
  id?: string;
  title_tr: string;
  title_en: string;
  description_tr: string;
  description_en: string;
  category: 'web' | 'iot';
  tags: string[];
  github_url: string;
  live_url: string;
  visible: boolean;
  status: 'completed' | 'in_progress' | 'code_only';
  image_url: string;
  created_at?: string;
}

const VARSAYILAN_PROJELER: Proje[] = [
  {
    id: 'akilli-tarim-istasyonu',
    title_tr: 'Akıllı Tarım & Toprak Analiz İstasyonu',
    title_en: 'Smart Agriculture & Soil Analysis Station',
    description_tr:
      'Tarla veya seralardan sıcaklık, nem, toprak mineralleri gibi verileri gerçek zamanlı okuyup hücresel ağ üzerinden buluta aktaran ve web paneli üzerinden grafiklerle sunan IoT sistemi.\n\nÖzel tasarlanmış PCB, düşük güç tüketimli ESP32 uyku modları ve MQTT broker entegrasyonu ile güneş enerjisiyle aylarca kesintisiz çalışacak şekilde geliştirildi.',
    description_en:
      'An IoT system that reads real-time data such as temperature, humidity, and soil minerals from fields or greenhouses, transfers it to the cloud via cellular network, and presents it with charts on a web dashboard.\n\nEngineered with custom PCB design, low-power ESP32 deep-sleep cycles, and MQTT broker integration for months of solar-powered operation.',
    category: 'iot',
    tags: ['ESP32', 'MQTT', 'React', 'Node.js', 'MongoDB'],
    github_url: 'https://github.com/bidirabinizz',
    live_url: '',
    visible: true,
    status: 'completed',
    image_url: '',
  },
  {
    id: 'sanal-borsa-portali',
    title_tr: 'Sanal Borsa & Portföy Takip Portalı',
    title_en: 'Virtual Exchange & Portfolio Tracking Portal',
    description_tr:
      'Kripto para ve borsa verilerini anlık WebSocket bağlantısıyla takip eden, kullanıcıların sanal bakiye ile işlem yapıp performans analizi alabildikleri kapsamlı web platformu.\n\nYüksek trafikli emir defteri güncellemeleri, düşük gecikmeli grafik akışı ve PostgreSQL tabanlı işlem geçmişi mimarisi ile tasarlandı.',
    description_en:
      'A comprehensive web platform where users can follow cryptocurrency and stock data in real-time with WebSockets, trade using virtual balances, and analyze their performance.\n\nBuilt with low-latency chart streaming, high-frequency order updates, and a PostgreSQL-backed transaction ledger.',
    category: 'web',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Fastify', 'PostgreSQL'],
    github_url: 'https://github.com/bidirabinizz',
    live_url: '',
    visible: true,
    status: 'completed',
    image_url: '',
  },
  {
    id: 'endustriyel-cihaz-yonetimi',
    title_tr: 'Endüstriyel Cihaz Yönetim Paneli (IIoT)',
    title_en: 'Industrial Device Management Panel (IIoT)',
    description_tr:
      'Fabrika ortamındaki makine durumlarını izleyen, arıza tahminlemesi yapan ve yöneticilere anlık push bildirimleri gönderen yüksek güvenlikli endüstriyel arayüz.\n\nGo tabanlı telemetri toplama servisi, InfluxDB zaman serisi depolama ve Docker konteyner orkestrasyonu ile uçtan uca kurgulandı.',
    description_en:
      'A highly secure industrial interface that monitors machine statuses in factory environments, predicts failures, and sends real-time push notifications to managers.\n\nArchitected end-to-end with a Go telemetry ingestion service, InfluxDB time-series storage, and Docker containerization.',
    category: 'iot',
    tags: ['Next.js', 'Go', 'InfluxDB', 'Docker', 'Tailwind CSS'],
    github_url: 'https://github.com/bidirabinizz',
    live_url: '',
    visible: true,
    status: 'in_progress',
    image_url: '',
  },
];

export async function adminGiris(sifre: string) {
  const adminSifre = process.env.ADMIN_PASSWORD;
  if (adminSifre && sifre === adminSifre) {
    const cerezKutusu = await cookies();
    cerezKutusu.set('admin_session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 gün geçerli
      path: '/',
    });
    return { success: true };
  }
  return { success: false, error: 'Hatalı şifre' };
}

export async function adminCikis() {
  const cerezKutusu = await cookies();
  cerezKutusu.delete('admin_session');
  return { success: true };
}

export async function adminGirisKontrol() {
  const cerezKutusu = await cookies();
  return cerezKutusu.get('admin_session')?.value === 'authenticated';
}

export async function projeleriGetir(hepsi: boolean = false): Promise<Proje[]> {
  if (!supabase) {
    return VARSAYILAN_PROJELER;
  }

  try {
    let sorgu = supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!hepsi) {
      sorgu = sorgu.eq('visible', true);
    }

    const { data, error } = await sorgu;
    if (error) {
      console.error('Projeleri çekerken veritabanı hatası:', error);
      return VARSAYILAN_PROJELER;
    }
    const sonuc = (data as Proje[]) || [];
    return sonuc.length > 0 ? sonuc : (hepsi ? [] : VARSAYILAN_PROJELER);
  } catch (err) {
    console.error('Projeleri çekerken beklenmedik hata:', err);
    return VARSAYILAN_PROJELER;
  }
}

export async function projeEkle(proje: Omit<Proje, 'id' | 'created_at'>) {
  const yetkiliMi = await adminGirisKontrol();
  if (!yetkiliMi) {
    return { success: false, error: 'Yetkisiz erişim. Lütfen giriş yapın.' };
  }
  if (!supabase) {
    return { success: false, error: 'Veritabanı bağlantısı yapılandırılmamış.' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .insert([proje])
      .select();

    if (error) {
      console.error('Proje ekleme veritabanı hatası:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/');
    revalidatePath('/[lang]', 'layout');
    revalidatePath('/[lang]/projeler');
    return { success: true, data };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
    return { success: false, error: message };
  }
}

export async function projeGuncelle(id: string, proje: Partial<Proje>) {
  const yetkiliMi = await adminGirisKontrol();
  if (!yetkiliMi) {
    return { success: false, error: 'Yetkisiz erişim. Lütfen giriş yapın.' };
  }
  if (!supabase) {
    return { success: false, error: 'Veritabanı bağlantısı yapılandırılmamış.' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .update(proje)
      .eq('id', id)
      .select();

    if (error) {
      console.error('Proje güncelleme veritabanı hatası:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/');
    revalidatePath('/[lang]', 'layout');
    revalidatePath('/[lang]/projeler');
    return { success: true, data };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
    return { success: false, error: message };
  }
}

export async function projeSil(id: string) {
  const yetkiliMi = await adminGirisKontrol();
  if (!yetkiliMi) {
    return { success: false, error: 'Yetkisiz erişim. Lütfen giriş yapın.' };
  }
  if (!supabase) {
    return { success: false, error: 'Veritabanı bağlantısı yapılandırılmamış.' };
  }

  try {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Proje silme veritabanı hatası:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/');
    revalidatePath('/[lang]', 'layout');
    revalidatePath('/[lang]/projeler');
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
    return { success: false, error: message };
  }
}

export async function projeGetir(id: string): Promise<Proje | null> {
  const yerelProje = VARSAYILAN_PROJELER.find((p) => p.id === id) || null;

  if (!supabase) {
    return yerelProje;
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return yerelProje;
    }
    return (data as Proje) || yerelProje;
  } catch {
    return yerelProje;
  }
}
