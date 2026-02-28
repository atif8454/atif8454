import "../styles/comparison.css";

export default function ComparisonTable() {
  return (
    <section id="comparison" className="ct-section">

      <div className="ct-header">
        <h2>Comparative Educational Frameworks</h2>
        <p>
          A multidimensional analysis of how different eras structured
          authority, evaluation, accessibility, and knowledge ecosystems.
        </p>
      </div>

      <div className="ct-table">

        {/* HEADER ROW */}
        <div className="ct-row ct-head">
          <div className="ct-col ct-category">Analytical Lens</div>
          <div className="ct-col ct-ancient-head">Classical Paradigm</div>
          <div className="ct-col ct-modern-head">Contemporary Paradigm</div>
        </div>

        {/* ROWS */}

        <div className="ct-row">
          <div className="ct-col ct-category">Core Intention</div>
          <div className="ct-col ct-ancient">
            Cultivation of inner wisdom, ethical alignment, and disciplined character.
          </div>
          <div className="ct-col ct-modern">
            Development of specialised skills aligned with economic and technological systems.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Source of Authority</div>
          <div className="ct-col ct-ancient">
            Revered mentors and lineage-based intellectual traditions.
          </div>
          <div className="ct-col ct-modern">
            Institutional governance, peer review, and regulatory accreditation.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Knowledge Validation</div>
          <div className="ct-col ct-ancient">
            Experiential insight, dialogue, and interpretive mastery.
          </div>
          <div className="ct-col ct-modern">
            Empirical research, data analysis, and replicable methodologies.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Learning Structure</div>
          <div className="ct-col ct-ancient">
            Personalised mentorship within immersive residential settings.
          </div>
          <div className="ct-col ct-modern">
            Modular curriculum delivered across physical and digital platforms.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Evaluation System</div>
          <div className="ct-col ct-ancient">
            Continuous observation and character-based assessment.
          </div>
          <div className="ct-col ct-modern">
            Standardised testing, grading scales, and performance analytics.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Knowledge Access</div>
          <div className="ct-col ct-ancient">
            Restricted to select communities under guided transmission.
          </div>
          <div className="ct-col ct-modern">
            Broad access through global networks and digital dissemination.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Temporal Outlook</div>
          <div className="ct-col ct-ancient">
            Long-term intellectual and spiritual continuity.
          </div>
          <div className="ct-col ct-modern">
            Rapid adaptability to evolving socio-economic landscapes.
          </div>
        </div>

        <div className="ct-row">
          <div className="ct-col ct-category">Societal Integration</div>
          <div className="ct-col ct-ancient">
            Education embedded within community life and cultural preservation.
          </div>
          <div className="ct-col ct-modern">
            Education integrated with industry, policy, and global markets.
          </div>
        </div>

      </div>

    </section>
  );
}