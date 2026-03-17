import { Suspense } from "react";
import DBZLista from "./DBZLista";

export default function Index() {
  return (
    <>
      <Suspense fallback={<div>Cargando personajes de Dragonball Z...</div>}>
        <DBZLista />
      </Suspense>
    </>
  );
}
