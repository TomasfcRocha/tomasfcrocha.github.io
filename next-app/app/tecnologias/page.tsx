import Image from 'next/image';
import tecnologiasData from '@/app/data/tecnologias.json';

interface Tecnologia {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export default function Page() {
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasData));

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tecnologias.map((tec, index) => (
          <article
            key={tec.title ?? index}
            className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
                <Image
                  src={tec.image}
                  alt={`Logotipo de ${tec.title}`}
                  width={64}
                  height={64}
                  className="h-14 w-14 object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold">{tec.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {tec.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-sm dark:border-zinc-800">
              <span className="font-medium text-amber-500">
                {'★'.repeat(tec.rating)}
                <span className="text-zinc-300 dark:text-zinc-600">
                  {'★'.repeat(Math.max(0, 5 - tec.rating))}
                </span>
              </span>
              <span className="text-xs text-zinc-500">{tec.rating}/5</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}