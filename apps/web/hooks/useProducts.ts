import { fetchProducts } from "@/app/service/products/fetchProducts"
import { useQuery } from "@tanstack/react-query"
import { FilterFormValues } from "../lib/validations/schemas"

export function useProducts(filters: FilterFormValues) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => fetchProducts(filters),
  })
}
