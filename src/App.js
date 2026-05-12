import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Eligibility from "./components/Eligibility";
import LeadForm from "./components/LeadForm";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN LANDING PAGE SECTIONS */}
      <main>

        <Hero />
        <Features />
        <Eligibility />
        <LeadForm />
        <Testimonials />
        <FAQ />

      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default App;