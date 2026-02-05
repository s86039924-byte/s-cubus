import React, { useState } from "react";
import "./contact-us.css";

type InquiryForm = {
  fullName: string;
  phone: string;
  email: string;
  message: string;
};

const ContactUs: React.FC = () => {
  const [form, setForm] = useState<InquiryForm>({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  });

  const onChange =
    (key: keyof InquiryForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((p) => ({ ...p, [key]: e.target.value }));
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Inquiry submitted:", form);
    alert("Inquiry submitted! We'll contact you within 24 hours.");
    setForm({ fullName: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="cu-page">
      <div className="cu-container">
        <section className="cu-hero">
          <h1 className="cu-hero__title">Get in Touch</h1>
          <p className="cu-hero__subtitle">
            We are here to guide your path to success in JEE, NEET, and Olympiads.
            <br />
            Reach out to our expert counselors or visit our centers.
          </p>
        </section>

        <section className="cu-quick">
          <a className="cu-quickCard" href="#">
            <div className="cu-quickIcon">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div className="cu-quickText">
              <div className="cu-quickSmall">Talk to us</div>
              <div className="cu-quickBold">Call Support</div>
            </div>
          </a>

          <a className="cu-quickCard" href="#">
            <div className="cu-quickIcon">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div className="cu-quickText">
              <div className="cu-quickSmall">Send an email</div>
              <div className="cu-quickBold">Email Us</div>
            </div>
          </a>

          <a className="cu-quickCard" href="#">
            <div className="cu-quickIcon cu-quickIcon--green">
              <span className="material-symbols-outlined">chat</span>
            </div>
            <div className="cu-quickText">
              <div className="cu-quickSmall">Chat now</div>
              <div className="cu-quickBold cu-quickBold--green">WhatsApp Inquiry</div>
            </div>
          </a>
        </section>

        <section className="cu-main">
          <div className="cu-formCard">
            <div className="cu-formHead">
              <h2 className="cu-formTitle">Send an Inquiry</h2>
              <p className="cu-formSub">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>

            <form className="cu-form" onSubmit={onSubmit}>
              <label className="cu-field">
                <span className="cu-label">Full Name</span>
                <input
                  className="cu-input"
                  type="text"
                  placeholder="Enter student or parent name"
                  value={form.fullName}
                  onChange={onChange("fullName")}
                />
              </label>

              <div className="cu-row2">
                <label className="cu-field">
                  <span className="cu-label">Phone Number</span>
                  <input
                    className="cu-input"
                    type="tel"
                    placeholder="+91"
                    value={form.phone}
                    onChange={onChange("phone")}
                  />
                </label>

                <label className="cu-field">
                  <span className="cu-label">Email Address</span>
                  <input
                    className="cu-input"
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={onChange("email")}
                  />
                </label>
              </div>

              <label className="cu-field">
                <span className="cu-label">How can we help?</span>
                <textarea
                  className="cu-textarea"
                  rows={4}
                  placeholder="Tell us about the course you are interested in..."
                  value={form.message}
                  onChange={onChange("message")}
                />
              </label>

              <button className="cu-btnPrimary" type="submit">
                <span>Send Inquiry</span>
                <span className="material-symbols-outlined cu-sendIcon">send</span>
              </button>
            </form>
          </div>

          <div className="cu-right">
            <div className="cu-map">
              <iframe
                title="S-CUBUS Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14092.755951428248!2d77.0130874!3d28.597177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3b8a8cb2e5b%3A0x2f7f75e5f0cb55b8!2sSector%2012%20Dwarka%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1707044000000"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <button
                className="cu-mapBtn"
                type="button"
                onClick={() =>
                  window.open(
                "https://goo.gl/maps/eK1d4a8JL7ARdDRd6",
                "_blank"
              )
            }
              >
                View Full Map
              </button>
            </div>

            <div className="cu-centers">
              <div className="cu-centersTitle">
                <span className="material-symbols-outlined">apartment</span>
                <h3>Our Centers</h3>
              </div>

              <div className="cu-centerCard cu-centerCard--primary">
                <div className="cu-centerTop">
                  <div>
                    <div className="cu-centerName">Main Campus - Science City</div>
                    <div className="cu-tag cu-tag--primary">Headquarters</div>
                  </div>
                </div>

                <div className="cu-centerInfo">
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">location_on</span>
                  <span>
                    Floor No.: Third Floor<br />
                    Building No./Flat No.: Plot No. 46, Block No. B<br />
                    Road/Street: Sector 12<br />
                    Locality/Sub Locality: Sector 12 Dwarka<br />
                    City/Town/Village: New Delhi<br />
                    District: South East Delhi<br />
                    State: Delhi<br />
                    PIN Code: 110076
                  </span>
                  </div>
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">schedule</span>
                    <span>Mon-Sat: 9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">call</span>
                    <span>+91 98765 43210</span>
                  </div>
                </div>
              </div>

              <div className="cu-centerCard cu-centerCard--accent">
                <div className="cu-centerTop">
                  <div>
                    <div className="cu-centerName">Downtown Branch</div>
                    <div className="cu-tag cu-tag--accent">Foundation Center</div>
                  </div>
                </div>

                <div className="cu-centerInfo">
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">location_on</span>
                    <span>45 Knowledge Park, Central Business District</span>
                  </div>
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">schedule</span>
                    <span>Mon-Sat: 10:00 AM - 7:00 PM</span>
                  </div>
                  <div className="cu-infoRow">
                    <span className="material-symbols-outlined">call</span>
                    <span>+91 98765 12345</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="cu-cta">
        <div className="cu-ctaGlow cu-ctaGlow--right" />
        <div className="cu-ctaGlow cu-ctaGlow--left" />

        <div className="cu-ctaInner">
          <h2>Visit Us for a Counseling Session</h2>
          <p>
            Not sure which course is right for you? Our academic experts are here to help you chart your path to top
            colleges. Walk into any of our centers for a free personalized roadmap.
          </p>

          <div className="cu-ctaActions">
            <button className="cu-ctaPrimary" type="button">
              Book a Session
            </button>
            <button className="cu-ctaGhost" type="button">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
