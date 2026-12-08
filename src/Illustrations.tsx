type SceneProps = { variant?: number; className?: string };

export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "#EAE8D3" : "#1F3B2A";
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
        <svg
          viewBox="0 0 360 220"
          fill="none"
          aria-label="Ilustrasi perlengkapan bayi"
          role="img"
        >
          <circle cx="185" cy="113" r="83" fill="#EAE8D3" />
          <path d="M115 72h85l15 90H104l11-90Z" fill="#FBFAF3" />
          <path
            d="M142 73V55c0-18 30-18 30 0v18"
            stroke="#98A184"
            strokeWidth="5"
          />
          <path
            d="M148 105c-10-16-27-2-16 9l17 15 17-15c10-11-7-25-18-9Z"
            fill="#F6DDCD"
          />
          <rect x="225" y="104" width="34" height="69" rx="10" fill="#98A184" />
          <path
            d="M233 104V88h18v16m-24 28h30"
            stroke="#1F3B2A"
            strokeWidth="3"
          />
          <path d="M97 174h174" stroke="#98A184" strokeWidth="2" />
          <path d="M263 63v18m-9-9h18" stroke="#98A184" strokeWidth="2" />
        </svg>
      ) : variant % 3 === 1 ? (
        <MotherScene />
      ) : (
        <MotherScene variant={2} />
      )}
    </div>
  );
}
