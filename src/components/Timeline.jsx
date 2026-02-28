import "../styles/timeline.css";

export default function Timeline() {
  return (
    <section id="timeline" className="tl-section">

      <div className="tl-header">
        <h2>Historical Transitions in Education</h2>
        <p>
          Key intellectual and structural shifts that reshaped the
          philosophy, access, and delivery of education across eras.
        </p>
      </div>

      <div className="tl-container">

        <div className="tl-item">
          <div className="tl-content left">
            <span className="tl-date">c. 1500–500 BCE</span>
            <h3>Mentorship-Centric Learning</h3>
            <p>
              Knowledge transmitted through immersive guru-disciple
              traditions emphasising oral mastery, ethical discipline,
              and spiritual alignment.
            </p>
          </div>
          <div className="tl-dot"></div>
        </div>

        <div className="tl-item">
          <div className="tl-content right">
            <span className="tl-date">5th–12th Century</span>
            <h3>Scholastic Institutions</h3>
            <p>
              Emergence of organised centres of higher learning,
              fostering structured scholarship, debate, and
              philosophical inquiry.
            </p>
          </div>
          <div className="tl-dot"></div>
        </div>

        <div className="tl-item">
          <div className="tl-content left">
            <span className="tl-date">18th–19th Century</span>
            <h3>Formalised Curriculum Systems</h3>
            <p>
              Standardised syllabi, examination frameworks,
              and state-regulated schooling models began
              shaping modern institutional education.
            </p>
          </div>
          <div className="tl-dot"></div>
        </div>

        <div className="tl-item">
          <div className="tl-content right">
            <span className="tl-date">Late 20th Century</span>
            <h3>Globalisation of Knowledge</h3>
            <p>
              International academic exchange, research networks,
              and technological connectivity expanded the
              reach of higher education worldwide.
            </p>
          </div>
          <div className="tl-dot"></div>
        </div>

        <div className="tl-item">
          <div className="tl-content left">
            <span className="tl-date">21st Century</span>
            <h3>Digital & Intelligent Learning</h3>
            <p>
              AI-driven platforms, remote classrooms, and
              adaptive systems transformed knowledge delivery,
              accessibility, and evaluation.
            </p>
          </div>
          <div className="tl-dot"></div>
        </div>

      </div>

    </section>
  );
}