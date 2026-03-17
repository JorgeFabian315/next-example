import { DBZItem } from "../components/DBZItem";
import { getDragonBallCharacters } from "../services/dbzService";
import { APIResponse } from "../types/apiresonse.";

export default async function page() {
  const data: APIResponse = await getDragonBallCharacters();

  return (
    <div>
      <h2 className="text-2xl mb-5">Cache</h2>
      <ul className="flex flex-wrap gap-5">
        {data.items.map((personaje) => (
          <DBZItem key={personaje.id} personaje={personaje} />
        ))}
      </ul>
    </div>
  );
}
