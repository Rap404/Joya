type SceneProps = { variant?: number; className?: string };

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Joya — Baby & Mom Homecare"
    >
      <span className="brand-mark" aria-hidden="true">
        <img src="images/logo.png" alt="" className="brand-logo-img" />
      </span>
      <span className="brand-type">
        Joya<span>BABY & MOM HOMECARE</span>
      </span>
    </span>
  );
}

export function MotherScene({ variant = 0, className = "" }: SceneProps) {
  const isBaby = variant === 2;

  return (
    <div className={`w-full h-full overflow-hidden ${className}`}>
      <img
        src={isBaby ? "/images/pijat-bayi.jpg" : "/images/pijat-bumil.webp"}
        alt={
          isBaby
            ? "Perawatan pijat bayi lembut di rumah"
            : "Perawatan pijat ibu hamil dan pasca melahirkan"
        }
        className="w-full h-full object-cover object-center block"
      />
    </div>
  );
}

export function ArticleArt({ variant = 0 }: SceneProps) {
  return (
    <div className={`article-art art-${variant % 3}`}>
      {variant % 3 === 0 ? (
        <img src="/images/momen3.jpeg" alt="" />
      ) : variant % 3 === 1 ? (
        <img src="/images/momen2.jpg" alt="" />
      ) : (
        <img src="images/momen4.jpg" alt="" />
      )}
    </div>
  );
}
