import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="flex flex-col gap-2">
        <Link
          href="/residente"
          className="bg-blue-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-blue-700"
        >
          Ir al residente
        </Link>
        <Link
          href="/residente/23"
          className="bg-gray-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-blue-700"
        >
          Ir al residente con id
        </Link>

        <Link
          href="/dbz"
          className="bg-gray-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-orange-600"
        >
          DBZ Personajes Server
        </Link>
        <Link
          href="/dbzclient"
          className="bg-gray-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-orange-600"
        >
          DBZ Personajes Client
        </Link>
        <Link
          href="/prueba-use"
          className="bg-gray-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-orange-600"
        >
          Prueba SUSPENSE and USE
        </Link>
        <Link
          href="/cache"
          className="bg-gray-600 px-6 py-2 rounded-2xl w-max text-white font-medium transition-colors hover:bg-orange-600"
        >
          Cache desde el servidor
        </Link>
      </section>
    </>
  );
}
