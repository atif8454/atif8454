import "../styles/mindmap.css";

export default function MindMap() {
  return (
    <section id="mindmap" className="mindmap-section">

      <div className="mindmap-header">
        <h2>Comparative Knowledge Architecture</h2>
        <p>
          A layered examination of how different eras conceptualised
          purpose, authority, transmission, and institutional design in education.
        </p>
      </div>

      <div className="mindmap-grid">

        {/* PURPOSE */}
        <div className="mindmap-card">
          <div className="card-title">Purpose & Vision</div>

          <div className="card-columns">

            <div className="column ancient">
              <h4>Classical Orientation</h4>
              <ul>
                <li>Formation of ethical consciousness</li>
                <li>Integration of intellect and spirituality</li>
                <li>Preparation for social duty and harmony</li>
                <li>Self-mastery as foundational success</li>
                <li>Holistic development of mind and conduct</li>
                <li>Learning aligned with cosmic order</li>
                <li>Inner clarity before external achievement</li>
                <li>Education as a path of wisdom</li>
              </ul>
            </div>

            <div className="column modern">
              <h4>Contemporary Orientation</h4>
              <ul>
                <li>Skill acquisition for economic systems</li>
                <li>Innovation and technological advancement</li>
                <li>Global workforce preparedness</li>
                <li>Competitive performance metrics</li>
                <li>Problem-solving and analytical reasoning</li>
                <li>Career acceleration pathways</li>
                <li>Measurable productivity outcomes</li>
                <li>Education as growth infrastructure</li>
              </ul>
            </div>

          </div>
        </div>

        {/* KNOWLEDGE STRUCTURE */}
        <div className="mindmap-card">
          <div className="card-title">Knowledge Structure</div>

          <div className="card-columns">

            <div className="column ancient">
              <h4>Classical Orientation</h4>
              <ul>
                <li>Oral preservation and memory culture</li>
                <li>Symbolic and metaphysical frameworks</li>
                <li>Teacher-centered interpretation</li>
                <li>Contextual and situational wisdom</li>
                <li>Integration of arts, science, and philosophy</li>
                <li>Experiential internalisation of teachings</li>
                <li>Dialogue-based clarification</li>
                <li>Knowledge guarded within scholarly circles</li>
              </ul>
            </div>

            <div className="column modern">
              <h4>Contemporary Orientation</h4>
              <ul>
                <li>Written and digital repositories</li>
                <li>Empirical and experimental validation</li>
                <li>Peer-reviewed knowledge production</li>
                <li>Specialised disciplinary segmentation</li>
                <li>Data-driven knowledge refinement</li>
                <li>Cloud-based information access</li>
                <li>Cross-border academic collaboration</li>
                <li>Open-source dissemination models</li>
              </ul>
            </div>

          </div>
        </div>

        {/* INSTITUTIONAL SYSTEMS */}
        <div className="mindmap-card">
          <div className="card-title">Institutional Systems</div>

          <div className="card-columns">

            <div className="column ancient">
              <h4>Classical Orientation</h4>
              <ul>
                <li>Small-scale residential learning hubs</li>
                <li>Mentor-disciple relational continuity</li>
                <li>Community-supported scholarship</li>
                <li>Limited access and structured entry</li>
                <li>Knowledge embedded in daily living</li>
                <li>Personalised guidance models</li>
                <li>Decentralised academic clusters</li>
                <li>Tradition-sustained intellectual lineage</li>
              </ul>
            </div>

            <div className="column modern">
              <h4>Contemporary Orientation</h4>
              <ul>
                <li>Mass-scale educational infrastructure</li>
                <li>Standardised administrative governance</li>
                <li>Public-private institutional diversity</li>
                <li>Regulatory accreditation systems</li>
                <li>Global university networks</li>
                <li>Hybrid and remote learning platforms</li>
                <li>Industry-integrated research models</li>
                <li>Credential-based recognition structures</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}