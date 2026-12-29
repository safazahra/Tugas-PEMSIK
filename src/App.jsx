import { useState } from "react";
import Login from "@/Pages/Auth/Login/Login";
import Mahasiswa from "@/Pages/Admin/Mahasiswa/Mahasiswa";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return isAuthenticated
    ? <Mahasiswa />
    : <Login onLogin={() => setIsAuthenticated(true)} />;
};

export default App;