import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function App() {
  const [health, setHealth] = useState(null);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [h, p, u] = await Promise.all([
          fetch(`${API_URL}/health`).then(r => r.json()),
          fetch(`${API_URL}/products`).then(r => r.json()),
          fetch(`${API_URL}/users`).then(r => r.json()),
        ]);
        setHealth(h);
        setProducts(p);
        setUsers(u);
      } catch (e) {
        setError('Failed to connect to backend. Make sure the Spring Boot server is running on port 8080.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Experiment 13 — Full-Stack Deployment</h1>
        <p className="api-url">Backend: <code>{API_URL}</code></p>
      </header>

      <main className="App-main">
        {loading && <p className="loading">Loading data from backend...</p>}
        {error && <p className="error">{error}</p>}

        {health && (
          <section className="card">
            <h2>Health Check</h2>
            <p className={`status ${health.status === 'UP' ? 'up' : 'down'}`}>
              Status: {health.status}
            </p>
            <p>{health.message}</p>
          </section>
        )}

        {products.length > 0 && (
          <section className="card">
            <h2>Products API</h2>
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Price</th></tr></thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>${p.price}</td></tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {users.length > 0 && (
          <section className="card">
            <h2>Users API</h2>
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Email</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td></tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
