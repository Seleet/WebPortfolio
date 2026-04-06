export function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <h2>Portfolio</h2>

        <article className="project project--reversed">
          <div className="project-text">
            <h3>Megadev Ubuntu Server and Megadev.se</h3>
            <p>
              After taking courses in databases and ASP.NET Web API, I wanted
              to run what I had learned in a real environment instead of
              keeping the API and database only on my machine. I looked at Azure
              but decided it would be cheaper and more interesting to buy a small
              PC on Tradera and run Ubuntu Server. I picked up an HP EliteDesk
              for little money. To make it reachable from the internet I bought
              a DNS address from Strato. My old router turned out to be
              underpowered and flaky, so I replaced it and spent time getting
              the settings right. I registered the domain Megadev.se and set
              everything up as securely as I could: nginx in front of ASP.NET on
              the home server, with my own domain.
            </p>
            <p>
              The project is still in an early phase. I have bigger plans to use
              this server as the backend for future web and mobile app projects.
            </p>
            <div className="project-links">
              <a
                href="https://www.megadev.se/"
                target="_blank"
                rel="noopener noreferrer"
                className="project-links__btn btn btn--primary"
              >
                Live demo
              </a>
              <a
                href="https://github.com/Seleet"
                target="_blank"
                rel="noopener noreferrer"
                className="project-links__btn btn"
              >
                <img
                  src="/assets/githubsmall.png"
                  alt=""
                  className="project-links__icon"
                  aria-hidden={true}
                />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="project-image">
            <img
              src="/assets/serverproject.png"
              alt="Megadev.se home server and domain setup"
            />
          </div>
        </article>

        <article className="project">
          <div className="project-text">
            <h3>400m pace car</h3>
            <p>
              In track and field, pace-setting—from human hares to modern
              wavelights (LED systems that move around a 200m/400m track)—helps
              runners hold the perfect tempo and break records. Wavelights have
              been debated as a factor in the recent surge of world records:
              when the pace is set right, you avoid building lactate too early
              and can run with confidence. The downside is that this technology
              is cumbersome to install, often semi-permanent, and outdoors it is
              weather-sensitive and at risk of theft or damage.
            </p>
            <p>
              My alternative is a personal pace car: a small vehicle you place
              on the track and set to your exact target pace. It is cheaper,
              mobile, and easy to set up. I am building it from a converted RC
              car, using sensors, cameras, and custom software to follow the
              lane and maintain speed.
            </p>
            <div className="project-links">
              <a
                href="#portfolio"
                className="project-links__btn btn project-links__btn--muted"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
              >
                Live demo (coming soon)
              </a>
              <a
                href="https://github.com/Seleet"
                target="_blank"
                rel="noopener noreferrer"
                className="project-links__btn btn"
              >
                <img
                  src="/assets/githubsmall.png"
                  alt=""
                  className="project-links__icon"
                  aria-hidden={true}
                />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="project-image">
            <img
              src="/assets/trackpacer.png"
              alt="400m pace car RC vehicle on track"
            />
          </div>
        </article>

        <article className="project project--reversed">
          <div className="project-text">
            <h3>JsAzureC# Zoo</h3>
            <p>
              My first website for the Web Development course: the assignment
              was to build a zoo site. I went for a Jurassic Park angle with a
              dinosaur theme, and squeezed in some web-dev and .NET references
              in the logotype and name, plus a bit of over-the-top humour. The
              project taught me to work with custom fonts, a navbar, hover
              effects, grid layout, lists, tables, forms, and an embedded Google
              Maps map.
            </p>
            <div className="project-links">
              <a
                href="https://www.megadev.se/projects/basic/lessons/zoo/"
                target="_blank"
                rel="noopener noreferrer"
                className="project-links__btn btn btn--primary"
              >
                Live demo
              </a>
              <a
                href="https://github.com/Seleet/MegaDev/tree/main/frontend/portfolio/projects/basic/lessons/zoo"
                target="_blank"
                rel="noopener noreferrer"
                className="project-links__btn btn"
              >
                <img
                  src="/assets/githubsmall.png"
                  alt=""
                  className="project-links__icon"
                  aria-hidden={true}
                />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="project-image">
            <img
              src="/assets/jurassicpark2.png"
              alt="JsAzureC# Zoo – zoo site with dinosaur theme"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
