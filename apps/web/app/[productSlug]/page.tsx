"use client"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { ArrowLeft, Minus, Plus, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { use, useMemo, useState } from "react"
import { AddToCartSchema } from "../../lib/validations/schemas"
import { useCart } from "../../providers/CartContext"
import { products } from "../service/products/mocks"

export default function ProductDetailPage({
  params,
}: Readonly<{
  params: Promise<{ productSlug: string }>
}>) {
  const { productSlug } = use(params)
  const { addItem } = useCart()

  const product = products.find((p) => p.slug === productSlug)

  if (!product) {
    notFound()
  }

  const availableColors = useMemo(() => {
    const map = new Map()
    product.variants.forEach((v) => {
      if (!map.has(v.attributes.color.id))
        map.set(v.attributes.color.id, v.attributes.color)
    })
    return Array.from(map.values())
  }, [product])

  const availableSizes = useMemo(() => {
    const set = new Set<string>()
    product.variants.forEach((v) => set.add(v.attributes.size))
    return Array.from(set)
  }, [product])

  const [selectedColorId, setSelectedColorId] = useState<string>(
    availableColors[0]?.id || ""
  )
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [quantity, setQuantity] = useState<number>(1)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const displayImage =
    product.images.find((img) => img.colorId === selectedColorId) ||
    product.images[0]

  const activeVariant = useMemo(() => {
    return product.variants.find(
      (v) =>
        v.attributes.color.id === selectedColorId &&
        v.attributes.size === selectedSize
    )
  }, [product, selectedColorId, selectedSize])

  const currentPrice = activeVariant ? activeVariant.price : product.basePrice
  const oldPrice = activeVariant?.compareAtPrice
  const stock = activeVariant
    ? activeVariant.stock
    : product.variants.reduce((acc, v) => acc + v.stock, 0)

  const handleAddToCart = () => {
    const sku = activeVariant?.sku || ""

    const formData = {
      sku,
      colorId: selectedColorId,
      size: selectedSize as any,
      quantity,
    }

    const validation = AddToCartSchema.safeParse(formData)

    if (!validation.success) {
      const formattedErrors: Record<string, string> = {}
      validation.error.issues.forEach((issue) => {
        const issuePath = issue.path[0]
        if (typeof issuePath === "string") {
          formattedErrors[issuePath] = issue.message
        }
      })
      setErrors(formattedErrors)
      return
    }

    setErrors({})

    addItem({
      id: `${validation.data.sku}-${validation.data.colorId}-${validation.data.size}`,
      product,
      sku: validation.data.sku,
      size: validation.data.size,
      colorId: validation.data.colorId,
      quantity: validation.data.quantity,
      price: currentPrice,
      colorName:
        availableColors.find((c) => c.id === validation.data.colorId)?.name ||
        "",
    })
  }

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-black"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar
      </Link>

      <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        {/* Left: Image */}
        <div className="w-full lg:w-1/2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted lg:aspect-[4/5]">
            {displayImage ? (
              <Image
                src={displayImage.url}
                alt={displayImage.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                Sem imagem
              </div>
            )}

            {/* Out of stock badge on image */}
            {stock === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[2px]">
                <Badge
                  variant="destructive"
                  className="bg-primary px-6 py-2 text-lg"
                >
                  Esgotado
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Right: Details & Form */}
        <div className="flex w-full flex-col pt-4 lg:w-1/2 lg:pt-10">
          <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex text-foreground">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span>{product.reviewCount} avaliações</span>
          </div>

          <h1 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
            {product.name}
          </h1>

          <div className="mb-6 flex items-end gap-3">
            <span className="text-3xl font-bold text-foreground">
              R$ {currentPrice.toFixed(2)}
            </span>
            {oldPrice && (
              <span className="mb-1 text-lg text-muted-foreground line-through">
                R$ {oldPrice.toFixed(2)}
              </span>
            )}
          </div>

          {product.isFeatured && (
            <Badge
              variant="secondary"
              className="mb-6 w-max bg-muted text-foreground"
            >
              Nova Coleção
            </Badge>
          )}

          <p className="mb-10 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="flex-1 space-y-8">
            {/* Colors */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-foreground">
                  Cores Disponíveis
                </h3>
                {errors.colorId && (
                  <span className="text-xs text-red-500">{errors.colorId}</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {availableColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => {
                      setSelectedColorId(color.id)
                      setErrors({ ...errors, colorId: "", sku: "" })
                    }}
                    className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all ${selectedColorId === color.id ? "border-primary ring-1 ring-black" : "border-border hover:border-gray-300"} `}
                  >
                    <span
                      className={`h-4 w-4 rounded-full ${color.id === "color-white" ? "border border-border" : ""}`}
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="font-medium text-muted-foreground">
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-foreground">Tamanho</h3>
                {errors.size && (
                  <span className="text-xs text-red-500">{errors.size}</span>
                )}
                {errors.sku && !errors.size && (
                  <span className="text-xs text-red-500">{errors.sku}</span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {availableSizes.map((size) => {
                  const isAvailable = product.variants.some(
                    (v) =>
                      v.attributes.size === size &&
                      v.attributes.color.id === selectedColorId &&
                      v.stock > 0
                  )

                  return (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size)
                        setErrors({ ...errors, size: "", sku: "" })
                      }}
                      disabled={!isAvailable && selectedColorId !== ""}
                      className={`flex h-12 items-center justify-center rounded-md border text-sm font-medium transition-all ${selectedSize === size ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-gray-300"} ${!isAvailable && selectedColorId !== "" ? "cursor-not-allowed bg-muted opacity-40" : ""} `}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {stock > 0
                  ? `${stock} peças disponíveis`
                  : "Selecione uma combinação para ver o estoque"}
              </p>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-foreground">
                Quantidade
              </h3>
              <div className="flex w-32 items-center rounded-md border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex flex-1 items-center justify-center p-3 text-muted-foreground transition-colors hover:bg-gray-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                  disabled={quantity >= stock}
                  className="flex flex-1 items-center justify-center p-3 text-muted-foreground transition-colors hover:bg-gray-50 disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              {errors.quantity && (
                <span className="mt-1 block text-xs text-red-500">
                  {errors.quantity}
                </span>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-4 border-t border-border pt-8">
            <Button
              onClick={handleAddToCart}
              disabled={stock === 0}
              className="h-14 flex-1 rounded-md bg-primary text-base font-medium text-primary-foreground hover:bg-black/90"
            >
              Adicionar ao Carrinho
            </Button>
            <Button
              variant="outline"
              className="h-14 w-14 shrink-0 rounded-md border-border"
            >
              {/* Like placeholder */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
