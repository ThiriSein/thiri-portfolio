import ActionLink from "../components/ActionLink";

export default function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-label">06 / LET'S CONNECT</div>
        <h2>
          Let's build something <span>meaningful.</span>
        </h2>
        <p>
          Interested in my work or would like to connect? I'd love to hear from
          you.
        </p>
        <div className="actions">
          <ActionLink
            href="https://mail.google.com/mail/?view=cm&fs=1&to=thirisein24%40gmail.com&su=Portfolio%20inquiry"
            label="Email Me"
            variant="primary"
            openTab
          />
          <ActionLink
            href="https://www.linkedin.com/in/thiri-sein/"
            label="LinkedIn"
            variant="outline"
            openTab
          />
          <ActionLink
            href="https://github.com/ThiriSein"
            label="GitHub"
            variant="secondary"
            openTab
          />
        </div>
      </div>
    </section>
  );
}
