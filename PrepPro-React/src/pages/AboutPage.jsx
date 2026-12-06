import React from 'react';

export default function AboutPage() {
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
      <a className={"active"} href={"about.html"}>
                          About Us
                      </a>
      </li>
      <li>
      <a href={"contact.html"}>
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
      {/* ================= HERO ================= */}
      <main>
      <section className={"about-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-sparkles"}></i>
      
                  About PrepPro
      
              </span>
      <h1>
      
                  Your Journey From
      
                  <span>Preparation</span>
      
                  To Placement
      
              </h1>
      <p>
      
                  PrepPro is a student-focused placement preparation
                  platform designed to help you learn, practice,
                  improve and confidently step into your dream career.
      
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"signup.html"}>
      
                      Start Your Journey
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"secondary-btn"} href={"#how-it-works"}>
      
                      Explore PrepPro
      
                      <i className={"fa-solid fa-chevron-down"}></i>
      </a>
      </div>
      </div>
      <div className={"hero-visual"}>
      <div className={"visual-card main-card"}>
      <div className={"visual-icon"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      </div>
      <h3>
                      Career Ready
                  </h3>
      <p>
                      Learn. Practice. Prepare. Get Placed.
                  </p>
      </div>
      <div className={"floating-card card-one"}>
      <i className={"fa-solid fa-code"}></i>
      <span>
                      Coding Practice
                  </span>
      </div>
      <div className={"floating-card card-two"}>
      <i className={"fa-solid fa-briefcase"}></i>
      <span>
                      Placement Ready
                  </span>
      </div>
      <div className={"floating-card card-three"}>
      <i className={"fa-solid fa-chart-line"}></i>
      <span>
                      Track Progress
                  </span>
      </div>
      </div>
      </section>
      {/* ================= INTRODUCTION ================= */}
      <section className={"intro-section"}>
      <div className={"intro-image"}>
      <div className={"image-box"}>
      <i className={"fa-solid fa-users"}></i>
      <span>
                      Built For Students
                  </span>
      </div>
      </div>
      <div className={"intro-content"}>
      <span className={"section-label"}>
                  WHO WE ARE
              </span>
      <h2>
                  More Than Just A Placement Portal
              </h2>
      <p>
      
                  Preparing for placements can feel overwhelming.
                  Students often have to search across multiple
                  platforms for coding questions, interview preparation,
                  company information, resumes and career guidance.
      
              </p>
      <p>
      
                  PrepPro brings these essential resources together
                  in one organized ecosystem so students can focus on
                  what matters most — becoming placement ready.
      
              </p>
      <div className={"intro-points"}>
      <div>
      <i className={"fa-solid fa-circle-check"}></i>
      <span>
                          Structured preparation
                      </span>
      </div>
      <div>
      <i className={"fa-solid fa-circle-check"}></i>
      <span>
                          Company-focused resources
                      </span>
      </div>
      <div>
      <i className={"fa-solid fa-circle-check"}></i>
      <span>
                          Progress-oriented learning
                      </span>
      </div>
      </div>
      </div>
      </section>
      {/* ================= WHY PREPPRO ================= */}
      <section className={"why-section"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  WHY PREPPRO
              </span>
      <h2>
                  Everything You Need To Prepare Better
              </h2>
      <p>
      
                  A focused preparation ecosystem designed around
                  the real needs of university students.
      
              </p>
      </div>
      <div className={"why-grid"}>
      <div className={"why-card"}>
      <div className={"why-icon blue"}>
      <i className={"fa-solid fa-laptop-code"}></i>
      </div>
      <h3>
                      Coding Practice
                  </h3>
      <p>
      
                      Strengthen your programming fundamentals
                      and improve your problem-solving ability
                      through consistent practice.
      
                  </p>
      <a href={"coding.html"}>
                      Explore Coding
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"why-card"}>
      <div className={"why-icon purple"}>
      <i className={"fa-solid fa-building"}></i>
      </div>
      <h3>
                      Company Preparation
                  </h3>
      <p>
      
                      Prepare according to company requirements,
                      hiring patterns, technical rounds and
                      interview expectations.
      
                  </p>
      <a href={"companies.html"}>
                      Explore Companies
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"why-card"}>
      <div className={"why-icon green"}>
      <i className={"fa-solid fa-file-lines"}></i>
      </div>
      <h3>
                      Resume Preparation
                  </h3>
      <p>
      
                      Build a professional resume and showcase
                      your skills, projects and achievements
                      effectively.
      
                  </p>
      <a href={"resume.html"}>
                      Build Resume
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"why-card"}>
      <div className={"why-icon orange"}>
      <i className={"fa-solid fa-comments"}></i>
      </div>
      <h3>
                      Interview Preparation
                  </h3>
      <p>
      
                      Improve your technical and communication
                      skills through interview questions and
                      structured preparation.
      
                  </p>
      <a href={"interview.html"}>
                      Prepare For Interview
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </section>
      {/* ================= HOW IT WORKS ================= */}
      <section className={"process-section"} id={"how-it-works"}>
      <div className={"section-heading light"}>
      <span className={"section-label"}>
                  HOW IT WORKS
              </span>
      <h2>
                  Your Placement Journey In 4 Steps
              </h2>
      <p>
      
                  Follow a simple and structured path from
                  learning the basics to becoming interview ready.
      
              </p>
      </div>
      <div className={"process-grid"}>
      <div className={"process-card"}>
      <div className={"step-number"}>
                      01
                  </div>
      <i className={"fa-solid fa-user-plus"}></i>
      <h3>
                      Create Account
                  </h3>
      <p>
                      Sign up on PrepPro and create your
                      student profile.
                  </p>
      </div>
      <div className={"process-card"}>
      <div className={"step-number"}>
                      02
                  </div>
      <i className={"fa-solid fa-book-open"}></i>
      <h3>
                      Learn &amp; Practice
                  </h3>
      <p>
                      Strengthen coding, aptitude and core
                      computer science fundamentals.
                  </p>
      </div>
      <div className={"process-card"}>
      <div className={"step-number"}>
                      03
                  </div>
      <i className={"fa-solid fa-bullseye"}></i>
      <h3>
                      Prepare For Companies
                  </h3>
      <p>
                      Practice company-specific questions
                      and interview patterns.
                  </p>
      </div>
      <div className={"process-card"}>
      <div className={"step-number"}>
                      04
                  </div>
      <i className={"fa-solid fa-trophy"}></i>
      <h3>
                      Get Placement Ready
                  </h3>
      <p>
                      Track your progress and confidently
                      approach placement opportunities.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= MISSION ================= */}
      <section className={"mission-section"}>
      <div className={"mission-content"}>
      <span className={"section-label"}>
                  OUR MISSION
              </span>
      <h2>
                  Making Placement Preparation
                  Simple, Structured &amp; Accessible
              </h2>
      <p>
      
                  Our goal is to help students replace scattered
                  preparation with a clear roadmap. PrepPro is
                  designed to bring learning resources, practice,
                  company preparation and career guidance together
                  in one student-friendly platform.
      
              </p>
      <a className={"primary-btn"} href={"signup.html"}>
      
                  Join PrepPro
      
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"mission-visual"}>
      <div className={"mission-circle"}>
      <i className={"fa-solid fa-rocket"}></i>
      </div>
      <span>
                  Your Career Starts With Preparation.
              </span>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"about-cta"}>
      <div>
      <span>
                  READY TO GET STARTED?
              </span>
      <h2>
                  Turn Your Preparation Into Progress.
              </h2>
      <p>
                  Join PrepPro and start building your
                  placement journey today.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"signup.html"}>
                  Create Free Account
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"cta-secondary"} href={"login.html"}>
                  Already a member?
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
