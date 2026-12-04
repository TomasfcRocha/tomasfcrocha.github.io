import { Product } from "@/models/interfaces";

interface ProdutoDetalheProps {
  product: Product;
}

const BASE_URL = "https://deisishop.pw.deisi.ulusofona.pt";

export function ProdutoDetalhe({ product }: ProdutoDetalheProps) {
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${BASE_URL}${product.image}`;

  return (
    <article className="mx-auto my-6 max-w-4xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800 md:p-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex h-72 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 p-4 dark:bg-zinc-800">
          <img
            src={imageUrl}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {product.category}
            </span>

            <h1 className="text-2xl font-bold leading-tight">
              {product.title}
            </h1>

            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {product.description}
            </p>
          </div>

          <div className="space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-500">Preço</span>
              <span className="text-2xl font-bold">
                {Number(product.price).toFixed(2)} €
              </span>
            </div>

            {product.rating && (
              <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
                <span>Avaliação</span>
                <span>
                  ⭐ {product.rating.rate} / 5 ({product.rating.count} avaliações)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}