import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const About = () => {

  //Usamos el contexto definido en UserContext.js
  const { user } = useContext(UserContext);

  return (
    <div className="container text-center mt-5">
      <h1>About Screen</h1>
      {
        //Si el contexto es diferente a null, pedir se identifique
        //sino, mostramos los datos de userData.js
      !user ? (
        <h2 className="text-danger">Please Login</h2>
      ) : (
        <div>
          <h3>
            Name: {user.data.first_name} {user.data.last_name}
          </h3>
          <h3>Email: {user.data.email}</h3>
          <img
            src={user.data.avatar}
            alt={user.data.id}
            width="150px"
            height="150px"
          />
        </div>
      )}
    </div>
  );
};

export default About;
