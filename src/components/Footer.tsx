import { WeatherWidget } from "./WeatherWidget";

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <p className="footer-copyright">© 2026 Martin Selin</p>
        <a
          href="https://github.com/Seleet"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social__link"
          aria-label="GitHub"
        >
          <img src="/assets/github.png" alt="" />
        </a>
        <a
          href="https://www.linkedin.com/in/martin-selin-3b7b2937b/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social__link footer-social__link--linkedin"
          aria-label="LinkedIn"
        >
          <img src="/assets/linkedin.png" alt="" />
        </a>
        <WeatherWidget />
      </div>
    </footer>
  );
}
