import Link from "next/link";
import { Product } from "@/models/interfaces";
import { Button } from "@/components/ui/button";

interface ProdutoCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onRemoveFromCart?: (product: Product) => void;
}

const BASE_URL = "https://deisishop.pw.deisi.ulusofona.pt";

export function ProdutoCard({
  product,
  onAddToCart,
  onRemoveFromCart,
}: ProdutoCardProps) {
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${BASE_URL}${product.image}`;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <div className="mb-4 flex h-48 items-center justify-center overflow-hidden rounded-lg bg-zinc-100 p-3 dark:bg-zinc-800">
          <img
            src={imageUrl}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        <span className="text-xs font-medium text-zinc-500">
          {product.category}
        </span>
        <h3 className="mt-1 text-base font-semibold leading-snug">
          {product.title}
        </h3>
      </div>

      <div className="mt-4 space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold">
            {Number(product.price).toFixed(2)} €
          </span>

          <Link href={`/produtos/${product.id}`}>
            <Button variant="outline" size="sm">
              +info
            </Button>
          </Link>
        </div>

        <div className="flex gap-2">
          {onAddToCart && (
            <Button
              size="sm"
              className="w-full"
              onClick={() => onAddToCart(product)}
            >
              Adicionar ao carrinho
            </Button>
          )}

          {onRemoveFromCart && (
            <Button
              size="sm"
              variant="destructive"
              className="w-full"
              onClick={() => onRemoveFromCart(product)}
            >
              Remover
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}