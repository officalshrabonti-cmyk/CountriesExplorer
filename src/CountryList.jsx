import { CountryCard } from "./CountryCard";

export function CountryList({ countries, loading, error }) {
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Something went wrong</p>;
  if (countries.length === 0) return <p>No countries found.</p>;

  return (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
      {countries.map((c) => (
        <CountryCard key={c.id} country={c} />
      ))}
    </div>
  );
}