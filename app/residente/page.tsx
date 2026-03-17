import Link from "next/link";

export default function page() {
  return (
    <div className="grid gap-2">
      <h1>page</h1>
      <Link href="/" className="bg-red-400 p-2 rounded-2xl w-max px-10">
        Home
      </Link>
    </div>
  );
}
