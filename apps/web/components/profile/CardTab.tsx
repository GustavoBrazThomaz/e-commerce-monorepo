import { Trash2, Plus } from "lucide-react"
import { useState } from "react"
import { MOCK_CARDS } from "./mocks"

export function CardsTab() {
  const [cards, setCards] = useState(MOCK_CARDS)
  return (
    <div className="space-y-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className="flex items-center justify-between rounded-lg border border-border p-5"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-16 items-center justify-center rounded-md bg-muted">
              <span className="text-xs font-bold text-muted-foreground">
                {card.brand}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                •••• •••• •••• {card.last4}
              </p>
              <p className="text-xs text-muted-foreground">
                Validade: {card.expiry} · {card.name}
              </p>
            </div>
          </div>
          <button
            onClick={() => setCards(cards.filter((c) => c.id !== card.id))}
            className="text-muted-foreground transition-colors hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border p-5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
        <Plus className="h-5 w-5" />
        <span className="text-sm font-medium">Adicionar Cartão</span>
      </button>
    </div>
  )
}