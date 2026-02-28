import "../styles/philosophy.css";

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="ph-section">

      <div className="ph-header">
        <h2>Philosophical Orientations</h2>
        <p>
          An exploration of the conceptual beliefs that define how
          knowledge, authority, and human potential are understood
          within different educational epochs.
        </p>
      </div>

      <div className="ph-grid">

        {/* Classical Block 1 */}
        <div className="ph-card ancient">
          <span className="ph-tag">Classical — Ontology</span>
          <h3>Reality as Interconnected Order</h3>
          <p>
            Knowledge was rooted in the belief that existence forms
            an integrated whole. Education aimed to align the learner
            with moral, natural, and cosmic harmony rather than
            isolate disciplines into fragmented domains.
          </p>
        </div>

        {/* Classical Block 2 */}
        <div className="ph-card ancient">
          <span className="ph-tag">Classical — Epistemology</span>
          <h3>Wisdom through Experience</h3>
          <p>
            Truth emerged from lived practice, reflection, and
            mentorship. Intellectual authority derived from
            disciplined insight rather than institutional certification.
          </p>
        </div>

        {/* Classical Block 3 */}
        <div className="ph-card ancient">
          <span className="ph-tag">Classical — Ethics</span>
          <h3>Character before Competence</h3>
          <p>
            The moral formation of the learner was prioritised above
            technical skill. Virtue, restraint, and social duty were
            considered inseparable from intellectual achievement.
          </p>
        </div>

        {/* Contemporary Block 1 */}
        <div className="ph-card modern">
          <span className="ph-tag">Contemporary — Rational Inquiry</span>
          <h3>Knowledge through Verification</h3>
          <p>
            Modern education is anchored in scientific reasoning,
            systematic experimentation, and peer evaluation as the
            foundation of credible knowledge production.
          </p>
        </div>

        {/* Contemporary Block 2 */}
        <div className="ph-card modern">
          <span className="ph-tag">Contemporary — Progressivism</span>
          <h3>Adaptation & Innovation</h3>
          <p>
            Educational systems are structured to foster creativity,
            adaptability, and technological fluency in response to
            rapidly evolving global environments.
          </p>
        </div>

        {/* Contemporary Block 3 */}
        <div className="ph-card modern">
          <span className="ph-tag">Contemporary — Inclusivity</span>
          <h3>Expanded Access to Learning</h3>
          <p>
            Institutional frameworks emphasise equality, diversity,
            and digital connectivity to broaden participation and
            reduce structural barriers.
          </p>
        </div>

      </div>

    </section>
  );
}