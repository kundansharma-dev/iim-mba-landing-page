function LeadForm() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
  };

  return (
    <section className="lead-form" id="form">

      <div className="form-container">

        <h2>
          Download Free Brochure
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            required
            autoComplete="name"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            autoComplete="email"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            autoComplete="tel"
          />

          <input
            type="text"
            placeholder="Current Designation"
            required
          />

          <input
            type="number"
            placeholder="Years of Experience"
            required
            min="0"
          />

          <button type="submit">
            Submit Application
          </button>

        </form>

      </div>

    </section>
  );
}

export default LeadForm;