import { Product } from "@/lib/domain/products"

export const products: Product[] = [
  {
    id: "prod-1",
    name: "Blazer Clássico Premium",
    slug: "blazer-classico-premium",
    description:
      "Blazer em alfaiataria fina, perfeito para todas as ocasiões e combinações.",
    basePrice: 589.9,
    rating: 4.8,
    reviewCount: 127,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    categories: ["Blazers", "Feminina"],
    tags: ["Nova Coleção"],
    images: [
      {
        id: "img-1-1",
        url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000",
        alt: "Blazer Preto",
        isMain: true,
        colorId: "color-black",
      },
      {
        id: "img-1-2",
        url: "https://cdn.discordapp.com/attachments/889742427215257660/1514052023450992782/9cfa1a94-94f0-4782-b0d0-f63f7179f80d.png?ex=6a29f654&is=6a28a4d4&hm=1f77980d46b7d5630b00a9cd5ec14c4aae3329e08e48f93389fcf0aa686b0615&",
        alt: "Blazer Cinza",
        isMain: false,
        colorId: "color-gray",
      },
    ],
    variants: [
      {
        sku: "BLZ-PRT-M",
        price: 589.9,
        stock: 5,
        attributes: {
          size: "M",
          color: { id: "color-black", name: "Preto", hex: "#000000" },
        },
      },
      {
        sku: "BLZ-CIN-M",
        price: 589.9,
        stock: 2,
        attributes: {
          size: "M",
          color: { id: "color-gray", name: "Cinza", hex: "#808080" },
        },
      },
    ],
  },
  {
    id: "prod-2",
    name: "Suéter de Cashmere",
    slug: "sueter-de-cashmere",
    description:
      "Suéter 100% cashmere puro. Macio, quente e leve. O luxo em cada toque.",
    basePrice: 649.9,
    rating: 4.9,
    reviewCount: 43,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    categories: ["Suéteres", "Feminina"],
    tags: ["Inverno"],
    images: [
      {
        id: "img-2-1",
        url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000",
        alt: "Suéter Creme",
        isMain: true,
        colorId: "color-cream",
      },
    ],
    variants: [
      {
        sku: "SUE-CRE-P",
        price: 499.9,
        compareAtPrice: 649.9,
        stock: 10,
        attributes: {
          size: "P",
          color: { id: "color-cream", name: "Creme", hex: "#FFFDD0" },
        },
      },
    ],
  },
  {
    id: "prod-3",
    name: "Camisa Branca Impecável",
    slug: "camisa-branca-impecavel",
    description:
      "Camisa branca clássica com caimento moderno e tecido respirável.",
    basePrice: 249.9,
    rating: 4.5,
    reviewCount: 234,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    categories: ["Camisas", "Feminina"],
    tags: ["Essenciais"],
    images: [
      {
        id: "img-3-1",
        url: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000",
        alt: "Camisa Branca",
        isMain: true,
        colorId: "color-white",
      },
    ],
    variants: [
      {
        sku: "CAM-BRA-P",
        price: 249.9,
        stock: 0,
        attributes: {
          size: "P",
          color: { id: "color-white", name: "Branco", hex: "#FFFFFF" },
        },
      },
    ],
  },
]
