"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Product } from "../../lib/domain/products"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { useCart } from "../../providers/CartContext"
import Image from "next/image"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: Readonly<ProductCardProps>) {
  const { addItem } = useCart()

  const availableColors = useMemo(() => {
    const colorsMap = new Map()
    product.variants.forEach((variant) => {
      if (!colorsMap.has(variant.attributes.color.id)) {
        colorsMap.set(variant.attributes.color.id, variant.attributes.color)
      }
    })
    return Array.from(colorsMap.values())
  }, [product.variants])

  const mainImage =
    product.images.find((img) => img.isMain) || product.images[0]
  const [activeColorId, setActiveColorId] = useState<string | undefined>(
    mainImage?.colorId || availableColors[0]?.id
  )

  const displayImage = useMemo(() => {
    if (!activeColorId) return mainImage
    return (
      product.images.find((img) => img.colorId === activeColorId) || mainImage
    )
  }, [activeColorId, mainImage, product.images])

  const isOutOfStock = useMemo(() => {
    return (
      product.variants.reduce((total, variant) => total + variant.stock, 0) ===
      0
    )
  }, [product.variants])

  const discountInfo = useMemo(() => {
    const discountedVariant = product.variants.find(
      (v) => v.compareAtPrice && v.compareAtPrice > v.price
    )
    if (!discountedVariant?.compareAtPrice) return null

    const discountPercentage = Math.round(
      ((discountedVariant.compareAtPrice - discountedVariant.price) /
        discountedVariant.compareAtPrice) *
        100
    )
    return {
      percentage: discountPercentage,
      oldPrice: discountedVariant.compareAtPrice,
      currentPrice: discountedVariant.price,
    }
  }, [product.variants])

  const handleAddToCart = () => {
    const variant =
      product.variants.find((v) => v.stock > 0) || product.variants[0]
    if (variant) {
      addItem({
        id: `${variant.sku}-${variant.attributes.color.id}-${variant.attributes.size}`,
        product,
        sku: variant.sku,
        size: variant.attributes.size,
        colorId: activeColorId || variant.attributes.color.id,
        quantity: 1,
        price: variant.price,
        colorName:
          availableColors.find((c) => c.id === activeColorId)?.name ||
          variant.attributes.color.name,
      })
    }
  }

  return (
    <Card className="group overflow-hidden rounded-lg border-none shadow-none transition-all hover:shadow-md">
      <div className="relative -mt-4 aspect-[3/4] overflow-hidden bg-yellow-500">
        {displayImage ? (
          <Image
            src={displayImage.url}
            alt={displayImage.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            fill
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary">
            <span className="text-sm text-muted-foreground">Sem Imagem</span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isOutOfStock ? (
            <Badge variant="default">Esgotado</Badge>
          ) : (
            <>
              {product.isFeatured && <Badge variant="secondary">Novo</Badge>}
              {discountInfo && (
                <Badge
                  variant="destructive"
                  className="cursor-default bg-red-600 font-medium text-white"
                >
                  {discountInfo.percentage}% OFF
                </Badge>
              )}
            </>
          )}
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col p-4">
        {availableColors.length > 0 && (
          <div className="mb-3 flex items-center gap-2">
            {availableColors.map((color) => (
              <button
                key={color.id}
                onMouseEnter={() => setActiveColorId(color.id)}
                onClick={() => setActiveColorId(color.id)}
                className={`h-5 w-5 rounded-full border border-border shadow-sm transition-all ${
                  activeColorId === color.id
                    ? "scale-110 ring-1 ring-black ring-offset-2"
                    : "hover:scale-110"
                }`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Cor ${color.name}`}
                title={color.name}
              />
            ))}
          </div>
        )}

        <div className="flex-1 space-y-1.5">
          <Link href={`/${product.slug}`}>
            <h3 className="line-clamp-1 font-serif text-lg text-foreground underline-offset-4 transition-all hover:underline">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">
              R${" "}
              {discountInfo
                ? discountInfo.currentPrice.toFixed(2)
                : product.basePrice.toFixed(2)}
            </span>
            {discountInfo && (
              <span className="text-sm text-muted-foreground line-through">
                R$ {discountInfo.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 border-t border-border pt-4">
          <Button
            className="w-full border border-primary bg-background text-foreground transition-colors hover:bg-black hover:text-white"
            disabled={isOutOfStock}
            onClick={handleAddToCart}
          >
            {isOutOfStock ? "Esgotado" : "Adicionar ao Carrinho"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
