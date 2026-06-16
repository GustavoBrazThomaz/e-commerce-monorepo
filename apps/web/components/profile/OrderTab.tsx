import { useState } from "react"
import { MOCK_ORDERS, STATUS_STYLES } from "./mocks"
import Image from "next/image"

export function OrdersTab() {
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <div className="space-y-4">
      {MOCK_ORDERS.map((order) => (
        <div
          key={order.id}
          className="overflow-hidden rounded-lg border border-border"
        >
          <button
            className="flex w-full cursor-pointer flex-col justify-between gap-3 p-5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center"
            onClick={() => setExpanded(expanded === order.id ? null : order.id)}
          >
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-foreground">
                {order.id}
              </span>
              <span className="text-xs text-muted-foreground">
                {order.date}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[order.status] ?? "bg-muted text-muted-foreground"}`}
              >
                {order.status}
              </span>

              <span className="font-semibold text-foreground">
                R$ {order.total.toFixed(2)}
              </span>
            </div>
          </button>
          {expanded === order.id && (
            <div className="space-y-3 border-t border-border bg-muted/30 p-5">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={item.img}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      fill
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.color} / {item.size} x {item.qty}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    R$ {item.price.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
