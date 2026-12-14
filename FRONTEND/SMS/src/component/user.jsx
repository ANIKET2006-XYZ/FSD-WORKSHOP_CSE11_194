import { useEffect, useState } from "react";
import "./user.css";

function User() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "http://localhost:3003/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        if (!ignore) {
          setUsers(Array.isArray(data.userData) ? data.userData : []);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load users");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="user-container">

      <div className="user-header">
        <h1>User Dashboard</h1>
        <p>List of registered users</p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="loading">
          Loading users...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="user-error">
          {error}
        </p>
      )}

      {/* Users */}
      {!loading && !error && (
        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (
              <tr key={user.id}>

                <td>{user.id}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.password}</td>

              </tr>
            ))}

          </tbody>

        </table>
      )}

    </div>
  );
}

export default User;