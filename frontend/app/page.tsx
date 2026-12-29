"use client";

import { useState } from "react";
import AuthDialog from "@/components/AuthDialog";

export default function Home() {
  const [authTab, setAuthTab] = useState<"login" | "register" | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-between bg-[#160c08] text-[#eec590] px-4 py-12 text-center">
      {/* Üst Logo / Başlık Alanı */}
      <header className="mt-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-amber-100 mb-3">
          SenVeBen
        </h1>
        <p className="text-base text-amber-200/80 max-w-lg mx-auto leading-relaxed">
          Türkiye&apos;nin 81 ilinden yeni insanlarla tanışmak, ortak ilgi alanlarına göre arkadaşlık kurmak ve güvenli sohbet başlatmak için tasarlanmış modern sosyal bağlantı platformudur.
        </p>
      </header>

      {/* Giriş ve Üye Ol Butonları */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs my-8">
        <button
          type="button"
          onClick={() => setAuthTab("login")}
          className="flex-1 h-12 rounded-xl bg-amber-500 font-bold text-[#160c08] hover:bg-amber-400 transition duration-200 shadow-md"
        >
          Giriş Yap
        </button>
        <button
          type="button"
          onClick={() => setAuthTab("register")}
          className="flex-1 h-12 rounded-xl border border-amber-500/30 bg-[#1A0E08] font-bold text-amber-100 hover:border-amber-500 hover:bg-[#20120a] transition duration-200 shadow-sm"
        >
          Üye Ol
        </button>
      </div>

      {/* Herkese Açık Platform Özellikleri (Google İncelemesi İçin) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl w-full my-6 text-left">
        <div className="rounded-xl border border-[#35271b] bg-[#1f120c] p-5">
          <h2 className="text-base font-bold text-amber-300 mb-2">Şehir Bazlı Keşif</h2>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Bulunduğunuz şehirdeki veya Türkiye genelindeki doğrulanmış profilleri inceleyerek size uygun yeni arkadaşlar keşfedin.
          </p>
        </div>
        <div className="rounded-xl border border-[#35271b] bg-[#1f120c] p-5">
          <h2 className="text-base font-bold text-amber-300 mb-2">Anlık ve Güvenli Mesajlaşma</h2>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Karşılıklı etkileşim kurduğunuz üyelerle özel mesajlaşma odalarında kesintisiz ve güvenli şekilde iletişim kurun.
          </p>
        </div>
        <div className="rounded-xl border border-[#35271b] bg-[#1f120c] p-5">
          <h2 className="text-base font-bold text-amber-300 mb-2">Hızlı Google Hesabı Girişi</h2>
          <p className="text-xs text-amber-100/70 leading-relaxed">
            Google hesabınızla tek tıkla güvenli oturum açın; yalnızca profilinizi oluşturmak için temel ad ve e-posta bilgileriniz kullanılır.
          </p>
        </div>
      </section>

      {/* AuthDialog Bileşeni */}
      <AuthDialog 
        activeTab={authTab} 
        onClose={() => setAuthTab(null)} 
      />

      {/* Alt Bilgi ve Gizlilik Politikası Linki */}
      <footer className="mt-8 pt-6 border-t border-amber-500/10 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-300/50">
        <p>© 2026 SenVeBen (senveben.com.tr). Tüm hakları saklıdır.</p>
        <div className="flex gap-4">
          <a 
            href="/gizlilik.html" 
            className="text-amber-300/80 hover:text-amber-200 underline transition"
          >
            Gizlilik Politikası
          </a>
                    <a 
            href="/kullanim-kosullari.html" 
            className="text-amber-300/80 hover:text-amber-200 underline transition"
          >
            Kullanım Koşulları
          </a>

          <a 
            href="mailto:ylmzchdr@gmail.com" 
            className="text-amber-300/80 hover:text-amber-200 underline transition"
          >
            İletişim
          </a>
          
        </div>
      </footer>
      
    </div>
  );
}
