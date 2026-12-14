let categoryNames = {
  fertilizer: "Fertilizer",
  protection: "Protective products and septic tanks",
  planting: "Planting material",
  tools: "Tools and equipment",
  pots: "Pots and planters",
};

let products = [
  {
    id: 1,
    name: "Secateurs",
    price: 199,
    oldPrice: 240,
    discount: 17,
    category: "tools",
    image: "./images/sale-1.png",
    description:
      "These secateurs are made for everyday work in the garden. The blades are made of hardened steel and stay sharp for a long time. The handles are soft and comfortable, so your hand does not get tired. They cut branches up to 2.5 cm thick without any effort. A strong spring opens the blades after every cut. Clean and dry the blades after use and they will serve you for many years.",
  },
  {
    id: 2,
    name: "Collection for berries (picking)",
    price: 26,
    oldPrice: 35,
    discount: 26,
    category: "tools",
    image: "./images/sale-2.png",
    description:
      "A handy berry picker that saves a lot of time in the season. The metal teeth take berries from the branch and do not damage the bush. It is light and easy to hold in one hand.",
  },
  {
    id: 3,
    name: "Gloves (black)",
    price: 9,
    oldPrice: 14,
    discount: 36,
    category: "tools",
    image: "./images/sale-3.png", 
    description:
      "Black working gloves with a rubber coating on the palms. They protect your hands from thorns, dirt and water and do not slip when you hold tools.",
  },
  {
    id: 4,
    name: "Sickle-shaped hacksaw",
    price: 155,
    oldPrice: 0,
    discount: 0,
    category: "tools",
    image: "./images/sale-4.png",
    description:
      "A curved hacksaw for cutting thick branches and trees. The sharp teeth cut fast and the orange handle does not slip in your hand.",
  },
  {
    id: 5,
    name: "Bayonet shovel",
    price: 180,
    oldPrice: 0,
    discount: 0,
    category: "tools",
    image: "./images/image-5.png", 
    description:
      "A strong shovel with a steel blade and a wooden handle. Good for digging holes, planting trees and working with hard soil.",
  },
  {
    id: 6,
    name: "Garden pitchfork",
    price: 179,
    oldPrice: 0,
    discount: 0,
    category: "tools",
    image: "./images/image-5.png",
    description:
      "A pitchfork for loosening the soil and moving hay, compost and leaves. The teeth are made of strong steel and do not bend.",
  },
  {
    id: 7,
    name: "Barbell",
    price: 12,
    oldPrice: 0,
    discount: 0,
    category: "tools",
    image: "./images/image-5.png",
    description:
      "Natural garden twine for tying plants, flowers and branches. It is strong and does not hurt the stems.",
  },
  {
    id: 8,
    name: "Souvenir thermometer",
    price: 98,
    oldPrice: 120,
    discount: 18,
    category: "tools",
    image: "./images/image-5.png", 
    description:
      "A wooden thermometer for the garden or the house. It looks nice on a wall or a fence and shows the temperature clearly.",
  },
  {
    id: 9,
    name: "Decorative forged bridge",
    price: 500,
    oldPrice: 1000,
    discount: 50,
    category: "pots",
    image: "./images/sale-1.png",
    description:
      "A forged bridge with wooden boards for your garden pond or a dry stream. It is made of metal with a special coating against rust and looks good in any season.",
  },
  {
    id: 10,
    name: "Flower basket",
    price: 100,
    oldPrice: 150,
    discount: 34,
    category: "pots",
    image: "./images/sale-2.png",
    description:
      "A big wicker basket for flowers. You can put it on the terrace or in the garden and fill it with your favorite plants.",
  },
  {
    id: 11,
    name: "Aquarium lock",
    price: 150,
    oldPrice: 200,
    discount: 25,
    category: "protection",
    image: "./images/sale-3.png",
    description:
      "A decorative castle for the aquarium. It is made of safe ceramic and gives fish a place to hide and play.",
  },
];