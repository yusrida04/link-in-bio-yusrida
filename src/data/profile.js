const cldIcon = (url) =>
  url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_128/");

export const PROFILE = {
  name: "YUSRIDA JELIANTI SIHITE",
  role: "Computer Science Student | Software Engineer",
  avatarUrl: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797650918/yusrida.png", // Foto khusus di dalam lingkaran
  bannerUrl: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797650918/yusrida.png", // Foto berbeda untuk background atas
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/yusrida_sihite/",
      icon: "instagram",
      iconUrl: cldIcon(
        "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797645674/Social_Icons.png"
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/yusrida-jelianti-sihite/",
      icon: "linkedin",
      iconUrl: cldIcon(
        "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797645674/Social_Icons_1.png"
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/yusrida04",
      icon: "github",
      iconUrl: cldIcon(
        "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797645674/Social_Icons_2.png"
      ),
    },
    {
      name: "Discord",
      href: "https://discordapp.com/users/1275756262231117826",
      icon: "discord",
      iconUrl: cldIcon(
        "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797645674/Social_Icons_3.png"
      ),
    },
  ],
  stats: [
    { label: "Commits", value: 684, suffix: "" },
    { label: "Streak", value: 42, suffix: " Days" },
    { label: "Repositories", value: 24, suffix: "+" },
  ],
  links: [
    { label: "My Website", href: "https://domainmu.com" },
    { label: "My CV ATS", href: "/cv-yusrida.pdf" },
    { label: "Email Me", href: "mailto:email@domain.com" },
  ],
  photos: [
    { src: "", alt: "DevFest Medan 2026" },
    { src: "/exp-2.webp", alt: "Youth Ranger Indonesia" },
    { src: "/exp-3.webp", alt: "Matematika Fair 2026" },
    { src: "/exp-4.webp", alt: "Dokumentasi kegiatan 4" },
    { src: "/exp-5.webp", alt: "Dokumentasi kegiatan 5" },
    { src: "/exp-6.webp", alt: "Dokumentasi kegiatan 6" },
    { src: "/exp-7.webp", alt: "Dokumentasi kegiatan 7" },
    { src: "/exp-8.webp", alt: "Dokumentasi kegiatan 8" },
    { src: "/exp-9.webp", alt: "Dokumentasi kegiatan 9" },
  ],
};