"use client";

import { useEffect, useState } from "react";
import { APIResponse } from "../types/apiresonse.";
import Link from "next/link";
import { DBZItem } from "../components/DBZItem";

export default function page() {
  const [data, setData] = useState<APIResponse | null>(null);

  const fetchData = async () => {
    try {
      const response = await fetch(
        `https://dragonball-api.com/api/characters?page="1"&limit="10"`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: APIResponse = await response.json();

      setData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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
        {data &&
          data.items.map((personaje) => (
            <DBZItem key={personaje.id} personaje={personaje} />
          ))}
      </ul>
    </>
  );
}
