const items = [
  {
    portrait: "/assets/testimonialportrait1.png",
    quote: "Martin is a great guy! Highly recommended!",
    author: "— LaMelo B., Point Guard, Charlotte Hornets",
  },
  {
    portrait: "/assets/testimonialportrait2.png",
    quote: "Martin solves problems and gets things done.",
    author: "— Victor W, Forward-Center at S.A Spurs",
  },
  {
    portrait: "/assets/testimonialportrait.png",
    quote: "Martin is one of the fastest and toughest guys I know.",
    author: "— Jacob I. Professional Runner",
  },
];

export function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <h2>Testimonials</h2>
        <div className="testimonials-list">
          {items.map((t, i) => (
            <article className="testimonial" key={i}>
              <div className="testimonial__portrait">
                <img src={t.portrait} alt="" width={80} height={80} />
              </div>
              <blockquote className="testimonial__quote">{t.quote}</blockquote>
              <footer className="testimonial__author">{t.author}</footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
