"use client"

import { useCart } from "../../providers/CartContext"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@workspace/ui/components/sheet"
import { Button } from "@workspace/ui/components/button"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import Image from "next/image"

export function CartSheet() {
  const {
    isCartOpen,
    closeCart,
    items,
    updateQuantity,
    removeItem,
    totalPrice,
  } = useCart()

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex w-full flex-col border-l border-border p-0 sm:max-w-md">
        <div className="border-b border-border p-6">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 font-serif text-2xl">
              <ShoppingBag className="h-5 w-5" /> Carrinho
            </SheetTitle>
            <SheetDescription>
              Você tem {items.length} {items.length === 1 ? "item" : "itens"} no
              seu carrinho.
            </SheetDescription>
          </SheetHeader>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  Seu carrinho está vazio
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Navegue pelas coleções e adicione seus itens favoritos.
                </p>
              </div>
              <Button variant="outline" className="mt-4" onClick={closeCart}>
                Continuar Comprando
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => {
                const mainImage = (item.product.images.find(
                  (i) => i.colorId === item.colorId
                ) ||
                  item.product.images[0]) ?? { url: "/placeholder.png" }
                return (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        fill
                        src={mainImage.url}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="line-clamp-1 text-sm font-medium text-foreground">
                            {item.product.name}
                          </h4>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.colorName} / {item.size}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-foreground">
                          R$ {item.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-border">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-1 text-muted-foreground transition-colors hover:bg-gray-50"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-1 text-muted-foreground transition-colors hover:bg-gray-50"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-red-500"
                        >
                          <Trash2 className="h-3 w-3" />{" "}
                          <span className="underline underline-offset-2">
                            Remover
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-muted p-6">
            <div className="mb-4 flex justify-between text-base font-medium text-foreground">
              <p>Subtotal</p>
              <p>R$ {totalPrice.toFixed(2)}</p>
            </div>
            <p className="mb-4 text-xs text-muted-foreground">
              Frete e taxas calculados no checkout.
            </p>
            <Button className="w-full rounded-none bg-primary py-6 text-base font-medium text-primary-foreground hover:bg-black/90">
              Finalizar Compra
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
