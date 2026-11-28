import { useEffect, useMemo, useState } from "react";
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
import { Button, FloatingWhatsApp, Footer, Navbar, PageHeader } from "./components";

function useRoute() {
  const [hash, setHash] = useState(window.location.hash.slice(1) || "/");
  useEffect(() => {
    const change = () => setHash(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const [path, query = ""] = hash.split("?");
  const params = useMemo(() => new URLSearchParams(query), [query]);
  return { path, params, hash };
}
export default function App() {
  const { path, params, hash } = useRoute();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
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
    document.title = `${titles[path] || "Artikel Joya"} — Joya Baby & Mom Homecare`;
    document.documentElement.lang = "id";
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
    const observe = () =>
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
    observe();
    const mutations = new MutationObserver(observe);
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [hash, path]);
  let page;
  if (path === "/") page = <Home />;
  else if (path === "/layanan") page = <ServicesPage params={params} />;
  else if (path === "/paket") page = <PackagesPage />;
  else if (path === "/pesan") page = <Booking params={params} />;
  else if (path === "/tentang") page = <AboutPage />;
  else if (path === "/artikel") page = <ArticlesPage />;
  else if (path.startsWith("/artikel/")) page = <ArticleDetail slug={path.split("/")[2]} />;
  else if (path === "/faq") page = <FAQPage />;
  else if (path === "/sistem-desain") page = <DesignSystemPage />;
  else
    page = (
      <>
        <PageHeader
          label="Halaman tidak ditemukan"
          title="Mari kembali ke rumah."
          subtitle="Halaman yang Anda cari belum tersedia."
        />
        <div className="container section">
          <Button href="#/">Kembali ke Beranda</Button>
        </div>
      </>
    );
  return (
    <>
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
      <main id="main-content" tabIndex={-1} key={hash} className="page-fade">
        {page}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
