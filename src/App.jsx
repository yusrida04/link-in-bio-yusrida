import {
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaDiscord,
} from "react-icons/fa6";
import { useGithubStats } from "./hooks/useGithubStats";
import { PROFILE } from "./data/profile";
import { useCountUp } from "./hooks/useCountUp";
import FloatingHeartsBg from "./components/FloatingHeartsBg";

const socialIconMap = {
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  discord: FaDiscord,
};

function StatCard({ label, value, suffix }) {
  const animated = useCountUp(value);
  return (
    <div className="rounded-xl border border-[#353D48] bg-[#161B22] px-2 py-3 text-center backdrop-blur-sm">
      <div className="font-mono text-[20px] font-bold text-[#AB9DB8] tabular-nums">
        {animated.toLocaleString("en-US")}
        {suffix}
      </div>
      <div className="mt-0.5 text-[12px] text-[#AB9DB8]">{label}</div>
    </div>
  );
}

export default function App() {
  const stats = useGithubStats(PROFILE.stats);
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0d0b14] text-zinc-100 flex justify-center">
  {/* Ornamen hati lembut di background */}
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden mask-[linear-gradient(to_bottom,transparent_0%,transparent_210px,black_300px,black_100%)]">
    <FloatingHeartsBg src="https://res.cloudinary.com/d8gx3jr8/image/upload/f_auto,q_auto,w_128/v1797603903/Vector_3.png" />
  </div>

  <main className="relative z-10 mx-auto w-full max-w-107.5 pb-14">
    {/* Banner atas */}
    <div className="relative h-64 w-full overflow-hidden bg-[#0d0b14]">
      {PROFILE.bannerUrl && (
        <img
          src={PROFILE.bannerUrl}
          alt={PROFILE.name}
          className="h-full w-full object-cover object-[50%_45%] opacity-100 mask-[linear-gradient(to_bottom,black_70%,transparent_100%)]"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#6E34A8]/20 via-transparent via-70% to-[#0d0b14]/60" />
    </div>

        {/* Konten utama */}
        <div className="relative z-10 -mt-14 flex flex-col items-center px-5">
          {/* Avatar */}
          <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#6E34A8] bg-zinc-900 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Nama & Role */}
          <h1 className="mt-4 text-center text-[14px] tracking-wider text-[#F0F6FC] font-sans">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-center font-mono text-[14px] text-[#AB9DB8]">
            {PROFILE.role}
          </p>

          {/* Ikon Sosial */}
          <div className="mt-5 flex items-center gap-3">
            {PROFILE.socials.map((item) => {
              const Icon = socialIconMap[item.icon];
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6E34A8] text-white transition hover:-translate-y-0.5 hover:bg-[#7E3FC2]"
                >
                  {Icon ? <Icon className="h-5 w-5" /> : null}
                </a>
              );
            })}
          </div>

          {/* Statistik Count-Up */}
          <div className="mt-6 grid w-full grid-cols-3 gap-2.5 text-[#AB9DB8]">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Tombol Utama (tanpa ikon kiri) */}
          <div className="mt-6 flex w-full flex-col gap-3">
            {PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-[#6E34A8] px-4 text-sm font-semibold text-[#F0F6FC] shadow-lg shadow-purple-900/30 transition hover:bg-[#7E3FC2] active:scale-[0.99]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          {/* Galeri Taking Pictures */}
          <section className="mt-9 w-full">
            <h2 className="mb-3 text-center font-mono text-[20px] font-medium text-zinc-300">
              Taking Pictures
            </h2>
            <div className="grid grid-cols-3 gap-0">
              {PROFILE.photos.map((photo) => (
                <div
                  key={photo.src}
                  className="aspect-square overflow-hidden border border-white/10 bg-white/4"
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