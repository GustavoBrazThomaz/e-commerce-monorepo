"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Navigation } from "../navigation/Navigation"
import { SearchBar } from "../search-bar/SearchBar"
import { UserActions } from "../user-actions/UserActions"

export function Header() {
  const pathname = usePathname()

  if (["/login", "/cadastro", "/esqueci-a-senha"].includes(pathname)) {
    return null
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 md:gap-8">
          <Link href="/" className="shrink-0">
            <span className="font-serif text-3xl font-bold tracking-tight text-foreground">
              Moda.
            </span>
          </Link>

          <SearchBar />
          <UserActions />
        </div>
      </div>

      <Navigation />
    </header>
  )
}
