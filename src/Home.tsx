import {
  Button,
  Icon,
  SectionHeading,
  PackageCards,
  Testimonials,
  ArticleCard,
  CTA,
} from "./components";
import { articles } from "./data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker entrance">
              <span className="little-line" />
              <span>HOMECARE IBU DAN BAYI</span>
              <Icon name="spark" size={16} />
            </div>
            <h1 className="entrance">
              Perawatan ibu
              <br />
              dan bayi, langsung
              <br />
              di <em>rumah Anda.</em>
              <svg
                className="title-swish"
                viewBox="0 0 280 12"
                aria-hidden="true"
              >
                <path
                  d="M3 8C80 0 183 0 276 6"
                  fill="none"
                  stroke="#98A184"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <p className="hero-description entrance">
              Tenaga kesehatan dan terapis Joya datang ke rumah untuk merawat
              ibu dan si kecil dengan hangat dan aman.
            </p>
            <div className="hero-actions entrance">
              <Button href="#/pesan">
                Pesan Sekarang <Icon name="arrow" size={19} />
              </Button>
              <Button href="#/layanan" secondary>
                Lihat Layanan
              </Button>
            </div>
            <div className="hero-checks entrance">
              {[
                "Datang ke rumah",
                "Jadwal fleksibel",
                "Konfirmasi via WhatsApp",
              ].map((t) => (
                <span key={t}>
                  <Icon name="check" size={15} />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="illustration-caption">
              <span className="caption-line" />
              Sedikit bantuan,
              <br />
              <em>banyak ketenangan.</em>
            </div>
            <div className="hero-image-frame">
              <img src="images/banner.jpg" alt="" />
            </div>
            <span className="hero-orbit orbit-one" aria-hidden="true" />
            <span className="hero-orbit orbit-two" aria-hidden="true" />
            <div className="care-note">
              <span className="care-note-icon">
                <Icon name="heart" size={23} />
              </span>
              <div>
                <strong>Dirawat dengan sepenuh hati</strong>
                <span>Di tempat ternyaman: rumah.</span>
              </div>
              <span className="note-spark">
                <Icon name="spark" size={22} />
              </span>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>UNTUK IBU YANG HEBAT. UNTUK SI KECIL YANG BERHARGA.</span>
          <a
            href="#layanan-home"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("layanan-home")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            Kenali Joya lebih dekat <Icon name="down" size={16} />
          </a>
        </div>
      </section>

      <section id="layanan-home" className="services-home section">
        <div className="container">
          <SectionHeading
            eyebrow="PERAWATAN PENUH PERHATIAN"
            title="Untuk ibu, untuk si kecil."
            subtitle="Kebutuhan yang berbeda, perhatian hangat yang sama."
            link="Jelajahi layanan"
            href="#/layanan"
          />
          <div className="service-summary-grid">
            {[
              {
                name: "Perawatan Ibu",
                type: "Ibu",
                icon: "person",
                intro: "Ibu juga butuh dirawat.",
                desc: "Temani masa pemulihan dengan perawatan yang membuat ibu merasa lebih nyaman.",
                list: [
                  "Pijat & perawatan pasca melahirkan",
                  "Pendampingan menyusui",
                ],
              },
              {
                name: "Perawatan Bayi",
                type: "Bayi",
                icon: "baby",
                intro: "Sentuhan lembut untuk si kecil.",
                desc: "Perhatian istimewa untuk menemani hari-hari pertama dan tumbuh kembangnya.",
                list: [
                  "Pijat bayi & baby spa",
                  "Perawatan tali pusat & mandi bayi",
                ],
              },
            ].map((s, i) => (
              <a
                href={`#/layanan?filter=${s.type}`}
                className={`summary-card reveal summary-${i}`}
                key={s.name}
              >
                <div className="summary-top">
                  <span className="round-icon">
                    <Icon name={s.icon} size={32} />
                  </span>
                  <span className="card-number">0{i + 1}</span>
                </div>
                <h3>{s.name}</h3>
                <p>
                  <strong>{s.intro}</strong> {s.desc}
                </p>
                <ul className="check-list">
                  {s.list.map((t) => (
                    <li key={t}>
                      <Icon name="check" size={18} />
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="text-link">
                  Selengkapnya <Icon name="arrow" size={20} />
                </span>
                <svg
                  className="summary-decoration"
                  viewBox="0 0 130 180"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M127 170C-18 167-3 36 111 12M130 130C45 126 31 50 112 37"
                    stroke="#98A184"
                    strokeWidth="2"
                  />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="how-section section">
        <div className="container">
          <SectionHeading
            eyebrow="MUDAH, TANPA REPOT"
            title="Pesan dalam 3 langkah"
            subtitle="Biar kami yang datang. Ibu cukup merasa nyaman."
            center
          />
          <div className="steps">
            {[
              {
                title: "Pilih layanan",
                body: "Temukan perawatan atau paket yang sesuai kebutuhan ibu dan bayi.",
                icon: "heart",
              },
              {
                title: "Atur jadwal dan alamat",
                body: "Tentukan waktu yang nyaman dan beri tahu kami alamat rumah Anda.",
                icon: "calendar",
              },
              {
                title: "Joya datang ke rumah",
                body: "Tenaga Joya hadir membawa perawatan dan perhatian untuk keluarga.",
                icon: "home",
              },
            ].map((step, i) => (
              <div className="step reveal" key={step.title}>
                <div className="step-number">0{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <Icon name={step.icon} size={26} />
              </div>
            ))}
          </div>
          <div className="confirmation-note">
            <Icon name="message" size={18} />
            Konfirmasi jadwal dan kunjungan dikirim melalui WhatsApp.
          </div>
        </div>
      </section>
      <section className="why-section section">
        <div className="container">
          <SectionHeading
            eyebrow="TENANG BERSAMA JOYA"
            title="Perawatan yang terasa dekat"
            subtitle="Bukan sekadar layanan. Kami hadir dengan perhatian."
          />
          <div className="trust-grid">
            {[
              {
                icon: "person",
                title: "Tenaga berpengalaman",
                text: "Ditangani dengan telaten, sesuai kebutuhan ibu dan si kecil.",
              },
              {
                icon: "wallet",
                title: "Harga transparan",
                text: "Ketahui rincian biaya sebelum memutuskan perawatan.",
              },
              {
                icon: "clock",
                title: "Jadwal fleksibel",
                text: "Waktu perawatan yang mengikuti ritme keluarga Anda.",
              },
              {
                icon: "shield",
                title: "Peralatan higienis",
                text: "Kebersihan dan kenyamanan selalu menjadi perhatian kami.",
              },
            ].map((t) => (
              <article className="trust-card card reveal" key={t.title}>
                <Icon name={t.icon} size={29} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="packages-home section">
        <div className="container">
          <SectionHeading
            eyebrow="PERHATIAN YANG SESUAI KEBUTUHAN"
            title="Pilih paket yang sesuai"
            subtitle="Dari satu kunjungan hingga pendampingan yang lebih panjang."
            center
          />
          <PackageCards />
          <div className="center-link">
            <a className="text-link" href="#/paket">
              Lihat semua paket <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="section articles-home">
        <div className="container">
          <SectionHeading
            eyebrow="RUANG BELAJAR BERSAMA"
            title="Tips untuk ibu dan bayi"
            subtitle="Bacaan ringan untuk menemani perjalanan menjadi orang tua."
            link="Semua artikel"
            href="#/artikel"
          />
          <div className="article-grid">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard article={article} key={article.slug} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
