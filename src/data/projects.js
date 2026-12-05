const preview = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

const categories = [
  "AI Story Creation",
  "3D Cartoon Stories",
  "Promotional Video Projects",
  "Business Promotional Videos",
  "Social Media Advertisement Designs",
  "Business Growth Posters",
  "Logo Designs",
  "Product Promotional Videos",
  "Instagram Reels Editing",
  "Creative Graphic Designs",
  "YouTube Thumbnail Designs",
  "AI-Generated Creative Videos",
];

const ideas = [
  ["A little story, reimagined", "A concept frame for an imaginative AI-led story.", "photo-1534447677768-be436bb09401"],
  ["A playful character world", "A visual direction for a charming 3D story concept.", "photo-1550745165-9bc0b252726f"],
  ["Made to make you pause", "A promotional video concept for a product launch.", "photo-1531058020387-3be344556be6"],
  ["The brand, in motion", "A business film concept focused on people and process.", "photo-1521737711867-e3b97375f902"],
  ["A brighter feed", "A social campaign direction built around a confident palette.", "photo-1611926653458-09294b3142bf"],
  ["A poster with a point of view", "A contemporary visual study for a business announcement.", "photo-1506157786151-b8491531f063"],
  ["A mark with meaning", "A logo exploration for a modern, thoughtful brand.", "/images/logo-design-preview.svg"],
  ["Product, in the spotlight", "A product video moodboard exploring light and texture.", "photo-1542291026-7eec264c27ff"],
  ["Little moments, edited", "A short-form video concept shaped for a vertical screen.", "photo-1492619375914-88005aa9e8fb"],
  ["Colour meets composition", "An editorial graphic study for digital-first storytelling.", "photo-1541701494587-cb58502866ab"],
  ["A cover worth a closer look", "A thumbnail direction with a clear focal point.", "photo-1611162616475-46b635cb6868"],
  ["Tomorrow, in motion", "An AI-video concept exploring an atmospheric visual world.", "photo-1519608487953-e999c86e7455"],
];

export const projectCategories = ["All projects", ...categories];

export const projects = ideas.map(([title, description, image], index) => ({
  id: `concept-${index + 1}`,
  title,
  description,
  category: categories[index],
  image: image.startsWith("/")
    ? `${import.meta.env.BASE_URL}${image.slice(1)}`
    : preview(image),
  type: index === 2 || index === 3 || index === 7 || index === 8 || index === 11 ? "video" : "image",
  previewUrl: "",
  isPlaceholder: true,
}));
