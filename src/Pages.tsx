import { useCallback, useEffect, useRef, useState } from "react";
import AOS from "aos";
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

  useEffect(() => {
    AOS.refreshHard();
  }, [filter]);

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
    <div className="bg-paper min-h-screen">
      <PageHeader
        label="Layanan"
        title="Layanan Joya"
        subtitle="Perawatan penuh perhatian untuk ibu, bayi, dan anak, langsung di rumah."
      />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="flex items-center justify-between gap-6 mb-10 max-[640px]:block max-[640px]:mb-8">
            <Segmented
              options={services_categories}
              value={filter}
              onChange={setFilter}
            />
            <span className="text-[14px] max-[640px]:block max-[640px]:mt-[14px] max-[640px]:text-center max-[640px]:text-[12px]">
              Perawatan hangat, sesuai kebutuhan Anda
            </span>
          </div>
          <div
            className="grid grid-cols-3 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1 gap-6"
            key={filter}
          >
            {services
              .filter((s) => filter === "Semua" || s.category === filter)
              .map((s, i) => {
                const isMom = s.category === "Ibu";
                return (
                  <article
                    className="group border border-border rounded-2xl bg-paper p-0 overflow-hidden flex flex-col transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-[6px]! hover:shadow-[0_12px_24px_rgb(31_59_42/8%)]"
                    data-aos="fade-up"
                    data-aos-duration="400"
                    data-aos-delay={Math.min(i * 50, 300)}
                    key={s.id}
                  >
                    <div
                      className={`h-[190px] overflow-hidden flex justify-center items-center [&_svg]:w-full [&_svg]:h-[145%] [&_svg]:transition-transform [&_svg]:duration-400 [&_svg]:ease-soft group-hover:[&_svg]:scale-[1.04] ${
                        isMom ? "bg-peach" : "bg-sage/30"
                      }`}
                    >
                      <MotherScene variant={isMom ? 0 : 2} />
                    </div>
                    <div className="p-6 flex flex-col flex-1 items-start">
                      <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] text-[12px] font-bold leading-[1.6]">
                        {s.category}
                      </span>
                      <h3 className="text-[21px] max-[640px]:text-[23px] mt-[15px] mb-3 min-h-[55px] max-[640px]:min-h-0">
                        {s.name}
                      </h3>
                      <p className="text-[14px] flex-1">{s.description}</p>
                      <div className="mt-6 mb-[18px]">
                        <span className="text-[12px] block">Mulai dari</span>
                        <strong className="font-display text-[25px] font-medium">
                          {money(s.price)}
                        </strong>
                      </div>
                      <Button
                        href={`/pesan?layanan=${s.id}`}
                        className="w-full text-[12px] max-[640px]:text-[13px] min-h-[46px]"
                      >
                        Pesan layanan ini <Icon name="arrow" size={17} />
                      </Button>
                      <Button
                        secondary
                        onClick={() => setDetail(s)}
                        className="w-full text-[12px] max-[640px]:text-[13px] min-h-[46px] mt-[10px]"
                      >
                        Detail layanan
                      </Button>
                    </div>
                  </article>
                );
              })}
          </div>
          <div className="bg-cream rounded-2xl p-8 max-[640px]:py-8 max-[640px]:px-6 flex max-[640px]:flex-col items-center max-[640px]:text-center gap-6 max-[640px]:gap-5 mt-14 max-[640px]:mt-10">
            <span className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-paper text-sage shrink-0">
              <Icon name="message" size={30} />
            </span>
            <div>
              <h3 className="max-[640px]:text-[22px]">
                Bingung memilih layanan?
              </h3>
              <p className="text-[14px] max-[640px]:text-[13px] mt-2">
                Ceritakan usia si kecil atau keluhan Anda. Kami bantu temukan
                perawatan yang sesuai.
              </p>
            </div>
            <Button href={whatsapp()} className="ml-auto max-[640px]:ml-0">
              Tanya Joya <Icon name="arrow" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {detail && (
        <Modal variant="side" label={detail.name} close={close}>
          <div className="h-[220px] bg-peach rounded-2xl mb-6 overflow-hidden flex justify-center [&_svg]:h-[130%] [&_svg]:-mt-5">
            <MotherScene variant={detail.category === "Ibu" ? 0 : 2} />
          </div>
          <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] text-[12px] font-bold leading-[1.6]">
            {detail.category}
          </span>
          <h2 className="text-[32px] max-[640px]:text-[30px] mt-4 mb-5">
            {detail.name}
          </h2>
          <p className="text-[14px] mb-5">{detail.description}</p>
          <h3 className="text-[19px] mt-7 mb-4">Yang Anda dapatkan</h3>
          <ul className="grid gap-3 p-0 list-none">
            {detail.features.map((f) => (
              <li key={f} className="flex items-start gap-[10px] text-[13px]">
                <Icon name="check" size={19} className="mt-[2px] text-sage" />
                {f}
              </li>
            ))}
          </ul>
          <h3 className="text-[19px] mt-7 mb-4">Cocok untuk</h3>
          <p className="text-[14px] mb-5">{getSuitableFor(detail.category)}</p>
          <p className="bg-peach/40 rounded-xl p-4 text-[13px] mb-5">
            Jarak rumah lebih dari 3 km dikenakan biaya transport. Kondisi dan
            kebutuhan akan didiskusikan sebelum kunjungan, serta layanan ini
            tidak menggantikan pemeriksaan dokter.
          </p>
          <div className="font-display text-[31px] font-semibold mt-6 mb-6 whitespace-nowrap tracking-[-1px]">
            {money(detail.price)}
            <span className="font-sans text-[11px] font-normal tracking-normal">
              {" "}
              / sesi
            </span>
          </div>
          <Button
            href={`/pesan?layanan=${detail.id}`}
            onClick={close}
            className="w-full"
          >
            Pesan layanan ini <Icon name="arrow" size={18} />
          </Button>
        </Modal>
      )}
    </div>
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
    ["1 kali", "4 kali", "6 kali"],
    ["1 layanan", "Sesuai kebutuhan", "Kombinasi ibu & bayi"],
    ["60 menit", "60 menit", "90 menit"],
    ["check", "check", "check"],
    ["minus", "check", "check"],
  ];
  return (
    <div className="bg-paper min-h-screen">
      <PageHeader
        label="Paket & Harga"
        title="Paket dan Harga"
        subtitle="Pilih perhatian yang paling sesuai untuk keluarga Anda."
      />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="text-center mb-12 max-[640px]:mb-10">
            <Segmented
              options={["Perawatan Ibu", "Perawatan Bayi", "Ibu & Bayi"]}
              value={category}
              onChange={setCategory}
              buttonClassName="max-[640px]:px-2 max-[640px]:text-[10px]"
            />
          </div>
          <PackageCards multiplier={multiplier} category={category} />
          <div className="py-24 max-[640px]:pt-24 max-[640px]:pb-14">
            <SectionHeading
              eyebrow="LEBIH MUDAH MEMILIH"
              title="Bandingkan paket"
              center
            />
            <div className="overflow-auto rounded-2xl border border-border max-[640px]:hidden">
              <table className="w-full border-collapse text-[13px] text-left bg-paper">
                <thead>
                  <tr>
                    <th className="p-[22px] border-b border-border bg-peach font-bold">
                      Yang Anda dapatkan
                    </th>
                    {packages.map((p) => (
                      <th
                        key={p.name}
                        className="p-[22px] border-b border-border bg-peach font-bold"
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r} className="hover:bg-peach/40">
                      <th className="p-[22px] border-b border-border font-semibold">
                        {r}
                      </th>
                      {values[i].map((v, k) => (
                        <td
                          key={k}
                          className="p-[22px] border-b border-border text-center [&_svg]:m-auto [&_svg]:text-sage"
                        >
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
            <div className="hidden max-[640px]:block">
              <Accordion
                items={packages.map((p) => ({
                  question: p.name,
                  answer: p.features.join(" · "),
                }))}
              />
            </div>
          </div>
          <div className="max-w-[768px] mx-auto">
            <SectionHeading title="Sebelum memilih paket" center />
            <Accordion items={[faqs[4], faqs[1], faqs[5]]} />
          </div>
        </div>
      </section>
      <CTA />
    </div>
  );
}

export function AboutPage() {
  const [gallery, setGallery] = useState<number | null>(null);
  const close = useCallback(() => setGallery(null), []);
  const names = ["Anisa Putri", "Maya Kartika", "Rani Permata", "Dewi Lestari"];
  return (
    <div className="">
      <section className="pt-10 pb-16 max-[640px]:pt-7 max-[640px]:pb-8">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 grid grid-cols-2 max-[640px]:grid-cols-1 gap-12 max-[900px]:gap-6 max-[640px]:gap-2 items-center">
          <div>
            <div className="flex items-center gap-[9px] max-[640px]:gap-[6px] text-[12px] max-[640px]:text-[10px] mb-[30px] max-[640px]:mb-7">
              <a href="/" className="hover:underline">
                Beranda
              </a>
              <Icon name="chevron" size={14} />
              Tentang Kami
            </div>
            <span className="block text-[11px] max-[640px]:text-[9px] font-extrabold tracking-[2px] mb-4">
              KENAL LEBIH DEKAT
            </span>
            <h1 className="text-[46px] max-[900px]:text-[38px] max-[640px]:text-[36px]">
              Kami hadir untuk menemani ibu dan si kecil.
            </h1>
            <p className="mt-5 text-[15px] max-[900px]:text-[14px] max-[640px]:leading-[1.85]">
              Menjadi orang tua adalah perjalanan penuh cinta, sekaligus hal-hal
              baru. Kami percaya, ibu tidak perlu menjalaninya sendirian.
            </p>
            <p className="mt-5 text-[15px] max-[900px]:text-[14px] max-[640px]:leading-[1.85]">
              Joya lahir dari keinginan sederhana: membawa perhatian dan
              perawatan hangat ke tempat paling nyaman, rumah Anda. Kami ingin
              memberi ruang bagi ibu untuk beristirahat, belajar, dan menikmati
              momen bersama si kecil.
            </p>
            <span className="inline-block font-display italic text-[22px] mt-6">
              Dengan hati, dari rumah.
            </span>
          </div>
          <MotherScene className="w-full animate-float max-[640px]:max-h-[350px] motion-reduce:animate-none" />
        </div>
      </section>
      <section className="py-24 max-[640px]:py-16 bg-paper">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            eyebrow="YANG KAMI PEGANG"
            title="Nilai Joya"
            subtitle="Perhatian kecil yang mendasari setiap kunjungan."
            center
          />
          <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-6 max-[900px]:gap-4 text-center">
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
            ].map((v, i) => (
              <article
                className="border border-border rounded-2xl bg-paper p-8 max-[900px]:py-6 max-[900px]:px-5 max-[640px]:p-8"
                data-aos="fade-up"
                data-aos-delay={i * 80}
                key={v.title}
              >
                <span className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-cream text-sage shrink-0">
                  <Icon name={v.icon} size={30} />
                </span>
                <h3 className="mt-5 mb-3 max-[640px]:text-[23px]">
                  {v.title}
                </h3>
                <p className="text-[14px]">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            eyebrow="WAJAH DI BALIK PERHATIAN"
            title="Berkenalan dengan tim Joya"
            subtitle="Sosok-sosok hangat yang siap mendampingi keluarga Anda."
          />
          <div className="grid grid-cols-4 max-[900px]:grid-cols-2 max-[640px]:grid-cols-[repeat(2,minmax(0,1fr))] gap-6 max-[1100px]:gap-4 max-[900px]:gap-6 max-[640px]:gap-4">
            {names.map((name, i) => (
              <article
                className="group border border-border rounded-2xl bg-paper p-0 overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={i * 80}
                tabIndex={0}
                key={name}
              >
                <div
                  className={`h-[205px] max-[900px]:h-[260px] max-[640px]:h-[155px] relative overflow-hidden [&_svg]:w-full [&_svg]:h-full ${
                    i === 1 || i === 3 ? "bg-sage/30" : "bg-peach"
                  }`}
                >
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
                  <div className="absolute inset-x-0 bottom-0 bg-green text-cream text-[12px] max-[640px]:text-[9px] p-4 max-[640px]:p-3 translate-y-full transition-transform duration-[250ms] ease-soft group-hover:translate-y-0 group-focus:translate-y-0">
                    “Senang bisa mendampingi keluarga menemukan ritme dan
                    kenyamanannya sendiri.”
                  </div>
                </div>
                <div className="py-6 px-5 max-[1100px]:py-5 max-[1100px]:px-[14px] max-[900px]:p-6 max-[640px]:py-4 max-[640px]:px-3">
                  <h3 className="text-[19px] max-[900px]:text-[23px] max-[640px]:text-[17px]">
                    {name}
                  </h3>
                  <p className="text-[12px] max-[640px]:text-[10px] max-[640px]:min-h-8 mt-[6px]">
                    {
                      [
                        "Bidan",
                        "Terapis pijat bayi",
                        "Konselor laktasi",
                        "Terapis perawatan ibu",
                      ][i]
                    }
                  </p>
                  <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] max-[640px]:px-2 text-[9px] max-[900px]:text-[11px] max-[640px]:text-[7px] font-bold leading-[1.6] mt-4 max-[640px]:mt-[10px]">
                    Sertifikasi (placeholder)
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            eyebrow="MOMEN BERSAMA"
            title="Kehangatan dalam setiap kunjungan"
            subtitle="Ilustrasi momen kecil dalam perjalanan merawat keluarga."
          />
          <div className="grid grid-cols-3 max-[640px]:grid-cols-2 gap-6 max-[640px]:gap-4 items-stretch">
            {Array.from({ length: 6 }, (_, i) => (
              <button
                className="group overflow-hidden relative rounded-2xl [&:nth-child(3n+2)]:row-span-1 [&:nth-child(3n+2)]:mt-6 max-[640px]:[&:nth-child(3n+2)]:mt-0 max-[640px]:[&:nth-child(even)]:mt-5"
                key={i}
                onClick={() => setGallery(i)}
                aria-label={`Buka ilustrasi galeri ${i + 1}`}
              >
                <ArticleArt
                  variant={i}
                  className="h-[250px] max-[640px]:h-[170px] group-[&:nth-child(3n+2)]:h-[275px] max-[640px]:group-[&:nth-child(3n+2)]:h-[170px]"
                />
                <span className="absolute inset-0 flex items-center justify-center gap-2 max-[640px]:gap-[5px] bg-cream/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-[640px]:text-[10px]">
                  <Icon
                    name="search"
                    className="max-[640px]:h-[15px] max-[640px]:w-[15px]"
                  />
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
          variant="lightbox"
          label={`Galeri ilustrasi ${gallery + 1}`}
          close={close}
        >
          <ArticleArt
            variant={gallery}
            className="h-[450px] max-[640px]:h-[300px] rounded-2xl"
          />
          <div className="flex gap-6 max-[640px]:gap-2 items-center justify-between pt-4 px-2 pb-0 text-[13px] max-[640px]:text-[10px]">
            <button
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper border border-border transition-[background-color,transform] duration-200 hover:bg-peach active:scale-[0.97]"
              aria-label="Ilustrasi sebelumnya"
              onClick={() => setGallery((gallery + 5) % 6)}
            >
              <Icon name="arrow" className="rotate-180" />
            </button>
            <span>Momen bersama Joya · {gallery + 1} / 6</span>
            <button
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper border border-border transition-[background-color,transform] duration-200 hover:bg-peach active:scale-[0.97]"
              aria-label="Ilustrasi berikutnya"
              onClick={() => setGallery((gallery + 1) % 6)}
            >
              <Icon name="arrow" />
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function ArticlesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [limit, setLimit] = useState(6);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    AOS.refreshHard();
  }, [category, query, limit]);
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
    <div className="bg-paper min-h-screen">
      <PageHeader
        label="Artikel"
        title="Ruang cerita & belajar"
        subtitle="Bacaan hangat untuk menemani setiap langkah menjadi orang tua."
      />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="flex justify-between items-center gap-6 mb-10 max-[1100px]:flex-wrap max-[640px]:flex-col-reverse max-[640px]:items-stretch max-[640px]:mb-8 max-[640px]:gap-5">
            <Segmented
              options={["Semua", "Kehamilan", "Pasca Melahirkan", "Bayi"]}
              value={category}
              onChange={(v) => {
                setCategory(v);
                setLimit(6);
              }}
              buttonClassName="text-[12px] px-5 max-[640px]:text-[9px] max-[640px]:px-[7px]"
            />
            <label className="flex items-center gap-2 border border-sage bg-paper rounded-2xl pl-4 max-w-[275px] max-[640px]:max-w-none focus-within:outline-2 focus-within:outline-green focus-within:outline-offset-2">
              <Icon name="search" size={20} className="text-sage" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel..."
                aria-label="Cari artikel"
                className="mt-0 border-0 bg-transparent shadow-none pl-0 text-[14px] focus:shadow-none"
              />
            </label>
          </div>
          {featured && (
            <a
              href={`/artikel/${articles[0].slug}`}
              className="group border border-border rounded-2xl bg-paper grid grid-cols-[1.05fr_1fr] max-[640px]:grid-cols-1 p-0 overflow-hidden mb-12 max-[640px]:mb-8 transition-shadow duration-300 hover:shadow-[0_12px_24px_rgb(31_59_42/8%)]"
            >
              <div className="flex bg-peach">
                <ArticleArt
                  variant={0}
                  className="h-full min-h-[400px] max-[640px]:min-h-[240px] max-[640px]:h-[240px]"
                />
              </div>
              <div className="p-10 max-[900px]:p-7 max-[640px]:p-[26px]">
                <span className="block text-[10px] font-extrabold tracking-[2px] mb-4">
                  PILIHAN JOYA
                </span>
                <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] text-[12px] font-bold leading-[1.6]">
                  {articles[0].category}
                </span>
                <h2 className="text-[34px] max-[900px]:text-[29px] mt-[18px]">
                  {articles[0].title}
                </h2>
                <p className="text-[14px] max-[640px]:text-[13px] mt-4">
                  {articles[0].excerpt}
                </p>
                <span className="flex items-center gap-2 text-[11px] mt-5">
                  <Icon name="clock" size={16} className="text-sage" />
                  {articles[0].time} baca
                </span>
                <span className="inline-flex gap-[10px] items-center font-bold text-[13px] min-h-11 mt-3">
                  Baca selengkapnya{" "}
                  <Icon
                    name="arrow"
                    size={19}
                    className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[5px]"
                  />
                </span>
              </div>
            </a>
          )}
          <div
            className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-x-6 gap-y-8 max-[900px]:gap-x-4 max-[900px]:gap-y-6 max-[640px]:gap-6"
            key={category + query}
          >
            {shown.map((article, i) => (
              <ArticleCard
                article={article}
                delay={(i % 3) * 80}
                key={article.slug}
              />
            ))}
            {loading &&
              [0, 1, 2].map((v) => (
                <div
                  className="rounded-2xl p-6 border border-border animate-skeleton"
                  key={v}
                >
                  <span className="block h-[190px] bg-border rounded-lg mt-0" />
                  <span className="block h-5 bg-border rounded-lg mt-4" />
                  <span className="block h-5 bg-border rounded-lg mt-4 w-[60%]" />
                </div>
              ))}
          </div>
          {!results.length && (
            <div className="text-center py-16 px-5">
              <Icon
                name="search"
                size={40}
                className="text-sage mx-auto mb-5"
              />
              <h3>Belum ada artikel yang cocok</h3>
              <p className="mt-[14px] mb-6">Coba kata kunci lain, ya.</p>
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
            <div className="text-center mt-8">
              <Button secondary onClick={loadMore} disabled={loading}>
                {loading ? "Memuat artikel..." : "Muat lebih banyak"}
                <Icon name="down" size={18} />
              </Button>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </div>
  );
}

export function ArticleDetail({ slug }: { slug: string }) {
  const article = articles.find((a) => a.slug === slug);
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState("mengenal");
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const scroll = () => {
      const body = bodyRef.current;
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
      <div className="bg-paper min-h-screen">
        <PageHeader title="Artikel belum ditemukan" label="Artikel" />
        <div className="py-24 max-[640px]:py-16 mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <Button href="/artikel">Kembali ke Artikel</Button>
        </div>
      </div>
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
    <div className="bg-paper min-h-screen">
      <div
        className="h-[2px] bg-green fixed top-0 left-0 z-[45] transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
      <section className="text-center max-[640px]:text-left pt-10 pb-12 max-[640px]:pt-7 max-[640px]:pb-8">
        <div className="mx-auto w-full max-w-[768px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <div className="flex items-center justify-center max-[640px]:justify-start gap-[9px] max-[640px]:gap-[6px] text-[12px] max-[640px]:text-[10px] mb-[30px] max-[640px]:mb-7">
            <a href="/" className="hover:underline">
              Beranda
            </a>
            <Icon name="chevron" size={14} />
            <a href="/artikel" className="hover:underline">
              Artikel
            </a>
            <Icon name="chevron" size={14} />
            <span>{article.category}</span>
          </div>
          <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] text-[12px] font-bold leading-[1.6]">
            {article.category}
          </span>
          <h1 className="mt-5 max-[640px]:text-[36px]">{article.title}</h1>
          <p className="mt-5 max-[640px]:text-[14px]">{article.excerpt}</p>
          <div className="flex items-center justify-center max-[640px]:justify-start flex-wrap gap-2 text-[11px] max-[640px]:text-[10px] mt-6">
            <Icon name="clock" size={16} className="text-sage" />
            {article.time} baca<span>·</span>20 Mei 2026<span>·</span>Tim
            Editorial Joya
          </div>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
        <ArticleArt
          variant={article.art}
          className="h-[380px] max-[640px]:h-[250px] rounded-3xl max-[640px]:rounded-2xl"
        />
      </div>
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 grid grid-cols-[minmax(0,736px)_1fr] max-[900px]:grid-cols-1 max-[900px]:max-w-[800px] gap-16 pt-14 max-[640px]:pt-9">
        <article ref={bodyRef}>
          <p className="mb-6 text-[19px] max-[640px]:text-[17px] font-medium leading-[1.9]">
            {article.excerpt} Setiap keluarga memiliki perjalanan yang berbeda.
            Tidak ada satu cara yang harus sama untuk semua orang. Artikel ini
            mengajak Anda menemukan langkah kecil yang terasa tepat untuk
            keluarga.
          </p>
          <h2
            id="mengenal"
            className="text-[33px] max-[640px]:text-[28px] mt-12 mb-6 scroll-mt-[105px]"
          >
            {titles[0]}
          </h2>
          <p className="mb-6 text-[16px] max-[640px]:text-[15px] leading-[1.9]">
            Perubahan rutinitas bisa membawa banyak perasaan sekaligus: bahagia,
            lelah, penasaran, bahkan kewalahan. Semua itu bisa dibicarakan.
            Ambil waktu untuk mengenali kebutuhan Anda dan si kecil, tanpa
            membandingkannya dengan keluarga lain.
          </p>
          <p className="mb-6 text-[16px] max-[640px]:text-[15px] leading-[1.9]">
            Rumah tidak perlu selalu rapi, dan setiap hari tidak perlu berjalan
            sempurna. Yang penting adalah tersedianya ruang untuk beristirahat,
            saling mendengarkan, dan meminta bantuan ketika dibutuhkan.
          </p>
          <blockquote className="font-display text-[29px] max-[640px]:text-[25px] italic border-l-[3px] border-sage pl-6 max-[640px]:pl-5 my-10">
            “Merawat keluarga dimulai dari memberi ruang untuk dirawat juga.”
          </blockquote>
          <h2
            id="langkah"
            className="text-[33px] max-[640px]:text-[28px] mt-12 mb-6 scroll-mt-[105px]"
          >
            {titles[1]}
          </h2>
          <p className="mb-6 text-[16px] max-[640px]:text-[15px] leading-[1.9]">
            Rutinitas yang sederhana sering kali lebih mudah dijalani. Pilih
            satu hal kecil terlebih dahulu, lalu sesuaikan dengan kenyamanan
            keluarga Anda.
          </p>
          <h3 className="text-[22px] max-[640px]:text-[21px] mt-8 mb-4">
            Hal-hal yang bisa dicoba di rumah
          </h3>
          <ul className="list-disc pl-6 mb-8">
            <li className="mb-[10px]">
              Siapkan sudut rumah yang bersih, tenang, dan nyaman.
            </li>
            <li className="mb-[10px]">
              Bagikan tugas sehari-hari dengan pasangan atau anggota keluarga.
            </li>
            <li className="mb-[10px]">
              Luangkan jeda untuk makan, minum, dan beristirahat.
            </li>
            <li className="mb-[10px]">
              Catat pertanyaan untuk dibicarakan dengan tenaga kesehatan.
            </li>
          </ul>
          <div className="flex gap-5 max-[640px]:gap-3 p-7 max-[640px]:py-6 max-[640px]:px-5 bg-peach rounded-2xl mt-8">
            <Icon name="leaf" size={26} className="text-sage" />
            <div>
              <h3 className="mt-0 mb-3 text-[20px]">Tips Joya</h3>
              <p className="m-0 text-[14px] max-[640px]:text-[13px] leading-[1.9]">
                Mulai dari yang memungkinkan hari ini. Bantuan kecil, seperti
                menyiapkan makanan atau menemani si kecil sejenak, bisa terasa
                sangat berarti.
              </p>
            </div>
          </div>
          <h2
            id="dukungan"
            className="text-[33px] max-[640px]:text-[28px] mt-12 mb-6 scroll-mt-[105px]"
          >
            {titles[2]}
          </h2>
          <p className="mb-6 text-[16px] max-[640px]:text-[15px] leading-[1.9]">
            Komunikasikan apa yang Anda butuhkan dengan orang-orang terdekat.
            Terkadang dukungan yang paling membantu bukan nasihat panjang,
            melainkan seseorang yang hadir dan mau mendengarkan.
          </p>
          <p className="mb-6 text-[16px] max-[640px]:text-[15px] leading-[1.9]">
            Jika Anda membutuhkan pendampingan perawatan ibu atau bayi,
            bicarakan kebutuhan dan kondisi Anda terlebih dahulu. Pilih layanan
            yang sesuai, dan tetap ikuti arahan tenaga kesehatan yang merawat
            Anda.
          </p>
          <p className="mb-6 bg-peach/40 rounded-xl p-4 text-[13px] leading-[1.9]">
            Artikel ini adalah konten edukasi umum untuk tubes, bukan nasihat
            medis. Untuk keluhan atau kondisi khusus, konsultasikan dengan
            dokter atau tenaga kesehatan Anda.
          </p>
          <div className="flex items-center gap-3 py-6 border-t border-border flex-wrap">
            <strong className="text-[14px] mr-auto">
              Bagikan ke sesama ibu
            </strong>
            <a
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper border border-border transition-[background-color,transform] duration-200 hover:bg-peach active:scale-[0.97]"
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
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper border border-border transition-[background-color,transform] duration-200 hover:bg-peach active:scale-[0.97]"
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
          <div className="border border-border rounded-2xl bg-paper p-8 max-[640px]:py-6 max-[640px]:px-5 flex gap-5 max-[640px]:gap-[14px] my-6">
            <span className="w-16 h-16 max-[640px]:w-11 max-[640px]:h-11 inline-flex items-center justify-center rounded-full bg-cream text-sage shrink-0">
              <Icon name="leaf" size={28} />
            </span>
            <div>
              <h3 className="text-[18px] max-[640px]:text-[17px] mt-0 mb-2">
                Tim Editorial Joya
              </h3>
              <p className="text-[13px] max-[640px]:text-[12px] m-0">
                Berbagi cerita dan bacaan hangat untuk menemani perjalanan
                keluarga Anda.
              </p>
            </div>
          </div>
          <div className="p-8 max-[640px]:p-6 bg-peach rounded-2xl">
            <h3 className="mt-0">Butuh teman merawat ibu dan si kecil?</h3>
            <p className="text-[14px] max-[640px]:text-[13px] mt-2 mb-5">
              Joya siap menemani, langsung di rumah Anda.
            </p>
            <Button href="/pesan">
              Pesan layanan <Icon name="arrow" size={18} />
            </Button>
          </div>
        </article>
        <aside className="sticky top-[120px] self-start max-[900px]:hidden">
          <span className="block text-[11px] font-extrabold tracking-[2px] mb-4">
            DALAM ARTIKEL INI
          </span>
          {["mengenal", "langkah", "dukungan"].map((id, i) => (
            <button
              key={id}
              className={`block text-[13px] text-left py-3 pr-0 pl-4 w-full border-l-2 ${
                section === id
                  ? "border-green bg-peach/40 font-bold"
                  : "border-border"
              }`}
              onClick={() => jump(id)}
            >
              {titles[i]}
            </button>
          ))}
          <div className="mt-8 p-6 bg-peach rounded-2xl">
            <Icon name="heart" size={26} className="text-sage mb-5" />
            <h3 className="text-[19px]">Kami siap menemani.</h3>
            <p className="text-[13px] mt-3">
              Perawatan hangat, tanpa keluar rumah.
            </p>
            <a
              className="group inline-flex gap-[10px] items-center font-bold text-[12px] min-h-11 mt-4"
              href="/layanan"
            >
              Lihat layanan{" "}
              <Icon
                name="arrow"
                size={18}
                className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[5px]"
              />
            </a>
          </div>
        </aside>
      </div>
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <SectionHeading
            title="Bacaan hangat lainnya"
            link="Semua artikel"
            href="/artikel"
          />
          <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-x-6 gap-y-8 max-[900px]:gap-x-4 max-[900px]:gap-y-6 max-[640px]:gap-6">
            {articles
              .filter((a) => a.slug !== slug)
              .slice(0, 3)
              .map((a, i) => (
                <ArticleCard key={a.slug} article={a} delay={i * 80} />
              ))}
          </div>
        </div>
      </section>
    </div>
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
    <div className="bg-paper min-h-screen">
      <PageHeader
        label="FAQ"
        title="Ada yang ingin ditanyakan?"
        subtitle="Temukan jawaban untuk hal-hal yang mungkin sedang Anda pikirkan."
      />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[768px] px-8 max-[640px]:px-5 max-[370px]:px-4">
          <label className="flex items-center gap-2 border border-sage bg-paper rounded-2xl pl-4 mb-8 focus-within:outline-2 focus-within:outline-green focus-within:outline-offset-2">
            <Icon name="search" size={20} className="text-sage" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari pertanyaan Anda..."
              aria-label="Cari pertanyaan"
              className="mt-0 border-0 bg-transparent shadow-none pl-0 text-[14px] focus:shadow-none"
            />
          </label>
          <div className="mb-8 [&>div]:w-full">
            <Segmented
              options={["Pemesanan", "Layanan", "Pembayaran", "Keamanan"]}
              value={category}
              onChange={(v) => {
                setCategory(v);
                setQuery("");
              }}
              buttonClassName="max-[640px]:text-[10px] max-[640px]:px-[7px]"
            />
          </div>
          {filtered.length ? (
            <Accordion key={category + query} items={filtered} />
          ) : (
            <div className="text-center py-16 px-5">
              <Icon
                name="search"
                size={36}
                className="text-sage mx-auto mb-5"
              />
              <h3>Belum ada jawaban yang cocok</h3>
              <p className="mt-[14px] mb-6">
                Coba kata kunci lain atau tanyakan langsung kepada kami.
              </p>
            </div>
          )}
          <div className="border border-border rounded-2xl mt-16 max-[640px]:mt-12 text-center py-12 px-10 max-[640px]:py-8 max-[640px]:px-6 bg-peach">
            <span className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-paper text-sage shrink-0">
              <Icon name="message" size={30} />
            </span>
            <h2 className="text-[32px] max-[640px]:text-[27px] mt-6">
              Tidak menemukan jawabannya?
            </h2>
            <p className="mt-4 mx-auto mb-6 max-w-[440px] text-[15px] max-[640px]:text-[13px]">
              Tak apa. Ceritakan pertanyaan Anda, tim Joya siap membantu dengan
              senang hati.
            </p>
            <Button href={whatsapp()}>
              Chat dengan Joya <Icon name="arrow" size={18} />
            </Button>
            <small className="block text-[11px] mt-4">
              Kontak contoh untuk prototipe
            </small>
          </div>
        </div>
      </section>
    </div>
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
      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 py-24 max-[640px]:py-16">
        <SectionHeading eyebrow="01 / WARNA" title="Palet yang menenangkan" />
        <div className="grid grid-cols-5 max-[900px]:grid-cols-3 max-[640px]:grid-cols-2 gap-4">
          {[
            ["Deep green", "#1F3B2A"],
            ["Sage", "#98A184"],
            ["Cream", "#EAE8D3"],
            ["Warm white", "#FBFAF3"],
            ["Peach", "#F6DDCD"],
          ].map(([name, hex]) => (
            <div
              className="border border-border rounded-2xl bg-paper p-4"
              key={hex}
            >
              <div
                className="h-[110px] rounded-[10px] border border-border mb-4"
                style={{ background: hex }}
              />
              <h3 className="text-[17px]">{name}</h3>
              <code className="text-[11px]">{hex}</code>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <SectionHeading
            eyebrow="02 / TIPOGRAFI"
            title="Kata-kata yang terasa hangat"
          />
        </div>
        <div className="border border-border rounded-2xl bg-paper p-8 max-[640px]:p-6 [&>*+*]:mt-6">
          <h1 className="max-[640px]:text-[32px]">Fraunces SemiBold</h1>
          <h2 className="text-[36px] max-[640px]:text-[27px]">
            Perhatian kecil, sepenuh hati.
          </h2>
          <h3>Nunito Sans Bold · Judul pendukung</h3>
          <p className="max-[640px]:text-[14px]">
            Nunito Sans Regular · Perawatan hangat untuk ibu dan si kecil,
            langsung di rumah Anda.
          </p>
          <small className="block">
            8px spacing · 16px radius · 1120px container · 44px minimum touch
            target
          </small>
        </div>
        <div className="mt-16">
          <SectionHeading
            eyebrow="03 / KOMPONEN"
            title="Konsisten dan penuh perhatian"
          />
        </div>
        <div className="border border-border rounded-2xl bg-paper p-8 max-[640px]:p-6 flex items-center flex-wrap gap-4">
          <Button>
            Pesan Sekarang <Icon name="arrow" size={18} />
          </Button>
          <Button secondary>Lihat Layanan</Button>
          <Button peach>Pilih Paket</Button>
          <Button disabled>Tidak tersedia</Button>
          <span className="inline-flex items-center rounded-[99px] bg-peach py-[5px] px-[13px] text-[12px] font-bold leading-[1.6]">
            Perawatan Ibu
          </span>
          <span className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-paper text-sage shrink-0">
            <Icon name="heart" />
          </span>
        </div>
        <div className="border border-border rounded-2xl bg-paper p-8 max-[640px]:p-6 my-6 grid grid-cols-2 max-[640px]:grid-cols-1 gap-6">
          <label>
            Nama lengkap
            <input placeholder="Masukkan nama Anda" />
          </label>
          <label>
            Contoh status kesalahan
            <input
              value=""
              readOnly
              placeholder="Nomor WhatsApp"
              className="bg-peach border-2 border-green animate-shake"
            />
            <span className="text-green text-[12px] flex gap-[6px] items-start mt-2 font-semibold">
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
