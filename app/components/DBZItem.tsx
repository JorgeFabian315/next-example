"use client";

import { Personaje } from "../types/apiresonse.";

interface Props {
  personaje: Personaje;
}

export const DBZItem = ({ personaje }: Props) => {
  const onClick = () => {
    alert("Hola");
  };
  return (
    <li
      onClick={onClick}
      key={personaje.id}
      className=" h-auto w-60 p-4 flex flex-col items-center rounded-xl  bg-white"
    >
      <img
        src={personaje.image}
        alt={personaje.name}
        className="w-auto h-40 object-cover mb-4"
      />
      <h2>{personaje.name}</h2>
      <p>Ki: {personaje.ki}</p>
      <p>Max Ki: {personaje.maxKi}</p>
      <p>Raza: {personaje.race}</p>
    </li>
  );
};
