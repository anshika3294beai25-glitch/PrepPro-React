import React from 'react';

export default function ContactPage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header>
      <nav className={"navbar"}>
      <a className={"logo"} href={"index.html"}>
      <span className={"logo-crown"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      </span>
      <span className={"logo-text"}>
                      PrepPro
                  </span>
      </a>
      <ul className={"nav-links"}>
      <li>
      <a href={"index.html"}>
                          Home
                      </a>
      </li>
      <li>
      <a href={"about.html"}>
                          About Us
                      </a>
      </li>
      <li>
      <a className={"active"} href={"contact.html"}>
                          Contact Us
                      </a>
      </li>
      <li>
      <a href={"signup.html"}>
                          Sign Up
                      </a>
      </li>
      <li>
      <a href={"login.html"}>
                          Login
                      </a>
      </li>
      <li>
      <a href={"logout.html"}>
                          Logout
                      </a>
      </li>
      </ul>
      <button aria-expanded={"false"} aria-label={"Open navigation menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </nav>
      </header>
      <main>
      {/* ================= HERO ================= */}
      <section className={"contact-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-headset"}></i>
      
                  We're Here To Help
      
              </span>
      <h1>
      
                  Let's Build Your
      
                  <span>Career Together</span>
      </h1>
      <p>
      
                  Have a question about PrepPro, placement preparation,
                  coding practice or your career journey?
                  Our team is ready to help you.
      
              </p>
      </div>
      </section>
      {/* ================= CONTACT SECTION ================= */}
      <section className={"contact-section"}>
      <div className={"contact-container"}>
      {/* LEFT SIDE */}
      <div className={"contact-info"}>
      <span className={"section-label"}>
                      GET IN TOUCH
                  </span>
      <h2>
                      We'd Love To Hear From You
                  </h2>
      <p>
      
                      Whether you have a question, feedback,
                      suggestion or need help using PrepPro,
                      feel free to reach out.
      
                  </p>
      <div className={"contact-cards"}>
      <div className={"contact-card"}>
      <div className={"contact-icon blue"}>
      <i className={"fa-solid fa-envelope"}></i>
      </div>
      <div>
      <h3>
                                  Email Us
                              </h3>
      <p>
                                  support@preppro.com
                              </p>
      </div>
      </div>
      <div className={"contact-card"}>
      <div className={"contact-icon purple"}>
      <i className={"fa-solid fa-phone"}></i>
      </div>
      <div>
      <h3>
                                  Call Us
                              </h3>
      <p>
                                  +91 98765 43210
                              </p>
      </div>
      </div>
      <div className={"contact-card"}>
      <div className={"contact-icon green"}>
      <i className={"fa-solid fa-location-dot"}></i>
      </div>
      <div>
      <h3>
                                  Our Location
                              </h3>
      <p>
                                  India
                              </p>
      </div>
      </div>
      </div>
      <div className={"contact-social"}>
      <h3>
                          Follow PrepPro
                      </h3>
      <div className={"social-icons"}>
      <a aria-label={"Facebook"} href={"#"}>
      <i className={"fab fa-facebook-f"}></i>
      </a>
      <a aria-label={"Instagram"} href={"#"}>
      <i className={"fab fa-instagram"}></i>
      </a>
      <a aria-label={"LinkedIn"} href={"#"}>
      <i className={"fab fa-linkedin-in"}></i>
      </a>
      <a aria-label={"X"} href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      <a aria-label={"YouTube"} href={"#"}>
      <i className={"fab fa-youtube"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* RIGHT SIDE FORM */}
      <div className={"contact-form-box"}>
      <div className={"form-heading"}>
      <span>
                          SEND A MESSAGE
                      </span>
      <h2>
                          How Can We Help?
                      </h2>
      <p>
                          Fill out the form and our team will get
                          back to you as soon as possible.
                      </p>
      </div>
      <form id={"contactForm"}>
      <div className={"form-row"}>
      <div className={"form-group"}>
      <label htmlFor={"name"}>
                                  Full Name
                              </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-user"}></i>
      <input id={"name"} placeholder={"Enter your name"} required={""} type={"text"} />
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"email"}>
                                  Email Address
                              </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-envelope"}></i>
      <input id={"email"} placeholder={"Enter your email"} required={""} type={"email"} />
      </div>
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"subject"}>
                              Subject
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-pen"}></i>
      <input id={"subject"} placeholder={"What do you want to ask?"} required={""} type={"text"} />
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"message"}>
                              Message
                          </label>
      <div className={"textarea-box"}>
      <i className={"fa-solid fa-message"}></i>
      <textarea id={"message"} placeholder={"Write your message here..."} required={""} rows={"6"}></textarea>
      </div>
      </div>
      <button className={"submit-btn"} type={"submit"}>
      
                          Send Message
      
                          <i className={"fa-solid fa-paper-plane"}></i>
      </button>
      <div className={"form-message"} id={"formMessage"}></div>
      </form>
      </div>
      </div>
      </section>
      {/* ================= FAQ ================= */}
      <section className={"faq-section"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  FREQUENTLY ASKED QUESTIONS
              </span>
      <h2>
                  Quick Answers For Students
              </h2>
      <p>
                  Find answers to some of the common questions
                  students have about PrepPro.
              </p>
      </div>
      <div className={"faq-container"}>
      <div className={"faq-item"}>
      <button aria-expanded={"false"} className={"faq-question"} type={"button"}>
      <span>
                          What is PrepPro?
                      </span>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      <div className={"faq-answer"}>
      <p>
                          PrepPro is a student-focused placement
                          preparation platform that brings coding,
                          company preparation, interview preparation
                          and career resources together.
                      </p>
      </div>
      </div>
      <div className={"faq-item"}>
      <button aria-expanded={"false"} className={"faq-question"} type={"button"}>
      <span>
                          Is PrepPro useful for beginners?
                      </span>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      <div className={"faq-answer"}>
      <p>
                          Yes. Students can start with fundamental
                          coding and gradually move towards
                          company-specific preparation and interviews.
                      </p>
      </div>
      </div>
      <div className={"faq-item"}>
      <button aria-expanded={"false"} className={"faq-question"} type={"button"}>
      <span>
                          Can I prepare for specific companies?
                      </span>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      <div className={"faq-answer"}>
      <p>
                          Yes. PrepPro provides company-focused
                          preparation resources to help students
                          understand different hiring patterns.
                      </p>
      </div>
      </div>
      <div className={"faq-item"}>
      <button aria-expanded={"false"} className={"faq-question"} type={"button"}>
      <span>
                          How can I get help with my account?
                      </span>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      <div className={"faq-answer"}>
      <p>
                          You can contact the PrepPro support team
                          using the contact form above.
                      </p>
      </div>
      </div>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"contact-cta"}>
      <div>
      <span>
                  READY TO START?
              </span>
      <h2>
                  Your Placement Journey Starts Today.
              </h2>
      <p>
                  Stop wondering where to begin.
                  Start preparing with PrepPro.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"signup.html"}>
      
                  Create Free Account
      
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"cta-secondary"} href={"login.html"}>
      
                  Already have an account?
      
                  Login
      
              </a>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      {/* BRAND */}
      <div className={"footer-column footer-brand"}>
      <h2>
      <i className={"fa-solid fa-crown"}></i>
                      PrepPro
                  </h2>
      <p>
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
                  </p>
      </div>
      {/* QUICK LINKS */}
      <div className={"footer-column"}>
      <h3>Quick Links</h3>
      <ul>
      <li>
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact Us</a>
      </li>
      <li>
      <a href={"signup.html"}>Register</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      </ul>
      </div>
      {/* SERVICES */}
      <div className={"footer-column"}>
      <h3>Services</h3>
      <ul>
      <li>
      <a href={"#"}>Coding Practice</a>
      </li>
      <li>
      <a href={"#"}>Mock Tests</a>
      </li>
      <li>
      <a href={"#"}>Resume Builder</a>
      </li>
      <li>
      <a href={"#"}>Interview Questions</a>
      </li>
      <li>
      <a href={"#"}>Career Guidance</a>
      </li>
      </ul>
      </div>
      {/* FOLLOW US */}
      <div className={"footer-column"}>
      <h3>Follow Us</h3>
      <p className={"follow-text"}>
                      Follow PrepPro for the latest placement updates,
                      opportunities and career tips.
                  </p>
      <div className={"social-icons"}>
      <a aria-label={"Facebook"} href={"#"}>
      <i className={"fab fa-facebook-f"}></i>
      </a>
      <a aria-label={"Instagram"} href={"#"}>
      <i className={"fab fa-instagram"}></i>
      </a>
      <a aria-label={"LinkedIn"} href={"#"}>
      <i className={"fab fa-linkedin-in"}></i>
      </a>
      <a aria-label={"Twitter"} href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      <a aria-label={"YouTube"} href={"#"}>
      <i className={"fab fa-youtube"}></i>
      </a>
      </div>
      </div>
      </div>
      <hr />
      <div className={"copyright"}>
      
              © 2026 <strong>PrepPro</strong> | All Rights Reserved.
      
          </div>
      </footer>
    </>
  );
}
