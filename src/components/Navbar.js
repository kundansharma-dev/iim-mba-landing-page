function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        IIM Sirmaur
      </div>

      {/* NAV LINKS */}
      <div className="nav-links">
        <a href="#features">Programs</a>
        <a href="#eligibility">Eligibility</a>
        <a href="#form">Admissions</a>
        <a href="#footer">Contact</a>
      </div>

      {/* CTA BUTTON (IMPORTANT FIX) */}
      <a href="#form">
        <button className="apply-btn">
          Apply Now
        </button>
      </a>

    </nav>
  );
}

export default Navbar;