import Link from "next/link"
import { menuItems } from "./menu-items"

export function Navigation() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <nav className="scrollbar-hide flex items-center gap-6 overflow-x-auto pb-4 text-sm font-medium text-muted-foreground">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
