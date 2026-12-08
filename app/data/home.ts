// Not named profile.ts on purpose: the Docker build runs in /app, where "@/data/profile" (/app/data/profile) is
// first tried as a root-relative path and would land on /app/app/data/profile instead of the root data file.
export const profile = {
  name: "MACHAKA Mohammad",
  title: "SYSTEMS ENGINEER",
  headline: "Architecting resilience",
  cvUrl: "/cv.pdf",
  introLines: [
    "Systems-minded software and cloud engineer specializing in highly-regulated data pipelines and resilient cloud architectures. I translate complex operational requirements into fluid, automated realities.",
    "Driven by the philosophy that elegant systems outlast complex ones."
  ],
}

export const credentials = [
  {
    name: 'Airbus',
    subtitle: 'Systems & Data Engineering',
    logo: '/images/real-logo-airbus.png',
    glow: 'rgba(59,130,246,0.4)',
    ring: 'ring-blue-500/40 hover:ring-blue-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]',
    float: 1.2,
  },
  {
    name: 'Green Praxis',
    subtitle: 'Cloud & Geo Pipelines',
    logo: '/images/real-logo-greenpraxis.png',
    glow: 'rgba(52,211,153,0.4)',
    ring: 'ring-emerald-500/40 hover:ring-emerald-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(52,211,153,0.35)]',
    float: 0.5,
  },
  {
    name: 'Murex',
    subtitle: 'HFT Log Analysis & Delivery',
    logo: '/images/real-logo-murex.png',
    // Dark logo on a transparent background: shown on a light plate so it reads on the dark card.
    plate: true,
    // A wide wordmark: a wider plate keeps the name readable.
    logoBox: 'w-24',
    glow: 'rgba(34,211,238,0.4)',
    ring: 'ring-cyan-500/40 hover:ring-cyan-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]',
    float: 1.8,
  },
  {
    name: 'AWS SAA-C03',
    subtitle: 'Solutions Architect Certified',
    logo: '/images/real-logo-aws.png',
    glow: 'rgba(251,191,36,0.4)',
    ring: 'ring-amber-500/40 hover:ring-amber-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(251,191,36,0.35)]',
    float: 2.5,
  },
  {
    name: 'INCOSE ASEP',
    subtitle: 'Systems Engineering Professional',
    logo: '/images/real-logo-incose.png',
    glow: 'rgba(168,85,247,0.4)',
    ring: 'ring-purple-500/40 hover:ring-purple-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]',
    float: 0.3,
  },
  {
    name: 'ISAE-SUPAERO',
    subtitle: 'MS Systems Engineering',
    logo: '/images/real-logo-isae.png',
    // Dark logo on a transparent background: shown on a light plate so it reads on the dark card.
    plate: true,
    glow: 'rgba(139,92,246,0.4)',
    ring: 'ring-violet-500/40 hover:ring-violet-400/70',
    shadow: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]',
    float: 1.5,
  },
]
