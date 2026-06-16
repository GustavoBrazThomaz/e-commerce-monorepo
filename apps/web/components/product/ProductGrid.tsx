import { Product } from "../../lib/domain/products"
import { ProductCard } from "./ProductCard"
import { ProductCardSkeleton } from "./ProductCardSkeleton"

interface ProductGridProps {
  products?: Product[]
  isLoading: boolean
}

export function ProductGrid({ products = [], isLoading }: Readonly<ProductGridProps>) {
  if (isLoading) {
    return <ProductCardSkeleton />
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted text-center">
        <h3 className="mb-2 font-serif text-2xl text-foreground">
          Nenhum produto encontrado
        </h3>
        <p className="text-muted-foreground">
          Tente ajustar seus filtros para encontrar o que procura.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
