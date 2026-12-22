import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const contactEmail = "YOUR_EMAIL@example.com";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name.trim()}`
    );

    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    window.location.href =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-page">
      <div className="contact-header">
        <p className="contact-label">GET IN TOUCH</p>

        <h1>
          Contact Me<span>.</span>
        </h1>

        <p>
          Have a project idea or want to connect?
          Feel free to reach out!
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's Talk.</h2>

          <p>
            I'm always interested in learning opportunities,
            collaborations, and exciting web development projects.
          </p>

          <div className="contact-detail">
            <h3>📧 Email</h3>
            <a href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>

          <div className="contact-detail">
            <h3>💻 GitHub</h3>
            <p>Add your GitHub profile link here.</p>
          </div>

          <div className="contact-detail">
            <h3>🔗 LinkedIn</h3>

            <a
              href="https://www.linkedin.com/in/ansari-s-1530643bb/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect with me on LinkedIn ↗
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>

          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            rows="6"
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {error && (
            <p className="contact-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="contact-submit">
            Send Message →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;