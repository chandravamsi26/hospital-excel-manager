import React, { useState, useEffect } from "react";

export default function HospitalExcelManager() {
  const [mapping, setMapping] = useState({});
  const [selectedCountry, setSelectedCountry] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/mapping.json");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setMapping(data);
        const firstCountry = Object.keys(data)[0] || "";
        setSelectedCountry(firstCountry);
      } catch (err) {
        console.error("Failed to load mapping.json:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p style={{ color: "red" }}>Error: {error}</p></div>;

  const countries = Object.keys(mapping).filter(country =>
    country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const files = mapping[selectedCountry] || [];

  return (
    <div className="container">
      <div className="card">
        <h1>Hospital Excel Sheets by Country</h1>
        <p className="subtitle">Select a country to access its dataset. Click a file to open in Google Sheets.</p>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search country..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Country dropdown */}
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="select-country"
        >
          {countries.length > 0 ? (
            countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))
          ) : (
            <option>No country found</option>
          )}
        </select>

        {/* Files list */}
        <h3>{selectedCountry} – Excel Files</h3>
        {files.length > 0 ? (
          <ul className="file-list">
            {files.map((f, i) => (
              <li key={i}>
                <a href={f.url} target="_blank" rel="noopener noreferrer">
                  {f.name}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No files linked yet.</p>
        )}
      </div>
    </div>
  );
}
