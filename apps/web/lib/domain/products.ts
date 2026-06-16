import { SIZE } from "@workspace/enum"
export interface ProductImage {
  id: string
  url: string
  alt: string
  isMain: boolean
  colorId?: string
}

export interface ColorAttribute {
  id: string
  name: string
  hex: string
}

export interface ProductVariant {
  sku: string
  price: number
  compareAtPrice?: number
  stock: number
  attributes: {
    size: SIZE
    color: ColorAttribute
  }
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  basePrice: number
  rating: number
  reviewCount: number
  images: ProductImage[]
  variants: ProductVariant[]
  categories: string[]
  tags: string[]
  createdAt: string
  isFeatured: boolean
}
