import { products } from "@/app/service/products/mocks"
import { Product } from "@/lib/domain/products"

export const fetchProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return products
}
