import Link from "next/link";
import { APIResponse } from "../types/apiresonse.";
import { DBZItem } from "../components/DBZItem";

export default async function DBZ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>;
}) {
  const { page, limit } = await searchParams;

  const response = await fetch(
    `https://dragonball-api.com/api/characters?page=${page || "1"}&limit=${limit || "10"}`,
  );
  const data: APIResponse = await response.json();

  return (
    <>
      <section>
        <Link
          href="/"
          className="text-blue-500 hover:underline mb-5 inline-block"
        >
          Volver a la página principal
        </Link>
        <h1 className="text-2xl mb-5">Dragonball Z Personajes</h1>
      </section>

      <ul className="flex flex-wrap gap-5">
        {data.items.map((personaje) => (
          <DBZItem key={personaje.id} personaje={personaje} />
        ))}
      </ul>

      <nav>
        {Array.from({ length: data ? data.meta.totalPages : 0 }, (_, i) => (
          <Link
            prefetch={i + 1 === (data ? data.meta.currentPage : 1)}
            key={i + 1}
            href={`/dbz?page=${i + 1}&limit=10`}
            className={`px-3 py-1 border ${
              i + 1 === (data ? data.meta.currentPage : 1)
                ? "bg-blue-500 text-white"
                : "bg-white text-blue-500"
            }`}
          >
            {i + 1}
          </Link>
        ))}
      </nav>
    </>
  );
}
