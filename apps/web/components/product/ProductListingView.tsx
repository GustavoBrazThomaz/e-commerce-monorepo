"use client"

import { useSearchParams } from "next/navigation"
import { FilterFormValues } from "../../lib/validations/schemas"
import { useProducts } from "../../hooks/useProducts"
import { SidebarFilter } from "./SidebarFilter"
import { ProductGrid } from "./ProductGrid"

interface ProductListingViewProps {
  title: string
  description?: string
  hideSidebar?: boolean
}

export function ProductListingView({
  title,
  description,
  hideSidebar = false,
}: Readonly<ProductListingViewProps>) {
  const searchParams = useSearchParams()

  const parseArray = (key: string) => {
    const val = searchParams.get(key)
    return val ? val.split(",") : undefined
  }

  const filters: FilterFormValues = {
    categories: parseArray("categories"),
    colors: parseArray("colors"),
    sizes: parseArray("sizes") as any,
    minPrice: searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : undefined,
  }

  const { data: products, isLoading } = useProducts(filters)

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-border pb-8">
        <h1 className="font-serif text-4xl font-bold text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="flex flex-col gap-10 md:flex-row">
        {!hideSidebar && <SidebarFilter />}
        <div className={`min-w-0 ${hideSidebar ? "w-full" : "flex-1"}`}>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Mostrando {products?.length || 0} produtos
            </p>
          </div>
          <ProductGrid products={products} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
