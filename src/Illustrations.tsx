type SceneProps = { variant?: number; className?: string };

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-[3px] ${light ? "text-cream" : ""}`}
      aria-label="Joya — Baby & Mom Homecare"
    >
      <span
        className="w-10 h-[50px] max-[640px]:w-[34px] max-[640px]:h-[42px] overflow-hidden rounded-[10px] max-[640px]:rounded-lg inline-flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <img
          src="images/logo.png"
          alt=""
          className="w-full h-full object-cover object-center translate-y-[1.5px] scale-[1.58] origin-[50%_47%] block"
        />
      </span>
      <span className="font-sans text-[43px] max-[640px]:text-[36px] tracking-[-2px] leading-[0.85] font-bold pb-[3px]">
        Joya
        <span className="block font-sans text-[5.7px] max-[640px]:text-[4.8px] font-extrabold leading-[1.6] tracking-[1.25px] max-[640px]:tracking-[1px] pt-[7px] pl-[2px]">
          BABY & MOM HOMECARE
        </span>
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

export function ArticleArt({ variant = 0, className = "" }: SceneProps) {
  const bg =
    variant % 3 === 1
      ? "bg-cream"
      : variant % 3 === 2
        ? "bg-sage/30"
        : "bg-peach";

  return (
    <div
      className={`w-full h-[210px] max-[900px]:h-[180px] max-[640px]:h-[215px] overflow-hidden flex items-center justify-center ${bg} [&>svg]:h-full [&>svg]:w-full [&>svg]:object-contain [&>svg]:transition-transform [&>svg]:duration-400 [&>svg]:ease-soft group-hover:[&>svg]:scale-105 ${className}`}
    >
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
