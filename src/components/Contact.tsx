export function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <h2>Contact</h2>
        <p className="section-intro">
          Send a message - I&apos;ll get back to you as soon as I can.
        </p>
        <form
          className="contact-form"
          action="https://formsubmit.co/2cda2b5878a2d2b95a1c1c20db6341eb"
          method="POST"
        >
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required />

          <button type="submit" className="btn-submit">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
