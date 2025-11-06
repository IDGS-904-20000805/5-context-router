import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Header from "../components/Header";
import About from "../pages/About";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";

const AppRouter = () => {
  //BrowseRouter proporciona contexto para navegar basado a URLs
  //Routes envuelve las rutas (route) correspondientes
  //Siempre debe de existir solo un BrowserRouter, Routes y Route jerárquicamente

  //El path nos permite definir el nombre de la ruta en la barra de navegación
  //con asterisco le indicamos a dónde dirigirse en caso de no existir dichos elementos anteriores
  //en este caso "pages/NotFound.jsx"
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;