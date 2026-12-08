import { useEffect } from "react";
import { Routes, Route, useLocation, useParams } from "react-router-dom";

import Home from "./Home";
import Booking from "./Booking";

import {
  AboutPage,
  ArticleDetail,
  ArticlesPage,
  DesignSystemPage,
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

function RevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    const observe = () => {
      document
        .querySelectorAll(".reveal:not(.visible)")
        .forEach((el) => observer.observe(el));
    };

    observe();

    const main = document.querySelector("main");
    const mutations = new MutationObserver(observe);

    if (main) {
      mutations.observe(main, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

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

      <div className="container section">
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
      <RevealObserver />

      <a
        className="skip-link"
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
        className="page-fade"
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
          <Route path="/sistem-desain" element={<DesignSystemPage />} />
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
