import { useCart } from "@/providers/CartContext"
import { ShoppingCart, User } from "lucide-react"
import Link from "next/link"

export function UserActions() {
  const { openCart, totalItems } = useCart()

  return (
    <div className="flex shrink-0 items-center justify-end gap-5">
      <Link
        href="/perfil"
        className="text-foreground transition-colors hover:text-muted-foreground"
      >
        <User className="h-5 w-5" />
        <span className="sr-only">Minha Conta</span>
      </Link>
      <button
        onClick={openCart}
        className="relative text-foreground transition-colors hover:text-muted-foreground focus:outline-none"
      >
        <ShoppingCart className="h-5 w-5" />
        <span className="sr-only">Carrinho</span>
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            {totalItems}
          </span>
        )}
      </button>
    </div>
  )
}
