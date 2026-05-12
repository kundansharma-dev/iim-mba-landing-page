function Testimonials() {
    return (
        <section className="testimonials">
            <h2 className="section-title">Student Outcomes</h2>

            <div className="testimonial-grid">

                <div className="testimonial-card">
                    <div className="quote">“</div>
                    <p>
                        The program gave me a structured understanding of data-driven decision making.
                        It helped me transition from an operational role to a product-focused career path
                        with greater strategic responsibility.
                    </p>
                    <div className="user">
                        <h4>Rahul Verma</h4>
                        <span>Product Manager</span>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="quote">“</div>
                    <p>
                        The weekend format and case-study driven learning approach allowed me to
                        upskill without stepping away from my professional commitments.
                        It significantly improved my analytical thinking in business contexts.
                    </p>
                    <div className="user">
                        <h4>Priya Sharma</h4>
                        <span>Business Analyst</span>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="quote">“</div>
                    <p>
                        Beyond academics, the exposure to peer discussions and mentorship sessions
                        helped me refine my leadership perspective and expand my professional network
                        across industries.
                    </p>
                    <div className="user">
                        <h4>Amit Singh</h4>
                        <span>Strategy Consultant</span>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Testimonials;