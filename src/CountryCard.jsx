import { Link } from "react-router-dom";

export function CountryCard({ country }) {
  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <img 
        src={country.image} 
        alt={country.name} 
        style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} 
      />
      <div style={{ padding: "15px" }}>
        <h3 style={{ margin: "5px 0" }}>{country.name}</h3>
        <p style={{ margin: 0, color: "#666" }}>{country.code} - {country.capital}</p>
        <Link to={`/countries/${country.id}`}>Learn more →</Link>
      </div>
    </div>
  );
}