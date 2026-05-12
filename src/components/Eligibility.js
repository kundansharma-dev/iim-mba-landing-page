function Eligibility() {
  return (
    <section className="eligibility" id="eligibility">

      {/* TITLE */}
      <h2 className="section-title">
        Eligibility & Important Dates
      </h2>

      {/* GRID */}
      <div className="eligibility-grid">

        <div className="eligibility-card">
          <div>🎓 Bachelor's Degree</div>
          <div>(Minimum 50%)</div>
        </div>

        <div className="eligibility-card">
          <div>💼 Work Experience</div>
          <div>Minimum 2 Years</div>
        </div>

        <div className="eligibility-card">
          <div>📅 Application Deadline</div>
          <strong>31 July 2026</strong>
        </div>

        <div className="eligibility-card">
          <div>📞 Contact</div>
          <strong>+91 98765 43210</strong>
        </div>

      </div>

    </section>
  );
}

export default Eligibility;