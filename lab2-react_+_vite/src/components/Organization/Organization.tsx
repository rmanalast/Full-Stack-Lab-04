// This component renders the organization chart of the company.
import { useEffect, useState } from "react";
import type { OrganizationData } from "../../types/Organization";
import "./Organization.css";

// This function is responsible for fetching and displaying the organization chart.
function Organization() {
  const [organization, setOrganization] = useState<OrganizationData[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/organization.json")
      .then(res => {
        if (!res.ok) throw new Error("Failed to load organization.json");
        return res.json();
      })
      .then(data => setOrganization(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p>{error}</p>;

  // Returning the main structure of the organization chart.
  return (
    <main className="container">
      <section className="organization">
        <h2>Organization Chart</h2>
        <ul>
          {organization.map(r => (
            <li key={r.role}>
              <strong>{r.role}:</strong> {r.name}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Organization;