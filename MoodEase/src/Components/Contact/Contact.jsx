import React, { useState } from "react";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import "./Contact.css"; // Import the CSS file

function Contact() {
  const [isFaqOpen, setIsFaqOpen] = useState(null);

  const toggleFaq = (index) => {
    setIsFaqOpen(isFaqOpen === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I sign up for MoodEase?",
      answer:
        "You can sign up directly from our homepage by clicking the 'Get Started' button. The process is quick and simple, designed to get you started on your wellness journey right away.",
    },
    {
      question: "Is MoodEase completely free?",
      answer:
        "MoodEase offers a powerful free version with all of our core features, including mood tracking and AI companion chat. We may offer premium features in the future, but our core mission is to keep mental wellness accessible to everyone.",
    },
    {
      question: "Who can I contact for urgent mental health support?",
      answer:
        "If you are in crisis, please contact a professional helpline immediately. MoodEase is a wellness tool, not a substitute for professional help. We have a dedicated 'Helpline' section on our homepage with a list of resources.",
    },
  ];

  return (
    <div className="contact-page">
      {/* Header Section */}
      <section className="contact-header">
        <h1>Get in Touch</h1>
        <p>
          We'd love to hear from you. Whether you have a question, feedback, or
          a story to share, we're here to listen.
        </p>
      </section>

      {/* Contact Form & Info Section */}
      <section className="contact-main">
        <div className="contact-container">
          {/* Contact Form */}
          <div className="contact-form">
            <h2>Send us a message</h2>
            <form>
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" />

              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" />

              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" rows="4"></textarea>

              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <div className="info-item">
              <Mail className="icon" />
              <div>
                <h3>Email Us</h3>
                <a href="mailto:support@moodease.com">support@moodease.com</a>
              </div>
            </div>

            <div className="info-item">
              <Phone className="icon" />
              <div>
                <h3>Phone Support</h3>
                <p>
                  +44 800 123 4567
                  <br />
                  (Mon-Fri, 9am-5pm BST)
                </p>
              </div>
            </div>

            <div className="info-item">
              <MapPin className="icon" />
              <div>
                <h3>Our Office</h3>
                <p>
                  123 Wellness Street
                  <br />
                  London, SW1A 0AA, UK
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>
            Find quick answers to the most common questions about MoodEase.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleFaq(index)}
                className="faq-question"
              >
                <h3>{faq.question}</h3>
                <ChevronDown
                  className={`chevron ${isFaqOpen === index ? "open" : ""}`}
                />
              </button>
              {isFaqOpen === index && <p className="faq-answer">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Contact;
