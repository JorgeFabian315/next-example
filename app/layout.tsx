import Link from "next/link";
import DbzProvider from "./context/DbzProvider";
import "./globals.css";
import { getDragonBallCharacters } from "./services/dbzService";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dbzPromise = getDragonBallCharacters();

  return (
    <html lang="en">
      <body>
        <div
          className="h-screen w-full grid grid-cols-1 grid-rows-[60px_1fr_55px]
           bg-[#eee]"
        >
          <header className="bg-[#333] text-white p-4">
            <Link href="/" className="text-2xl font-bold">
              Home
            </Link>
          </header>
          <main className="p-4 bg-[#eee]">
            <DbzProvider dbzPromise={dbzPromise}>{children}</DbzProvider>
          </main>
          <aside className="bg-[#333]"></aside>
        </div>
      </body>
    </html>
  );
}
