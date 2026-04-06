export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I&apos;m <span className="hero-name">Martin</span>
            </h1>
            <div className="hero-portrait">
              <img
                src="/assets/portr.png"
                alt="Portrait picture of Martin Selin"
              />
            </div>
            <p>
              <span className="hero-highlight">.NET</span> student focused on{" "}
              <span className="hero-accent">ASP.NET</span> Core &{" "}
              <span className="hero-accent">Azure</span>
            </p>
            <p>
              I build <span className="hero-emphasis">real</span> projects and
              run my own <span className="hero-emphasis">server</span>{" "}
              environment.
            </p>
            <div className="hero-buttons">
              <a
                href="#about"
                className="hero-buttons__btn btn btn--primary"
              >
                Learn more about me
              </a>
              <a
                href="/assets/cv.pdf"
                className="hero-buttons__btn btn"
                download="Martin_Selin_CV.pdf"
              >
                Download CV
              </a>
              <a href="#contact" className="hero-buttons__btn btn">
                Contact me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
