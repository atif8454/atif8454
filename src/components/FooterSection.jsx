import "../styles/footer.css";

export default function FooterSection() {
  return (
    <footer className="ft-section">

      <div className="ft-container">

        <div className="ft-topline">
          A Comparative Inquiry into <span>Ancient & Modern Education Systems</span> —
          Bridging Civilizational Wisdom with Contemporary Intelligence
        </div>

        <div className="ft-card">

          <div className="ft-left">
            <h3>Academic Submission</h3>

            <div className="ft-detail">
              <span>Student Name</span>
              <p>Atif Nizam khan</p>
            </div>

            <div className="ft-detail">
              <span>Roll Number</span>
              <p>25AI46</p>
            </div>

            <div className="ft-detail">
              <span>Programme</span>
              <p>AIML 1</p>
            </div>

            <div className="ft-detail">
              <span>Course</span>
              <p>Indian Knowledge Systems (IKS)</p>
            </div>
          </div>

          <div className="ft-right">
            <h4>Research Focus</h4>
            <p>
              This project presents a conceptual and structural comparison
              between classical mentorship-based knowledge traditions and
              contemporary data-driven educational frameworks shaped by
              globalisation and artificial intelligence.
            </p>

            <div className="ft-badge">
              Academic Session 2026
            </div>
          </div>

        </div>

        <div className="ft-bottom">
          © 2026 — Developed for Academic Evaluation & Conceptual Study
        </div>

      </div>

    </footer>
  );
}