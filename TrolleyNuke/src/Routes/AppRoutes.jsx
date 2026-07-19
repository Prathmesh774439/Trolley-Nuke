
// import React from 'react'
import {Routes,Route} from "react-router";
import Login from './../components/Login';
import Register from './../components/Register';
import Home from "../components/Home";
import About from "../components/About";
import Shop from "../components/Shop";

const AppRoutes = () => {
  return (
       <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
  )
}

export default AppRoutes;
