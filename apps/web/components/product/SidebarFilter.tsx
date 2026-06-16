"use client"

import { Checkbox } from "@workspace/ui/components/checkbox"
import { ChevronDown } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { FilterSlider } from "./filter/FilterSlider"
import { CATEGORIES, COLORS, SIZES } from "./filter-options"

export function SidebarFilter() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const getArrayParam = (key: string) => {
    const val = searchParams?.get(key)
    return val ? val.split(",") : []
  }

  const selectedCategories = getArrayParam("categories")
  const selectedColors = getArrayParam("colors")
  const selectedSizes = getArrayParam("sizes")

  const [pendingParams, setPendingParams] = useState<URLSearchParams | null>(
    null
  )

  useEffect(() => {
    if (!pendingParams) return
    const timer = setTimeout(() => {
      router.push(`${pathname}?${pendingParams.toString()}`)
    }, 400)
    return () => clearTimeout(timer)
  }, [pendingParams, pathname, router])

  const toggleArrayItem = (
    key: string,
    currentArray: string[],
    item: string
  ) => {
    const newArray = currentArray.includes(item)
      ? currentArray.filter((i) => i !== item)
      : [...currentArray, item]
    updateQuery(key, newArray.length > 0 ? newArray.join(",") : null)
  }

  const updateQuery = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams?.toString() ?? "")
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      setPendingParams(params)
    },
    [searchParams, setPendingParams]
  )

  return (
    <aside className="w-full shrink-0 space-y-10 pr-6 md:w-64">

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-foreground">
            Categorias
          </h3>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="space-y-3">
          {CATEGORIES.map((cat) => (
            <div key={cat} className="flex items-center space-x-3">
              <Checkbox
                id={`cat-${cat}`}
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() =>
                  toggleArrayItem("categories", selectedCategories, cat)
                }
              />
              <label
                htmlFor={`cat-${cat}`}
                className="text-sm leading-none font-medium text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {cat}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-foreground">
            Cores
          </h3>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="space-y-3">
          {COLORS.map((color) => {
            const isSelected = selectedColors.includes(color.id)
            return (
              <div key={color.id} className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() =>
                    toggleArrayItem("colors", selectedColors, color.id)
                  }
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all ${color.border ? "border border-border" : ""} ${isSelected ? "scale-110 ring-2 ring-primary ring-offset-2" : "hover:scale-110"} `}
                  style={{ backgroundColor: color.hex }}
                  aria-label={color.name}
                />
                <span className="text-sm font-medium text-muted-foreground">
                  {color.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-foreground">
            Tamanhos
          </h3>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((size) => {
            const isSelected = selectedSizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleArrayItem("sizes", selectedSizes, size)}
                className={`flex h-10 items-center justify-center rounded-md border text-sm font-medium transition-colors ${isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-muted-foreground hover:border-border hover:bg-muted/80"} `}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      <FilterSlider updateQuery={updateQuery} />
    </aside>
  )
}
