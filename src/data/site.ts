// All content is illustrative until zchencha supplies approved launch content.
export const isSample = true;

export const socials = [
  {
    label: "Instagram · godsecain",
    icon: "instagram",
    href: "https://instagram.com/godsecain",
    placeholder: false,
  },
  {
    label: "Instagram · xpossessedx",
    icon: "instagram",
    href: "https://instagram.com/xpossessedx",
    placeholder: false,
  },
  {
    label: "YouTube",
    icon: "youtube",
    href: "https://youtube.com/@Whatsyourplanbro",
    placeholder: false,
  },
  // TODO(zchencha): replace the following three sample profiles.
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/your-profile",
    placeholder: true,
  },
  {
    label: "Substack",
    icon: "substack",
    href: "https://yourname.substack.com",
    placeholder: true,
  },
  {
    label: "X / Twitter",
    icon: "x",
    href: "https://x.com/yourhandle",
    placeholder: true,
  },
] as const;

export const site = {
  name: "zchencha",
  domain: "zchencha.com",
  bio: "A creator portfolio built around the small details that make a day memorable: a room changing with the light, a new idea taking shape, and the moments in between. This sample introduction shows how a personal story and creative focus can live here.",
  bioTodo:
    "TODO(zchencha): replace this sample bio with a short introduction in your own words.",
  instagram: socials[0].href,
  youtube: socials[2].href,
  youtubeChannel: socials[2].href,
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
        alt: "Studio portrait with wavy hair",
        shape: "portrait",
      },
      {
        src: "/images/neon-biomedical-waveforms.jpg",
        alt: "Neon waveforms against a dark background",
        shape: "wide",
      },
      {
        src: "/images/confident-studio-portrait.jpg",
        alt: "Studio portrait in a navy blazer",
        shape: "portrait",
      },
      {
        src: "/images/thoughtful-workday-window.jpg",
        alt: "A quiet workday beside a window",
        shape: "wide",
      },
    ],
  },
};

export const projects = [
  {
    slug: "field-notes",
    study:
      "The sample edit follows a window through three changes of light. Each cut returns to the same desk, giving small movements room to register.",
    name: "Field Notes",
    description:
      "A sample visual diary about noticing the details in an ordinary day.",
    image: "/images/thoughtful-workday-window.jpg",
  },
  {
    slug: "after-hours",
    study:
      "One light and a fixed camera set the limits of this studio exercise. The sequence alternates close portraits with the pauses between takes.",
    name: "After Hours",
    description:
      "A sample portrait study shaped by studio light and late ideas.",
    image: "/images/wavy-haired-studio-portrait.jpg",
  },
  {
    slug: "signal-study",
    study:
      "The edit treats each waveform as a score. Long holds establish the rhythm before shorter cuts pick out the brightest peaks.",
    name: "Signal Study",
    description: "A sample experiment in color, rhythm, and moving image.",
    image: "/images/neon-biomedical-waveforms.jpg",
  },
  {
    slug: "the-open-frame",
    study:
      "The opening crop hides the edge of the studio. Each successive frame reveals more of the setup until the final portrait shows how the scene was made.",
    name: "The Open Frame",
    description:
      "A sample short-form series about the process behind a picture.",
    image: "/images/confident-studio-portrait.jpg",
  },
].map((project) => ({ ...project, href: `/work/${project.slug}` }));

export const videos = [
  {
    id: "sample-video-1",
    title: "A Day in the Studio",
    date: "Sample video",
    description:
      "A short sample film about the small rituals around a creative day.",
    image: "/images/confident-studio-portrait.jpg",
    format: "Vlog",
    duration: "08:24",
  },
  {
    id: "sample-video-2",
    title: "Making Something New",
    date: "Sample video",
    description:
      "A sample reel following an idea from first note to finished frame.",
    image: "/images/neon-biomedical-waveforms.jpg",
    format: "Reel",
    duration: "00:42",
  },
  {
    id: "sample-video-3",
    title: "Notes from the Week",
    date: "Sample video",
    description:
      "A weekly collection of scenes, thoughts, and things worth keeping.",
    image: "/images/thoughtful-workday-window.jpg",
    format: "Vlog",
    duration: "12:06",
  },
  {
    id: "sample-video-4",
    title: "Light in the Room",
    date: "Sample video",
    description:
      "A sample portrait reel built around one changing beam of light.",
    image: "/images/wavy-haired-studio-portrait.jpg",
    format: "Reel",
    duration: "00:31",
  },
  {
    id: "sample-video-5",
    title: "A Frame to Remember",
    date: "Sample video",
    description:
      "A short sample story about finding an image in an everyday moment.",
    image: "/images/confident-studio-portrait.jpg",
    format: "Vlog",
    duration: "06:18",
  },
];
