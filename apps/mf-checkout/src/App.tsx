import { useState } from "react"
import { Button } from "@workspace/ui/components/button"

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-3xl rounded-[2rem] border border-border bg-card/90 p-8 shadow-[0_24px_80px_-40px] shadow-muted/40 backdrop-blur-xl">
        <div className="space-y-4">
          <p className="text-sm tracking-[0.3em] text-muted-foreground uppercase">
            MF Checkout
          </p>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Tailwind + shadcn
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            This app now uses the shared UI package and Tailwind CSS from
            @workspace/ui/globals.css.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={() => setCount((value) => value + 1)}>
            Increment
          </Button>
          <Button variant="secondary" onClick={() => setCount(0)}>
            Reset
          </Button>
          <span className="inline-flex items-center rounded-full bg-muted/70 px-3 py-2 text-sm text-foreground">
            Count: {count}
          </span>
        </div>
      </section>
    </main>
  )
}

export default App
