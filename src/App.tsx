import { useEffect } from "react";
import { Routes, Route, useLocation, useParams } from "react-router-dom";
import AOS from "aos";

import Home from "./Home";
import Booking from "./Booking";

import {
  AboutPage,
  ArticleDetail,
  ArticlesPage,
  // DesignSystemPage,
  FAQPage,
  PackagesPage,
  ServicesPage,
} from "./Pages";

import {
  Button,
  FloatingWhatsApp,
  Footer,
  Navbar,
  PageHeader,
} from "./components";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function AosController() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname, location.search]);

  return null;
}

function NotFound() {
  return (
    <>
      <PageHeader
        label="Halaman tidak ditemukan"
        title="Mari kembali ke rumah."
        subtitle="Halaman yang Anda cari belum tersedia."
      />

      <div className="mx-auto w-full max-w-[1184px] px-8 max-[640px]:px-5 max-[370px]:px-4 py-24 max-[640px]:py-16">
        <Button href="/">Kembali ke Beranda</Button>
      </div>
    </>
  );
}

export default function App() {
  const location = useLocation();
  const path = location.pathname;

  const titles: Record<string, string> = {
    "/": "Perawatan hangat, langsung di rumah",
    "/layanan": "Layanan",
    "/paket": "Paket & Harga",
    "/pesan": "Pesan Kunjungan",
    "/tentang": "Tentang Kami",
    "/artikel": "Artikel",
    "/faq": "FAQ",
    "/sistem-desain": "Sistem Desain",
  };

  useEffect(() => {
    document.title = `${
      titles[path] || "Artikel Joya"
    } — Joya Baby & Mom Homecare`;

    document.documentElement.lang = "id";
  }, [path]);

  return (
    <>
      <ScrollToTop />
      <AosController />

      <a
        className="fixed left-4 -top-[100px] focus:top-3 px-6 py-3 bg-paper z-100 rounded-2xl"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Lewati ke konten
      </a>

      <Navbar path={path} />

      <main
        id="main-content"
        tabIndex={-1}
        key={location.pathname + location.search}
        className="focus:outline-none"
        data-aos="fade"
        data-aos-duration="300"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/layanan"
            element={
              <ServicesPage params={new URLSearchParams(location.search)} />
            }
          />
          <Route path="/paket" element={<PackagesPage />} />
          <Route
            path="/pesan"
            element={<Booking params={new URLSearchParams(location.search)} />}
          />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/artikel" element={<ArticlesPage />} />
          <Route path="/artikel/:slug" element={<ArticleDetailWrapper />} />
          <Route path="/faq" element={<FAQPage />} />
          {/* <Route path="/sistem-desain" element={<DesignSystemPage />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

function ArticleDetailWrapper() {
  const { slug } = useParams();
  return <ArticleDetail slug={slug || ""} />;
}
