import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Güvenli Arkadaşlık ve Yeni İnsanlarla Tanışma Rehberi | SenVeBen",
  description:
    "Türkiye'nin 81 ilinden yeni insanlarla güvenli şekilde tanışma, samimi sohbet başlatma ve doğrulanmış arkadaşlık kurma rehberi. SenVeBen ile hemen keşfet.",
  keywords: [
    "arkadaşlık sitesi",
    "güvenli sohbet",
    "yeni insanlarla tanışma",
    "şehir bazlı arkadaşlık",
    "sohbet platformu",
    "senveben",
  ],
};

export default function RehberPage() {
  return (
    <main className="min-h-screen bg-[#120703] text-amber-100">
      <div className="mx-auto max-w-4xl px-5 py-14">
        <nav className="mb-10 flex items-center justify-between border-b border-amber-900/40 pb-5">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/apple-icon.png"
              alt="SenVeBen Logo"
              className="h-9 w-9 rounded-xl border border-amber-500/40 object-cover"
            />
            <span className="text-xl font-black tracking-tight text-amber-400">
              senveben<span className="text-sm font-bold text-amber-300">.com.tr</span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-amber-400"
          >
            Ücretsiz Katıl
          </Link>
        </nav>

        <header className="mb-12">
          <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
            Sosyal Bağlantı &amp; Tanışma Rehberi
          </span>
          <h1 className="mt-4 text-3xl font-black leading-tight text-amber-50 md:text-4xl">
            Türkiye&apos;nin 81 İlinden Yeni İnsanlarla Güvenli Tanışma ve Sohbet Rehberi
          </h1>
          <p className="mt-4 text-base leading-7 text-amber-200/80">
            Günümüzün yoğun temposunda samimi ve güvenilir arkadaşlıklar kurmak her zaman kolay olmayabilir. SenVeBen, Türkiye&apos;nin dört bir yanından ortak ilgi alanlarına sahip gerçek insanları güvenli bir ortamda buluşturur.
          </p>
        </header>

        <div className="space-y-8">
          <section className="rounded-3xl border border-amber-900/40 bg-[#160A05] p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-amber-300">
              1. Şehir Bazlı Keşif ile Çevrendeki İnsanları Bul
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-100/80">
              Aynı şehirde yaşayan veya benzer yaşam tarzına sahip kişilerle iletişim kurmak, sohbetin çok daha doğal ilerlemesini sağlar. SenVeBen üzerindeki şehir filtreleme özelliği sayesinde İstanbul, Ankara, İzmir başta olmak üzere 81 ildeki aktif profilleri kolayca inceleyebilirsiniz.
            </p>
          </section>

          <section className="rounded-3xl border border-amber-900/40 bg-[#160A05] p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-amber-300">
              2. Güvenli ve Doğrulanmış Profil Kullanımı
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-100/80">
              Sahte hesaplarla vakit kaybetmemek için hızlı Google hesabı doğrulaması ve profil kontrol adımları büyük önem taşır. Kendi ilgi alanlarınızı ve beklentilerinizi net şekilde ifade eden samimi bir profil oluşturmak, doğru kişilerle eşleşme oranınızı artırır.
            </p>
          </section>

          <section className="rounded-3xl border border-amber-900/40 bg-[#160A05] p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-amber-300">
              3. Etkili ve Saygılı İlk Mesaj Nasıl Atılır?
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-100/80">
              Sıradan selamlaşmalar yerine karşı tarafın profilindeki ortak bir ilgi alanına, şehrine veya paylaştığı bir detaya değinen doğal bir soru sormak sohbetin devamlılığını sağlar. Karşılıklı saygı ve nezaket, kalıcı arkadaşlıkların temelidir.
            </p>
          </section>

          <section className="rounded-3xl border border-amber-900/40 bg-[#160A05] p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-amber-300">
              Sıkça Sorulan Sorular
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-amber-100/80">
              <div>
                <h3 className="font-bold text-amber-200">SenVeBen üyeliği ücretli mi?</h3>
                <p>Platforma üye olmak, profil oluşturmak ve temel keşif özelliklerini kullanmak tamamen ücretsizdir.</p>
              </div>
              <div>
                <h3 className="font-bold text-amber-200">Hangi şehirlerden kullanıcılar katılabilir?</h3>
                <p>Türkiye&apos;nin 81 ilinden ve yurt dışından Türkçe sohbet etmek isteyen tüm yetişkin kullanıcılar platforma katılabilir.</p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-12 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-900/40 via-[#160A05] to-amber-900/30 p-8 text-center">
          <h2 className="text-2xl font-black text-amber-50">
            Yeni Hikayelere Merhaba Demeye Hazır Mısın?
          </h2>
          <p className="mt-2 text-sm text-amber-200/80">
            Google hesabınla saniyeler içinde ücretsiz giriş yap ve sohbete hemen başla.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-2xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
          >
            SenVeBen&apos;e Hemen Katıl
          </Link>
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-amber-900/40 pt-6 text-xs text-amber-300/60">
          <Link href="/" className="hover:text-amber-300">Ana Sayfa</Link>
          <a href="/gizlilik.html" className="hover:text-amber-300">Gizlilik Politikası</a>
          <a href="/kullanim-kosullari.html" className="hover:text-amber-300">Kullanım Koşulları</a>
        </footer>
      </div>
    </main>
  );
}

