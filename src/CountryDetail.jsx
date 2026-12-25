import { useParams, Link } from "react-router-dom";
import { countries } from "./data";

export function CountryDetail() {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);

  if (!country) {
    return <div><h1>404 - Not Found</h1><Link to="/">Back</Link></div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Back</Link>
      <div style={{ fontSize: "80px" }}>{country.flag}</div>
      <h1>{country.name}</h1>
      <p><b>Capital:</b> {country.capital}</p>
      <p><b>Population:</b> {country.population.toLocaleString()}</p>
      <p><b>Region:</b> {country.region}</p>
    </div>
  );
}