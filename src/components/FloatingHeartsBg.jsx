const HEARTS = [
  { left: "8%", top: "24%", size: 28, duration: "8.5s", delay: "0s", drift: "12px", opacity: 0.22 },
  { left: "84%", top: "30%", size: 24, duration: "10s", delay: "-3s", drift: "-14px", opacity: 0.18 },
  { left: "16%", top: "62%", size: 34, duration: "11s", delay: "-5s", drift: "16px", opacity: 0.2 },
  { left: "78%", top: "74%", size: 30, duration: "9.5s", delay: "-2s", drift: "-10px", opacity: 0.16 },
  { left: "48%", top: "88%", size: 22, duration: "12s", delay: "-7s", drift: "8px", opacity: 0.14 },
];

export default function FloatingHeartsBg({ src = "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797603903/Vector_3.png" }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {HEARTS.map((h, idx) => (
        <img
          key={idx}
          src={src}
          alt=""
          loading="lazy"
          className="heart-bubble absolute select-none object-contain"
          style={{
            left: h.left,
            top: h.top,
            width: `${h.size}px`,
            height: `${h.size}px`,
            "--duration": h.duration,
            "--delay": h.delay,
            "--drift-x": h.drift,
            "--heart-opacity": h.opacity,
          }}
        />
      ))}
    </div>
  );
}