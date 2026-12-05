import {
  Aperture,
  Clapperboard,
  Compass,
  Film,
  Image,
  Megaphone,
  MonitorPlay,
  PanelsTopLeft,
  Sparkles,
  Video,
} from "lucide-react";

const baseUrl = import.meta.env.BASE_URL;

export const services = [
  {
    number: "01",
    title: "Video editing",
    icon: Film,
    description:
      "Polished edits for Instagram Reels, YouTube, business promotions, and social content.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "AI content creation",
    icon: Sparkles,
    description:
      "Fresh AI-generated imagery, animated stories, and visual concepts for your brand.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Promotional videos",
    icon: Megaphone,
    description:
      "Scroll-stopping videos that introduce your products, offers, and business to new audiences.",
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Business videos",
    icon: MonitorPlay,
    description:
      "Clear, professional video content to tell your business story and build brand awareness.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "05",
    title: "Graphic design",
    icon: PanelsTopLeft,
    description:
      "Thoughtful visual design for social media, small businesses, and personal brands.",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "06",
    title: "Logo design",
    icon: Aperture,
    description:
      "Distinctive, considered logos that give your brand a memorable visual starting point.",
    image: `${baseUrl}images/logo-design-preview.svg`,
  },
  {
    number: "07",
    title: "Poster design",
    icon: Image,
    description:
      "Promotional, advertising, and event posters designed to make the message stand out.",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "08",
    title: "Thumbnail design",
    icon: Clapperboard,
    description:
      "Expressive YouTube thumbnails and video covers with a clear point of view.",
    image:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "09",
    title: "Social media support",
    icon: Compass,
    description:
      "Content planning, captions, and on-brand creative support for your social channels.",
    image:
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "10",
    title: "Digital skills training",
    icon: Video,
    description:
      "Beginner-friendly guidance in digital creativity, AI tools, video editing, and design.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
  },
];
