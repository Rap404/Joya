import { useCallback, useEffect, useState } from "react";
import {
  Accordion,
  ArticleCard,
  Button,
  CTA,
  Icon,
  Modal,
  PackageCards,
  PageHeader,
  SectionHeading,
  Segmented,
  Testimonials,
} from "./components";
import { ArticleArt, MotherScene } from "./Illustrations";
import {
  articles,
  faqs,
  money,
  packages,
  services,
  whatsapp,
  services_categories,
} from "./data";

export function ServicesPage({ params }: { params: URLSearchParams }) {
  const [filter, setFilter] = useState(params.get("filter") || "Semua");
  const [detail, setDetail] = useState<(typeof services)[number] | null>(null);
  const close = useCallback(() => setDetail(null), []);

  useEffect(() => {
    setFilter(params.get("filter") || "Semua");
  }, [params]);

  const getSuitableFor = (category: string) => {
    switch (category) {
      case "Ibu":
        return "Ibu hamil (usia kandungan di atas 37 minggu untuk induksi alami) maupun ibu menyusui dan pasca melahirkan yang membutuhkan relaksasi serta pendampingan laktasi di rumah.";
      case "Baby 0–12 Bulan":
        return "Bayi usia 0 hingga 12 bulan untuk stimulasi tumbuh kembang, menjaga kualitas tidur, serta membantu meredakan kolik/kembung dan batuk pilek.";
      case "Baby 1–2 Tahun":
        return "Batita usia 1 hingga 2 tahun yang sedang aktif bergerak agar tetap bugar, nafsu makan terjaga, dan nyaman saat mengalami keluhan ringan.";
      case "Kids 2–5 Tahun":
        return "Anak usia 2 hingga 5 tahun yang membutuhkan pijat relaksasi, perawatan wajah alami yang menyenangkan, maupun terapi keluhan pencernaan dan pernapasan.";
      default:
        return "Ibu maupun si kecil yang membutuhkan perawatan pelengkap kebersihan harian (potong kuku, bersihkan telinga/hidung) atau terapi tambahan di rumah.";
    }
  };

  return (
    <>
      <PageHeader
        label="Layanan"
        title="Layanan Joya"
        subtitle="Perawatan penuh perhatian untuk ibu, bayi, dan anak, langsung di rumah."
      />
      <section className="section" style={{ background: "var(--papper)" }}>
        <div className="container">
          <div className="filter-bar">
            <Segmented
              options={services_categories}
              value={filter}
              onChange={setFilter}
            />
            <span className="small-text">
              Perawatan hangat, sesuai kebutuhan Anda
            </span>
          </div>
          <div className="service-grid" key={filter}>
            {services
              .filter((s) => filter === "Semua" || s.category === filter)
              .map((s, i) => {
                const isMom = s.category === "Ibu";
                return (
                  <article
                    className="service-card card"
                    style={{ animationDelay: `${i * 50}ms` }}
                    key={s.id}
                  >
                    <div
                      className={`service-art service-art-${
                        isMom ? "ibu" : "bayi"
                      }`}
                    >
                      <MotherScene variant={isMom ? 0 : 2} />
                    </div>
                    <div className="service-card-body">
                      <span className="chip">{s.category}</span>
                      <h3>{s.name}</h3>
                      <p>{s.description}</p>
                      <div className="service-price">
                        <span>Mulai dari</span>
                        <strong>{money(s.price)}</strong>
                      </div>
                      <Button href={`/pesan?layanan=${s.id}`}>
                        Pesan layanan ini <Icon name="arrow" size={17} />
                      </Button>
                      <Button secondary onClick={() => setDetail(s)}>
                        Detail layanan
                      </Button>
                    </div>
                  </article>
                );
              })}
          </div>
          <div className="help-card">
            <span className="round-icon">
              <Icon name="message" size={30} />
            </span>
            <div>
              <h3>Bingung memilih layanan?</h3>
              <p>
                Ceritakan usia si kecil atau keluhan Anda. Kami bantu temukan
                perawatan yang sesuai.
              </p>
            </div>
            <Button href={whatsapp()}>
              Tanya Joya <Icon name="arrow" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {detail && (
        <Modal className="side-modal" label={detail.name} close={close}>
          <div className="detail-art">
            <MotherScene variant={detail.category === "Ibu" ? 0 : 2} />
          </div>
          <span className="chip">{detail.category}</span>
          <h2>{detail.name}</h2>
          <p>{detail.description}</p>
          <h3>Yang Anda dapatkan</h3>
          <ul className="check-list">
            {detail.features.map((f) => (
              <li key={f}>
                <Icon name="check" size={19} />
                {f}
              </li>
            ))}
          </ul>
          <h3>Cocok untuk</h3>
          <p>{getSuitableFor(detail.category)}</p>
          <p className="notice">
            Jarak rumah lebih dari 3 km dikenakan biaya transport. Kondisi dan
            kebutuhan akan didiskusikan sebelum kunjungan, serta layanan ini
            tidak menggantikan pemeriksaan dokter.
          </p>
          <div className="price">
            {money(detail.price)}
            <span> / sesi</span>
          </div>
          <Button href={`/pesan?layanan=${detail.id}`} onClick={close}>
            Pesan layanan ini <Icon name="arrow" size={18} />
          </Button>
        </Modal>
      )}
    </>
  );
}

