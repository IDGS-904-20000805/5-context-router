import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { userData } from "../helpers/userData";

const Home = () => {
  const { user, setUser } = useContext(UserContext);

  //"setUser" es el setter que devuelve el hook "useState" cuando definimos "user"
  //Actualizamos el valor del estado del login a través del handle "onClick"
  const handleLogin = () => {
    setUser(userData);
  };

  //Para cerrar sesión definimos el valor del estado en nulo.
  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="container text-center mt-5">
      <h1>Home Screen</h1>

      {
      //Si el contexto de usuario es nulo, aparece el botón con el handle Logout
      //sino, se pide logear
      !user ? (
        <button className="btn btn-primary" onClick={handleLogin}>
          Login
        </button>
      ) : (
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      )}
    </div>
  );
};

export default Home;
