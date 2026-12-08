// Dag 10 · Kvittosida: visar det som skickades. Utan kvitto (t.ex. direkt via adressen) visar vi ett vänligt besked.
import { Link } from "react-router";
import { useLan } from "../context/LanContext.tsx";
import { formatPris } from "../utils/format.ts";
import Card from "../components/Card.tsx";

export default function Kvitto() {
  const { kvitto } = useLan();

  if (kvitto === null) {
    return (
      <Card rubrik="Ingen förfrågan">
        <p>Du har ingen skickad förfrågan att visa.</p>
        <Link to="/">Till startsidan</Link>
      </Card>
    );
  }

  return (
    <Card rubrik="Förfrågan skickad">
      <p role="status">Tack! Dina grannar får din förfrågan.</p>
      <ul>
        {kvitto.rader.map(({ pryl, dagar }) => (
          <li key={pryl.id}>
            {pryl.namn}: {dagar} dagar, {formatPris(pryl.prisPerDag * dagar)}
          </li>
        ))}
      </ul>
      <p>
        <strong>Totalt: {formatPris(kvitto.summa)}</strong>
      </p>
      <Link to="/">Låna något mer</Link>
    </Card>
  );
}
