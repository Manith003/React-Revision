import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Write your fetch logic here
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(`Error fetching users: ${error.message}`);
      });
  },[]);

  return (
    <div>
      <h1>User List</h1>

      {/* Show loading */}
      {loading && <p>Loading...</p>}

      {/* Show error */}
      {error && <p>{error}</p>}

      {/* Show users */}
      <ul>
        {users.map((user) => {
           return <li key={user.id}>{user.username}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
