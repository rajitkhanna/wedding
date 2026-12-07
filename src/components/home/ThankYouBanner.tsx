"use client";

const PETALS = [
  { x: "12%", delay: "0s", drift: "-14px", rotate: "18deg", size: 9 },
  { x: "27%", delay: "2.4s", drift: "10px", rotate: "-26deg", size: 7 },
  { x: "44%", delay: "1.1s", drift: "-6px", rotate: "42deg", size: 11 },
  { x: "61%", delay: "3.2s", drift: "16px", rotate: "-12deg", size: 8 },
  { x: "78%", delay: "0.6s", drift: "-10px", rotate: "30deg", size: 6 },
  { x: "89%", delay: "2.9s", drift: "6px", rotate: "-40deg", size: 10 },
];

export function ThankYouBanner() {
  return (
    <section
      id="thank-you"
      className="thank-you"
      aria-labelledby="thank-you-heading"
      style={{ scrollMarginTop: "64px" }}
    >
      <div className="thank-you-halo" aria-hidden="true" />

      <div className="thank-you-petals" aria-hidden="true">
        {PETALS.map((p, i) => (
          <span
            key={i}
            className="thank-you-petal"
            style={
              {
                left: p.x,
                width: `${p.size}px`,
                height: `${p.size * 1.5}px`,
                animationDelay: p.delay,
                "--petal-drift": p.drift,
                "--petal-rotate": p.rotate,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="thank-you-inner">
        <p className="thank-you-eyebrow">From the bottom of our hearts</p>

        <h2 id="thank-you-heading" className="thank-you-title">
          Thank You
        </h2>

        <div className="thank-you-rule" aria-hidden="true">
          <span />
          <span className="thank-you-heart">♥</span>
          <span />
        </div>

        <p className="thank-you-copy">
          For the love, laughter, and warmth you brought into our celebration —
          thank you for making it unforgettable. Our hearts are full.
        </p>

        <p className="thank-you-signoff">
          With love, <span>Meghana &amp; Rajit</span>
        </p>
      </div>
    </section>
  );
}
