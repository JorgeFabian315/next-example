"use client";
import { DBZItem } from "@/app/components/DBZItem";
import { DbzContext } from "@/app/context/DbzProvider";
import { use, useContext } from "react";

export default function DBZLista() {
  const dbzPromise = useContext(DbzContext);

  if (!dbzPromise) throw new Error("DbzContext no está disponible");

  const data = use(dbzPromise);

  return (
    <ul className="flex flex-wrap gap-5">
      {data.items.map((personaje) => (
        <DBZItem key={personaje.id} personaje={personaje} />
      ))}
    </ul>
  );
}
