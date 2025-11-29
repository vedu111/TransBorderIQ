import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import RouteDetails from "./pages/RouteDetails";
import Compliance from "./pages/Compliance";
import Landing from "./pages/Landing";
import Receipt from "./pages/Receipt";
import RouteLoader from "./components/RouteLoader";
import PrintableReceipt from "./pages/PrintableReceipt";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Standalone printable route (no shared layout for clean printing) */}
        <Route path="/printable-receipt" element={<PrintableReceipt />} />

        {/* Wildcard route acts as layout wrapper for all other paths */}
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-black text-gray-100">
              <Navbar />
              {/* RouteLoader can manage loading states / transitions */}
              <RouteLoader>
                <Routes>
                  {/* Landing page (root) */}
                  <Route path="/" element={<Landing />} />
                  {/* Compliance module UI */}
                  <Route path="/compliance" element={<Compliance />} />
                  {/* Planning workflow */}
                  <Route path="/plan" element={<Home />} />
                  {/* Informational pages */}
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  {/* Dynamic route for ranked route details */}
                  <Route path="/route/:rank" element={<RouteDetails />} />
                  {/* Standard receipt view */}
                  <Route path="/receipt" element={<Receipt />} />
                </Routes>
              </RouteLoader>
            </div>
          }
        />
      </Routes>
    </Router>
  );
};


export default App;
