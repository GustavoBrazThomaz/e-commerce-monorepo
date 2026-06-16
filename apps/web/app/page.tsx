"use client"
import { useProducts } from "../hooks/useProducts"
import { ProductGrid } from "../components/product/ProductGrid"
import { Button } from "@workspace/ui/components/button"
import Link from "next/link"
import Image from "next/image"

export default function Page() {
  const { data: products, isLoading } = useProducts({})

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="container mx-auto px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
          <div className="max-w-xl space-y-6">
            <h1 className="font-serif text-5xl leading-tight font-bold tracking-tight text-foreground md:text-6xl">
              Elegância e Sofisticação em Cada Peça
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Descubra uma coleção curada de peças premium que combinam
              qualidade excepcional com design atemporal. Cada item é
              selecionado para oferecer máximo conforto e estilo refinado.
            </p>
            <div className="pt-4">
              <Link href="/nova-colecao">
                <Button className="rounded-none bg-primary px-8 py-6 text-base font-medium text-primary-foreground hover:bg-black/90">
                  Explorar Coleção
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl md:aspect-[4/3] md:w-1/2">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
              alt="Coleção de Moda Premium"
              className="h-full w-full object-cover"
              fill
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto border-t border-border px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Em Destaque
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Peças selecionadas que representam o melhor da nossa coleção atual.
          </p>
        </div>
        <ProductGrid products={products} isLoading={isLoading} />

        <div className="mt-12 text-center">
          <Link href="/nova-colecao">
            <Button
              variant="outline"
              className="rounded-none border-primary px-8 py-6 text-base text-foreground transition-colors hover:bg-black hover:text-white"
            >
              Ver Todos os Produtos
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
