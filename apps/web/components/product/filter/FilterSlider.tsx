import { Slider } from "@workspace/ui/components/slider"
import { ChevronDown } from "lucide-react"
import { useSearchParams } from "next/navigation"

type Props = {
  updateQuery: (key: string, value: string | null) => void
}

export function FilterSlider({ updateQuery }: Readonly<Props>) {
  const searchParams = useSearchParams()
  const minPrice = Number(searchParams?.get("minPrice") || 0)

  const handlePriceChange = (value: number | undefined) => {
    if (value === undefined) return
    updateQuery("minPrice", value > 0 ? value.toString() : null)
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-medium text-foreground">
          Preço
        </h3>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="pt-2 pb-4">
        <Slider
          defaultValue={[0]}
          max={2000}
          step={50}
          value={[minPrice]}
          onValueChange={(vals) => handlePriceChange(vals[0])}
          className="w-full"
        />
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Mínimo: R$ {minPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
