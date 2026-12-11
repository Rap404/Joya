import { useEffect, useRef, useState, type ReactNode } from "react";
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
    // star: (
    //   <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    // ),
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
      className={`icon ${className}`}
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
  const classes = `btn ${secondary ? "btn-secondary" : peach ? "btn-peach" : "btn-primary"} ${className}`;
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
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="/" className="logo-link" aria-label="Joya, ke beranda">
          <span
            className={"brand brand-light"}
            aria-label="Joya — Baby & Mom Homecare"
          >
            <span className="brand-mark" aria-hidden="true">
              <img src="images/logo.png" alt="" className="brand-logo-img" />
            </span>
            <span className="brand-type">
              Joya<span>BABY & MOM HOMECARE</span>
            </span>
          </span>
        </a>
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Navigasi utama"
        >
          {nav.map(([label, route]) => (
            <a
              key={route}
              href={route}
              className={path.startsWith(route) ? "active" : ""}
              aria-current={path.startsWith(route) ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <Button href="/pesan" className="nav-book">
            Pesan Sekarang <Icon name="arrow" size={18} />
          </Button>
        </nav>
        <button
          className="menu-toggle"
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
    <footer>
      <div className="container">
        <div className="footer-main">
          <div className="footer-brandd:\Kuliah upi\irs s3\akre\lamdik\2024\Daftar_Hadir_Rapat_19_Maret_2024.docx">
            <a href="/" aria-label="Ke beranda">
              <span
                className={"brand brand-light"}
                aria-label="Joya — Baby & Mom Homecare"
              >
                <span className="brand-mark" aria-hidden="true">
                  <img
                    src="images/logo.jpeg"
                    alt=""
                    className="brand-logo-img"
                  />
                </span>
                <span className="brand-type">
                  Joya<span>BABY & MOM HOMECARE</span>
                </span>
              </span>
            </a>
            <p>
              Merawat dengan hati,
              <br />
              menemani dari rumah.
            </p>
            <div className="socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram (tautan contoh)"
              >
                <Icon name="instagram" />
              </a>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp (nomor contoh)"
              >
                <Icon name="message" />
              </a>
              <a href="mailto:halo@joya.example" aria-label="Email contoh Joya">
                <Icon name="mail" />
              </a>
            </div>
          </div>
          <div>
            <h3>Jelajahi Joya</h3>
            <a href="/">Beranda</a>
            {nav.slice(2).map(([label, route]) => (
              <a key={route} href={`#${route}`}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Perawatan kami</h3>
            <a href="/layanan?filter=Ibu">Perawatan Ibu</a>
            <a href="/layanan?filter=Bayi">Perawatan Bayi</a>
            <a href="/paket">Paket & Harga</a>
            <a href="/pesan">Pesan Kunjungan</a>
          </div>
          <div>
            <h3>Mari terhubung</h3>
            <a href={whatsapp()} target="_blank" rel="noreferrer">
              +62 812-3456-7890
            </a>
            <a href="mailto:halo@joya.example">halo@joya.example</a>
            <p>
              Senin – Minggu
              <br />
              08.00 – 18.00 WIB
            </p>
            <span className="footer-note">Kontak & area layanan contoh</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Joya Baby & Mom Homecare.</span>
          <span>Dibuat dengan perhatian, untuk keluarga Anda.</span>
          <a href="/sistem-desain">Sistem desain</a>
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
  return (
    <div className="floating-wa">
      {tip && (
        <span className="wa-tip">
          Chat dengan Joya
          <button aria-label="Tutup petunjuk" onClick={() => setTip(false)}>
            ×
          </button>
        </span>
      )}
      <a
        href={whatsapp()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat dengan Joya di WhatsApp (nomor contoh)"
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
    <div className={`section-heading ${center ? "center" : ""}`}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {link && (
        <a className="text-link" href={href}>
          {link}
          <Icon name="arrow" size={20} />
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
    <section className="bg-cream pt-[28px] pb-[40px] sm:pt-[40px] sm:pb-[56px] overflow-hidden">
      <div className="relative w-full max-w-[1184px] mx-auto px-[20px] sm:px-[32px]">
        <div className="flex items-center gap-[6px] sm:gap-[9px] text-[10px] sm:text-[12px] mb-[28px] sm:mb-[30px]">
          <a href="/" className="hover:underline">
            Beranda
          </a>
          <Icon name="chevron" size={14} />
          <span>{label}</span>
        </div>

        <span className="block text-[8px] sm:text-[10px] font-extrabold tracking-[1.5px] sm:tracking-[2px] mb-[16px]">
          DARI HATI, UNTUK KELUARGA
        </span>

        <h1 className="max-w-[340px] md:max-w-[650px] lg:max-w-none text-[32px] sm:text-[48px] font-semibold leading-[1.2] tracking-[-1px] sm:tracking-[-1.5px] text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-[16px] sm:mt-[20px] max-w-[340px] sm:max-w-[610px] text-[14px] sm:text-[16px] leading-[1.7]">
            {subtitle}
          </p>
        )}

        <span
          className="absolute right-[5px] top-[25px] sm:right-[30px] md:right-[60px] sm:top-[60px] text-[#98a184] opacity-[0.14] sm:opacity-30 md:opacity-60 rotate-[15deg] pointer-events-none"
          aria-hidden="true"
        >
          <Icon
            name="spark"
            size={100}
            className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px]"
          />
        </span>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-band reveal">
          <div className="cta-decoration" aria-hidden="true" />
          <span className="eyebrow">KAMI SIAP MENEMANI</span>
          <h2>Siap dirawat di rumah?</h2>
          <p>
            Sedikit perhatian untuk ibu, sejuta kehangatan untuk si kecil.
            <br />
            Pesan kunjungan Joya, biar kami yang datang.
          </p>
          <Button href="/pesan" peach>
            Pesan Kunjungan Sekarang <Icon name="arrow" size={19} />
          </Button>
          <span className="cta-small">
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
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label="Filter kategori">
      <span
        className="segment-indicator"
        style={{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(${options.indexOf(value) * 100}%)`,
        }}
      />
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          aria-pressed={value === option}
          className={value === option ? "selected" : ""}
        >
          {option}
        </button>
      ))}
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
    <div className="package-grid">
      {packages.map((item, index) => (
        <article
          className={`card package-card reveal ${index === 1 ? "featured-package" : ""}`}
          key={item.name}
        >
          {index === 1 && (
            <span className="popular-badge">
              <Icon name="spark" size={16} /> Rekomendasi
            </span>
          )}
          <div className="package-icon">
            <Icon name={["leaf", "heart", "baby"][index]} />
          </div>
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
          <div className="price" key={multiplier}>
            {money(Math.round(item.price * multiplier))}
            <span> / paket</span>
          </div>
          <div className="package-divider" />
          <ul className="check-list">
            {item.features.map((feature) => (
              <li key={feature}>
                <Icon name="check" size={18} />
                {feature}
              </li>
            ))}
          </ul>
          <Button
            secondary={index !== 1}
            href={`/pesan?paket=${index}&kategori=${encodeURIComponent(category)}`}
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
}: {
  article: (typeof articles)[number];
}) {
  return (
    <a href={`/artikel/${article.slug}`} className="article-card reveal">
      <div className="article-image">
        <ArticleArt variant={article.art} />
      </div>
      <div className="article-info">
        <span className="chip">{article.category}</span>
        <h3>{article.title}</h3>
        <div className="article-meta">
          <span>
            <Icon name="clock" size={15} />
            {article.time} baca
          </span>
          <Icon name="arrow" size={20} />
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
      className="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container">
        <SectionHeading
          eyebrow="CERITA KECIL, ARTI BESAR"
          title="Cerita dari keluarga Joya"
          subtitle="Karena setiap ibu berhak merasa ditemani."
          center
        />
        <div
          className="testimonial-grid"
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
              className={`testimonial-card ${active === index ? "current" : ""}`}
            >
              <blockquote>“{item.quote}”</blockquote>
              <div className="testimonial-person">
                <span>{item.initial}</span>
                <div>
                  <strong>{item.name}</strong>
                  <small>Ibu baru · {item.area}</small>
                </div>
                <Icon name="heart" size={20} />
              </div>
            </article>
          ))}
        </div>
        <div className="carousel-controls">
          <button
            onClick={() => setActive((v) => (v + 2) % 3)}
            aria-label="Testimoni sebelumnya"
          >
            <Icon name="arrow" className="rotate-arrow" size={20} />
          </button>
          <div className="carousel-dots">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                className={active === i ? "active" : ""}
                onClick={() => setActive(i)}
                aria-label={`Testimoni ${i + 1}`}
                aria-pressed={active === i}
              />
            ))}
          </div>
          <button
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
    <div className="accordion">
      {items.map((item, i) => (
        <div
          className={`accordion-item ${open === i ? "is-open" : ""}`}
          key={item.question}
        >
          <h3>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              aria-controls={`answer-${i}`}
            >
              {item.question}
              <Icon name="down" size={20} />
            </button>
          </h3>
          <div
            id={`answer-${i}`}
            className="accordion-answer"
            inert={open !== i}
          >
            <div>
              <p>{item.answer}</p>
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
  className = "",
  label,
}: {
  children: ReactNode;
  close: () => void;
  className?: string;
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
  return (
    <div
      className={`modal-overlay ${className}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="modal-panel"
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <button
          className="modal-close icon-button"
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
