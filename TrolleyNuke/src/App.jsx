// import React from 'react'

import Navbar from "./components/Navbar";
import AppRoutes from "./Routes/AppRoutes";
import HeroBackground from "./components/HeroBackground";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="hero">
      <HeroBackground />
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
};

export default App;
