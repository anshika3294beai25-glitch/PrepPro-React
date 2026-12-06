import React from 'react';

export default function ResourcesPage() {
  return (
    <>
      
      {/* =====================================================
           NAVBAR
      ===================================================== */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      <a className={"logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      <span>PrepPro</span>
      </a>
      <nav className={"main-nav"} id={"mainNav"}>
      <a href={"index.html"}>Home</a>
      <a href={"dashboard.html"}>Dashboard</a>
      <a href={"aptitude.html"}>Aptitude</a>
      <a href={"coding.html"}>Coding</a>
      <a href={"companies.html"}>Companies</a>
      <a href={"resume.html"}>Resume</a>
      <a href={"mock-tests.html"}>Mock Tests</a>
      <a href={"interview.html"}>Interview</a>
      <a className={"active"} href={"resources.html"}>
                      Roadmap
                  </a>
      <a href={"about.html"}>About</a>
      <a href={"contact.html"}>Contact</a>
      </nav>
      <div className={"nav-buttons"}>
      <a className={"login-btn"} href={"login.html"}>
                      Login
                  </a>
      <a className={"signup-btn"} href={"signup.html"}>
                      Sign Up
                  </a>
      </div>
      <button aria-expanded={"false"} aria-label={"Open Menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </div>
      </header>
      <main>
      {/* =====================================================
           HERO
      ===================================================== */}
      <section className={"roadmap-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-route"}></i>
                  Student Placement Roadmap
              </span>
      <h1>
      
                  Your Complete Journey To
      
                  <span>Placement Success</span>
      </h1>
      <p>
      
                  Follow a structured roadmap designed for engineering
                  students. Learn core subjects, practice coding,
                  prepare for aptitude, build your resume and become
                  interview ready.
      
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"#roadmap"}>
      
                      Explore Roadmap
      
                      <i className={"fa-solid fa-arrow-down"}></i>
      </a>
      <a className={"secondary-btn"} href={"dashboard.html"}>
      
                      Go To Dashboard
      
                      <i className={"fa-solid fa-chart-line"}></i>
      </a>
      </div>
      </div>
      {/* HERO VISUAL */}
      <div className={"hero-visual"}>
      <div className={"roadmap-circle"}>
      <div className={"circle-icon"}>
      <i className={"fa-solid fa-rocket"}></i>
      </div>
      <strong>Placement</strong>
      <span>Ready</span>
      </div>
      <div className={"floating-box box-one"}>
      <i className={"fa-solid fa-code"}></i>
      <span>Coding</span>
      </div>
      <div className={"floating-box box-two"}>
      <i className={"fa-solid fa-brain"}></i>
      <span>Aptitude</span>
      </div>
      <div className={"floating-box box-three"}>
      <i className={"fa-solid fa-comments"}></i>
      <span>Interview</span>
      </div>
      </div>
      </section>
      {/* =====================================================
           ROADMAP OVERVIEW
      ===================================================== */}
      <section className={"overview-section"}>
      <div className={"section-heading"}>
      <span>YOUR ROADMAP</span>
      <h2>
                  Everything You Need In One Place
              </h2>
      <p>
                  Complete these stages one by one and track your
                  preparation journey.
              </p>
      </div>
      <div className={"overview-grid"}>
      <div className={"overview-card"}>
      <div className={"overview-icon blue"}>
      <i className={"fa-solid fa-code"}></i>
      </div>
      <h3>Coding</h3>
      <p>
                      Build strong programming and problem-solving skills.
                  </p>
      <a href={"coding.html"}>
                      Start Coding
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"overview-card"}>
      <div className={"overview-icon purple"}>
      <i className={"fa-solid fa-calculator"}></i>
      </div>
      <h3>Aptitude</h3>
      <p>
                      Practice quantitative, logical and verbal aptitude.
                  </p>
      <a href={"aptitude.html"}>
                      Practice Aptitude
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"overview-card"}>
      <div className={"overview-icon green"}>
      <i className={"fa-solid fa-database"}></i>
      </div>
      <h3>Core Subjects</h3>
      <p>
                      Strengthen DBMS, OS, OOP, CN and computer fundamentals.
                  </p>
      <a href={"mock-tests.html"}>
                      Practice Tests
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"overview-card"}>
      <div className={"overview-icon orange"}>
      <i className={"fa-solid fa-file-lines"}></i>
      </div>
      <h3>Resume</h3>
      <p>
                      Create a professional resume for placement applications.
                  </p>
      <a href={"resume.html"}>
                      Build Resume
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"overview-card"}>
      <div className={"overview-icon pink"}>
      <i className={"fa-solid fa-comments"}></i>
      </div>
      <h3>Interview</h3>
      <p>
                      Prepare technical and HR interview questions.
                  </p>
      <a href={"interview.html"}>
                      Prepare Interview
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      <div className={"overview-card"}>
      <div className={"overview-icon cyan"}>
      <i className={"fa-solid fa-building"}></i>
      </div>
      <h3>Companies</h3>
      <p>
                      Explore recruiters and their placement requirements.
                  </p>
      <a href={"companies.html"}>
                      Explore Companies
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </section>
      {/* =====================================================
           MAIN ROADMAP
      ===================================================== */}
      <section className={"roadmap-section"} id={"roadmap"}>
      <div className={"section-heading"}>
      <span>STEP-BY-STEP PLAN</span>
      <h2>
                  Engineering Placement Roadmap
              </h2>
      <p>
                  Follow these stages in order for a complete placement
                  preparation strategy.
              </p>
      </div>
      <div className={"timeline"}>
      {/* STEP 01 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      01
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  FOUNDATION
                              </span>
      <h3>
                                  Master Programming Fundamentals
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Start with one programming language and build
                          strong fundamentals before moving to advanced
                          problem solving.
                      </p>
      <div className={"roadmap-details"}>
      <h4>What to Learn</h4>
      <div className={"topic-list"}>
      <span>Variables &amp; Data Types</span>
      <span>Loops</span>
      <span>Functions</span>
      <span>Arrays</span>
      <span>Strings</span>
      <span>OOP</span>
      </div>
      <a className={"stage-btn"} href={"coding.html"}>
                              Start Coding
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 02 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      02
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  PROBLEM SOLVING
                              </span>
      <h3>
                                  Learn DSA &amp; Problem Solving
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Improve your logical thinking by solving
                          increasingly difficult programming problems.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Important Topics</h4>
      <div className={"topic-list"}>
      <span>Arrays</span>
      <span>Strings</span>
      <span>Searching</span>
      <span>Sorting</span>
      <span>Linked List</span>
      <span>Stack &amp; Queue</span>
      <span>Trees</span>
      <span>Graphs</span>
      </div>
      <a className={"stage-btn"} href={"coding.html"}>
                              Practice Problems
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 03 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      03
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  CORE CS
                              </span>
      <h3>
                                  Master Engineering Core Subjects
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Prepare the core computer science subjects
                          frequently asked during technical interviews.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Subjects</h4>
      <div className={"topic-list"}>
      <span>DBMS</span>
      <span>Operating Systems</span>
      <span>Computer Networks</span>
      <span>OOP</span>
      <span>Software Engineering</span>
      <span>Computer Architecture</span>
      </div>
      <a className={"stage-btn"} href={"mock-tests.html"}>
                              Take Mock Tests
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 04 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      04
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  APTITUDE
                              </span>
      <h3>
                                  Prepare For Aptitude Tests
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Improve your speed and accuracy for company
                          online assessment rounds.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Practice Areas</h4>
      <div className={"topic-list"}>
      <span>Quantitative Aptitude</span>
      <span>Logical Reasoning</span>
      <span>Verbal Ability</span>
      <span>Data Interpretation</span>
      <span>Probability</span>
      <span>Time &amp; Work</span>
      </div>
      <a className={"stage-btn"} href={"aptitude.html"}>
                              Practice Aptitude
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 05 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      05
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  PROFILE
                              </span>
      <h3>
                                  Build Your Resume
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Create a concise and professional resume that
                          highlights your skills and projects.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Include</h4>
      <div className={"topic-list"}>
      <span>Technical Skills</span>
      <span>Projects</span>
      <span>Education</span>
      <span>Achievements</span>
      <span>Certifications</span>
      </div>
      <a className={"stage-btn"} href={"resume.html"}>
                              Build Resume
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 06 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      06
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  COMPANY PREPARATION
                              </span>
      <h3>
                                  Prepare Company-Wise
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Research companies and practice questions based
                          on their hiring patterns.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Explore</h4>
      <div className={"topic-list"}>
      <span>Google</span>
      <span>Microsoft</span>
      <span>Amazon</span>
      <span>Adobe</span>
      <span>TCS</span>
      <span>Infosys</span>
      </div>
      <a className={"stage-btn"} href={"companies.html"}>
                              Explore Companies
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 07 */}
      <div className={"timeline-item"}>
      <div className={"timeline-number"}>
                      07
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  INTERVIEW
                              </span>
      <h3>
                                  Crack Technical &amp; HR Interviews
                              </h3>
      </div>
      <button className={"expand-btn"} type={"button"}>
      <i className={"fa-solid fa-plus"}></i>
      </button>
      </div>
      <p>
                          Practice technical questions, behavioral
                          questions and communication skills.
                      </p>
      <div className={"roadmap-details"}>
      <h4>Prepare</h4>
      <div className={"topic-list"}>
      <span>Technical Questions</span>
      <span>HR Questions</span>
      <span>Project Discussion</span>
      <span>Self Introduction</span>
      <span>Communication</span>
      </div>
      <a className={"stage-btn"} href={"interview.html"}>
                              Start Interview Prep
                              <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      {/* STEP 08 */}
      <div className={"timeline-item final-step"}>
      <div className={"timeline-number"}>
                      08
                  </div>
      <div className={"timeline-content"}>
      <div className={"timeline-top"}>
      <div>
      <span className={"stage-label"}>
                                  FINAL STAGE
                              </span>
      <h3>
                                  Become Placement Ready 🚀
                              </h3>
      </div>
      </div>
      <p>
                          Take mock tests, revise important concepts,
                          track your progress and confidently apply
                          for placement opportunities.
                      </p>
      <a className={"stage-btn"} href={"dashboard.html"}>
                          Go To Dashboard
                          <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      </section>
      {/* =====================================================
           WEEKLY PLAN
      ===================================================== */}
      <section className={"weekly-section"}>
      <div className={"section-heading"}>
      <span>DAILY PREPARATION</span>
      <h2>
                  Simple Weekly Strategy
              </h2>
      <p>
                  A balanced routine can help you prepare multiple
                  placement areas together.
              </p>
      </div>
      <div className={"week-grid"}>
      <div className={"day-card"}>
      <span>MON</span>
      <i className={"fa-solid fa-code"}></i>
      <h3>Coding</h3>
      <p>
                      Solve programming problems.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>TUE</span>
      <i className={"fa-solid fa-database"}></i>
      <h3>Core Subjects</h3>
      <p>
                      Revise DBMS and OS.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>WED</span>
      <i className={"fa-solid fa-calculator"}></i>
      <h3>Aptitude</h3>
      <p>
                      Practice aptitude questions.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>THU</span>
      <i className={"fa-solid fa-code"}></i>
      <h3>DSA</h3>
      <p>
                      Solve DSA problems.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>FRI</span>
      <i className={"fa-solid fa-building"}></i>
      <h3>Companies</h3>
      <p>
                      Practice company questions.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>SAT</span>
      <i className={"fa-solid fa-file-lines"}></i>
      <h3>Resume</h3>
      <p>
                      Improve your profile.
                  </p>
      </div>
      <div className={"day-card"}>
      <span>SUN</span>
      <i className={"fa-solid fa-trophy"}></i>
      <h3>Mock Test</h3>
      <p>
                      Test your preparation.
                  </p>
      </div>
      </div>
      </section>
      {/* =====================================================
           CTA
      ===================================================== */}
      <section className={"roadmap-cta"}>
      <div className={"cta-content"}>
      <span>
                  YOUR PLACEMENT JOURNEY STARTS HERE
              </span>
      <h2>
                  Stop Preparing Randomly.
                  Start Preparing With A Plan.
              </h2>
      <p>
                  Follow the PrepPro roadmap and turn your preparation
                  into measurable progress.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"signup.html"}>
                  Create Free Account
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"cta-secondary"} href={"dashboard.html"}>
                  Open Dashboard
              </a>
      </div>
      </section>
      </main>
      {/* =====================================================
           FOOTER
      ===================================================== */}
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
      <h3>Quick Links</h3>
      <ul>
      <li>
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"dashboard.html"}>Dashboard</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>Services</h3>
      <ul>
      <li>
      <a href={"coding.html"}>
                              Coding Practice
                          </a>
      </li>
      <li>
      <a href={"aptitude.html"}>
                              Aptitude Practice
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
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>Placement</h3>
      <ul>
      <li>
      <a href={"companies.html"}>
                              Companies
                          </a>
      </li>
      <li>
      <a href={"resources.html"}>
                              Placement Roadmap
                          </a>
      </li>
      <li>
      <a href={"career.html"}>
                              Career Guidance
                          </a>
      </li>
      <li>
      <a href={"dashboard.html"}>
                              Student Dashboard
                          </a>
      </li>
      </ul>
      </div>
      </div>
      <div className={"copyright"}>
      
              © 2026 PrepPro | All Rights Reserved.
      
          </div>
      </footer>
      {/* Back To Top */}
      <button aria-label={"Back to top"} className={"back-to-top"} id={"backToTop"} type={"button"}>
      <i className={"fa-solid fa-arrow-up"}></i>
      </button>
    </>
  );
}
