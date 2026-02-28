import "../styles/Lines.css";

export default function Lines() {
  return (
    <section id="mindmap" className="mindmap-section">

      <div className="mindmap-header">
        <h2>Conceptual Architecture</h2>
        <p>
          A comparative mapping of foundational principles that shape
          traditional learning cultures and contemporary knowledge systems.
        </p>
      </div>

      <div className="mindmap-wrapper">

        {/* Center Core */}
        <div className="core-node">
          Educational Philosophy
        </div>

        {/* LEFT SIDE – Classical */}
        <div className="cluster left-cluster">
          <div className="node classical">Moral & Character Formation</div>
          <div className="node classical">Immersive Apprenticeship</div>
          <div className="node classical">Memory & Reflection Practices</div>
          <div className="node classical">Community-Embedded Learning</div>
        </div>

        {/* RIGHT SIDE – Contemporary */}
        <div className="cluster right-cluster">
          <div className="node contemporary">Performance Analytics</div>
          <div className="node contemporary">Digital Knowledge Networks</div>
          <div className="node contemporary">Standardised Curriculum Models</div>
          <div className="node contemporary">Global Competency Alignment</div>
        </div>

        {/* Connector Lines */}
        <div className="connector left-line"></div>
        <div className="connector right-line"></div>

      </div>

    </section>
  );
}