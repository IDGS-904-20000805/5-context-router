import React, { useState } from "react";
import AppRouter from "./routes/AppRouter";
import { UserContext } from "./contexts/UserContext";

//estado de usuario a toda la app mediante Context
//null indica "no autenticado" (estado inicial)
const App = () => {
  const [user, setUser] = useState(null);

  return (
    //UserContext envuelve la aplicación y comparte un objeto { user, setUser } como valor.
    //setUser lo llamaremos para iniciar, cerrar sesión o actualizar datos de usuario
    //AppRouter es el árbol de rutas usadas
    <UserContext.Provider value={{ user, setUser }}>
      <AppRouter />
    </UserContext.Provider>
  );
};

export default App;