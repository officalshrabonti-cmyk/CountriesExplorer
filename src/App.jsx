import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./Header";
import { CountryList } from "./CountryList";
import { CountryDetail } from "./CountryDetail";
import { countries as allCountries } from "./data";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      try {
        setCountries(allCountries);
        setLoading(false);
      } catch (e) {
        setError(true);
        setLoading(false);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <hr />
        <Routes>
          <Route path="/" element={<><h1>Explore Countries</h1><CountryList countries={filtered} loading={loading} error={error} /></>} />
          <Route path="/countries/:id" element={<CountryDetail />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}