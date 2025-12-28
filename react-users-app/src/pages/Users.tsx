import { useEffect, useState } from 'react';
import './Users.css';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    city: string;
  };
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('მონაცემების ჩატვირთვა ვერ მოხერხდა');
        }
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="users-page">
        <div className="loading-container">
          <div className="loader"></div>
          <p>იტვირთება...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="users-page">
        <div className="error-container">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="users-page">
      <div className="users-container">
        <div className="users-header">
          <h1 className="users-title">მომხმარებლები</h1>
          <p className="users-subtitle">
            ჩვენი საზოგადოების წევრები მსოფლიოს სხვადასხვა ქალაქიდან
          </p>
        </div>

        <div className="users-grid">
          {users.map((user, index) => (
            <article 
              key={user.id} 
              className="user-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="user-info">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-username">@{user.username}</p>
              </div>
              <div className="user-details">
                <div className="detail-item">
                  <span className="detail-icon">✉️</span>
                  <span className="detail-text">{user.email.toLowerCase()}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">{user.address.city}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

