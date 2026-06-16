import { Input } from "@workspace/ui/components/input"
import { Search } from "lucide-react"

export function SearchBar() {
  return (
    <div className="mx-auto hidden max-w-xl flex-1 md:block">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-4 w-4 text-muted-foreground" />
        </div>
        <Input
          type="search"
          placeholder="Buscar produtos..."
          className="w-full rounded-sm border-none bg-muted pl-10 shadow-none focus-visible:ring-1 focus-visible:ring-black"
        />
      </div>
    </div>
  )
}
