# NARA Agency × Mezzo Goods

Proposta comercial de uma página. Next.js (App Router), TypeScript e CSS Modules.

## Instalar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Testar

```bash
npm run typecheck
npm run build
npm start
```

## Publicar

1. Em vercel.com, escolhe Add New > Project e importa este repositório.
2. Em Root Directory, escolhe `site`.
3. Mantém as opções detetadas para Next.js.
4. Publica e abre o link no telemóvel antes de o enviar.

A página pede aos motores de busca que não a indexem. Isso não impede o acesso a quem tiver o link.

## Onde mexer

- Textos, preço e telefone: `src/app/page.tsx`
- Os três estilos: `src/lib/styles.ts`
- Cores: `src/app/globals.css`
