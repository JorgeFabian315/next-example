import { cache } from "react";

export const getDragonBallCharacters = cache(async () => {
  const res = await fetch("https://dragonball-api.com/api/characters");
  return res.json();
});
