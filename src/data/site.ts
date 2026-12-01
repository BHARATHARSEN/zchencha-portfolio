// All content is illustrative until zchencha supplies approved launch content.
export const isSample = true;

export type SocialLink = {
  id: string;
  label: string;
  handle?: string;
  href: string;
  placeholder: boolean;
};

export const socials: SocialLink[] = [
  {
    id: "instagram-godsecain",
    label: "Instagram",
    handle: "@godsecain",
    href: "https://instagram.com/godsecain",
    placeholder: false,
  },
  {
    id: "instagram-xpossessedx",
    label: "Instagram",
    handle: "@xpossessedx",
    href: "https://instagram.com/xpossessedx",
    placeholder: false,
  },
  {
    id: "youtube-whatsyourplanbro",
    label: "YouTube",
    handle: "@Whatsyourplanbro",
    href: "https://youtube.com/@Whatsyourplanbro",
    placeholder: false,
  },
  // TODO(zchencha): replace the sample LinkedIn profile.
  {
    id: "linkedin",
    label: "LinkedIn (preview link)",
    handle: "sample-zchencha",
    href: "https://www.linkedin.com/in/sample-zchencha",
    placeholder: true,
  },
  // TODO(zchencha): replace the sample Substack profile.
  {
    id: "substack",
    label: "Substack (preview link)",
    href: "https://example.substack.com",
    placeholder: true,
  },
  // TODO(zchencha): replace the sample X profile.
  {
    id: "x",
    label: "X (preview link)",
    handle: "@sample_zchencha",
    href: "https://x.com/sample_zchencha",
    placeholder: true,
  },
];

export const navLinks = [
  ["About", "#about"],
  ["Reels", "#videos"],
  ["Work", "#projects"],
  ["Gallery", "#gallery"],
  ["Socials", "#socials"],
  ["Contact", "#contact"],
] as const;

export const site = {
  name: "zchencha",
  domain: "zchencha.com",
  bio: "A creator portfolio built around the small details that make a day memorable: a room changing with the light, a new idea taking shape, and the moments in between. This sample introduction shows how a personal story and creative focus can live here.",
  description:
    "Instagram Reels, YouTube vlogs, creative projects, and everyday moments from zchencha.",
  tagline: "Moments in motion",
  heroLine: "in motion",
  heroKicker: ["Vlogs", "Stories"],
  sections: {
    about: { lead: "Everyday life,", title: "a little closer." },
    videos: {
      lead: "Stories to",
      title: "come back to.",
      description:
        "Small windows into the days, ideas, and details worth sharing.",
    },
    projects: {
      lead: "Ideas made",
      title: "into something.",
      description: "Sample projects, experiments, and work in progress.",
    },
    gallery: {
      lead: "Collected",
      title: "along the way.",
      description: "Portraits, workday light, and a study in color.",
    },
    contact: {
      lead: "Let’s make",
      title: "a good story.",
      description:
        "For sample collaborations, conversations, or a simple hello.",
      notice: "Sample contact details",
    },
  },
  timeZone: "America/New_York",
  timeLabel: "New York",
  sampleNotice: "Sample portfolio",
  bioTodo:
    "TODO(zchencha): replace this sample bio with a short introduction in your own words.",
  email: "hello@example.com", // TODO(zchencha): replace with your contact email.
  stats: [
    { value: 120, suffix: "+", label: "sample reels" },
    { value: 48, suffix: "", label: "sample vlogs" },
    { value: 1.2, suffix: "M", label: "sample views" },
  ],
  credits: "Direction & editing · Sample credits",
  images: {
    hero: "/images/confident-studio-portrait.jpg",
    about: "/images/thoughtful-workday-window.jpg",
    gallery: [
      {
        src: "/images/wavy-haired-studio-portrait.jpg",
        alt: "Studio portrait of zchencha with wavy hair",
        shape: "portrait",
      },
      {
        src: "/images/neon-biomedical-waveforms.jpg",
        alt: "Neon biomedical waveforms glowing against a dark background",
        shape: "wide",
      },
      {
        src: "/images/confident-studio-portrait.jpg",
        alt: "Studio portrait of zchencha in a navy blazer",
        shape: "portrait",
      },
      {
        src: "/images/thoughtful-workday-window.jpg",
        alt: "A thoughtful workday by the window",
        shape: "wide",
      },
    ],
  },
};

export const projects = [
  {
    slug: "sample-project-one",
    study:
      "The opening crop hides the edge of the studio. Each successive frame reveals more of the setup until the final portrait shows how the scene was made.",
    name: "The Open Frame",
    description:
      "A sample short-form series about the process behind a picture.",
    image: "/images/confident-studio-portrait.jpg",
  },
  {
    slug: "sample-project-two",
    study:
      "One light and a fixed camera set the limits of this studio exercise. The sequence alternates close portraits with the pauses between takes.",
    name: "After Hours",
    description:
      "A sample portrait study shaped by studio light and late ideas.",
    image: "/images/wavy-haired-studio-portrait.jpg",
  },
  {
    slug: "sample-project-three",
    study:
      "The sample edit follows a window through three changes of light. Each cut returns to the same desk, giving small movements room to register.",
    name: "Field Notes",
    description:
      "A sample visual diary about noticing the details in an ordinary day.",
    image: "/images/thoughtful-workday-window.jpg",
  },
  {
    slug: "sample-project-four",
    study:
      "The edit treats each waveform as a score. Long holds establish the rhythm before shorter cuts pick out the brightest peaks.",
    name: "Signal Study",
    description: "A sample experiment in color, rhythm, and moving image.",
    image: "/images/neon-biomedical-waveforms.jpg",
  },
].map((project) => ({ ...project, href: `/work/${project.slug}` }));

export const videos = [
  {
    id: "sample-video-1",
    title: "A Day in the Studio",
    date: "2026-01-09",
    description:
      "A short sample film about the small rituals around a creative day.",
    image: "/images/confident-studio-portrait.jpg",
    format: "Vlog",
    duration: "08:24",
  },
  {
    id: "sample-video-2",
    title: "Making Something New",
    date: "2026-01-16",
    description:
      "A sample reel following an idea from first note to finished frame.",
    image: "/images/neon-biomedical-waveforms.jpg",
    format: "Reel",
    duration: "00:42",
  },
  {
    id: "sample-video-3",
    title: "Notes from the Week",
    date: "2026-01-23",
    description:
      "A weekly collection of scenes, thoughts, and things worth keeping.",
    image: "/images/thoughtful-workday-window.jpg",
    format: "Vlog",
    duration: "12:06",
  },
  {
    id: "sample-video-4",
    title: "Light in the Room",
    date: "2026-01-30",
    description:
      "A sample portrait reel built around one changing beam of light.",
    image: "/images/wavy-haired-studio-portrait.jpg",
    format: "Reel",
    duration: "00:31",
  },
  {
    id: "sample-video-5",
    title: "A Frame to Remember",
    date: "2026-02-06",
    description:
      "A short sample story about finding an image in an everyday moment.",
    image: "/images/confident-studio-portrait.jpg",
    format: "Vlog",
    duration: "06:18",
  },
];

export function imageAlt(src: string) {
  const image = site.images.gallery.find((entry) => entry.src === src);
  return image?.alt ?? "Sample portfolio still";
}
