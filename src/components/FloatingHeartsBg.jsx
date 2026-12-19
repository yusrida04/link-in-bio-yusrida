const HEARTS = [
  { left: "6%", top: "14%", size: 26, duration: 8.2, delay: -1.5, drift: 10, opacity: 0.68, blur: 0, glow: true },
  { left: "22%", top: "24%", size: 36, duration: 10.5, delay: -4.2, drift: -12, opacity: 0.78, blur: 1.2, glow: false },
  { left: "44%", top: "18%", size: 24, duration: 9.0, delay: -2.8, drift: 8, opacity: 0.62, blur: 0, glow: true },
  { left: "73%", top: "16%", size: 38, duration: 11.2, delay: -6.0, drift: -14, opacity: 0.75, blur: 1.5, glow: false },
  { left: "90%", top: "26%", size: 28, duration: 8.8, delay: -0.9, drift: -9, opacity: 0.7, blur: 0, glow: true },

  { left: "11%", top: "42%", size: 42, duration: 10.8, delay: -5.4, drift: 14, opacity: 0.82, blur: 1.5, glow: false },
  { left: "31%", top: "48%", size: 25, duration: 9.4, delay: -3.1, drift: -8, opacity: 0.65, blur: 0, glow: true },
  { left: "58%", top: "44%", size: 34, duration: 11.6, delay: -7.5, drift: 11, opacity: 0.74, blur: 1.2, glow: false },
  { left: "82%", top: "50%", size: 44, duration: 9.8, delay: -2.0, drift: -15, opacity: 0.8, blur: 1.6, glow: false },
  { left: "94%", top: "56%", size: 26, duration: 8.6, delay: -4.8, drift: -7, opacity: 0.68, blur: 0, glow: true },

  { left: "5%", top: "68%", size: 30, duration: 10.2, delay: -6.4, drift: 9, opacity: 0.72, blur: 0, glow: true },
  { left: "20%", top: "76%", size: 44, duration: 11.8, delay: -1.2, drift: 15, opacity: 0.85, blur: 1.8, glow: false },
  { left: "39%", top: "72%", size: 26, duration: 9.2, delay: -5.9, drift: -10, opacity: 0.66, blur: 0, glow: true },
  { left: "63%", top: "78%", size: 36, duration: 10.4, delay: -3.7, drift: 12, opacity: 0.76, blur: 1.4, glow: false },
  { left: "86%", top: "82%", size: 32, duration: 8.9, delay: -7.1, drift: -11, opacity: 0.72, blur: 0, glow: true },

  { left: "14%", top: "92%", size: 28, duration: 9.6, delay: -2.5, drift: 8, opacity: 0.68, blur: 0, glow: true },
  { left: "51%", top: "94%", size: 40, duration: 11.4, delay: -4.6, drift: -12, opacity: 0.8, blur: 1.5, glow: false },
  { left: "77%", top: "96%", size: 26, duration: 8.4, delay: -6.8, drift: 10, opacity: 0.66, blur: 0, glow: true },
];

export default function FloatingHeartsBg({
  src = "https://res.cloudinary.com/d8gx3jr8/image/upload/f_auto,q_auto,w_128/v1797603903/Vector_3.png",
}) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative h-full w-full max-w-[430px]">
        {HEARTS.map((h, idx) => {
          const filters = [
            h.blur > 0 ? `blur(${h.blur}px)` : "",
            h.glow ? "drop-shadow(0 0 8px rgba(168, 85, 247, 0.55))" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <img
              key={idx}
              src={src}
              alt=""
              className="absolute select-none object-contain"
              style={{
                left: h.left,
                top: h.top,
                width: `${h.size}px`,
                height: `${h.size}px`,
                filter: filters || undefined,
                "--drift-x": `${h.drift}px`,
                "--heart-opacity": h.opacity,
                animation: `heartBubble ${h.duration}s ease-in-out ${h.delay}s infinite`,
                willChange: "transform, opacity",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}