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
      <span id={`error-${key}`} className="error-message">
        <Icon name="alert" size={15} />
        {errors[key]}
      </span>
    );
  const attrs = (key: string) => ({
    id: `field-${key}`,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `error-${key}` : undefined,
  });
  const orderSummary = (
    <div className="order-rows">
      {summary.map(([label, value, key]) => (
        <div
          key={key + (flash === key ? value || "" : "")}
          className={flash === key ? "row-flash" : ""}
        >
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
      <div className="order-total">
        <span>Estimasi biaya</span>
        <strong>{price ? money(price) : "—"}</strong>
      </div>
    </div>
  );
  return (
    <>
      <PageHeader
        title="Pesan Kunjungan"
        label="Pesan & Kontak"
        subtitle="Isi formulir singkat ini, tim Joya akan menghubungi Anda lewat WhatsApp."
      />
      <section className="section booking-section">
        <div className="container booking-layout">
          <div>
            {state === "success" ? (
              <div className="card success-card" ref={successRef} tabIndex={-1}>
                <div className="success-check">
                  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
                    <circle cx="40" cy="40" r="35" />
                    <path d="m25 40 10 10 22-24" />
                  </svg>
                </div>
                <span className="eyebrow">
                  SATU LANGKAH MENUJU LEBIH TENANG
                </span>
                <h2>Terima kasih!</h2>
                <p>Kami akan menghubungi Anda lewat WhatsApp.</p>
                <p className="small-text">
                  Buka WhatsApp dan kirim pesan yang sudah kami siapkan untuk
                  melanjutkan pemesanan. Pesanan belum dikirim dari situs ini.
                </p>
                <h3>Ringkasan kunjungan Anda</h3>
                {orderSummary}
                <Button href={whatsapp(message)}>
                  Buka WhatsApp <Icon name="message" size={20} />
                </Button>
                <button className="text-link" onClick={() => setState("idle")}>
                  Ubah pesanan <Icon name="arrow" size={17} />
                </button>
              </div>
            ) : (
              <form className="card booking-form" noValidate onSubmit={submit}>
                <div className="form-intro">
                  <span className="round-icon">
                    <Icon name="heart" size={26} />
                  </span>
                  <div>
                    <h3>Waktu untuk dirawat.</h3>
                    <p>Lengkapi detail di bawah. Kami urus sisanya.</p>
                  </div>
                </div>
                <p className="required-note">Kolom bertanda * wajib diisi</p>
                <fieldset disabled={state === "loading"}>
                  <legend>
                    <span>01</span>Pilihan layanan
                  </legend>
                  <div className="form-grid">
                    <label
                      className={
                        errors.service ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-service"
                    >
                      Layanan *
                      <select
                        {...attrs("service")}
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
                    <label className="full-field" htmlFor="field-package">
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
                <fieldset disabled={state === "loading"}>
                  <legend>
                    <span>02</span>Jadwal dan alamat
                  </legend>
                  <div className="form-grid">
                    <label
                      className={
                        errors.date ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-date"
                    >
                      Tanggal kunjungan *
                      <input
                        {...attrs("date")}
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                      />
                      {error("date")}
                    </label>
                    <div
                      className={`full-field time-field ${errors.time ? "field-error" : ""}`}
                    >
                      <span className="field-label" id="time-label">
                        Waktu kunjungan *
                      </span>
                      <div
                        className="time-chips"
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
                            className={form.time === t ? "selected" : ""}
                          >
                            <Icon name="clock" size={17} />
                            <span>
                              {t}
                              <small>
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
                    <label
                      className={
                        errors.address ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-address"
                    >
                      Alamat lengkap *
                      <textarea
                        {...attrs("address")}
                        autoComplete="street-address"
                        placeholder="Nama jalan, nomor rumah, RT/RW, dan patokan"
                        value={form.address}
                        onChange={(e) => update("address", e.target.value)}
                      />
                      {error("address")}
                    </label>
                    <label
                      className={
                        errors.city ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-city"
                    >
                      Kecamatan dan kota *
                      <input
                        {...attrs("city")}
                        autoComplete="address-level2"
                        placeholder="Contoh: Kebayoran Baru, Jakarta Selatan"
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                      />
                      {error("city")}
                    </label>
                  </div>
                </fieldset>
                <fieldset disabled={state === "loading"}>
                  <legend>
                    <span>03</span>Data Anda
                  </legend>
                  <div className="form-grid">
                    <label
                      className={
                        errors.name ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-name"
                    >
                      Nama lengkap *
                      <input
                        {...attrs("name")}
                        autoComplete="name"
                        placeholder="Nama panggilan hangat Anda"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                      />
                      {error("name")}
                    </label>
                    <label
                      className={
                        errors.phone ? "field-error full-field" : "full-field"
                      }
                      htmlFor="field-phone"
                    >
                      Nomor WhatsApp *
                      <span className="phone-input">
                        <span>+62</span>
                        <input
                          {...attrs("phone")}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          placeholder="812 3456 7890"
                          value={form.phone}
                          onChange={(e) => update("phone", e.target.value)}
                        />
                      </span>
                      {error("phone")}
                    </label>
                    <label className="full-field" htmlFor="field-notes">
                      Catatan <span className="optional">(opsional)</span>
                      <textarea
                        id="field-notes"
                        placeholder="Ceritakan kebutuhan atau hal yang perlu kami ketahui"
                        value={form.notes}
                        onChange={(e) => update("notes", e.target.value)}
                      />
                    </label>
                  </div>
                </fieldset>
                <label
                  className={`consent ${errors.consent ? "field-error" : ""}`}
                >
                  <input
                    {...attrs("consent")}
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                  />
                  <span>
                    Saya setuju dihubungi lewat WhatsApp untuk konfirmasi
                    pesanan. *
                  </span>
                </label>
                {error("consent")}
                <div className="mobile-summary">
                  <h3>Ringkasan pesanan</h3>
                  {orderSummary}
                </div>
                <Button
                  type="submit"
                  disabled={state === "loading"}
                  className="submit-btn"
                >
                  {state === "loading" ? (
                    <>
                      <span className="spinner" />
                      Menyiapkan pesanan...
                    </>
                  ) : (
                    <>
                      Kirim Pesanan via WhatsApp <Icon name="arrow" size={19} />
                    </>
                  )}
                </Button>
                <div className="form-privacy">
                  <Icon name="shield" size={16} />
                  <span>
                    Data hanya diteruskan saat Anda mengirim pesan di WhatsApp.
                    <br />
                    Tidak ada pembayaran di tahap ini.
                  </span>
                </div>
              </form>
            )}
          </div>
          <aside className="booking-sidebar">
            <div className="card summary-card">
              <span className="eyebrow">PILIHAN KELUARGA ANDA</span>
              <h3>Ringkasan pesanan</h3>
              {orderSummary}
              <div className="summary-bottom">
                <Icon name="heart" size={18} />
                Perhatian hangat, langsung di rumah.
              </div>
            </div>
            <div className="card contact-card">
              <h3>Kami siap mendengarkan</h3>
              <p>Lebih nyaman bertanya langsung?</p>
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                <Icon name="message" size={20} />
                +62 812-3456-7890
              </a>
              <a href="mailto:halo@joya.example">
                <Icon name="mail" size={20} />
                halo@joya.example
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <Icon name="instagram" size={20} />
                @joyababyandmomcare
              </a>
              <Button secondary href={whatsapp()}>
                Chat dengan Joya
              </Button>
              <small>Kontak contoh untuk mockup</small>
            </div>
            <div className="card area-card">
              <h3>Area layanan</h3>
              <div
                className="map-placeholder"
                aria-label="Placeholder peta area layanan"
              >
                <div className="map-road road-1" />
                <div className="map-road road-2" />
                <div className="map-road road-3" />
                <span className="map-park" />
                <span className="map-pin">
                  <Icon name="location" size={32} />
                </span>
                <span className="map-label">JAWA TIMUR</span>
              </div>
              <p>
                <Icon name="location" size={18} />
                Banyuwangi · Jember · Situbondo
              </p>
              <small>
                Area layanan contoh. Tanyakan ketersediaan untuk alamat Anda.
              </small>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
