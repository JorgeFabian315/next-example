import Link from "next/link";

export default async function Residente({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <section className="grid gap-4">
      <h1>page with id: {id}</h1>
      <Link href="/residente/123">Go to residente 123</Link>
      <Link href="/">Home</Link>
    </section>
  );
}
