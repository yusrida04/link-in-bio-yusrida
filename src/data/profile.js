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
    { src: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797691778/IMG_4278_1.jpg", alt: "Himpunan Mahasiswa Jurusan Matematika" },
    { src: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797691707/AAGVtcZw2Jk_1794464290437.png", alt: "Publikasi dan Dekorasi Natal FMIPA 2026" },
    { src: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797692551/NOE_0379_2.jpg", alt: "Dokumentasi DevFest Medan 2026" },
    { src: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797691765/7677ef23-4b60-418a-a14b-8e22012b03e9.jpg", alt: "Youth Ranger Indonesia Distrik Sumatera 1" },
    { src: "https://res.cloudinary.com/d8gx3jr8/image/upload/v1797691750/WhatsApp_Image_2025-11-07_at_19.22.20_b30820d0.jpg", alt: "Publikasi dan Dekorasi Matematika Fair 2026" },
  ],
};