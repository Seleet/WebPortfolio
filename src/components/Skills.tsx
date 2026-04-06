export function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <h2>Skills</h2>
        <p className="skills-intro">
          I am very driven and curious. I study .NET and web development
          full-time and keep building on the side. So far I have done courses
          in C# and .NET, databases, and web development; next up are Azure
          cloud (IaaS, PaaS, SaaS), DevOps and CI/CD, security, testing, and a
          degree project.
        </p>
        <p className="skills-intro">
          I focus on web, backend with .NET, and databases. I am also into
          Docker and Kubernetes and am reading{" "}
          <em>Modern Software Engineering</em> by David Farley.
        </p>
        <div className="skills-courses">
          <div className="skills-courses__block">
            <h3 className="skills-courses__title">Courses completed</h3>
            <ul className="skills-courses__list">
              <li>Self-leadership, basics</li>
              <li>Programming with C# and .NET, basics</li>
              <li>Database technology</li>
              <li>Programming with C# and .NET, continuation</li>
              <li>Self-leadership, continuation</li>
              <li>Web application development</li>
            </ul>
          </div>
          <div className="skills-courses__block">
            <h3 className="skills-courses__title">Upcoming courses</h3>
            <ul className="skills-courses__list">
              <li>Azure cloud development</li>
              <li>Security in cloud development</li>
              <li>Agile project management</li>
              <li>Work-based learning 1</li>
              <li>Testing</li>
              <li>Work-based learning 2</li>
              <li>Degree project</li>
            </ul>
          </div>
        </div>
        <div className="skills-content">
          <div className="skill-group">
            <div className="skill-group__logos">
              <img
                src="/assets/htmljscss.png"
                alt="HTML, CSS, JavaScript"
                className="skill-group__img"
              />
            </div>
            <h3 className="skill-group__title">Frontend</h3>
            <div className="skill-card">
              <span className="skill-card__name">HTML</span>
              <p className="skill-card__desc">
                Semantic structure, accessibility, layout
              </p>
              <p className="skill-card__context">
                Used in my portfolio and course assignments
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">CSS</span>
              <p className="skill-card__desc">
                Responsive layout, Grid and Flexbox
              </p>
              <p className="skill-card__context">
                Used in portfolio and school assignments
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">JavaScript</span>
              <p className="skill-card__desc">Vanilla JS, DOM, basics</p>
              <p className="skill-card__context">
                Used in course exercises and small projects
              </p>
            </div>
            <a href="#portfolio" className="skill-group__link">
              See HTML/CSS projects
            </a>
          </div>
          <div className="skill-group">
            <div className="skill-group__logos">
              <img src="/assets/csharp.png" alt="C#" className="skill-group__img" />
              <img src="/assets/asp.png" alt="ASP.NET" className="skill-group__img" />
              <img
                src="/assets/dotnetlogo.png"
                alt=".NET"
                className="skill-group__img"
              />
            </div>
            <h3 className="skill-group__title">Backend</h3>
            <div className="skill-card">
              <span className="skill-card__name">C#</span>
              <p className="skill-card__desc">
                Structured code, methods, OOP basics
              </p>
              <p className="skill-card__context">
                Used in console apps and backend practice projects
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">.NET</span>
              <p className="skill-card__desc">ASP.NET Core, Web API</p>
              <p className="skill-card__context">
                Used in school and personal projects
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">MVC</span>
              <p className="skill-card__desc">
                ASP.NET Core MVC, views, controllers
              </p>
              <p className="skill-card__context">
                Used in web applications and course projects
              </p>
            </div>
            <a href="#portfolio" className="skill-group__link">
              See C# projects
            </a>
          </div>
          <div className="skill-group">
            <div className="skill-group__logos">
              <img
                src="/assets/sqlserver.png"
                alt="SQL Server"
                className="skill-group__img"
              />
              <img src="/assets/ssms.png" alt="SSMS" className="skill-group__img" />
              <img src="/assets/docker.png" alt="Docker" className="skill-group__img" />
            </div>
            <h3 className="skill-group__title">Database</h3>
            <div className="skill-card">
              <span className="skill-card__name">SQL</span>
              <p className="skill-card__desc">Queries, tables, relationships</p>
              <p className="skill-card__context">
                Used with SQL Server in database exercises
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">SQL Server</span>
              <p className="skill-card__desc">Database design, T-SQL</p>
              <p className="skill-card__context">
                Used in school and lab environments
              </p>
            </div>
            <div className="skill-card">
              <span className="skill-card__name">Database design</span>
              <p className="skill-card__desc">Tables, keys, normalization</p>
              <p className="skill-card__context">Used in course projects</p>
            </div>
            <a href="#portfolio" className="skill-group__link">
              See SQL exercises
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
