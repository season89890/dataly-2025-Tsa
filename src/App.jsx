import React from "react";
import "./App.css";

import Analytics from "./Components/Analytics";
import Products from "./Components/Products";
import Footer from "./Components/Footer";
import Testimonial from "./Components/Testimonial";
import Navbar from "./Components/Navbar";
import Newsletter from "./components/Newsletter";
import Hero from "./Components/Hero";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Analytics />
      <Newsletter />
      <Products />
      <Testimonial />
      <Footer />
    </div>
  );
}

export default App;
