
export const OWNER_NAME = "曹逸玮"; 
export const CAT_NAME = "Rapper";

// Pokemon Theme Palette - Avant-Garde Pixel Style
export const POKEMON_THEMES = {
  dragonite: { 
    id: 149,
    sprite: "../public/poke-149.png",
    // Dragonite: Orange body, Teal wings
    bg: 'bg-[#F8D030]', 
    border: 'border-[#3c9c8a]',
    text: 'text-[#2d2d2d]', 
    shadow: 'shadow-[#F08030]',
    iconColor: 'text-[#F08030]'
  },
  gengar: { 
    id: 94,
    sprite: "../public/poke-94.png",
    // Gengar: Deep Purple, Red eyes
    bg: 'bg-[#705898]', 
    border: 'border-[#483863]',
    text: 'text-white', 
    shadow: 'shadow-[#2d2d2d]',
    iconColor: 'text-[#ff5555]'
  },
  charizard: { 
    id: 6,
    sprite: "../public/poke-6.png",
    // Charizard: Orange/Red, Blue styling
    bg: 'bg-[#F08030]', 
    border: 'border-[#A8B820]',
    text: 'text-white', 
    shadow: 'shadow-[#C03028]',
    iconColor: 'text-[#fff]'
  },
};

export const MOCK_POSTS = [
  {
    id: 1,
    title: "Accordion Practice: Late Night",
    date: "2023-10-24",
    content: "Practiced the new sonata today. The bellows are feeling stiff, but the sound is getting richer. Rapper sat on the case the whole time judging me.",
    tags: ["Music", "Accordion", "Life"],
    likes: 42
  },
  {
    id: 2,
    title: "Cruising on the Cub",
    date: "2023-10-20",
    content: "Took the Yellow Cub 110 out for a spin near the river. The wind feels different when you're on a classic bike. Sunshine was perfect.",
    tags: ["Moto", "Honda Cub", "Travel"],
    likes: 128
  },
  {
    id: 3,
    title: "Rapper's New Mixtape?",
    date: "2023-10-15",
    content: "My cat has been meowing rhythmically at 3AM. I think he's dropping a beat. Should I record him?",
    tags: ["Cat", "Rapper", "Funny"],
    likes: 88
  }
];