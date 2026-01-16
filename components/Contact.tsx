import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section contactSection">
      <div className="container">
        {/* ❌ keep top heading styles as-is (NOT Poppins) */}
        <Reveal>
          <p className="eyebrow">CONTACT</p>
          <h2 className="h2">Let’s start your transformation.</h2>
          <p className="p">Send a message and we’ll help you choose the right plan.</p>
        </Reveal>

        <div className="sp20" />

        <div className="contactGrid">
          {/* LEFT CARD */}
          <Reveal>
            <div className="card contactInfoCard lift">
              <div className="contactHead">
                <h3 className="contactTitle poppins">Gym Details</h3>
                <p className="contactSmall poppins">
                  Visit us or message anytime. We usually reply within a few hours.
                </p>
              </div>

              <div className="sep contactSep" />

              <div className="contactMeta">
                <div className="metaRow poppins">
                  <span className="metaIcon">📍</span>
                  <span>Main Road, City Center</span>
                </div>
                <div className="metaRow poppins">
                  <span className="metaIcon">🕒</span>
                  <span>Mon–Sun: 6:00 AM – 12:00 AM</span>
                </div>
                <div className="metaRow poppins">
                  <span className="metaIcon">📞</span>
                  <span>+92 300 1234567</span>
                </div>
              </div>

              <div className="contactGrow" />

              <a className="btn btnPrimary contactPlanBtn poppins" href="#plans">
                View Plans
              </a>
            </div>
          </Reveal>

          {/* RIGHT CARD */}
          <Reveal>
            <div className="card contactFormCard lift">
              <h3 className="contactTitle poppins">Send Message</h3>

              <div className="sp14" />

              <div className="row">
                <input className="input poppins" placeholder="Full Name" />
                <input className="input poppins" placeholder="Phone Number" />
              </div>

              <div className="sp14" />

              <input className="input poppins" placeholder="Email (optional)" />

              <div className="sp14" />

              <textarea className="textarea poppins" placeholder="Your message..." />

              <div className="formActions">
                <button className="btn btnPrimary submitBtn poppins">Submit</button>
                <a className="btn btnGhost poppins" href="#plans">
                  See Plans
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
