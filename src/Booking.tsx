import { useRef, useState, type FormEvent } from "react";
import { Button, Icon, PageHeader } from "./components";
import { money, packages, services, whatsapp } from "./data";

type BookingData = {
  service: string;
  package: string;
  date: string;
  time: string;
  address: string;
  city: string;
  name: string;
  phone: string;
  notes: string;
  consent: boolean;
};
export default function Booking({ params }: { params: URLSearchParams }) {
  const [form, setForm] = useState<BookingData>({
    service: params.get("layanan") || "",
    package: params.get("paket") || "",
    date: "",
    time: "",
    address: "",
    city: "",
    name: "",
    phone: "",
    notes: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState("idle");
  const [flash, setFlash] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const selectedService = services.find((s) => s.id === form.service);
  const selectedPackage = packages[Number(form.package)];
  const category = params.get("kategori") || "Perawatan Ibu";
  const multiplier =
    category === "Perawatan Bayi" ? 0.8 : category === "Ibu & Bayi" ? 1.4 : 1;
  const price =
    form.package !== ""
      ? Math.round((selectedPackage?.price || 0) * multiplier)
      : selectedService?.price || 0;
  const today = new Date().toLocaleDateString("en-CA");
  const summary = [
    ["Layanan", selectedService?.name || "Belum dipilih", "service"],
    [
      "Paket",
      form.package !== ""
        ? `${selectedPackage?.name} · ${category}`
        : "Tanpa paket",
      "package",
    ],
    [
      "Tanggal",
      form.date
        ? new Date(form.date + "T12:00:00").toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "Belum dipilih",
      "date",
    ],
    ["Waktu", form.time || "Belum dipilih", "time"],
  ];
  const message = `Halo Joya, saya ingin memesan kunjungan.\n\nNama: ${form.name}\nWhatsApp: +62${form.phone.replace(/^0/, "")}\nLayanan: ${selectedService?.name}\nPaket: ${form.package !== "" ? `${selectedPackage?.name} (${category})` : "Tanpa paket"}\nTanggal: ${form.date}\nWaktu: ${form.time}\nAlamat: ${form.address}, ${form.city}\nCatatan: ${form.notes || "-"}\nEstimasi harga contoh: ${money(price)}\n\nMohon konfirmasi ketersediaan dan biaya, terima kasih.`;
  function update(key: keyof BookingData, value: string | boolean) {
    setForm((v) => ({ ...v, [key]: value }));
    setErrors((v) => {
      const next = { ...v };
      delete next[key];
      return next;
    });
    setFlash(key);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.service) next.service = "Pilih layanan yang Anda butuhkan.";
    if (!form.date || form.date < today)
      next.date = "Pilih tanggal mulai hari ini.";
    if (!form.time) next.time = "Pilih waktu kunjungan.";
    if (form.address.trim().length < 10)
      next.address = "Tuliskan alamat lengkap, minimal 10 karakter.";
    if (!form.city.trim()) next.city = "Isi kecamatan dan kota Anda.";
    if (form.name.trim().length < 2) next.name = "Isi nama lengkap Anda.";
    if (!/^[0-9]{9,13}$/.test(form.phone.replace(/[\s-]/g, "")))
      next.phone = "Isi 9–13 digit nomor WhatsApp yang valid.";
    if (!form.consent)
      next.consent = "Persetujuan Anda diperlukan untuk dihubungi.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        document.getElementById(`field-${Object.keys(next)[0]}`)?.focus(),
      );
      return;
    }
    setState("loading");
    setTimeout(() => {
      setState("success");
      setTimeout(() => {
        successRef.current?.focus();
        successRef.current?.scrollIntoView({
          behavior: "instant",
          block: "center",
        });
      }, 30);
    }, 1000);
  }
  const error = (key: string) =>
    errors[key] && (
      <span
        id={`error-${key}`}
        className="text-green text-[12px] flex gap-[6px] items-start mt-2 font-semibold"
      >
        <Icon name="alert" size={15} />
        {errors[key]}
      </span>
    );
  const attrs = (key: string) => ({
    id: `field-${key}`,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `error-${key}` : undefined,
  });
  const errInput = (key: string) =>
    errors[key] ? "bg-peach border-2 border-green animate-shake" : "";
  const renderOrderSummary = (
    containerClass = "",
    totalStrongClass = "text-[25px] max-[900px]:text-[20px]",
  ) => (
    <div className={containerClass}>
      {summary.map(([label, value, key]) => (
        <div
          key={key + (flash === key ? value || "" : "")}
          className={`flex items-start gap-4 justify-between py-[14px] border-b border-border text-[12px] rounded ${
            flash === key ? "animate-row-flash" : ""
          }`}
        >
          <span className="shrink-0">{label}</span>
          <strong className="font-bold max-w-[68%] text-right">{value}</strong>
        </div>
      ))}
      <div className="flex items-center gap-4 justify-between py-[14px] mt-2 border-b-0 text-[13px] rounded">
        <span className="shrink-0">Estimasi biaya</span>
        <strong
          className={`font-display font-semibold max-w-[68%] text-right ${totalStrongClass}`}
        >
          {price ? money(price) : "—"}
        </strong>
      </div>
    </div>
  );
  return (
    <div className="bg-paper min-h-screen">
      <PageHeader
        title="Pesan Kunjungan"
        label="Pesan & Kontak"
        subtitle="Isi formulir singkat ini, tim Joya akan menghubungi Anda lewat WhatsApp."
      />
      <section className="py-24 max-[640px]:py-16">
        <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] max-[900px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] max-[640px]:grid-cols-1 gap-8 max-[900px]:gap-6 items-start">
          <div>
            {state === "success" ? (
              <div
                className="border border-border rounded-2xl bg-paper p-8 max-[640px]:py-8 max-[640px]:px-6 text-center animate-[page-fade_0.4s] focus:outline-none"
                ref={successRef}
                tabIndex={-1}
              >
                <div className="w-[88px] mt-2 mx-auto mb-6">
                  <svg
                    viewBox="0 0 80 80"
                    fill="none"
                    aria-hidden="true"
                    className="w-full stroke-green stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      className="[stroke-dasharray:220] [stroke-dashoffset:220] animate-draw-circle motion-reduce:[stroke-dashoffset:0]"
                    />
                    <path
                      d="m25 40 10 10 22-24"
                      className="[stroke-dasharray:60] [stroke-dashoffset:60] animate-draw-check motion-reduce:[stroke-dashoffset:0]"
                    />
                  </svg>
                </div>
                <span className="block text-[9px] font-extrabold tracking-[2px] mb-4">
                  SATU LANGKAH MENUJU LEBIH TENANG
                </span>
                <h2 className="max-[640px]:text-[36px]">Terima kasih!</h2>
                <p className="mt-4">
                  Kami akan menghubungi Anda lewat WhatsApp.
                </p>
                <p className="mt-4 mx-auto mb-8 max-w-[430px] text-[13px]">
                  Buka WhatsApp dan kirim pesan yang sudah kami siapkan untuk
                  melanjutkan pemesanan. Pesanan belum dikirim dari situs ini.
                </p>
                <h3 className="text-[20px] mb-3">Ringkasan kunjungan Anda</h3>
                {renderOrderSummary(
                  "text-left bg-cream rounded-2xl py-4 px-6 max-[640px]:py-3 max-[640px]:px-4 mb-6",
                )}
                <Button href={whatsapp(message)}>
                  Buka WhatsApp <Icon name="message" size={20} />
                </Button>
                <button
                  className="group inline-flex gap-[10px] items-center font-bold text-[13px] min-h-11 mt-3 mx-auto"
                  onClick={() => setState("idle")}
                >
                  Ubah pesanan{" "}
                  <Icon
                    name="arrow"
                    size={17}
                    className="transition-transform duration-[250ms] ease-soft group-hover:translate-x-[5px]"
                  />
                </button>
              </div>
            ) : (
              <form
                className="border border-border rounded-2xl bg-paper p-8 max-[1100px]:p-[26px] max-[900px]:py-6 max-[900px]:px-5 max-[640px]:py-[26px] max-[640px]:px-5"
                noValidate
                onSubmit={submit}
              >
                <div className="flex gap-4 items-center mb-4">
                  <span className="w-[52px] h-[52px] max-[900px]:w-[42px] max-[900px]:h-[42px] inline-flex items-center justify-center rounded-full bg-peach text-green shrink-0">
                    <Icon name="heart" size={26} />
                  </span>
                  <div>
                    <h3 className="text-[22px] max-[900px]:text-[19px] max-[640px]:text-[21px]">
                      Waktu untuk dirawat.
                    </h3>
                    <p className="text-[13px] max-[900px]:text-[11px] mt-[5px]">
                      Lengkapi detail di bawah. Kami urus sisanya.
                    </p>
                  </div>
                </div>
                <p className="text-[11px] mb-8">
                  Kolom bertanda * wajib diisi
                </p>
                <fieldset
                  disabled={state === "loading"}
                  className="pt-0 px-0 pb-8 m-0 mb-7 border-b border-border min-w-0"
                >
                  <legend className="flex items-center gap-3 text-[18px] max-[640px]:text-[17px] font-bold pb-6">
                    <span className="flex items-center justify-center h-[30px] w-[30px] rounded-full bg-peach text-[11px]">
                      01
                    </span>
                    Pilihan layanan
                  </legend>
                  <div className="grid grid-cols-2 gap-6">
                    <label className="col-span-full" htmlFor="field-service">
                      Layanan *
                      <select
                        {...attrs("service")}
                        className={errInput("service")}
                        value={form.service}
                        onChange={(e) => update("service", e.target.value)}
                      >
                        <option value="">Pilih perawatan untuk Anda</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      {error("service")}
                    </label>
                    <label className="col-span-full" htmlFor="field-package">
                      Paket
                      <select
                        id="field-package"
                        value={form.package}
                        onChange={(e) => update("package", e.target.value)}
                      >
                        <option value="">Tanpa paket / satu layanan</option>
                        {packages.map((p, i) => (
                          <option value={i} key={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </fieldset>
                <fieldset
                  disabled={state === "loading"}
                  className="pt-0 px-0 pb-8 m-0 mb-7 border-b border-border min-w-0"
                >
                  <legend className="flex items-center gap-3 text-[18px] max-[640px]:text-[17px] font-bold pb-6">
                    <span className="flex items-center justify-center h-[30px] w-[30px] rounded-full bg-peach text-[11px]">
                      02
                    </span>
                    Jadwal dan alamat
                  </legend>
                  <div className="grid grid-cols-2 gap-6">
                    <label className="col-span-full" htmlFor="field-date">
                      Tanggal kunjungan *
                      <input
                        {...attrs("date")}
                        className={errInput("date")}
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                      />
                      {error("date")}
                    </label>
                    <div className="col-span-full">
                      <span
                        className="text-[14px] font-bold block mb-2"
                        id="time-label"
                      >
                        Waktu kunjungan *
                      </span>
                      <div
                        className="flex gap-2"
                        role="group"
                        aria-labelledby="time-label"
                      >
                        {["Pagi", "Siang", "Sore"].map((t, i) => (
                          <button
                            id={i === 0 ? "field-time" : undefined}
                            type="button"
                            key={t}
                            aria-pressed={form.time === t}
                            onClick={() => update("time", t)}
                            className={`flex-1 flex max-[900px]:flex-col max-[640px]:flex-row max-[370px]:flex-col items-center justify-center gap-2 max-[900px]:gap-[3px] border rounded-[14px] py-3 px-[6px] text-left max-[900px]:text-center text-[13px] max-[640px]:text-[12px] hover:bg-peach/40 ${
                              form.time === t
                                ? "bg-peach border-green shadow-[0_0_0_1px_var(--green)]"
                                : "bg-paper border-sage"
                            }`}
                          >
                            <Icon name="clock" size={17} className="text-sage" />
                            <span>
                              {t}
                              <small className="block text-[9px] max-[900px]:text-[8px]">
                                {
                                  ["08.00–11.00", "11.00–14.00", "14.00–18.00"][
                                    i
                                  ]
                                }
                              </small>
                            </span>
                          </button>
                        ))}
                      </div>
                      {error("time")}
                    </div>
                    <label className="col-span-full" htmlFor="field-address">
                      Alamat lengkap *
                      <textarea
                        {...attrs("address")}
                        className={errInput("address")}
                        autoComplete="street-address"
                        placeholder="Nama jalan, nomor rumah, RT/RW, dan patokan"
                        value={form.address}
                        onChange={(e) => update("address", e.target.value)}
                      />
                      {error("address")}
                    </label>
                    <label className="col-span-full" htmlFor="field-city">
                      Kecamatan dan kota *
                      <input
                        {...attrs("city")}
                        className={errInput("city")}
                        autoComplete="address-level2"
                        placeholder="Contoh: Kebayoran Baru, Jakarta Selatan"
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                      />
                      {error("city")}
                    </label>
                  </div>
                </fieldset>
                <fieldset
                  disabled={state === "loading"}
                  className="pt-0 px-0 pb-8 m-0 mb-7 border-b border-border min-w-0"
                >
                  <legend className="flex items-center gap-3 text-[18px] max-[640px]:text-[17px] font-bold pb-6">
                    <span className="flex items-center justify-center h-[30px] w-[30px] rounded-full bg-peach text-[11px]">
                      03
                    </span>
                    Data Anda
                  </legend>
                  <div className="grid grid-cols-2 gap-6">
                    <label className="col-span-full" htmlFor="field-name">
                      Nama lengkap *
                      <input
                        {...attrs("name")}
                        className={errInput("name")}
                        autoComplete="name"
                        placeholder="Nama panggilan hangat Anda"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                      />
                      {error("name")}
                    </label>
                    <label className="col-span-full" htmlFor="field-phone">
                      Nomor WhatsApp *
                      <span
                        className={`mt-2 flex items-center rounded-2xl overflow-hidden focus-within:border-green focus-within:shadow-[0_0_0_1px_var(--green)] ${
                          errors.phone
                            ? "bg-peach border-2 border-green animate-shake"
                            : "border border-sage"
                        }`}
                      >
                        <span className="py-[10px] px-[15px] border-r border-border text-[14px] font-normal">
                          +62
                        </span>
                        <input
                          {...attrs("phone")}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          placeholder="812 3456 7890"
                          className={`mt-0 border-0 shadow-none rounded-none ${
                            errors.phone ? "bg-transparent" : ""
                          }`}
                          value={form.phone}
                          onChange={(e) => update("phone", e.target.value)}
                        />
                      </span>
                      {error("phone")}
                    </label>
                    <label className="col-span-full" htmlFor="field-notes">
                      Catatan{" "}
                      <span className="font-normal">(opsional)</span>
                      <textarea
                        id="field-notes"
                        placeholder="Ceritakan kebutuhan atau hal yang perlu kami ketahui"
                        value={form.notes}
                        onChange={(e) => update("notes", e.target.value)}
                      />
                    </label>
                  </div>
                </fieldset>
                <label className="flex items-start gap-3 text-[13px] font-normal leading-[1.7] cursor-pointer min-h-11">
                  <input
                    {...attrs("consent")}
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    className={`appearance-auto w-[18px] h-[18px] min-h-[18px] p-0 shrink-0 mt-[3px] accent-green ${
                      errors.consent ? "animate-shake" : ""
                    }`}
                  />
                  <span>
                    Saya setuju dihubungi lewat WhatsApp untuk konfirmasi
                    pesanan. *
                  </span>
                </label>
                {error("consent")}
                <div className="hidden max-[640px]:block bg-cream rounded-xl p-5 mt-6">
                  <h3 className="text-[19px] mb-3">Ringkasan pesanan</h3>
                  {renderOrderSummary("", "text-[23px]")}
                </div>
                <Button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full mt-6 text-[14px] max-[900px]:text-[11px] max-[900px]:px-3 max-[640px]:text-[12px]"
                >
                  {state === "loading" ? (
                    <>
                      <span className="inline-block w-[18px] h-[18px] border-2 border-sage border-t-paper rounded-full animate-spin" />
                      Menyiapkan pesanan...
                    </>
                  ) : (
                    <>
                      Kirim Pesanan via WhatsApp <Icon name="arrow" size={19} />
                    </>
                  )}
                </Button>
                <div className="flex items-start justify-center gap-[7px] text-[10px] mt-[18px] text-center">
                  <Icon name="shield" size={16} className="text-sage mt-[2px]" />
                  <span>
                    Data hanya diteruskan saat Anda mengirim pesan di WhatsApp.
                    <br />
                    Tidak ada pembayaran di tahap ini.
                  </span>
                </div>
              </form>
            )}
          </div>
          <aside className="grid gap-6 max-[640px]:gap-5">
            <div className="border border-border rounded-2xl bg-peach p-8 max-[1100px]:p-[26px] max-[900px]:py-6 max-[900px]:px-5 max-[640px]:hidden">
              <span className="block text-[9px] font-extrabold tracking-[2px] mb-4">
                PILIHAN KELUARGA ANDA
              </span>
              <h3 className="text-[24px] mb-6">Ringkasan pesanan</h3>
              {renderOrderSummary()}
              <div className="text-[11px] border-t border-border mt-6 pt-[18px] flex items-center gap-2">
                <Icon name="heart" size={18} />
                Perhatian hangat, langsung di rumah.
              </div>
            </div>
            <div className="border border-border rounded-2xl bg-paper p-8 max-[1100px]:p-[26px] max-[900px]:py-6 max-[900px]:px-5 max-[640px]:py-7 max-[640px]:px-6">
              <h3 className="text-[21px] max-[640px]:text-[22px] mb-[14px]">
                Kami siap mendengarkan
              </h3>
              <p className="text-[13px] mb-5">Lebih nyaman bertanya langsung?</p>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
                className="flex gap-[10px] items-center text-[12px] min-h-11"
              >
                <Icon name="message" size={20} className="text-sage" />
                +62 812-3456-7890
              </a>
              <a
                href="mailto:halo@joya.example"
                className="flex gap-[10px] items-center text-[12px] min-h-11"
              >
                <Icon name="mail" size={20} className="text-sage" />
                halo@joya.example
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex gap-[10px] items-center text-[12px] min-h-11"
              >
                <Icon name="instagram" size={20} className="text-sage" />
                @joyababyandmomcare
              </a>
              <Button secondary href={whatsapp()} className="w-full mt-5 text-[13px]">
                Chat dengan Joya
              </Button>
              <small className="block text-center text-[10px] mt-3">
                Kontak contoh untuk mockup
              </small>
            </div>
            <div className="border border-border rounded-2xl bg-paper p-8 max-[1100px]:p-[26px] max-[900px]:py-6 max-[900px]:px-5 max-[640px]:py-7 max-[640px]:px-6">
              <h3 className="text-[21px] max-[640px]:text-[22px] mb-[14px]">
                Area layanan
              </h3>
              <div
                className="relative h-[190px] overflow-hidden rounded-xl mt-5 bg-cream"
                aria-label="Placeholder peta area layanan"
              >
                <div className="h-[14px] w-[150%] absolute bg-paper top-1/2 -left-[20%] -rotate-[35deg] border-y border-border" />
                <div className="h-[14px] w-[150%] absolute bg-paper top-[35%] -left-[20%] rotate-[25deg] border-y border-border" />
                <div className="h-[14px] w-[150%] absolute bg-paper top-1/2 -left-[20%] rotate-[85deg] border-y border-border" />
                <span className="absolute bg-sage/30 w-20 h-[70px] rounded-[30px_10px_25px_10px] left-5 top-[18px]" />
                <span className="absolute top-[40%] left-[46%] text-green z-2">
                  <Icon name="location" size={32} />
                </span>
                <span className="absolute bottom-[10px] right-3 text-[9px] tracking-[1px]">
                  JAWA TIMUR
                </span>
              </div>
              <p className="flex gap-[6px] text-[11px] mt-4 mb-2">
                <Icon name="location" size={18} />
                Banyuwangi · Jember · Situbondo
              </p>
              <small className="block text-[10px]">
                Area layanan contoh. Tanyakan ketersediaan untuk alamat Anda.
              </small>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
