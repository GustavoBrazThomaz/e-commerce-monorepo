# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Adding components

To add components to your app, run the following command at the root of the `packages/ui` package:

```bash
cd packages/ui && pnpm dlx shadcn@latest add button
```

This will place the ui components directly in the `packages/ui/src/components` directory.

## Styles / CSS

- Utilize sempre o Tailwind CSS configurado via `@workspace/ui/lib/utils` (função `cn`).
- **Regra de Cores (Importante):** Nunca utilize cores fixas como `bg-white`, `text-black`, ou tons arbitrários de escala (ex: `text-gray-500`, `bg-gray-100`). Sempre utilize as variáveis semânticas expostas em `packages/ui/src/styles/globals.css` (ex: `bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`). Isso garante suporte ao Modo Escuro nativamente.
- Componentes que precisam de temas devem importar o `ThemeProvider` disponível.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```
