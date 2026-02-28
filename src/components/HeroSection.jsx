import "../styles/hero.css";

export default function HeroSection() {
  return (
    <section id="hero" className="hero">

      <div className="panel left">
        <div className="inner">
          <h1>
            Ancient Education
          </h1>

          <p className="subtitle">
            Education rooted in contemplation, ethical discipline,
            and holistic self-development — where wisdom preceded
            professional ambition.
          </p>

          <button className="btn left-btn">
            Heritage Knowledge Framework
          </button>
        </div>
      </div>

      <div className="panel right">
        <div className="inner">
          <h1>
            Modern Education
          </h1>

          <p className="subtitle">
            Structured, data-driven, and globally networked —
            designed to optimise outcomes, innovation,
            and scalable knowledge access.
          </p>

          <button className="btn right-btn">
            Digital & AI Knowledge Era
          </button>
        </div>
      </div>

      <div className="divider-line"></div>

      <div className="vs-badge">
        CONTINUUM
      </div>

    </section>
  );
}