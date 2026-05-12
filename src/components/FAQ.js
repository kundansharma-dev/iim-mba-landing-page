import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FAQ() {
    const faqData = [
        {
            category: "Program",
            question: "Is the MBA fully online?",
            answer: "Yes, classes are conducted online with live weekend sessions and recordings."
        },
        {
            category: "Certification",
            question: "Will I receive IIM Alumni Status?",
            answer: "Yes, eligible students receive official alumni status after completion."
        },
        {
            category: "Campus",
            question: "Are campus immersion sessions included?",
            answer: "Yes, students get exclusive on-campus immersion and networking events."
        },
        {
            category: "Duration",
            question: "What is the duration of the program?",
            answer: "The program duration is 12–18 months depending on specialization."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);
    const [search, setSearch] = useState("");

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const filteredFAQ = faqData.filter((item) =>
        item.question.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="ultra-faq" id="faq">

            {/* HEADER */}
            <div className="faq-header-box">
                <h2>Frequently Asked Questions</h2>

                <input
                    type="text"
                    placeholder="Search your question..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* LIST */}
            <div className="faq-list">

                {filteredFAQ.length === 0 ? (
                    <p style={{ textAlign: "center", opacity: 0.7 }}>
                        No results found
                    </p>
                ) : (
                    filteredFAQ.map((item, index) => (
                        <div className="faq-item" key={index}>

                            {/* QUESTION */}
                            <div
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >
                                <div>
                                    <span className="faq-tag">{item.category}</span>
                                    <h3>{item.question}</h3>
                                </div>

                                <motion.div
                                    animate={{ rotate: activeIndex === index ? 45 : 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="icon"
                                >
                                    +
                                </motion.div>
                            </div>

                            {/* ANSWER */}
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        className="faq-answer"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <p>{item.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </div>
                    ))
                )}

            </div>

        </section>
    );
}

export default FAQ;