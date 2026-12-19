import {
  Code2,
  Briefcase,
  Camera,
} from "lucide-react";
import { PROFILE } from "./data/profile";
import { useCountUp } from "./hooks/useCountUp";
import FloatingHeartsBg from "./components/FloatingHeartsBg";

const iconMap = {
  github: Code2,
  linkedin: Briefcase,
  instagram: Camera,
};

function StatCard({ label, value, suffix }) {
  const animated = useCountUp(value);
  return (
    <div className="rounded-xl border border-white/10 bg-white/3 px-2 py-3 text-center backdrop-blur-sm">
      <div className="font-mono text-lg font-bold text-white tabular-nums">
        {animated.toLocaleString("en-US")}
        {suffix}
      </div>
      <div className="mt-0.5 text-[11px] text-zinc-400">{label}</div>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0d0b14] text-zinc-100 flex justify-center">
      {/* Ornamen hati lembut di background */}
      <FloatingHeartsBg src="https://res.cloudinary.com/d8gx3jr8/image/upload/f_auto,q_auto,w_128/v1797603903/Vector_3.png" />

      <main className="relative z-10 w-full max-w-107.5 pb-14">
        {/* Banner atas (gradien ungu halus agar tidak dobel dengan avatar) */}
        <div className="relative h-44 w-full overflow-hidden bg-linear-to-b from-purple-900/40 via-[#1a1329] to-[#0d0b14]">
          {PROFILE.bannerUrl && (
            <img
              src={PROFILE.bannerUrl}
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-[#0d0b14] via-[#0d0b14]/40 to-transparent" />
        </div>

        {/* Konten utama */}
        <div className="-mt-14 flex flex-col items-center px-5">
          {/* Avatar */}
          <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-purple-500 bg-zinc-900 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Nama & Role */}
          <h1 className="mt-4 text-center text-base tracking-wider text-white font-sans">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-center font-mono text-s text-zinc-400">
            {PROFILE.role}
          </p>

          {/* Ikon Sosial */}
          <div className="mt-5 flex items-center gap-3">
            {PROFILE.socials.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white transition hover:-translate-y-0.5 hover:bg-purple-500"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Statistik Count-Up */}
          <div className="mt-6 grid w-full grid-cols-3 gap-2.5">
            {PROFILE.stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* 3 Tombol Utama (tanpa ikon kiri) */}
          <div className="mt-6 flex w-full flex-col gap-3">
            {PROFILE.links.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-purple-600 px-4 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:bg-purple-500 active:scale-[0.99]"
                >
                  {Icon ? (
                    <Icon className="absolute left-4 h-4 w-4 opacity-80 transition group-hover:opacity-100" />
                  ) : null}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Galeri Experience Photos */}
          <section className="mt-9 w-full">
            <h2 className="mb-3 text-center font-mono text-sm font-medium text-zinc-300">
              Experience Photos
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {PROFILE.photos.map((photo) => (
                <div
                  key={photo.src}
                  className="aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/4"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-10 text-center font-mono text-[11px] text-zinc-500">
            © 2026 {PROFILE.name}
          </footer>
        </div>
      </main>
    </div>
  );
}