import React from 'react';

export default function ResumePage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header>
      <nav className={"navbar"}>
      <a className={"logo"} href={"index.html"}>
      <span className={"logo-crown"}>
      <i className={"fa-solid fa-crown"}></i>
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
      <main>
      {/* ================= HERO ================= */}
      <section className={"resume-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-file-lines"}></i>
      
                  Resume Builder
      
              </span>
      <h1>
      
                  Build A Resume That
      
                  <span>Gets Noticed</span>
      </h1>
      <p>
      
                  Create a professional, placement-ready resume
                  that highlights your skills, projects,
                  achievements and experience.
      
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"#resume-builder"}>
      
                      Build My Resume
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"secondary-btn"} href={"#tips"}>
      
                      Resume Tips
      
                      <i className={"fa-solid fa-lightbulb"}></i>
      </a>
      </div>
      </div>
      <div className={"hero-visual"}>
      <div className={"resume-preview"}>
      <div className={"preview-top"}>
      <div className={"profile-circle"}>
      <i className={"fa-solid fa-user"}></i>
      </div>
      <div>
      <h3>
                              Your Name
                          </h3>
      <p>
                              Computer Science Student
                          </p>
      </div>
      </div>
      <div className={"preview-line"}></div>
      <div className={"preview-section"}>
      <span></span>
      <span></span>
      <span></span>
      </div>
      <div className={"preview-section small"}>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      </div>
      </div>
      <div className={"floating resume-one"}>
      <i className={"fa-solid fa-check"}></i>
      
                  ATS Friendly
      
              </div>
      <div className={"floating resume-two"}>
      <i className={"fa-solid fa-star"}></i>
      
                  Professional
      
              </div>
      </div>
      </section>
      {/* ================= FEATURES ================= */}
      <section className={"features-section"}>
      <div className={"section-heading"}>
      <span>
                  WHY USE PREPPRO
              </span>
      <h2>
                  Create A Resume Employers Notice
              </h2>
      <p>
                  Everything you need to create a strong
                  placement resume.
              </p>
      </div>
      <div className={"features-grid"}>
      <div className={"feature-card"}>
      <div className={"feature-icon blue"}>
      <i className={"fa-solid fa-file-circle-check"}></i>
      </div>
      <h3>
                      Professional Format
                  </h3>
      <p>
                      Use a clean and professional structure
                      designed for students and freshers.
                  </p>
      </div>
      <div className={"feature-card"}>
      <div className={"feature-icon purple"}>
      <i className={"fa-solid fa-robot"}></i>
      </div>
      <h3>
                      ATS Friendly
                  </h3>
      <p>
                      Keep your resume simple, readable and
                      suitable for Applicant Tracking Systems.
                  </p>
      </div>
      <div className={"feature-card"}>
      <div className={"feature-icon green"}>
      <i className={"fa-solid fa-bolt"}></i>
      </div>
      <h3>
                      Easy To Build
                  </h3>
      <p>
                      Organize your education, skills, projects
                      and achievements quickly.
                  </p>
      </div>
      <div className={"feature-card"}>
      <div className={"feature-icon orange"}>
      <i className={"fa-solid fa-briefcase"}></i>
      </div>
      <h3>
                      Placement Focused
                  </h3>
      <p>
                      Highlight the information recruiters
                      actually look for.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= RESUME BUILDER ================= */}
      <section className={"builder-section"} id={"resume-builder"}>
      <div className={"section-heading"}>
      <span>
                  RESUME BUILDER
              </span>
      <h2>
                  Build Your Resume
              </h2>
      <p>
                  Enter your details below and preview
                  your resume instantly.
              </p>
      </div>
      <div className={"builder-container"}>
      {/* FORM */}
      <div className={"resume-form"}>
      <h3>
      <i className={"fa-solid fa-user-pen"}></i>
      
                      Personal Information
      
                  </h3>
      <div className={"input-group"}>
      <label htmlFor={"fullName"}>
                          Full Name
                      </label>
      <input id={"fullName"} placeholder={"Enter your full name"} required={""} type={"text"} />
      </div>
      <div className={"input-group"}>
      <label htmlFor={"email"}>
                          Email
                      </label>
      <input id={"email"} placeholder={"Enter your email"} required={""} type={"email"} />
      </div>
      <div className={"input-group"}>
      <label htmlFor={"phone"}>
                          Phone
                      </label>
      <input id={"phone"} placeholder={"Enter your phone number"} type={"tel"} />
      </div>
      <div className={"input-group"}>
      <label htmlFor={"objective"}>
                          Career Objective
                      </label>
      <textarea id={"objective"} placeholder={"Write your career objective"} rows={"4"}></textarea>
      </div>
      <h3>
      <i className={"fa-solid fa-graduation-cap"}></i>
      
                      Education
      
                  </h3>
      <div className={"input-group"}>
      <label htmlFor={"degree"}>
                          Degree / Course
                      </label>
      <input id={"degree"} placeholder={"B.Tech Computer Science"} type={"text"} />
      </div>
      <div className={"input-group"}>
      <label htmlFor={"college"}>
                          University / College
                      </label>
      <input id={"college"} placeholder={"Enter college name"} type={"text"} />
      </div>
      <div className={"input-group"}>
      <label htmlFor={"year"}>
                          Graduation Year
                      </label>
      <input id={"year"} placeholder={"2027"} type={"text"} />
      </div>
      <h3>
      <i className={"fa-solid fa-code"}></i>
      
                      Skills
      
                  </h3>
      <div className={"input-group"}>
      <label htmlFor={"skills"}>
                          Skills
                      </label>
      <input id={"skills"} placeholder={"Java, Python, HTML, CSS, JavaScript"} type={"text"} />
      </div>
      <h3>
      <i className={"fa-solid fa-diagram-project"}></i>
      
                      Projects
      
                  </h3>
      <div className={"input-group"}>
      <label htmlFor={"projects"}>
                          Project Details
                      </label>
      <textarea id={"projects"} placeholder={"Enter your projects and descriptions"} rows={"5"}></textarea>
      </div>
      <button className={"generate-btn"} id={"generateResume"} type={"button"}>
      <i className={"fa-solid fa-wand-magic-sparkles"}></i>
      
                      Generate Resume
      
                  </button>
      <button className={"clear-btn"} id={"clearForm"} type={"button"}>
      <i className={"fa-solid fa-rotate-left"}></i>
      
                      Clear Form
      
                  </button>
      </div>
      {/* PREVIEW */}
      <div className={"resume-preview-container"}>
      <div className={"preview-header"}>
      <h3>
                          Resume Preview
                      </h3>
      <button className={"print-btn"} id={"printResume"} type={"button"}>
      <i className={"fa-solid fa-print"}></i>
      
                          Print
      
                      </button>
      </div>
      <div className={"resume-paper"} id={"resumePaper"}>
      <div className={"resume-name"}>
                          Your Name
                      </div>
      <div className={"resume-contact"}>
                          email@example.com | +91 XXXXX XXXXX
                      </div>
      <div className={"resume-divider"}></div>
      <h4>
                          CAREER OBJECTIVE
                      </h4>
      <p id={"previewObjective"}>
                          Your career objective will appear here.
                      </p>
      <h4>
                          EDUCATION
                      </h4>
      <p id={"previewEducation"}>
                          Your education details will appear here.
                      </p>
      <h4>
                          SKILLS
                      </h4>
      <p id={"previewSkills"}>
                          Your skills will appear here.
                      </p>
      <h4>
                          PROJECTS
                      </h4>
      <p id={"previewProjects"}>
                          Your project details will appear here.
                      </p>
      </div>
      </div>
      </div>
      </section>
      {/* ================= RESUME TIPS ================= */}
      <section className={"tips-section"} id={"tips"}>
      <div className={"section-heading"}>
      <span>
                  RESUME TIPS
              </span>
      <h2>
                  Make Your Resume Stronger
              </h2>
      <p>
                  Follow these simple tips before applying
                  for placements.
              </p>
      </div>
      <div className={"tips-grid"}>
      <div className={"tip-card"}>
      <span>
                      01
                  </span>
      <i className={"fa-solid fa-user"}></i>
      <h3>
                      Keep It Professional
                  </h3>
      <p>
                      Use a clean layout, readable fonts and
                      professional language.
                  </p>
      </div>
      <div className={"tip-card"}>
      <span>
                      02
                  </span>
      <i className={"fa-solid fa-code"}></i>
      <h3>
                      Showcase Projects
                  </h3>
      <p>
                      Add relevant projects and clearly explain
                      your contribution and technologies used.
                  </p>
      </div>
      <div className={"tip-card"}>
      <span>
                      03
                  </span>
      <i className={"fa-solid fa-chart-line"}></i>
      <h3>
                      Highlight Achievements
                  </h3>
      <p>
                      Mention certifications, competitions,
                      internships and important achievements.
                  </p>
      </div>
      <div className={"tip-card"}>
      <span>
                      04
                  </span>
      <i className={"fa-solid fa-spell-check"}></i>
      <h3>
                      Check Before Applying
                  </h3>
      <p>
                      Always check spelling, formatting and
                      contact information before submitting.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"resume-cta"}>
      <div>
      <span>
                  READY FOR YOUR NEXT OPPORTUNITY?
              </span>
      <h2>
                  Build Your Resume. Build Your Career.
              </h2>
      <p>
                  Create a professional resume and take
                  the next step toward your dream placement.
              </p>
      </div>
      <a className={"cta-btn"} href={"#resume-builder"}>
      
              Start Building
      
              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      <div className={"footer-column"}>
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
      <a href={"contact.html"}>
                              Contact Us
                          </a>
      </li>
      <li>
      <a href={"signup.html"}>
                              Register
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
      <hr />
      <div className={"copyright"}>
      
              © 2026 PrepPro | All Rights Reserved.
      
          </div>
      </footer>
    </>
  );
}
