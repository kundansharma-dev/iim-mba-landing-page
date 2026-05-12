import {
  FaGraduationCap,
  FaLaptop,
  FaBrain,
  FaUniversity,
  FaChartLine,
  FaUsers
} from "react-icons/fa";

function Features() {

  const data = [
    {
      icon: <FaLaptop />,
      title: "Live Weekend Classes",
      desc: "Interactive live online sessions designed for working professionals."
    },
    {
      icon: <FaUniversity />,
      title: "IIM Alumni Status",
      desc: "Become part of the prestigious IIM Sirmaur alumni network."
    },
    {
      icon: <FaGraduationCap />,
      title: "24-Month MBA Program",
      desc: "Flexible MBA structure with industry-focused learning experience."
    },
    {
      icon: <FaUsers />,
      title: "Campus Immersion",
      desc: "Networking sessions and real campus experience at IIM Sirmaur."
    },
    {
      icon: <FaBrain />,
      title: "AI Powered Finance",
      desc: "Learn modern finance with AI-driven decision-making tools."
    },
    {
      icon: <FaChartLine />,
      title: "AI Powered Marketing",
      desc: "Master advanced digital & AI-powered marketing strategies."
    }
  ];

  return (
    <section className="features" id="features">

      {/* SECTION TITLE */}
      <h2 className="section-title">
        Program Features
      </h2>

      {/* GRID */}
      <div className="feature-grid">

        {data.map((item, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;