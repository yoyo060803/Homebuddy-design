import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import AdminAvailability from "./pages/AdminAvailability";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import About from "./pages/About";
import Careers from "./pages/Careers";
import ThankYou from "./pages/ThankYou";
import AdminCoupons from "./pages/AdminCoupons";

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Navigation />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/admin" element={<AdminAvailability />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/about" element={<About />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/thank-you" element={<ThankYou />} />
              <Route path="/admin/coupons" element={<AdminCoupons />} />
              
              {/* Redirects for old service routes */}
              <Route path="/services/cleaning" element={<Navigate to="/services" replace />} />
              <Route path="/services/lawn" element={<Navigate to="/services" replace />} />
              <Route path="/services/packing" element={<Navigate to="/services" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;