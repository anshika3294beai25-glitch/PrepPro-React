import React from 'react';

export default function CareerPage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      <a className={"logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      <span>PrepPro</span>
      </a>
      <nav className={"main-nav"}>
      <a className={"nav-link"} href={"index.html"}>
                      Home
                  </a>
      <a className={"nav-link"} href={"dashboard.html"}>
                      Dashboard
                  </a>
      <a className={"nav-link"} href={"aptitude.html"}>
                      Aptitude
                  </a>
      <a className={"nav-link"} href={"coding.html"}>
                      Coding
                  </a>
      <a className={"nav-link"} href={"companies.html"}>
                      Companies
                  </a>
      <a className={"nav-link"} href={"resume.html"}>
                      Resume
                  </a>
      <a className={"nav-link"} href={"mock-tests.html"}>
                      Mock Tests
                  </a>
      <a className={"nav-link"} href={"about.html"}>
                      About
                  </a>
      <a className={"nav-link"} href={"contact.html"}>
                      Contact
                  </a>
      </nav>
      <div className={"nav-buttons"}>
      <a className={"login-btn"} href={"login.html"}>
                      Login
                  </a>
      <a className={"signup-btn"} href={"signup.html"}>
                      Sign Up
                  </a>
      </div>
      <button aria-expanded={"false"} aria-label={"Open menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </div>
      </header>
      <main>
      {/* ================= HERO ================= */}
      <section className={"career-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-compass"}></i>
      
                  Career Guidance
      
              </span>
      <h1>
      
                  Build Your
      
                  <span>Dream Career</span>
      
                  With The Right Roadmap
      
              </h1>
      <p>
      
                  Confused about what to learn, which technology
                  to choose or how to prepare for placements?
                  Get a clear career roadmap designed for engineering
                  students.
      
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"#roadmaps"}>
      
                      Explore Roadmaps
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"secondary-btn"} href={"resources.html"}>
      
                      Placement Roadmap
      
                      <i className={"fa-solid fa-map"}></i>
      </a>
      </div>
      </div>
      <div className={"career-visual"}>
      <div className={"career-circle"}>
      <i className={"fa-solid fa-rocket"}></i>
      </div>
      <div className={"career-card card-top"}>
      <i className={"fa-solid fa-code"}></i>
      <span>
                      Learn Skills
                  </span>
      </div>
      <div className={"career-card card-right"}>
      <i className={"fa-solid fa-briefcase"}></i>
      <span>
                      Get Experience
                  </span>
      </div>
      <div className={"career-card card-bottom"}>
      <i className={"fa-solid fa-trophy"}></i>
      <span>
                      Get Placed
                  </span>
      </div>
      </div>
      </section>
      {/* ================= CAREER CHALLENGE ================= */}
      <section className={"challenge-section"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  CAREER CONFUSION?
              </span>
      <h2>
                  We Help You Choose The Right Direction
              </h2>
      <p>
                  Engineering students often have many career options.
                  PrepPro helps you understand what to learn and where
                  each path can take you.
              </p>
      </div>
      <div className={"challenge-grid"}>
      <div className={"challenge-card"}>
      <div className={"challenge-icon"}>
      <i className={"fa-solid fa-question"}></i>
      </div>
      <h3>
                      What Should I Learn?
                  </h3>
      <p>
                      Identify the technologies, programming languages
                      and skills required for your target career.
                  </p>
      </div>
      <div className={"challenge-card"}>
      <div className={"challenge-icon"}>
      <i className={"fa-solid fa-route"}></i>
      </div>
      <h3>
                      Which Path Should I Choose?
                  </h3>
      <p>
                      Choose a career path based on your interests,
                      strengths and career goals.
                  </p>
      </div>
      <div className={"challenge-card"}>
      <div className={"challenge-icon"}>
      <i className={"fa-solid fa-chart-line"}></i>
      </div>
      <h3>
                      How Do I Improve?
                  </h3>
      <p>
                      Track your progress and continuously improve
                      your technical and professional skills.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= ROADMAPS ================= */}
      <section className={"roadmap-section"} id={"roadmaps"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  CAREER ROADMAPS
              </span>
      <h2>
                  Choose Your Career Path
              </h2>
      <p>
                  Explore popular technology career paths and
                  understand the skills required to enter each field.
              </p>
      </div>
      <div className={"roadmap-grid"}>
      {/* SOFTWARE DEVELOPMENT */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon blue"}>
      <i className={"fa-solid fa-laptop-code"}></i>
      </div>
      <span className={"roadmap-tag"}>
                      MOST POPULAR
                  </span>
      <h3>
                      Software Developer
                  </h3>
      <p>
                      Build websites, applications and software
                      products using modern programming technologies.
                  </p>
      <div className={"skills"}>
      <span>Java</span>
      <span>C++</span>
      <span>Python</span>
      <span>DSA</span>
      </div>
      <a href={"coding.html"}>
      
                      Start Learning
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* DATA SCIENCE */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon purple"}>
      <i className={"fa-solid fa-chart-column"}></i>
      </div>
      <h3>
                      Data Science
                  </h3>
      <p>
                      Analyze data, discover patterns and build
                      data-driven solutions for businesses.
                  </p>
      <div className={"skills"}>
      <span>Python</span>
      <span>SQL</span>
      <span>Statistics</span>
      <span>ML</span>
      </div>
      <a href={"coding.html"}>
      
                      Explore Path
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* AI ML */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon green"}>
      <i className={"fa-solid fa-brain"}></i>
      </div>
      <h3>
                      AI &amp; Machine Learning
                  </h3>
      <p>
                      Learn artificial intelligence, machine learning
                      and intelligent systems.
                  </p>
      <div className={"skills"}>
      <span>Python</span>
      <span>ML</span>
      <span>AI</span>
      <span>TensorFlow</span>
      </div>
      <a href={"resources.html"}>
      
                      View Roadmap
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* WEB DEVELOPMENT */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon orange"}>
      <i className={"fa-solid fa-globe"}></i>
      </div>
      <h3>
                      Web Development
                  </h3>
      <p>
                      Create modern, responsive and interactive
                      websites and web applications.
                  </p>
      <div className={"skills"}>
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>React</span>
      </div>
      <a href={"coding.html"}>
      
                      Start Learning
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* CYBER SECURITY */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon red"}>
      <i className={"fa-solid fa-shield-halved"}></i>
      </div>
      <h3>
                      Cyber Security
                  </h3>
      <p>
                      Protect applications, networks and systems
                      from security threats and attacks.
                  </p>
      <div className={"skills"}>
      <span>Networking</span>
      <span>Linux</span>
      <span>Security</span>
      <span>Python</span>
      </div>
      <a href={"resources.html"}>
      
                      Explore Path
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* CLOUD */}
      <div className={"roadmap-card"}>
      <div className={"roadmap-icon cyan"}>
      <i className={"fa-solid fa-cloud"}></i>
      </div>
      <h3>
                      Cloud &amp; DevOps
                  </h3>
      <p>
                      Learn cloud platforms, deployment,
                      automation and modern development practices.
                  </p>
      <div className={"skills"}>
      <span>AWS</span>
      <span>Docker</span>
      <span>Linux</span>
      <span>Git</span>
      </div>
      <a href={"resources.html"}>
      
                      View Roadmap
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </section>
      {/* ================= SKILL CHECKLIST ================= */}
      <section className={"skills-section"}>
      <div className={"skills-content"}>
      <span className={"section-label"}>
                  PLACEMENT SKILLS
              </span>
      <h2>
                  Build Skills That Companies Look For
              </h2>
      <p>
                  A strong placement profile requires more than
                  just programming. Work on these important areas
                  throughout your engineering journey.
              </p>
      <div className={"skill-list"}>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          Programming Fundamentals
                      </span>
      </div>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          Data Structures &amp; Algorithms
                      </span>
      </div>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          DBMS &amp; SQL
                      </span>
      </div>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          Operating Systems
                      </span>
      </div>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          Computer Networks
                      </span>
      </div>
      <div className={"skill-item"}>
      <i className={"fa-solid fa-check"}></i>
      <span>
                          Communication Skills
                      </span>
      </div>
      </div>
      </div>
      <div className={"skill-score"}>
      <div className={"score-circle"}>
      <strong>
                      80%
                  </strong>
      <span>
                      Placement Ready
                  </span>
      </div>
      <p>
                  Keep improving your skills and track your
                  preparation consistently.
              </p>
      </div>
      </section>
      {/* ================= CAREER STEPS ================= */}
      <section className={"steps-section"}>
      <div className={"section-heading light"}>
      <span className={"section-label"}>
                  YOUR JOURNEY
              </span>
      <h2>
                  From Student To Professional
              </h2>
      <p>
                  Follow these simple steps to build a strong
                  career foundation.
              </p>
      </div>
      <div className={"steps-grid"}>
      <div className={"step-card"}>
      <span>
                      01
                  </span>
      <i className={"fa-solid fa-compass"}></i>
      <h3>
                      Choose Your Path
                  </h3>
      <p>
                      Understand your interests and select
                      a suitable technology career.
                  </p>
      </div>
      <div className={"step-card"}>
      <span>
                      02
                  </span>
      <i className={"fa-solid fa-book-open"}></i>
      <h3>
                      Learn Skills
                  </h3>
      <p>
                      Learn programming, CS fundamentals
                      and industry technologies.
                  </p>
      </div>
      <div className={"step-card"}>
      <span>
                      03
                  </span>
      <i className={"fa-solid fa-code"}></i>
      <h3>
                      Practice
                  </h3>
      <p>
                      Solve coding problems, take mock tests
                      and build projects.
                  </p>
      </div>
      <div className={"step-card"}>
      <span>
                      04
                  </span>
      <i className={"fa-solid fa-briefcase"}></i>
      <h3>
                      Get Hired
                  </h3>
      <p>
                      Prepare your resume, interviews and
                      apply for suitable opportunities.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"career-cta"}>
      <div>
      <span>
                  START YOUR CAREER JOURNEY
              </span>
      <h2>
                  Your Dream Career Starts With One Step.
              </h2>
      <p>
                  Stop wondering what to learn. Start preparing
                  with a clear direction today.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"signup.html"}>
      
                  Start Preparing
      
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"cta-secondary"} href={"resources.html"}>
      
                  View Placement Roadmap
      
              </a>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      <div className={"footer-column footer-brand"}>
      <a className={"footer-logo"} href={"index.html"}>
      <i className={"fa-solid fa-crown"}></i>
      
                      PrepPro
      
                  </a>
      <p>
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
                  </p>
      </div>
      <div className={"footer-column"}>
      <h3>
                      Quick Links
                  </h3>
      <ul>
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
      <a href={"companies.html"}>
                              Companies
                          </a>
      </li>
      <li>
      <a href={"contact.html"}>
                              Contact
                          </a>
      </li>
      <li>
      <a href={"login.html"}>
                              Login
                          </a>
      </li>
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>
                      Services
                  </h3>
      <ul>
      <li>
      <a href={"coding.html"}>
                              Coding Practice
                          </a>
      </li>
      <li>
      <a href={"mock-tests.html"}>
                              Mock Tests
                          </a>
      </li>
      <li>
      <a href={"resume.html"}>
                              Resume Builder
                          </a>
      </li>
      <li>
      <a href={"interview.html"}>
                              Interview Preparation
                          </a>
      </li>
      <li>
      <a href={"career.html"}>
                              Career Guidance
                          </a>
      </li>
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>
                      Follow Us
                  </h3>
      <p className={"follow-text"}>
                      Follow PrepPro for latest placement updates.
                  </p>
      <div className={"social-icons"}>
      <a href={"#"}>
      <i className={"fab fa-facebook-f"}></i>
      </a>
      <a href={"#"}>
      <i className={"fab fa-instagram"}></i>
      </a>
      <a href={"#"}>
      <i className={"fab fa-linkedin-in"}></i>
      </a>
      <a href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      <a href={"#"}>
      <i className={"fab fa-youtube"}></i>
      </a>
      </div>
      </div>
      </div>
      <hr />
      <p className={"copyright"}>
              © 2026 PrepPro | All Rights Reserved.
          </p>
      </footer>
    </>
  );
}
