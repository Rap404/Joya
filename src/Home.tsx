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
      <section className="relative pt-[58px] min-[1440px]:pt-[70px] max-[640px]:pt-[37px] overflow-hidden">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 grid grid-cols-[1.05fr_1fr] items-center min-h-[536px] min-[1440px]:min-h-[575px] max-[900px]:min-h-[495px] pb-[50px] gap-4 max-[640px]:flex max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-2 max-[640px]:pb-5">
          <div className="relative z-2">
            <div
              className="flex items-center gap-[11px] max-[640px]:gap-[9px] text-[10px] max-[640px]:text-[9px] font-extrabold tracking-[1.65px] max-[640px]:tracking-[1.4px] mb-6 max-[640px]:mb-5"
              data-aos="fade-up"
            >
              <span className="inline-block h-px w-[25px] bg-cream" />
              <span>HOMECARE IBU DAN BAYI</span>
            </div>
            <h1
              data-aos="fade-up"
              data-aos-delay="120"
              className="text-[clamp(48px,4.7vw,64px)] max-[1100px]:text-[54px] max-[900px]:text-[46px] max-[640px]:text-[43px] max-[370px]:text-[38px] leading-[1.13] max-[640px]:leading-[1.16] tracking-[-2.7px] max-[640px]:tracking-[-1.8px] relative max-w-[550px] max-[640px]:max-w-[380px]"
            >
              Perawatan ibu
              <br />
              dan bayi, langsung
              <br />
              di <em className="font-medium">rumah Anda.</em>
              <svg
                className="absolute w-[255px] max-[900px]:w-[200px] max-[640px]:w-[191px] h-[13px] left-[84px] max-[900px]:left-16 max-[640px]:left-[62px] -bottom-2"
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
            <p
              className="mt-[30px] max-[640px]:mt-6 max-w-[425px] max-[640px]:max-w-[360px] text-[15px] max-[900px]:text-[14px] leading-[1.85] max-[640px]:leading-[1.8]"
              data-aos="fade-up"
              data-aos-delay="240"
            >
              Tenaga kesehatan dan terapis Joya datang ke rumah untuk merawat
              ibu dan si kecil dengan hangat dan aman.
            </p>
            <div
              className="flex gap-3 max-[900px]:gap-2 max-[640px]:gap-[10px] mt-[30px] max-[640px]:mt-6"
              data-aos="fade-up"
              data-aos-delay="360"
            >
              <Button
                href="/pesan"
                className="text-[13px] min-h-[50px] rounded-[13px] px-[23px] max-[900px]:px-[17px] max-[900px]:text-[11px] max-[640px]:min-h-12 max-[640px]:py-3 max-[640px]:px-[19px] max-[640px]:text-[12px] max-[640px]:rounded-[14px] max-[370px]:px-[14px]"
              >
                Pesan Sekarang <Icon name="arrow" size={19} />
              </Button>
              <Button
                href="/layanan"
                secondary
                className="text-[13px] min-h-[50px] rounded-[13px] px-[23px] max-[900px]:px-[17px] max-[900px]:text-[11px] max-[640px]:min-h-12 max-[640px]:py-3 max-[640px]:px-[19px] max-[640px]:text-[12px] max-[640px]:rounded-[14px] max-[370px]:px-[14px]"
              >
                Lihat Layanan
              </Button>
            </div>
          </div>
          <div className="relative self-stretch flex items-center h-auto w-full max-w-[400px] mx-auto mt-4 pb-7 max-[640px]:self-auto max-[640px]:h-[350px] max-[640px]:max-w-[430px] max-[640px]:mt-[10px] max-[370px]:h-[315px]">
            <div className="font-display absolute -right-1 max-[1100px]:right-[5px] max-[900px]:right-0 max-[640px]:right-1 top-2 max-[900px]:top-[25px] max-[640px]:top-[13px] text-[18px] max-[1100px]:text-[16px] max-[900px]:text-[14px] leading-[1.4] rotate-[8deg] z-2">
              <span className="block absolute w-[45px] h-[35px] border-t border-sage rounded-full -left-[55px] top-[10px] -rotate-[30deg]" />
              Sedikit bantuan,
              <br />
              <em>banyak ketenangan.</em>
            </div>
            <div
              className="w-full max-w-full aspect-[4/3.8] ml-auto overflow-hidden rounded-[120px] border-[6px] border-paper shadow-[0_20px_40px_rgb(31_59_42/10%)]"
              data-aos="zoom-in"
              data-aos-duration="900"
            >
              <img
                src="images/banner.jpg"
                alt=""
                className="w-full h-full object-cover object-center block"
              />
            </div>
            <span
              className="absolute rounded-full bg-sage h-[15px] w-[15px] top-[102px] max-[900px]:top-[100px] max-[640px]:top-[70px] left-[14px] max-[640px]:left-2 max-[640px]:w-[11px] max-[640px]:h-[11px]"
              aria-hidden="true"
            />
            <span
              className="absolute rounded-full bg-sage w-[9px] h-[9px] bottom-[119px] max-[640px]:bottom-20 -right-[10px] max-[640px]:right-0"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 border-t border-border flex justify-between max-[640px]:justify-center py-6 max-[640px]:py-5">
          <span className="text-[9px] max-[900px]:text-[8px] font-bold tracking-[1.1px] max-[900px]:tracking-[0.7px] max-[640px]:hidden">
            UNTUK IBU YANG HEBAT. UNTUK SI KECIL YANG BERHARGA.
          </span>
          <a
            href="#layanan-home"
            className="text-[10px] font-bold flex items-center gap-[10px] max-[640px]:min-h-6"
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

      <section
        id="layanan-home"
        className="bg-paper pt-[72px] pb-24 max-[640px]:py-16"
      >
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            eyebrow="PERAWATAN PENUH PERHATIAN"
            title="Untuk ibu, untuk si kecil."
            subtitle="Kebutuhan yang berbeda, perhatian hangat yang sama."
            link="Jelajahi layanan"
            href="/layanan"
          />
          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-6 max-[640px]:gap-4">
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
                href={`/layanan?filter=${s.type}`}
                className={`group relative px-9 pt-8 pb-[27px] max-[900px]:p-7 max-[640px]:p-[27px] rounded-2xl overflow-hidden border border-border transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-[6px]! hover:shadow-[0_12px_24px_rgb(31_59_42/8%)] ${
                  i === 0 ? "bg-cream" : "bg-peach"
                }`}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                key={s.name}
              >
                <div className="flex items-center justify-between mb-[23px] max-[640px]:mb-5">
                  <span className="w-[58px] h-[58px] max-[640px]:w-14 max-[640px]:h-14 inline-flex items-center justify-center rounded-full bg-paper text-sage shrink-0 transition-transform duration-[250ms] group-hover:rotate-[8deg] group-hover:scale-[1.08]">
                    <Icon name={s.icon} size={32} />
                  </span>
                  <span className="font-display text-[16px] text-green opacity-50">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-[27px] max-[640px]:text-[26px] font-display font-semibold mb-[13px]">
                  {s.name}
                </h3>
                <p className="text-[13px] max-w-[350px] max-[640px]:max-w-[290px] relative z-1">
                  <strong className="font-normal">{s.intro}</strong> {s.desc}
                </p>
                <ul className="grid gap-[10px] p-0 list-none mt-[22px]">
                  {s.list.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-[10px] text-[12px]"
                    >
                      <Icon
                        name="check"
                        size={18}
                        className="mt-[2px] text-sage"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex gap-[10px] items-center font-bold text-[12px] min-h-11 mt-5">
                  Selengkapnya{" "}
                  <Icon
                    name="arrow"
                    size={20}
                    className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[6px]"
                  />
                </span>
                <svg
                  className="absolute -right-[33px] -bottom-[9px] w-[146px] h-[180px] opacity-40"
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
      <section className="bg-paper pt-0 pb-24 max-[640px]:pt-0 max-[640px]:pb-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="max-[640px]:[&>div]:text-left">
            <SectionHeading
              eyebrow="MUDAH, TANPA REPOT"
              title="Pesan dalam 3 langkah"
              subtitle="Biar kami yang datang. Ibu cukup merasa nyaman."
              center
            />
          </div>
          <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-16 max-[900px]:gap-8 pt-2 max-[640px]:p-0 relative before:content-[''] before:absolute before:top-9 before:left-[17%] before:w-[66%] before:border-t before:border-dashed before:border-sage max-[640px]:before:left-6 max-[640px]:before:top-6 max-[640px]:before:w-px max-[640px]:before:h-[calc(100%-60px)] max-[640px]:before:border-t-0 max-[640px]:before:border-l">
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
              <div
                className="relative text-center max-[640px]:text-left max-[640px]:pl-[75px] max-[640px]:min-h-[100px]"
                data-aos="fade-up"
                data-aos-delay={i * 80}
                key={step.title}
              >
                <div className="w-14 h-14 max-[640px]:w-12 max-[640px]:h-12 max-[640px]:absolute max-[640px]:left-0 max-[640px]:top-0 rounded-full bg-green text-cream flex items-center justify-center mx-auto mb-6 font-display text-[21px] max-[640px]:text-[18px]">
                  0{i + 1}
                </div>
                <h3 className="text-[18px] mb-[10px] max-[640px]:pt-[3px]">
                  {step.title}
                </h3>
                <p className="text-[13px] max-w-[250px] max-[640px]:max-w-none m-auto">
                  {step.body}
                </p>
                <Icon
                  name={step.icon}
                  size={26}
                  className="mx-auto mt-[19px] text-sage max-[640px]:hidden"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-[9px] items-center mt-10 text-[12px] max-[640px]:text-[10px] max-[640px]:text-left max-[640px]:items-start max-[640px]:gap-2 max-[640px]:mt-6 max-[640px]:justify-start">
            <Icon name="message" size={18} className="text-sage" />
            Konfirmasi jadwal dan kunjungan dikirim melalui WhatsApp.
          </div>
        </div>
      </section>
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="[&>div]:mb-8">
            <SectionHeading
              eyebrow="TENANG BERSAMA JOYA"
              title="Perawatan yang terasa dekat"
              subtitle="Bukan sekadar layanan. Kami hadir dengan perhatian."
            />
          </div>
          <div className="grid grid-cols-4 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1 gap-5 max-[1100px]:gap-4 max-[900px]:gap-6 max-[640px]:gap-4">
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
            ].map((t, i) => (
              <article
                className="group border border-border rounded-2xl bg-paper py-[27px] px-[22px] max-[1100px]:py-6 max-[1100px]:px-[18px] max-[640px]:py-6 max-[640px]:pr-6 max-[640px]:pl-20 max-[640px]:relative transition-colors duration-300 hover:bg-peach/40"
                data-aos="fade-up"
                data-aos-delay={i * 80}
                key={t.title}
              >
                <Icon
                  name={t.icon}
                  size={29}
                  className="text-sage mb-6 group-hover:text-green max-[640px]:absolute max-[640px]:left-[26px] max-[640px]:top-7 max-[640px]:mb-0"
                />
                <h3 className="text-[17px] max-[1100px]:text-[16px] max-[900px]:text-[20px] max-[640px]:text-[18px] tracking-[-0.4px] mb-3">
                  {t.title}
                </h3>
                <p className="text-[12px] max-[900px]:text-[14px] max-[640px]:text-[13px]">
                  {t.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-paper py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="max-[640px]:[&>div]:text-left">
            <SectionHeading
              eyebrow="PERHATIAN YANG SESUAI KEBUTUHAN"
              title="Pilih paket yang sesuai"
              subtitle="Dari satu kunjungan hingga pendampingan yang lebih panjang."
              center
            />
          </div>
          <PackageCards />
          <div className="text-center mt-8">
            <a
              className="group inline-flex gap-[10px] items-center font-bold text-[12px] min-h-11"
              href="/paket"
            >
              Lihat semua paket{" "}
              <Icon
                name="arrow"
                size={18}
                className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[5px]"
              />
            </a>
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="py-24 max-[640px]:py-16 bg-paper">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            eyebrow="RUANG BELAJAR BERSAMA"
            title="Tips untuk ibu dan bayi"
            subtitle="Bacaan ringan untuk menemani perjalanan menjadi orang tua."
            link="Semua artikel"
            href="/artikel"
          />
          <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-x-6 gap-y-8 max-[900px]:gap-x-4 max-[900px]:gap-y-6 max-[640px]:gap-6">
            {articles.slice(0, 3).map((article, i) => (
              <ArticleCard
                article={article}
                delay={i * 80}
                key={article.slug}
              />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
