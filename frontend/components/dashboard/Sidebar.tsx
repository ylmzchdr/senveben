"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n-context";
import {
  Bell,
  ChevronRight,
  Crown,
  Gauge,
  Heart,
  HelpCircle,
  LogOut,
  MessageCircle,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

type MenuItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
  }>;
  badge?: string;
};

function isRouteActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === "/dashboard";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {

  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useI18n();

  const copyMap = {
    TR: {
      home: "Ana Sayfa",
      discover: "Sana Uygun Kişiyi Bul",
      likes: "Beğeniler",
      messages: "Mesajlar",
      notifications: "Bildirimler",
      profile: "Profilim",
      settings: "Ayarlar",
      help: "Yardım Merkezi",
      platform: "SenVeBen.com.tr KALİTESİNDE GÜVENLİ DENEYİM",

      menu: "Kumanda Merkezi",
      account: "Hesabım",
      special: "Özel",
      premiumText:
        "Daha fazla görünürlük, sınırsız iletişim ve özel özelliklere eriş.",
      premiumCta: "Premium’u İncele",
      secure: "Güvenli bağlantı",
      protected: "Hesabın korunuyor",
      logout: "Çıkış Yap",
      mainMenu: "Ana menü",
      accountMenu: "Hesap menüsü",
    },

    AZ: {
      home: "Ana Səhifə",
      discover: "Sənə Uyğun Şəxsi Tap",
      likes: "Bəyənmələr",
      messages: "Mesajlar",
      notifications: "Bildirişlər",
      profile: "Profilim",
      settings: "Tənzimləmələr",
      help: "Kömək Mərkəzi",
      platform: "SenVeBen.com.tr KEYFİYYƏTİNDƏ TƏHLÜKƏSİZ TƏCRÜBƏ",

      menu: "İdarəetmə Mərkəzi",
      account: "Hesabım",
      special: "Xüsusi",
      premiumText:
        "Daha çox görünürlük, məhdudiyyətsiz əlaqə və xüsusi imkanlar əldə edin.",
      premiumCta: "Premium-a Bax",
      secure: "Təhlükəsiz bağlantı",
      protected: "Hesabınız qorunur",
      logout: "Çıxış Et",
      mainMenu: "Ana menyu",
      accountMenu: "Hesab menyusu",
    },

    EN: {
      home: "Home",
      discover: "Discover",
      likes: "Likes",
      messages: "Messages",
      notifications: "Notifications",
      profile: "My Profile",
      settings: "Settings",
      help: "Help Center",
      platform: "SECURE SenVeBen.com.tr EXPERIENCE",
      menu: "Control Center",
      account: "My Account",
      special: "Special",
      premiumText:
        "Get more visibility, unlimited communication and exclusive features.",
      premiumCta: "Explore Premium",
      secure: "Secure connection",
      protected: "Your account is protected",
      logout: "Log Out",
      mainMenu: "Main menu",
      accountMenu: "Account menu",
    },

    RU: {
      home: "Главная",
      discover: "Поиск",
      likes: "Лайки",
      messages: "Сообщения",
      notifications: "Уведомления",
      profile: "Мой профиль",
      settings: "Настройки",
      help: "Центр помощи",
      platform: "БЕЗОПАСНЫЙ ОПЫТ SenVeBen.com.tr",
      menu: "Центр управления",
      account: "Мой аккаунт",
      special: "Особое",
      premiumText:
        "Больше видимости, неограниченное общение и особые функции.",
      premiumCta: "Открыть Premium",
      secure: "Безопасное соединение",
      protected: "Ваш аккаунт защищён",
      logout: "Выйти",
      mainMenu: "Главное меню",
      accountMenu: "Меню аккаунта",
    },

    AR: {
      home: "الرئيسية",
      discover: "اكتشف",
      likes: "الإعجابات",
      messages: "الرسائل",
      notifications: "الإشعارات",
      profile: "ملفي الشخصي",
      settings: "الإعدادات",
      help: "مركز المساعدة",
      platform: "تجربة SenVeBen.com.tr الآمنة",
      menu: "مركز التحكم",
      account: "حسابي",
      special: "مميز",
      premiumText:
        "احصل على ظهور أكبر وتواصل غير محدود وميزات حصرية.",
      premiumCta: "اكتشف بريميوم",
      secure: "اتصال آمن",
      protected: "حسابك محمي",
      logout: "تسجيل الخروج",
      mainMenu: "القائمة الرئيسية",
      accountMenu: "قائمة الحساب",
    },
  };

  const copy = copyMap[(lang as keyof typeof copyMap)] || copyMap.TR;

  const mainMenuItems: MenuItem[] = [
    {
      label: copy.home,
      href: "/dashboard",
      icon: Gauge,
    },
    {
      label: copy.likes,
      href: "/likes",
      icon: Heart,
    },
    {
      label: copy.messages,
      href: "/messages",
      icon: MessageCircle,
    },
    {
      label: copy.notifications,
      href: "/notifications",
      icon: Bell,
    },
  ];

  const accountMenuItems: MenuItem[] = [
    {
      label: copy.profile,
      href: "/profile",
      icon: UserRound,
    },
    {
      label: copy.help,
      href: "/help",
      icon: HelpCircle,
    },
  ];

  const settingsMenuItem: MenuItem = {
    label: copy.settings,
    href: "/settings",
    icon: Settings,
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      sessionStorage.clear();

      document.cookie =
        "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

      document.cookie =
        "refreshToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

      document.cookie =
        "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    } finally {
      router.push("/");
      router.refresh();
    }
  };

  const renderMenuItem = (item: MenuItem) => {
    const Icon = item.icon;
    const active = isRouteActive(pathname, item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={[
          "group relative flex min-h-12 items-center gap-3 rounded-2xl px-3.5 py-3",
          "transition-all duration-300 ease-out",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80",
          active
            ? "bg-gradient-to-r from-amber-500/25 via-amber-600/15 to-amber-900/10 text-amber-100 shadow-[0_12px_35px_rgba(245,158,11,0.12)]"
            : "text-amber-200/70 hover:bg-amber-900/20 hover:text-amber-100",
        ].join(" ")}
      >
        {active && (
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 shadow-[0_0_18px_rgba(245,158,11,0.85)]"
          />
        )}

        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
            "transition-all duration-300",
            active
              ? "border-amber-500/30 bg-amber-500/20 text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "border-amber-900/30 bg-[#120703] text-amber-400/60 group-hover:border-amber-700/40 group-hover:bg-amber-900/20 group-hover:text-amber-300",
          ].join(" ")}
        >
          <Icon
            className="h-[19px] w-[19px]"
            strokeWidth={1.9}
          />
        </span>

        <span className="min-w-0 flex-1 truncate text-base font-semibold tracking-[0.01em]">
          {item.label}
        </span>

        {item.badge && (
          <span className="rounded-full border border-amber-500/30 bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
            {item.badge}
          </span>
        )}

        <ChevronRight
          className={[
            "h-4 w-4 shrink-0 transition-all duration-300",
            active
              ? "translate-x-0 text-amber-300 opacity-100"
              : "-translate-x-1 text-amber-700 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
          ].join(" ")}
          strokeWidth={2}
        />
      </Link>
    );
  };

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 flex h-full w-64 flex-col overflow-hidden border-r border-amber-900/40 bg-[#160A05] transition-all duration-300 md:sticky md:top-0 md:flex ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-amber-500/[0.12] blur-[90px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-amber-700/[0.08] blur-[100px]"
      />

      <div className="relative z-10 flex h-full min-h-screen flex-col">
        {/* LOGO */}
        <div className="border-b border-amber-900/40 px-5 pb-5 pt-6">
          <Link
            href="/dashboard"
            className="group flex items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80"
          >
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <img
                src="/apple-icon.png"
                alt="SenVeBen Logo"
                className="h-12 w-12 rounded-2xl border border-amber-500/40 object-cover shadow-[0_12px_35px_rgba(245,158,11,0.28)] transition-transform duration-300 group-hover:scale-105"
              />

              <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#160A05] bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.7)]" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[20px] font-black tracking-[-0.04em] text-amber-50">
                  SEN
                </span>

