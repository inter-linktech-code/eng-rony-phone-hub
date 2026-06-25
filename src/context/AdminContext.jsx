import { createContext, useEffect, useState } from "react";

export const AdminContext = createContext();

function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");

    if (auth === "true") {
      setIsAdmin(true);
    }
  }, []);

  const login = (email, password) => {
    if (email === "admin@shop.com" && password === "1234") {
      localStorage.setItem("adminAuth", "true");
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("adminAuth");
    setIsAdmin(false);
  };

  return (
    <AdminContext.Provider value={{
      isAdmin,
      login,
      logout
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export default AdminProvider;