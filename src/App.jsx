import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Desktop2 from "./pages/Desktop2.jsx";
import Desktop3 from "./pages/Desktop3.jsx";
import Frame45 from "./pages/Frame45.jsx"; // This will be used as a modal content

const App = () => {
  return (
    <Router>
      <Navbar />
      <main className="pt-[68px]"> {/* Adjust padding-top based on navbar height */}
        <Routes>
          <Route path="/" element={<Desktop2 />} />
          <Route path="/listings" element={<Desktop3 />} />
          {/* Frame45 is now modal content, not a direct route */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
