"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { Product } from "@/models/interfaces";
import { ProdutoCard } from "@/components/ProdutoCard";
import { Button } from "@/components/ui/button";

const PRODUCTS_URL = "https://deisishop.pw.deisi.ulusofona.pt/products";
const BUY_URL = "https://deisishop.pw.deisi.ulusofona.pt/buy";
const CART_STORAGE_KEY = "deisi-shop-cart";

type SortOption =
  | "default"
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc";

const fetcher = async (url: string): Promise<Product[]> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro ao carregar produtos (HTTP ${res.status})`);
  }
  return res.json();
};

export default function ProdutosPage() {
  const {
    data: products,
    error,
    isLoading,
  } = useSWR<Product[]>(PRODUCTS_URL, fetcher);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [filteredData, setFilteredData] = useState<Product[]>([]);

  const [cart, setCart] = useState<Product[]>([]);
  const [isCartHydrated, setIsCartHydrated] = useState(false);

  const [name, setName] = useState("");
  const [student, setStudent] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [purchaseError, setPurchaseError] = useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch (err) {
      console.error("Erro ao ler o carrinho do localStorage:", err);
    } finally {
      setIsCartHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isCartHydrated) return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart, isCartHydrated]);

  useEffect(() => {
    if (!products) {
      setFilteredData([]);
      return;
    }

    const query = search.toLowerCase();
    const matches = products.filter((product) =>
      product.title.toLowerCase().includes(query)
    );

    const sorted = [...matches].sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.title.localeCompare(b.title, "pt", { sensitivity: "base" });
        case "name-desc":
          return b.title.localeCompare(a.title, "pt", { sensitivity: "base" });
        case "price-asc":
          return Number(a.price) - Number(b.price);
        case "price-desc":
          return Number(b.price) - Number(a.price);
        default:
          return 0;
      }
    });

    setFilteredData(sorted);
  }, [products, search, sortBy]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
  };

  const handleRemoveFromCart = (productToRemove: Product) => {
    setCart((prev) => {
      const index = prev.findIndex((item) => item.id === productToRemove.id);
      if (index === -1) return prev;
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  const buy = () => {
    setPurchaseError(null);
    setPurchaseSuccess(null);

    fetch(BUY_URL, {
      method: "POST",
      body: JSON.stringify({
        products: cart.map((product) => product.id),
        name,
        student,
        coupon,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(response.statusText || "Erro ao comprar");
        }
        return response.json();
      })
      .then((data) => {
        setCart([]);
        setPurchaseSuccess(
          typeof data === "string"
            ? data
            : data?.message || "Compra efetuada com sucesso!"
        );
      })
      .catch((err) => {
        console.log("error ao comprar");
        setPurchaseError(
          err instanceof Error ? err.message : "Erro ao comprar"
        );
      });
  };

  const totalPrice = cart.reduce((acc, item) => acc + Number(item.price), 0);

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold">DEISI Shop — Produtos</h2>
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span>A carregar produtos...</span>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold">DEISI Shop — Produtos</h2>
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
          Não foi possível obter os produtos: {error.message}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl space-y-12 px-4 py-8">
      <div>
        <h2 className="mb-6 text-2xl font-bold">DEISI Shop — Produtos</h2>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar produto por nome..."
            aria-label="Pesquisar produto por nome"
            className="w-full max-w-md rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Ordenar produtos"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="default">Ordenar por...</option>
            <option value="name-asc">Nome (A → Z)</option>
            <option value="name-desc">Nome (Z → A)</option>
            <option value="price-asc">Preço (crescente)</option>
            <option value="price-desc">Preço (decrescente)</option>
          </select>
        </div>

        {filteredData.length === 0 ? (
          <p className="text-sm text-zinc-500">
            {search
              ? `Nenhum produto encontrado para "${search}".`
              : "Nenhum produto encontrado."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredData.map((product) => (
              <ProdutoCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="mb-6 flex flex-col gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-xl font-bold">
            Carrinho ({cart.length} {cart.length === 1 ? "item" : "itens"})
          </h3>
          <p className="text-lg font-bold">
            Total: {totalPrice.toFixed(2)} €
          </p>
        </div>

        {cart.length === 0 ? (
          <p className="text-sm text-zinc-500">
            O carrinho está vazio. Adiciona produtos para calcular o total.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {cart.map((item, index) => (
              <ProdutoCard
                key={`${item.id}-${index}`}
                product={item}
                onRemoveFromCart={handleRemoveFromCart}
              />
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={student}
                onChange={(e) => setStudent(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300"
              />
              <span>Estudante DEISI</span>
            </label>

            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Cupão de desconto"
              aria-label="Cupão de desconto"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
            />
          </div>

          <Button onClick={buy} disabled={cart.length === 0}>
            Comprar
          </Button>
        </div>

        {purchaseSuccess && (
          <div className="mt-4 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
            {purchaseSuccess}
          </div>
        )}

        {purchaseError && (
          <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
            {purchaseError}
          </div>
        )}
      </div>
    </section>
  );
}