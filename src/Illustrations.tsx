type SceneProps = { variant?: number; className?: string };

export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "#EAE8D3" : "#1F3B2A";
  return (
    <span className={`brand ${light ? "brand-light" : ""}`} aria-label="Joya — Baby & Mom Homecare">
      <svg viewBox="0 0 45 55" fill="none" aria-hidden="true">
        <path
          d="M31 5h9v29C40 48 30 53 20 50 9 47 5 39 7 28l7 1c-1 8 2 14 8 15 7 1 10-3 10-10V5Z"
          fill={ink}
        />
        <circle cx="22" cy="14" r="7" fill="#98A184" />
        <path d="M14 33c0-13 13-17 18-5l-4 11-14-6Z" fill="#98A184" />
        <circle cx="27" cy="27" r="4.5" fill="#F6DDCD" />
        <path d="M16 33c8-4 12-3 16 4l-6 5-10-9Z" fill="#F6DDCD" />
      </svg>
      <span className="brand-type">
        joya<span>BABY & MOM HOMECARE</span>
      </span>
    </span>
  );
}

export function MotherScene({ variant = 0, className = "" }: SceneProps) {
  return (
    <svg
      className={`mother-scene ${className}`}
      viewBox="0 0 540 490"
      fill="none"
      role="img"
      aria-label={
        variant === 2
          ? "Ilustrasi bayi yang dirawat dengan penuh kasih"
          : "Ilustrasi ibu mendekap bayi dengan hangat di rumah"
      }
    >
      <path
        d="M101 103C146 35 245 20 336 53c76 28 146 90 146 187 0 113-57 188-165 200-90 10-192-5-233-83C40 274 50 181 101 103Z"
        fill="#F6DDCD"
      />
      <path d="M346 97h81v152h-81V97Z" fill="#FBFAF3" opacity=".65" />
      <path d="M387 97v152m-41-77h81" stroke="#EAE8D3" strokeWidth="7" />
      <path d="M344 98c0-24 18-41 42-41 23 0 42 18 42 41" fill="#FBFAF3" opacity=".65" />
      <path d="M115 399h324" stroke="#98A184" strokeWidth="2" strokeLinecap="round" opacity=".5" />
      <path
        d="M136 359c-24-45-22-90-13-131m2 74c-27-5-44-22-42-39 23 3 40 15 42 39Zm-5-36c-3-24 5-44 24-53 8 25 0 43-24 53Zm10 71c-4-24 4-44 23-53 8 24 0 43-23 53Z"
        fill="#98A184"
      />
      <path d="M98 347h56l-7 52h-41l-8-52Z" fill="#1F3B2A" />
      <path d="M173 392v-70c0-31 25-55 56-55h94c31 0 56 24 56 55v70" fill="#98A184" />
      <path d="M185 391v-54m181 54v-54" stroke="#1F3B2A" strokeWidth="9" strokeLinecap="round" />
      {variant === 2 ? (
        <g>
          <path d="M182 290c22-42 109-50 160-9l-11 67H197l-15-58Z" fill="#FBFAF3" />
          <ellipse cx="271" cy="281" rx="48" ry="42" fill="#F6DDCD" />
          <path
            d="M226 278c-3-27 13-49 41-49 18 0 34 8 40 22-17-9-32-6-42-1-13 7-23 20-39 28Z"
            fill="#1F3B2A"
          />
          <path d="m255 281 7 2m20-2 7-2" stroke="#1F3B2A" strokeWidth="2" strokeLinecap="round" />
          <path d="M252 323c12-9 28-13 46-9l-15 26-31-17Z" fill="#EAE8D3" />
        </g>
      ) : (
        <g>
          <path
            d="M225 161c-5-44 57-63 80-29 17 25-2 44 12 64l-79 15c-16-15-23-31-13-50Z"
            fill="#1F3B2A"
          />
          <path d="M241 189v30l32 17 16-31-14-25-34 9Z" fill="#F6DDCD" />
          <path
            d="M235 146c1-18 32-27 45-5l9 31c-1 15-12 30-24 26-18-6-31-30-30-52Z"
            fill="#F6DDCD"
          />
          <path
            d="M236 145c11 0 17-6 20-19 8 13 17 21 33 26-1-24-13-35-31-32-17 2-25 12-22 25Z"
            fill="#1F3B2A"
          />
          <path
            d="m272 164 4-1m-12 17c4 2 7 2 10-1"
            stroke="#1F3B2A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M242 204c-24 3-43 23-44 56l-3 57 106 18c13-28 13-76-2-111l-14-22c-5 23-20 37-43 2Z"
            fill="#FBFAF3"
          />
          <path
            d="M201 301c-13 22-19 51-7 77 29 8 76 6 100 5l49-3c14-8 10-23-4-26l-62-12 11-33-87-8Z"
            fill="#1F3B2A"
          />
          <path d="m277 362 64 19 27-2c11-5 9-13 0-17l-31-10-60 10Z" fill="#F6DDCD" />
          <path
            d="M200 247c-13 15-15 34 0 50 14 16 36 18 55 12l39-17-7-16-41 15c-12-1-22-8-29-19l-17-25Z"
            fill="#F6DDCD"
          />
          <path
            d="M289 236c-10 1-13 14-6 19l21 17c-8 6-20 11-33 13l4 19c21-3 41-10 52-24 8-10 4-19-3-26l-35-18Z"
            fill="#F6DDCD"
          />
          <path
            d="M228 259c9-17 29-19 47-4l29 26c-22 25-59 31-78 5-6-9-5-18 2-27Z"
            fill="#EAE8D3"
          />
          <circle cx="278" cy="257" r="19" fill="#F6DDCD" />
          <path d="M272 239c12-6 25 2 25 15-7-5-13-4-18-5l-7-10Z" fill="#1F3B2A" />
          <path d="m279 260 5-1" stroke="#1F3B2A" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M229 279c12 10 26 13 42 9"
            stroke="#98A184"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}
      <path
        d="M389 344c-12-30-6-62 3-79m-2 51c-16-6-25-18-22-29 16 5 24 14 22 29Zm1-26c0-19 9-31 22-33 2 18-5 28-22 33Z"
        fill="#98A184"
      />
      <path d="M374 338h35l-5 40h-25l-5-40Z" fill="#FBFAF3" />
      <path
        d="M149 142v18m-9-9h18m274 145v15m-7-7h14"
        stroke="#98A184"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="176" cy="105" r="5" fill="#98A184" />
      <circle cx="447" cy="225" r="4" fill="#98A184" />
      <path d="M333 137c-7-12-20-3-14 6l14 12 14-12c6-9-7-18-14-6Z" fill="#98A184" />
    </svg>
  );
}

export function ArticleArt({ variant = 0 }: SceneProps) {
  return (
    <div className={`article-art art-${variant % 3}`}>
      {variant % 3 === 0 ? (
        <svg viewBox="0 0 360 220" fill="none" aria-label="Ilustrasi perlengkapan bayi" role="img">
          <circle cx="185" cy="113" r="83" fill="#EAE8D3" />
          <path d="M115 72h85l15 90H104l11-90Z" fill="#FBFAF3" />
          <path d="M142 73V55c0-18 30-18 30 0v18" stroke="#98A184" strokeWidth="5" />
          <path d="M148 105c-10-16-27-2-16 9l17 15 17-15c10-11-7-25-18-9Z" fill="#F6DDCD" />
          <rect x="225" y="104" width="34" height="69" rx="10" fill="#98A184" />
          <path d="M233 104V88h18v16m-24 28h30" stroke="#1F3B2A" strokeWidth="3" />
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
