# Buldog's — Cardápio Digital

Cardápio digital interativo da lanchonete **Buldog's**, feito com React, Tailwind CSS, Lucide React e Framer Motion.

## Funcionalidades

- **Imagens reais** extraídas do PDF do cardápio físico (`public/images/`)
- Filtro por categorias (Dogões, Burgers, Bebidas, Adicionais)
- Galeria com as 6 páginas originais do cardápio
- Opções de personalização (Salsicha/Linguiça, Simples/Duplo, Burger/Combo)
- Carrinho de compras com subtotal
- Envio de pedido formatado via WhatsApp

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Windows — caminho com apóstrofo

Se o projeto estiver em uma pasta como `E:\Buldog's\`, o Vite pode falhar ao carregar os arquivos por causa do apóstrofo no caminho. Nesse caso, use uma destas opções:

1. **Recomendado:** renomeie a pasta pai para `Buldogs` (sem apóstrofo).
2. **Alternativa:** copie o projeto para um caminho simples, por exemplo `C:\projetos\buldogs-cardapio`, e rode `npm install` + `npm run dev` lá.

## Build para produção

```bash
npm run build
npm run preview
```

## Stack

- React 18 + Vite
- Tailwind CSS 3
- Framer Motion
- Lucide React
