import { useEffect, useRef, useState, type ReactNode } from "react";
import AOS from "aos";
import { ArticleArt } from "./Illustrations";
import { articles, packages, money, testimonials, whatsapp } from "./data";

export function Icon({
  name = "heart",
  size = 24,
  className = "",
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 5 7 7-7 7" />,
    down: <path d="m6 9 6 6 6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7v10H3V10Z" />
        <path d="M9 20v-7h6v7" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
        <path d="m8 11 3 3 5-5" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 3C8 2 1 10 7 17s16-1 13-14Z" />
        <path d="m4 21 11-12" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="3" />
        <path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5ZM3 8l13-5v2" />
      </>
    ),
    baby: (
      <>
        <path d="M5 10a7.5 7.5 0 0 1 14 0c4 0 4 6 0 6a7.5 7.5 0 0 1-14 0c-4 0-4-6 0-6Z" />
        <path d="M12 4c4 0 4 5 0 4M8 12h.01M16 12h.01M9 16c2 2 4 2 6 0" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-3a8 8 0 0 1 16 0v3M7 17l5 3 5-3" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM20 2v4m-2-2h4" />
      </>
    ),
    message: (
      <>
        <path d="M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4Z" />
        <path d="M8 8c0 4 4 8 8 8l1-3-3-1-1 1-2-2 1-1-1-3-3 1Z" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    location: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17 7h.01" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    ),
    book: (
      <>
        <path d="M12 5C8 2 3 4 3 4v15s5-2 9 1c4-3 9-1 9-1V4s-5-2-9 1Zm0 0v15" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2" />
      </>
    ),
    alert: (
      <>
        <path d="m12 3 10 18H2L12 3Z" />
        <path d="M12 9v5m0 3h.01" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    link: (
      <>
        <path d="m10 7 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2m-6-1 8-8" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {paths[name] || paths.heart}
    </svg>
  );
}

export function Button({
  children,
  href,
  secondary = false,
  peach = false,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  href?: string;
  secondary?: boolean;
  peach?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const variantClasses = secondary
    ? "border-[1.5px] border-sage bg-transparent text-green hover:bg-peach"
    : peach
      ? "bg-peach text-green hover:bg-cream"
      : "bg-green text-paper hover:bg-[#2b4d39]";
  const classes = `inline-flex items-center justify-center gap-3 min-h-[52px] px-[25px] py-[13px] border border-transparent rounded-2xl text-[15px] font-bold leading-[1.4] text-center transition-[background-color,transform,box-shadow] duration-200 ease-soft whitespace-nowrap active:scale-[0.97] disabled:bg-sage/40 disabled:text-green disabled:border-transparent disabled:shadow-none max-[640px]:min-h-12 max-[640px]:px-5 max-[640px]:py-3 max-[640px]:text-[14px] max-[640px]:rounded-2xl ${variantClasses} ${className}`;
  return href ? (
    <a
      className={classes}
      href={href}
      onClick={onClick}
      {...(href.startsWith("https:")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  ) : (
    <button
      className={classes}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export const nav = [
  ["Layanan", "/layanan"],
  ["Paket & Harga", "/paket"],
  ["Tentang Kami", "/tentang"],
  ["Artikel", "/artikel"],
  ["FAQ", "/faq"],
];

export function Navbar({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(window.scrollY > 24);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[height,background-color,border-color] duration-200 ${
        scrolled
          ? "h-[72px] max-[900px]:h-16 max-[640px]:h-16 bg-paper border-border"
          : "h-[88px] max-[900px]:h-[72px] max-[640px]:h-16 bg-cream border-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 h-full flex items-center justify-between gap-6 max-[900px]:relative">
        <a
          href="/"
          className="shrink-0 flex items-center"
          aria-label="Joya, ke beranda"
        >
          <span
            className="inline-flex items-center gap-[3px]"
            aria-label="Joya — Baby & Mom Homecare"
          >
            <span
              className="w-10 h-[50px] max-[640px]:w-[34px] max-[640px]:h-[42px] overflow-hidden rounded-[10px] max-[640px]:rounded-lg inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <img
                src="images/logo.png"
                alt=""
                className="w-full h-full object-cover object-center translate-y-[1.5px] scale-[1.58] origin-[50%_47%] block"
              />
            </span>
            <span className="font-sans text-[43px] max-[640px]:text-[36px] tracking-[-2px] leading-[0.85] font-bold pb-[3px]">
              Joya
              <span className="block font-sans text-[5.7px] max-[640px]:text-[4.8px] font-extrabold leading-[1.6] tracking-[1.25px] max-[640px]:tracking-[1px] pt-[7px] pl-[2px]">
                BABY & MOM HOMECARE
              </span>
            </span>
          </span>
        </a>
        <nav
          className={`flex items-center gap-7 max-[1100px]:gap-5 max-[900px]:absolute max-[900px]:left-0 max-[900px]:right-0 max-[900px]:top-full max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:px-8 max-[640px]:px-5 max-[900px]:pt-4 max-[900px]:pb-6 max-[900px]:bg-paper max-[900px]:border-b max-[900px]:border-sage max-[900px]:gap-0 ${
            open
              ? "max-[900px]:flex max-[900px]:animate-[page-fade_0.2s]"
              : "max-[900px]:hidden"
          }`}
          aria-label="Navigasi utama"
        >
          {nav.map(([label, route]) => {
            const active = path.startsWith(route);
            return (
              <a
                key={route}
                href={route}
                className={`relative text-[13px] max-[1100px]:text-[12px] max-[900px]:text-[16px] font-bold py-4 max-[900px]:py-3 whitespace-nowrap after:content-[''] after:absolute after:bottom-2 max-[900px]:after:bottom-[6px] after:left-0 after:w-full max-[900px]:after:w-9 after:h-[2px] after:origin-left after:transition-transform after:duration-[250ms] after:ease-soft ${
                  active
                    ? "after:scale-x-100 after:bg-green"
                    : "after:scale-x-0 hover:after:scale-x-100 after:bg-sage"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </a>
            );
          })}
          <Button
            href="/pesan"
            className="min-h-11 px-[19px] py-3 rounded-[13px] text-[12px] ml-[6px] max-[1100px]:ml-0 max-[1100px]:text-[11px] max-[1100px]:px-[14px] max-[900px]:mt-3 max-[900px]:text-[15px]"
          >
            Pesan Sekarang <Icon name="arrow" size={18} />
          </Button>
        </nav>
        <button
          className="hidden max-[900px]:flex w-11 h-11 items-center justify-center"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="text-cream bg-green pt-[68px] max-[640px]:pt-12 pb-0 relative rounded-tl-[44%_18px] rounded-tr-[3%_12px] max-[640px]:rounded-tl-[30%_14px] max-[640px]:rounded-tr-[3%_8px] [&_:focus-visible]:outline-cream">
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] max-[900px]:grid-cols-[1.4fr_1fr_1fr] max-[640px]:grid-cols-2 gap-12 max-[1100px]:gap-8 max-[900px]:gap-6 max-[640px]:gap-x-5 max-[640px]:gap-y-8 pb-12 max-[640px]:pb-8">
          <div className="max-[900px]:row-span-2 max-[640px]:col-span-full max-[640px]:row-auto">
            <a href="/" aria-label="Ke beranda">
              <span
                className="inline-flex items-center gap-[3px] text-cream"
                aria-label="Joya — Baby & Mom Homecare"
              >
                <span
                  className="w-10 h-[50px] max-[640px]:w-[34px] max-[640px]:h-[42px] overflow-hidden rounded-[10px] max-[640px]:rounded-lg inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <img
                    src="images/logo.jpeg"
                    alt=""
                    className="w-full h-full object-cover object-center translate-y-[1.5px] scale-[1.58] origin-[50%_47%] block"
                  />
                </span>
                <span className="font-sans text-[43px] max-[640px]:text-[36px] tracking-[-2px] leading-[0.85] font-bold pb-[3px]">
                  Joya
                  <span className="block font-sans text-[5.7px] max-[640px]:text-[4.8px] font-extrabold leading-[1.6] tracking-[1.25px] max-[640px]:tracking-[1px] pt-[7px] pl-[2px]">
                    BABY & MOM HOMECARE
                  </span>
                </span>
              </span>
            </a>
            <p className="text-[13px] leading-[1.8] mt-5">
              Merawat dengan hati,
              <br />
              menemani dari rumah.
            </p>
            <div className="flex gap-[10px] mt-[19px] max-[640px]:mt-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram (tautan contoh)"
                className="w-9 h-11 flex items-center"
              >
                <Icon name="instagram" size={18} />
              </a>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp (nomor contoh)"
                className="w-9 h-11 flex items-center"
              >
                <Icon name="message" size={18} />
              </a>
              <a
                href="mailto:halo@joya.example"
                aria-label="Email contoh Joya"
                className="w-9 h-11 flex items-center"
              >
                <Icon name="mail" size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-[13px] max-[640px]:text-[14px] font-extrabold tracking-normal mt-[6px] mb-5 max-[640px]:mb-4">
              Jelajahi Joya
            </h3>
            <a
              href="/"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              Beranda
            </a>
            {nav.slice(2).map(([label, route]) => (
              <a
                key={route}
                href={`#${route}`}
                className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3 className="text-[13px] max-[640px]:text-[14px] font-extrabold tracking-normal mt-[6px] mb-5 max-[640px]:mb-4">
              Perawatan kami
            </h3>
            <a
              href="/layanan?filter=Ibu"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              Perawatan Ibu
            </a>
            <a
              href="/layanan?filter=Bayi"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              Perawatan Bayi
            </a>
            <a
              href="/paket"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              Paket & Harga
            </a>
            <a
              href="/pesan"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              Pesan Kunjungan
            </a>
          </div>
          <div className="max-[900px]:col-[2/4] max-[640px]:col-span-full">
            <h3 className="text-[13px] max-[640px]:text-[14px] font-extrabold tracking-normal mt-[6px] mb-5 max-[640px]:mb-4">
              Mari terhubung
            </h3>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noreferrer"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              +62 812-3456-7890
            </a>
            <a
              href="mailto:halo@joya.example"
              className="block text-[12px] leading-[2] min-h-8 hover:underline max-[640px]:text-[13px] max-[640px]:min-h-11 max-[640px]:leading-[1.5] max-[640px]:flex max-[640px]:items-center"
            >
              halo@joya.example
            </a>
            <p className="text-[12px] max-[640px]:text-[13px] mt-2">
              Senin – Minggu
              <br />
              08.00 – 18.00 WIB
            </p>
            <span className="block text-[9px] mt-3">
              Kontak & area layanan contoh
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6 justify-between border-t border-border py-[22px] text-[9px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2 max-[640px]:pb-8 max-[640px]:text-[10px]">
          <span>© {new Date().getFullYear()} Joya Baby & Mom Homecare.</span>
          <span>Dibuat dengan perhatian, untuk keluarga Anda.</span>
          <p  className="max-[640px]:min-h-11 max-[640px]:flex max-[640px]:items-center"
            >
            Sistem desain
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const [tip, setTip] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setTip(true), 3000);
    const end = setTimeout(() => setTip(false), 8500);
    return () => {
      clearTimeout(timer);
      clearTimeout(end);
    };
  }, []);
  useEffect(() => {
    if (tip) AOS.refreshHard();
  }, [tip]);
  return (
    <div className="fixed bottom-6 right-6 max-[640px]:bottom-5 max-[640px]:right-5 flex items-center gap-3 z-40">
      {tip && (
        <span
          className="text-[12px] max-[640px]:text-[11px] py-[10px] pr-2 pl-4 bg-paper border border-border rounded-xl flex gap-[6px] items-center"
          data-aos="fade-up"
          data-aos-duration="400"
        >
          Chat dengan Joya
          <button
            className="min-h-8 min-w-8 text-[20px]"
            aria-label="Tutup petunjuk"
            onClick={() => setTip(false)}
          >
            ×
          </button>
        </span>
      )}
      <a
        href={whatsapp()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat dengan Joya di WhatsApp (nomor contoh)"
        className="h-14 w-14 max-[640px]:h-[52px] max-[640px]:w-[52px] flex items-center justify-center rounded-full bg-green text-paper border border-sage relative transition-transform duration-200 hover:scale-[1.08] before:content-[''] before:absolute before:-inset-[5px] before:border before:border-sage before:rounded-full before:animate-soft-pulse before:pointer-events-none"
      >
        <Icon name="message" size={27} />
      </a>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  link,
  href,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  link?: string;
  href?: string;
  center?: boolean;
}) {
  return (
    <div
      className={`${
        center
          ? "block text-center"
          : "flex items-end justify-between gap-8 max-[640px]:block"
      } mb-10 max-[640px]:mb-8`}
    >
      <div>
        {eyebrow && (
          <div className="block text-[11px] max-[640px]:text-[9px] font-extrabold tracking-[2px] max-[640px]:tracking-[1.5px] mb-[13px]">
            {eyebrow}
          </div>
        )}
        <h2 className="text-[40px] max-[900px]:text-[35px] max-[640px]:text-[32px] leading-[1.2] tracking-[-1.5px] max-[640px]:tracking-[-1px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-[14px] max-[640px]:mt-[15px] text-[14px] max-[640px]:leading-[1.7]">
            {subtitle}
          </p>
        )}
      </div>
      {link && (
        <a
          className="group inline-flex gap-[10px] items-center font-bold text-[12px] min-h-11 shrink-0 mb-[2px] max-[640px]:mt-[15px]"
          href={href}
        >
          {link}
          <Icon
            name="arrow"
            size={20}
            className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[5px]"
          />
        </a>
      )}
    </div>
  );
}
export function PageHeader({
  title,
  subtitle,
  label,
}: {
  title: string;
  subtitle?: string;
  label: string;
}) {
  return (
    <section className="bg-cream pt-10 pb-14 max-[640px]:pt-7 max-[640px]:pb-10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 relative">
        <div className="flex items-center gap-[9px] max-[640px]:gap-[6px] text-[12px] max-[640px]:text-[10px] mb-[30px] max-[640px]:mb-7">
          <a href="/" className="hover:underline">
            Beranda
          </a>
          <Icon name="chevron" size={14} />
          <span>{label}</span>
        </div>
        <span className="block text-[10px] max-[640px]:text-[8px] font-extrabold tracking-[2px] max-[640px]:tracking-[1.5px] mb-4">
          DARI HATI, UNTUK KELUARGA
        </span>
        <h1 className="max-[900px]:max-w-[650px] max-[640px]:max-w-[340px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-[640px]:mt-4 max-w-[610px] max-[640px]:max-w-[340px] max-[640px]:text-[14px]">
            {subtitle}
          </p>
        )}
        <span
          className="absolute right-[60px] top-[60px] max-[900px]:right-[30px] max-[900px]:opacity-30 max-[640px]:right-[5px] max-[640px]:top-[25px] max-[640px]:opacity-[0.14] text-sage opacity-60 rotate-[15deg]"
          aria-hidden="true"
        >
          <Icon
            name="spark"
            size={100}
            className="max-[640px]:h-20 max-[640px]:w-20"
          />
        </span>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="pt-4 pb-[88px] max-[640px]:pt-0 max-[640px]:pb-16 bg-paper">
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
        <div
          className="relative overflow-hidden rounded-[28px] max-[640px]:rounded-3xl py-[58px] px-6 max-[640px]:py-10 bg-green text-cream text-center [&_:focus-visible]:outline-cream"
          data-aos="fade-up"
        >
          <div
            className="absolute w-[450px] h-[450px] -right-[290px] max-[640px]:-right-[370px] -top-[66px] border border-border rounded-full before:content-[''] before:absolute before:inset-[34px] before:border before:border-border before:rounded-full after:content-[''] after:absolute after:inset-[70px] after:border after:border-border after:rounded-full"
            aria-hidden="true"
          />
          <span className="block text-[10px] max-[640px]:text-[8px] font-extrabold tracking-[2px] max-[640px]:tracking-[1.5px] mb-4 max-[640px]:mb-5">
            KAMI SIAP MENEMANI
          </span>
          <h2 className="text-[42px] max-[640px]:text-[32px]">
            Siap dirawat di rumah?
          </h2>
          <p className="text-[13px] mt-[18px] relative">
            Sedikit perhatian untuk ibu, sejuta kehangatan untuk si kecil.
            <br className="max-[640px]:hidden" />
            {" "}Pesan kunjungan Joya, biar kami yang datang.
          </p>
          <Button
            href="/pesan"
            peach
            className="relative mt-[27px] text-[12px] min-h-12 max-[640px]:text-[11px] max-[640px]:px-[17px] max-[640px]:gap-2"
          >
            Pesan Kunjungan Sekarang <Icon name="arrow" size={19} />
          </Button>
          <span className="flex items-center gap-[7px] justify-center text-[9px] max-[640px]:text-[8px] mt-5">
            <Icon name="message" size={16} /> Konfirmasi mudah melalui WhatsApp
          </span>
        </div>
      </div>
    </section>
  );
}
export function Segmented({
  options,
  value,
  onChange,
  buttonClassName = "",
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  buttonClassName?: string;
}) {
  const activeIndex = Math.max(0, options.indexOf(value));

  return (
    <div
      className="w-full lg:w-auto lg:inline-grid lg:grid-flow-col lg:auto-cols-fr grid grid-cols-2 sm:grid-cols-3 gap-1.5 lg:gap-0 p-1.5 lg:p-1 relative bg-sage/15 border border-sage/30 rounded-2xl lg:rounded-full isolate"
      role="group"
      aria-label="Filter kategori"
    >
      {/* Indikator geser khusus layar desktop (1 baris) */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute h-[calc(100%-8px)] top-1 left-1 rounded-full bg-green -z-10 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />

      {options.map((option) => {
        const isSelected = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isSelected}
            className={`min-h-10 lg:min-h-11 px-3 lg:px-5 py-2 text-xs lg:text-[13px] font-bold rounded-xl lg:rounded-full transition-colors duration-[250ms] text-center truncate ${
              isSelected
                ? "bg-green text-paper lg:bg-transparent"
                : "text-green hover:bg-sage/15 lg:hover:bg-transparent"
            } ${buttonClassName}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
export function PackageCards({
  multiplier = 1,
  category = "Perawatan Ibu",
}: {
  multiplier?: number;
  category?: string;
}) {
  return (
    <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-6 max-[900px]:gap-4 max-[640px]:gap-8 pt-4">
      {packages.map((item, index) => (
        <article
          className={`rounded-2xl bg-paper pt-[30px] px-[26px] pb-[26px] max-[1100px]:px-[22px] max-[900px]:pt-7 max-[900px]:px-4 max-[900px]:pb-5 max-[640px]:p-7 flex flex-col relative transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-[6px]! hover:shadow-[0_12px_24px_rgb(31_59_42/8%)] ${
            index === 1 ? "border-2 border-peach" : "border border-border"
          }`}
          data-aos="fade-up"
          data-aos-delay={index * 80}
          key={item.name}
        >
          {index === 1 && (
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-peach rounded-[99px] py-[7px] px-[17px] max-[640px]:px-[18px] text-[10px] max-[640px]:text-[11px] flex gap-[6px] items-center font-extrabold whitespace-nowrap">
              <Icon name="spark" size={16} /> Paling dipilih
            </span>
          )}
          <div className="text-sage mb-[18px] max-[640px]:mb-4">
            <Icon name={["leaf", "heart", "baby"][index]} />
          </div>
          <h3 className="text-[19px] min-h-[25px] tracking-[-0.4px] max-[1100px]:text-[17px] max-[1100px]:min-h-11 max-[900px]:text-[16px] max-[640px]:min-h-0 max-[640px]:text-[21px]">
            {item.name}
          </h3>
          <p className="text-[11px] mt-[9px] max-[640px]:text-[13px]">
            {item.desc}
          </p>
          <div
            className="font-display text-[31px] max-[1100px]:text-[27px] max-[900px]:text-[25px] max-[640px]:text-[35px] font-semibold mt-6 max-[640px]:mt-[22px] whitespace-nowrap tracking-[-1px]"
            key={multiplier}
          >
            {money(Math.round(item.price * multiplier))}
            <span className="font-sans text-[11px] max-[900px]:text-[9px] max-[640px]:text-[12px] font-normal tracking-normal">
              {" "}
              / paket
            </span>
          </div>
          <div className="h-px bg-border my-[23px]" />
          <ul className="grid gap-[13px] p-0 list-none mb-7">
            {item.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-[10px] max-[900px]:gap-[5px] max-[640px]:gap-[10px] text-[11px] max-[900px]:text-[10px] max-[640px]:text-[13px]"
              >
                <Icon
                  name="check"
                  size={18}
                  className="mt-[2px] text-sage"
                />
                {feature}
              </li>
            ))}
          </ul>
          <Button
            secondary={index !== 1}
            href={`/pesan?paket=${index}&kategori=${encodeURIComponent(category)}`}
            className="mt-auto text-[12px] min-h-[46px] rounded-xl justify-between px-[18px] max-[900px]:text-[11px] max-[900px]:px-3 max-[640px]:min-h-12 max-[640px]:text-[13px]"
          >
            Pilih Paket <Icon name="arrow" size={18} />
          </Button>
        </article>
      ))}
    </div>
  );
}
export function ArticleCard({
  article,
  delay = 0,
}: {
  article: (typeof articles)[number];
  delay?: number;
}) {
  return (
    <a
      href={`/artikel/${article.slug}`}
      className="group block border border-border rounded-2xl overflow-hidden bg-paper transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-[6px]! hover:shadow-[0_12px_24px_rgb(31_59_42/8%)]"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="overflow-hidden">
        <ArticleArt variant={article.art} />
      </div>
      <div className="p-[23px] max-[900px]:py-5 max-[900px]:px-4 max-[640px]:p-6">
        <span className="inline-flex items-center rounded-[99px] bg-peach py-1 px-[10px] text-[9px] max-[640px]:text-[10px] font-bold leading-[1.6]">
          {article.category}
        </span>
        <h3 className="font-display text-[21px] max-[900px]:text-[19px] max-[640px]:text-[24px] font-medium mt-[14px] max-[640px]:mt-[15px] leading-[1.4] min-h-[60px] max-[900px]:min-h-20 max-[640px]:min-h-0 tracking-[-0.5px] group-hover:text-[#2b4d39]">
          {article.title}
        </h3>
        <div className="flex items-center justify-between gap-2 text-[11px] max-[640px]:text-[12px] mt-5 max-[640px]:mt-[22px]">
          <span className="inline-flex items-center gap-[6px]">
            <Icon name="clock" size={15} className="text-sage" />
            {article.time} baca
          </span>
          <Icon name="arrow" size={20} className="text-sage" />
        </div>
      </div>
    </a>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setInterval(() => setActive((v) => (v + 1) % 3), 6000);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <section
      className="py-[88px] max-[640px]:py-16 bg-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
        <div className="max-[640px]:[&>div]:text-left">
          <SectionHeading
            eyebrow="CERITA KECIL, ARTI BESAR"
            title="Cerita dari keluarga Joya"
            subtitle="Karena setiap ibu berhak merasa ditemani."
            center
          />
        </div>
        <div
          className="grid grid-cols-3 max-[640px]:block gap-6 max-[900px]:gap-4"
          onTouchStart={(e) => {
            touchStart.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const delta = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 40)
              setActive((v) => (v + (delta > 0 ? 1 : 2)) % 3);
          }}
        >
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`bg-paper border rounded-2xl py-7 px-[26px] max-[900px]:py-6 max-[900px]:px-[18px] max-[640px]:p-7 relative transition-[transform,border-color] duration-400 ease-soft ${
                active === index
                  ? "border-sage -translate-y-1 max-[640px]:block max-[640px]:translate-y-0 max-[640px]:animate-testimonial"
                  : "border-border max-[640px]:hidden"
              }`}
            >
              <div className="absolute right-6 top-3 font-display text-sage opacity-60 text-[68px] leading-none">
                “
              </div>
              <div
                className="flex gap-[3px] text-sage mb-[22px] [&_svg]:fill-sage [&_svg]:stroke-1"
                aria-label="5 dari 5"
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon name="star" size={15} key={i} />
                ))}
              </div>
              <blockquote className="text-[13px] max-[900px]:text-[12px] max-[640px]:text-[15px] leading-[1.9] max-[640px]:leading-[1.85] min-h-[130px] max-[900px]:min-h-[180px] max-[640px]:min-h-[145px]">
                “{item.quote}”
              </blockquote>
              <div className="flex gap-[11px] items-center border-t border-border mt-6 pt-5">
                <span className="w-9 h-9 rounded-full bg-peach flex items-center justify-center font-display text-[16px]">
                  {item.initial}
                </span>
                <div>
                  <strong className="text-[11px] max-[640px]:text-[13px] block">
                    {item.name}
                  </strong>
                  <small className="block text-[9px] max-[900px]:text-[8px] max-[640px]:text-[10px] mt-[2px]">
                    Ibu baru · {item.area}
                  </small>
                </div>
                <Icon
                  name="heart"
                  size={20}
                  className="ml-auto text-sage max-[900px]:hidden max-[640px]:block"
                />
              </div>
            </article>
          ))}
        </div>
        <div className="flex items-center justify-center gap-5 mt-7">
          <button
            className="flex justify-center items-center w-11 h-11 border border-border rounded-full hover:bg-peach"
            onClick={() => setActive((v) => (v + 2) % 3)}
            aria-label="Testimoni sebelumnya"
          >
            <Icon name="arrow" className="rotate-180" size={20} />
          </button>
          <div className="flex items-center gap-[3px]">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                className={`h-11 relative transition-[width] duration-400 after:content-[''] after:absolute after:h-[6px] after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-[10px] after:transition-[width] after:duration-400 ${
                  active === i
                    ? "w-[38px] after:w-[26px] after:bg-green"
                    : "w-[25px] after:w-[6px] after:bg-sage"
                }`}
                onClick={() => setActive(i)}
                aria-label={`Testimoni ${i + 1}`}
                aria-pressed={active === i}
              />
            ))}
          </div>
          <button
            className="flex justify-center items-center w-11 h-11 border border-border rounded-full hover:bg-peach"
            onClick={() => setActive((v) => (v + 1) % 3)}
            aria-label="Testimoni berikutnya"
          >
            <Icon name="arrow" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { question: string; answer: string }[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-border">
      {items.map((item, i) => (
        <div
          className="border-b border-border transition-colors duration-300 hover:bg-peach/40"
          key={item.question}
        >
          <h3 className="font-sans text-[16px] font-bold tracking-normal">
            <button
              className="flex w-full items-center justify-between gap-6 max-[640px]:gap-4 text-left py-[25px] px-2 max-[640px]:text-[14px] max-[640px]:py-[22px] max-[640px]:px-1"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              aria-controls={`answer-${i}`}
            >
              {item.question}
              <Icon
                name="down"
                size={20}
                className={`transition-transform duration-300 ease-soft text-sage ${
                  open === i ? "rotate-180" : ""
                }`}
              />
            </button>
          </h3>
          <div
            id={`answer-${i}`}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-soft ${
              open === i
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
            inert={open !== i}
          >
            <div className="overflow-hidden">
              <p className="text-[14px] max-[640px]:text-[13px] pt-0 pr-9 pb-6 pl-2 max-[640px]:pl-1 max-[640px]:pr-5">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Modal({
  children,
  close,
  variant = "default",
  label,
}: {
  children: ReactNode;
  close: () => void;
  variant?: "default" | "side" | "lightbox";
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = ref.current?.querySelectorAll<HTMLElement>(
          'button,a[href],input,select,[tabindex="0"]',
        );
        if (!nodes?.length) return;
        const first = nodes[0],
          last = nodes[nodes.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === ref.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, [close]);
  const overlayClasses =
    variant === "side"
      ? "p-0 justify-end max-[640px]:items-end"
      : "p-6 max-[640px]:p-4 justify-center items-center";
  const panelClasses =
    variant === "side"
      ? "rounded-l-3xl rounded-r-none h-dvh max-h-dvh max-w-[530px] p-10 max-[640px]:h-[90dvh] max-[640px]:max-h-[90dvh] max-[640px]:rounded-t-3xl max-[640px]:rounded-b-none max-[640px]:p-7 max-[640px]:px-6 max-[640px]:pt-10 animate-slide-in max-[640px]:animate-bottom-in"
      : variant === "lightbox"
        ? "p-4 max-w-[800px] rounded-3xl max-[640px]:rounded-[20px] max-h-[92dvh] animate-modal-in"
        : "p-10 max-[640px]:py-7 max-[640px]:px-6 max-w-[700px] rounded-3xl max-[640px]:rounded-[20px] max-h-[92dvh] animate-modal-in";
  return (
    <div
      className={`fixed inset-0 z-60 bg-green/45 flex animate-page-fade ${overlayClasses}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className={`bg-paper relative overflow-auto w-full focus:outline-none ${panelClasses}`}
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <button
          className="absolute right-4 top-4 z-2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper border border-border transition-[background-color,transform] duration-200 hover:bg-peach active:scale-[0.97]"
          aria-label="Tutup"
          onClick={close}
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>
  );
}
