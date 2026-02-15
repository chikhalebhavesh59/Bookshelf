import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import AdminPanel from "./AdminPanel";
import BookList from "./BookList";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  if (!user) {
    return showRegister ? (
      <Register onSwitch={() => setShowRegister(false)} />
    ) : (
      <Login
        onLogin={setUser}
        onSwitch={() => setShowRegister(true)}
      />
    );
  }

  if (user.role === "admin") {
    return <AdminPanel onLogout={() => setUser(null)} />;
  }

  return <BookList user={user} />;
}

export default App;
