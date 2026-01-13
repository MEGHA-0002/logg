import { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState("Guest");

  useEffect(() => {
    if (user !== "Guest") {
      console.log("User changed to Alice");
    }
  }, [user]); 

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user}!</h1>

      <button onClick={() => setUser("Alice")}>
        Login as Alice
      </button>
    </div>
  );
}

export default App;