export function PackagesPage() {
  const [category, setCategory] = useState("Perawatan Ibu");
  const multiplier =
    category === "Perawatan Bayi" ? 0.8 : category === "Ibu & Bayi" ? 1.4 : 1;
  const rows = [
    "Kunjungan ke rumah",
    "Pilihan layanan",
    "Durasi per kunjungan",
    "Jadwal fleksibel",
    "Pendampingan WhatsApp",
  ];
  const values = [
    ["1 kali", "4 kali", "6 kali", "10 kali"],
    [
      "1 layanan",
      "Sesuai kebutuhan",
      "Kombinasi ibu & bayi",
      "Kombinasi ibu & bayi",
    ],
    ["30 menit", "60 menit", "90 menit", "120 menit"],
    ["check", "check", "check", "check"],
    ["minus", "check", "check", "check"],
  ];
  return (
    <>
      <PageHeader
        label="Paket & Harga"
        title="Paket dan Harga"
        subtitle="Pilih perhatian yang paling sesuai untuk keluarga Anda."
      />
      <section className="section">
        <div className="container">
          <div className="center-filter">
            <Segmented
              options={["Perawatan Ibu", "Perawatan Bayi", "Ibu & Bayi"]}
              value={category}
              onChange={setCategory}
            />
          </div>
          <PackageCards multiplier={multiplier} category={category} />
          <div className="comparison section">
            <SectionHeading
              eyebrow="LEBIH MUDAH MEMILIH"
              title="Bandingkan paket"
              center
            />
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Yang Anda dapatkan</th>
                    {packages.map((p) => (
                      <th key={p.name}>{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r}>
                      <th>{r}</th>
                      {values[i].map((v, k) => (
                        <td key={k}>
                          {v === "check" || v === "minus" ? (
                            <Icon name={v} size={19} />
                          ) : (
                            v
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="comparison-mobile">
              <Accordion
                items={packages.map((p) => ({
                  question: p.name,
                  answer: p.features.join(" · "),
                }))}
              />
            </div>
          </div>
          <div className="narrow">
            <SectionHeading title="Sebelum memilih paket" center />
            <Accordion items={[faqs[4], faqs[1], faqs[5]]} />
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function AboutPage() {
  const [gallery, setGallery] = useState<number | null>(null);
  const close = useCallback(() => setGallery(null), []);
  const names = ["Anisa Putri", "Maya Kartika", "Rani Permata", "Dewi Lestari"];
  return (
    <>
      <section className="about-hero">
        <div className="container two-columns">
          <div>
            <div className="breadcrumb">
              <a href="/">Beranda</a>
              <Icon name="chevron" size={14} />
              Tentang Kami
            </div>
            <span className="eyebrow">KENAL LEBIH DEKAT</span>
            <h1>Kami hadir untuk menemani ibu dan si kecil.</h1>
            <p>
              Menjadi orang tua adalah perjalanan penuh cinta, sekaligus hal-hal
              baru. Kami percaya, ibu tidak perlu menjalaninya sendirian.
            </p>
            <p>
              Joya lahir dari keinginan sederhana: membawa perhatian dan
              perawatan hangat ke tempat paling nyaman, rumah Anda. Kami ingin
              memberi ruang bagi ibu untuk beristirahat, belajar, dan menikmati
              momen bersama si kecil.
            </p>
            <span className="handwritten">Dengan hati, dari rumah.</span>
          </div>
          <MotherScene className="about-illustration" />
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionHeading
            eyebrow="YANG KAMI PEGANG"
            title="Nilai Joya"
            subtitle="Perhatian kecil yang mendasari setiap kunjungan."
            center
          />
          <div className="values-grid">
            {[
              {
                title: "Hangat",
                icon: "heart",
                text: "Kami mendengarkan tanpa menghakimi dan hadir seperti teman bagi keluarga.",
              },
              {
                title: "Aman",
                icon: "shield",
                text: "Kenyamanan, kebersihan, dan kebutuhan Anda selalu menjadi perhatian.",
              },
              {
                title: "Terpercaya",
                icon: "leaf",
                text: "Komunikasi yang terbuka, informasi yang jelas, dan perhatian yang tulus.",
              },
            ].map((v) => (
              <article className="card reveal" key={v.title}>
                <span className="round-icon">
                  <Icon name={v.icon} size={30} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WAJAH DI BALIK PERHATIAN"
            title="Berkenalan dengan tim Joya"
            subtitle="Sosok-sosok hangat yang siap mendampingi keluarga Anda."
          />
          <div className="team-grid">
            {names.map((name, i) => (
              <article
                className="team-card card reveal"
                tabIndex={0}
                key={name}
              >
                <div className={`team-avatar avatar-${i}`}>
                  <svg
                    viewBox="0 0 200 180"
                    role="img"
                    aria-label={`Avatar ilustrasi ${name}`}
                  >
                    <circle
                      cx="100"
                      cy="88"
                      r="66"
                      fill={i % 2 ? "#EAE8D3" : "#F6DDCD"}
                    />
                    <path d="M53 89c0-59 92-64 92 0v41H53V89Z" fill="#1F3B2A" />
                    <path
                      d="M47 180v-27c0-45 106-45 106 0v27"
                      fill={i % 2 ? "#98A184" : "#FBFAF3"}
                    />
                    <path d="M85 110v25c10 10 22 10 30 0v-25" fill="#F6DDCD" />
                    <ellipse cx="100" cy="88" rx="31" ry="37" fill="#F6DDCD" />
                    <path
                      d="M67 78c2-44 70-46 67 7-17-5-28-16-32-28-5 12-17 19-35 21Z"
                      fill="#1F3B2A"
                    />
                    <path
                      d="M87 91h2m22 0h2m-21 15c5 4 11 4 16 0"
                      fill="none"
                      stroke="#1F3B2A"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="team-bio">
                    “Senang bisa mendampingi keluarga menemukan ritme dan
                    kenyamanannya sendiri.”
                  </div>
                </div>
                <div className="team-info">
                  <h3>{name}</h3>
                  <p>
                    {
                      [
                        "Bidan",
                        "Terapis pijat bayi",
                        "Konselor laktasi",
                        "Terapis perawatan ibu",
                      ][i]
                    }
                  </p>
                  <span className="chip">Sertifikasi (placeholder)</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="MOMEN BERSAMA"
            title="Kehangatan dalam setiap kunjungan"
            subtitle="Ilustrasi momen kecil dalam perjalanan merawat keluarga."
          />
          <div className="gallery-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <button
                className="gallery-item"
                key={i}
                onClick={() => setGallery(i)}
                aria-label={`Buka ilustrasi galeri ${i + 1}`}
              >
                <ArticleArt variant={i} />
                <span>
                  <Icon name="search" />
                  Lihat momen
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CTA />
      {gallery !== null && (
        <Modal
          className="lightbox"
          label={`Galeri ilustrasi ${gallery + 1}`}
          close={close}
        >
          <ArticleArt variant={gallery} />
          <div className="lightbox-controls">
            <button
              className="icon-button"
              aria-label="Ilustrasi sebelumnya"
              onClick={() => setGallery((gallery + 5) % 6)}
            >
              <Icon name="arrow" className="rotate-arrow" />
            </button>
            <span>Momen bersama Joya · {gallery + 1} / 6</span>
            <button
              className="icon-button"
              aria-label="Ilustrasi berikutnya"
              onClick={() => setGallery((gallery + 1) % 6)}
            >
              <Icon name="arrow" />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export function ArticlesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [limit, setLimit] = useState(6);
  const [loading, setLoading] = useState(false);
  const results = articles.filter(
    (a) =>
      (category === "Semua" || a.category === category) &&
      `${a.title} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase()),
  );
  const featured = !query && category === "Semua";
  const shown = featured ? results.slice(1, limit) : results.slice(0, limit);
  function loadMore() {
    setLoading(true);
    setTimeout(() => {
      setLimit((v) => v + 3);
      setLoading(false);
    }, 600);
  }
  return (
    <>
      <PageHeader
        label="Artikel"
        title="Ruang cerita & belajar"
        subtitle="Bacaan hangat untuk menemani setiap langkah menjadi orang tua."
      />
      <section className="section">
        <div className="container">
          <div className="article-toolbar">
            <Segmented
              options={["Semua", "Kehamilan", "Pasca Melahirkan", "Bayi"]}
              value={category}
              onChange={(v) => {
                setCategory(v);
                setLimit(6);
              }}
            />
            <label className="search-field">
              <Icon name="search" size={20} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel..."
                aria-label="Cari artikel"
              />
            </label>
          </div>
          {featured && (
            <a
              href={`/artikel/${articles[0].slug}`}
              className="featured-article card"
            >
              <div className="featured-art">
                <ArticleArt variant={0} />
              </div>
              <div>
                <span className="eyebrow">PILIHAN JOYA</span>
                <span className="chip">{articles[0].category}</span>
                <h2>{articles[0].title}</h2>
                <p>{articles[0].excerpt}</p>
                <span className="article-meta">
                  <Icon name="clock" size={16} />
                  {articles[0].time} baca
                </span>
                <span className="text-link">
                  Baca selengkapnya <Icon name="arrow" size={19} />
                </span>
              </div>
            </a>
          )}
          <div className="article-grid" key={category + query}>
            {shown.map((article) => (
              <ArticleCard article={article} key={article.slug} />
            ))}
            {loading &&
              [0, 1, 2].map((v) => (
                <div className="skeleton-card" key={v}>
                  <span />
                  <span />
                  <span />
                </div>
              ))}
          </div>
          {!results.length && (
            <div className="empty-state">
              <Icon name="search" size={40} />
              <h3>Belum ada artikel yang cocok</h3>
              <p>Coba kata kunci lain, ya.</p>
              <Button
                secondary
                onClick={() => {
                  setQuery("");
                  setCategory("Semua");
                }}
              >
                Lihat semua artikel
              </Button>
            </div>
          )}
          {limit < results.length && (
            <div className="center-link">
              <Button secondary onClick={loadMore} disabled={loading}>
                {loading ? "Memuat artikel..." : "Muat lebih banyak"}
                <Icon name="down" size={18} />
              </Button>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}

export function ArticleDetail({ slug }: { slug: string }) {
  const article = articles.find((a) => a.slug === slug);
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState("mengenal");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const scroll = () => {
      const body = document.querySelector(".article-body") as HTMLElement;
      if (!body) return;
      setProgress(
        Math.min(
          100,
          Math.max(
            0,
            ((window.scrollY - body.offsetTop + 150) /
              Math.max(1, body.offsetHeight - 300)) *
              100,
          ),
        ),
      );
      const headings = Array.from(body.querySelectorAll("h2[id]"));
      const current = headings
        .filter((h) => h.getBoundingClientRect().top < 180)
        .pop();
      if (current) setSection(current.id);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [slug]);
  if (!article)
    return (
      <>
        <PageHeader title="Artikel belum ditemukan" label="Artikel" />
        <div className="section container">
          <Button href="/artikel">Kembali ke Artikel</Button>
        </div>
      </>
    );
  const titles =
    article.category === "Bayi"
      ? [
          "Mengenal kebutuhan si kecil",
          "Mulai dengan langkah sederhana",
          "Hadir dengan penuh perhatian",
        ]
      : article.category === "Kehamilan"
        ? [
            "Beri ruang untuk bersiap",
            "Mulai dengan langkah sederhana",
            "Bangun lingkar dukungan",
          ]
        : [
            "Ibu juga perlu diperhatikan",
            "Mulai dengan langkah sederhana",
            "Tidak perlu menjalaninya sendiri",
          ];
  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <section className="article-detail-header">
        <div className="container narrow">
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <Icon name="chevron" size={14} />
            <a href="/artikel">Artikel</a>
            <Icon name="chevron" size={14} />
            <span>{article.category}</span>
          </div>
          <span className="chip">{article.category}</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <div className="article-meta">
            <Icon name="clock" size={16} />
            {article.time} baca<span>·</span>20 Mei 2026<span>·</span>Tim
            Editorial Joya
          </div>
        </div>
      </section>
      <div className="container article-detail-cover">
        <ArticleArt variant={article.art} />
      </div>
      <div className="container article-layout">
        <article className="article-body">
          <p className="article-lead">
            {article.excerpt} Setiap keluarga memiliki perjalanan yang berbeda.
            Tidak ada satu cara yang harus sama untuk semua orang. Artikel ini
            mengajak Anda menemukan langkah kecil yang terasa tepat untuk
            keluarga.
          </p>
          <h2 id="mengenal">{titles[0]}</h2>
          <p>
            Perubahan rutinitas bisa membawa banyak perasaan sekaligus: bahagia,
            lelah, penasaran, bahkan kewalahan. Semua itu bisa dibicarakan.
            Ambil waktu untuk mengenali kebutuhan Anda dan si kecil, tanpa
            membandingkannya dengan keluarga lain.
          </p>
          <p>
            Rumah tidak perlu selalu rapi, dan setiap hari tidak perlu berjalan
            sempurna. Yang penting adalah tersedianya ruang untuk beristirahat,
            saling mendengarkan, dan meminta bantuan ketika dibutuhkan.
          </p>
          <blockquote>
            “Merawat keluarga dimulai dari memberi ruang untuk dirawat juga.”
          </blockquote>
          <h2 id="langkah">{titles[1]}</h2>
          <p>
            Rutinitas yang sederhana sering kali lebih mudah dijalani. Pilih
            satu hal kecil terlebih dahulu, lalu sesuaikan dengan kenyamanan
            keluarga Anda.
          </p>
          <h3>Hal-hal yang bisa dicoba di rumah</h3>
          <ul>
            <li>Siapkan sudut rumah yang bersih, tenang, dan nyaman.</li>
            <li>
              Bagikan tugas sehari-hari dengan pasangan atau anggota keluarga.
            </li>
            <li>Luangkan jeda untuk makan, minum, dan beristirahat.</li>
            <li>Catat pertanyaan untuk dibicarakan dengan tenaga kesehatan.</li>
          </ul>
          <div className="tips-callout">
            <Icon name="leaf" size={26} />
            <div>
              <h3>Tips Joya</h3>
              <p>
                Mulai dari yang memungkinkan hari ini. Bantuan kecil, seperti
                menyiapkan makanan atau menemani si kecil sejenak, bisa terasa
                sangat berarti.
              </p>
            </div>
          </div>
          <h2 id="dukungan">{titles[2]}</h2>
          <p>
            Komunikasikan apa yang Anda butuhkan dengan orang-orang terdekat.
            Terkadang dukungan yang paling membantu bukan nasihat panjang,
            melainkan seseorang yang hadir dan mau mendengarkan.
          </p>
          <p>
            Jika Anda membutuhkan pendampingan perawatan ibu atau bayi,
            bicarakan kebutuhan dan kondisi Anda terlebih dahulu. Pilih layanan
            yang sesuai, dan tetap ikuti arahan tenaga kesehatan yang merawat
            Anda.
          </p>
          <p className="notice">
            Artikel ini adalah konten edukasi umum untuk tubes, bukan nasihat
            medis. Untuk keluhan atau kondisi khusus, konsultasikan dengan
            dokter atau tenaga kesehatan Anda.
          </p>
          <div className="article-share">
            <strong>Bagikan ke sesama ibu</strong>
            <a
              className="icon-button"
              href={whatsapp(
                `Bacaan dari Joya: ${article.title} ${window.location.href}`,
              )}
              target="_blank"
              rel="noreferrer"
              aria-label="Bagikan melalui WhatsApp"
            >
              <Icon name="message" />
            </a>
            <button
              className="icon-button"
              aria-label="Salin tautan"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              <Icon name="link" />
            </button>
            {copied && <small role="status">Tautan disalin</small>}
          </div>
          <div className="author-box card">
            <span className="round-icon">
              <Icon name="leaf" size={28} />
            </span>
            <div>
              <h3>Tim Editorial Joya</h3>
              <p>
                Berbagi cerita dan bacaan hangat untuk menemani perjalanan
                keluarga Anda.
              </p>
            </div>
          </div>
          <div className="article-book">
            <h3>Butuh teman merawat ibu dan si kecil?</h3>
            <p>Joya siap menemani, langsung di rumah Anda.</p>
            <Button href="/pesan">
              Pesan layanan <Icon name="arrow" size={18} />
            </Button>
          </div>
        </article>
        <aside className="article-toc">
          <span className="eyebrow">DALAM ARTIKEL INI</span>
          {["mengenal", "langkah", "dukungan"].map((id, i) => (
            <button
              key={id}
              className={section === id ? "active" : ""}
              onClick={() => jump(id)}
            >
              {titles[i]}
            </button>
          ))}
          <div className="toc-care">
            <Icon name="heart" size={26} />
            <h3>Kami siap menemani.</h3>
            <p>Perawatan hangat, tanpa keluar rumah.</p>
            <a className="text-link" href="/layanan">
              Lihat layanan <Icon name="arrow" size={18} />
            </a>
          </div>
        </aside>
      </div>
      <section className="section">
        <div className="container">
          <SectionHeading
            title="Bacaan hangat lainnya"
            link="Semua artikel"
            href="/artikel"
          />
          <div className="article-grid">
            {articles
              .filter((a) => a.slug !== slug)
              .slice(0, 3)
              .map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FAQPage() {
  const [category, setCategory] = useState("Pemesanan");
  const [query, setQuery] = useState("");
  const filtered = faqs.filter((f) =>
    !query
      ? f.category === category
      : `${f.question} ${f.answer}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeader
        label="FAQ"
        title="Ada yang ingin ditanyakan?"
        subtitle="Temukan jawaban untuk hal-hal yang mungkin sedang Anda pikirkan."
      />
      <section className="section">
        <div className="container narrow">
          <label className="search-field faq-search">
            <Icon name="search" size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari pertanyaan Anda..."
              aria-label="Cari pertanyaan"
            />
          </label>
          <div className="faq-tabs">
            <Segmented
              options={["Pemesanan", "Layanan", "Pembayaran", "Keamanan"]}
              value={category}
              onChange={(v) => {
                setCategory(v);
                setQuery("");
              }}
            />
          </div>
          {filtered.length ? (
            <Accordion key={category + query} items={filtered} />
          ) : (
            <div className="empty-state">
              <Icon name="search" size={36} />
              <h3>Belum ada jawaban yang cocok</h3>
              <p>Coba kata kunci lain atau tanyakan langsung kepada kami.</p>
            </div>
          )}
          <div className="faq-help card">
            <span className="round-icon">
              <Icon name="message" size={30} />
            </span>
            <h2>Tidak menemukan jawabannya?</h2>
            <p>
              Tak apa. Ceritakan pertanyaan Anda, tim Joya siap membantu dengan
              senang hati.
            </p>
            <Button href={whatsapp()}>
              Chat dengan Joya <Icon name="arrow" size={18} />
            </Button>
            <small>Kontak contoh untuk prototipe</small>
          </div>
        </div>
      </section>
    </>
  );
}

export function DesignSystemPage() {
  return (
    <>
      <PageHeader
        label="Sistem desain"
        title="Hangat, dalam setiap detail."
        subtitle="Panduan visual dan komponen Joya — dirancang untuk terasa dekat."
      />
      <div className="container section design-system">
        <SectionHeading eyebrow="01 / WARNA" title="Palet yang menenangkan" />
        <div className="swatch-grid">
          {[
            ["Deep green", "#1F3B2A"],
            ["Sage", "#98A184"],
            ["Cream", "#EAE8D3"],
            ["Warm white", "#FBFAF3"],
            ["Peach", "#F6DDCD"],
          ].map(([name, hex]) => (
            <div className="card" key={hex}>
              <div className="swatch" style={{ background: hex }} />
              <h3>{name}</h3>
              <code>{hex}</code>
            </div>
          ))}
        </div>
        <SectionHeading
          eyebrow="02 / TIPOGRAFI"
          title="Kata-kata yang terasa hangat"
        />
        <div className="card type-sample">
          <h1>Fraunces SemiBold</h1>
          <h2>Perhatian kecil, sepenuh hati.</h2>
          <h3>Nunito Sans Bold · Judul pendukung</h3>
          <p>
            Nunito Sans Regular · Perawatan hangat untuk ibu dan si kecil,
            langsung di rumah Anda.
          </p>
          <small>
            8px spacing · 16px radius · 1120px container · 44px minimum touch
            target
          </small>
        </div>
        <SectionHeading
          eyebrow="03 / KOMPONEN"
          title="Konsisten dan penuh perhatian"
        />
        <div className="card component-sample">
          <Button>
            Pesan Sekarang <Icon name="arrow" size={18} />
          </Button>
          <Button secondary>Lihat Layanan</Button>
          <Button peach>Pilih Paket</Button>
          <Button disabled>Tidak tersedia</Button>
          <span className="chip">Perawatan Ibu</span>
          <span className="round-icon">
            <Icon name="heart" />
          </span>
        </div>
        <div className="card component-inputs">
          <label>
            Nama lengkap
            <input placeholder="Masukkan nama Anda" />
          </label>
          <label className="field-error">
            Contoh status kesalahan
            <input value="" readOnly placeholder="Nomor WhatsApp" />
            <span className="error-message">
              <Icon name="alert" size={15} />
              Mohon isi nomor WhatsApp Anda.
            </span>
          </label>
        </div>
        <Accordion
          items={[
            {
              question: "Interaksi yang lembut dan aksesibel",
              answer:
                "Semua komponen memiliki fokus keyboard yang terlihat, area sentuh minimal 44px, dan menghormati pengaturan kurangi gerakan.",
            },
          ]}
        />
      </div>
    </>
  );
}
