import React from 'react';

export default function DashboardPage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header>
      <nav className={"navbar"}>
      <a className={"logo"} href={"index.html"}>
      <span className={"logo-crown"}>
      <i className={"fa-solid fa-crown"}></i>
      </span>
      <span>PrepPro</span>
      </a>
      <ul className={"nav-links"} id={"navLinks"}>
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
      <a className={"active"} href={"dashboard.html"}>
                          Dashboard
                      </a>
      </li>
      <li>
      <a href={"companies.html"}>
                          Companies
                      </a>
      </li>
      <li>
      <a href={"resume.html"}>
                          Resume
                      </a>
      </li>
      <li>
      <a href={"contact.html"}>
                          Contact Us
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
      {/* ================= DASHBOARD HERO ================= */}
      <main>
      <section className={"dashboard-hero"}>
      <div className={"hero-content"}>
      <span className={"welcome-badge"}>
      <i className={"fa-solid fa-hand-sparkles"}></i>
      
                  Student Dashboard
      
              </span>
      <h1>
      
                  Welcome Back,
      
                  <span id={"dashboardUserName"}>Student!</span>
      </h1>
      <p>
      
                  Continue your placement preparation,
                  track your progress and move one step
                  closer to your dream career.
      
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"coding.html"}>
      <i className={"fa-solid fa-code"}></i>
      
                      Continue Practice
      
                  </a>
      <a className={"secondary-btn"} href={"companies.html"}>
      
                      Explore Companies
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      <div className={"hero-card"}>
      <div className={"hero-card-icon"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      </div>
      <h3>Placement Journey</h3>
      <p>Keep learning. Keep practicing.</p>
      <div className={"mini-progress"}>
      <div id={"dashboardJourneyFill"} style={{width: "0%"}}></div>
      </div>
      <span id={"dashboardJourneyText"}>0% Completed</span>
      </div>
      </section>
      {/* ================= STATISTICS ================= */}
      <section className={"dashboard-section"}>
      <div className={"stats-grid"}>
      <div className={"dashboard-stat"}>
      <div className={"stat-icon blue"}>
      <i className={"fa-solid fa-code"}></i>
      </div>
      <div>
      <h3 id={"statCoding"}>0</h3>
      <p>Coding Attempted</p>
      </div>
      </div>
      <div className={"dashboard-stat"}>
      <div className={"stat-icon green"}>
      <i className={"fa-solid fa-circle-check"}></i>
      </div>
      <div>
      <h3 id={"statTests"}>0</h3>
      <p>Mock Tests Taken</p>
      </div>
      </div>
      <div className={"dashboard-stat"}>
      <div className={"stat-icon purple"}>
      <i className={"fa-solid fa-brain"}></i>
      </div>
      <div>
      <h3 id={"statAptitude"}>0</h3>
      <p>Quizzes Completed</p>
      </div>
      </div>
      <div className={"dashboard-stat"}>
      <div className={"stat-icon orange"}>
      <i className={"fa-solid fa-bullseye"}></i>
      </div>
      <div>
      <h3 id={"statAccuracy"}>0%</h3>
      <p>Avg. Test Accuracy</p>
      </div>
      </div>
      </div>
      </section>
      {/* ================= MAIN DASHBOARD ================= */}
      <section className={"dashboard-section"}>
      <div className={"dashboard-layout"}>
      {/* LEFT SIDE */}
      <div className={"dashboard-main"}>
      {/* PROGRESS */}
      <div className={"dashboard-card"}>
      <div className={"card-heading"}>
      <div>
      <span className={"section-label"}>
                                  YOUR PROGRESS
                              </span>
      <h2>
                                  Preparation Overview
                              </h2>
      </div>
      <i className={"fa-solid fa-chart-line"}></i>
      </div>
      <div className={"progress-item"}>
      <div className={"progress-info"}>
      <span>Coding Practice</span>
      <strong id={"codingProgressText"}>0%</strong>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} data-progress={"0"} id={"codingProgressFill"}></div>
      </div>
      </div>
      <div className={"progress-item"}>
      <div className={"progress-info"}>
      <span>Aptitude Practice</span>
      <strong id={"aptitudeProgressText"}>0%</strong>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} data-progress={"0"} id={"aptitudeProgressFill"}></div>
      </div>
      </div>
      <div className={"progress-item"}>
      <div className={"progress-info"}>
      <span>Mock Tests</span>
      <strong id={"mockProgressText"}>0%</strong>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} data-progress={"0"} id={"mockProgressFill"}></div>
      </div>
      </div>
      <div className={"progress-item"}>
      <div className={"progress-info"}>
      <span>Resume Preparation</span>
      <strong id={"resumeProgressText"}>0%</strong>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} data-progress={"0"} id={"resumeProgressFill"}></div>
      </div>
      </div>
      </div>
      {/* RECENT ACTIVITY */}
      <div className={"dashboard-card"} id={"recentActivityCard"}>
      <div className={"card-heading"}>
      <div>
      <span className={"section-label"}>
                                  RECENT ACTIVITY
                              </span>
      <h2>
                                  Your Local Study Log
                              </h2>
      </div>
      <i className={"fa-solid fa-clock-rotate-left"}></i>
      </div>
      <div id={"recentActivityList"}></div>
      </div>
      {/* QUICK ACTIONS */}
      <div className={"dashboard-card"}>
      <div className={"card-heading"}>
      <div>
      <span className={"section-label"}>
                                  QUICK ACTIONS
                              </span>
      <h2>
                                  Continue Learning
                              </h2>
      </div>
      </div>
      <div className={"action-grid"}>
      <a className={"action-card"} href={"coding.html"}>
      <div className={"action-icon blue"}>
      <i className={"fa-solid fa-laptop-code"}></i>
      </div>
      <h3>Coding Practice</h3>
      <p>
                                  Solve coding problems
                                  and improve logic.
                              </p>
      <span>
                                  Start Practice
                                  <i className={"fa-solid fa-arrow-right"}></i>
      </span>
      </a>
      <a className={"action-card"} href={"aptitude.html"}>
      <div className={"action-icon purple"}>
      <i className={"fa-solid fa-brain"}></i>
      </div>
      <h3>Aptitude</h3>
      <p>
                                  Practice quantitative and
                                  logical questions.
                              </p>
      <span>
                                  Practice Now
                                  <i className={"fa-solid fa-arrow-right"}></i>
      </span>
      </a>
      <a className={"action-card"} href={"mock-tests.html"}>
      <div className={"action-icon green"}>
      <i className={"fa-solid fa-clipboard-check"}></i>
      </div>
      <h3>Mock Tests</h3>
      <p>
                                  Test your preparation
                                  under exam conditions.
                              </p>
      <span>
                                  Take Test
                                  <i className={"fa-solid fa-arrow-right"}></i>
      </span>
      </a>
      <a className={"action-card"} href={"interview.html"}>
      <div className={"action-icon orange"}>
      <i className={"fa-solid fa-comments"}></i>
      </div>
      <h3>Interview Prep</h3>
      <p>
                                  Prepare for technical
                                  and HR interviews.
                              </p>
      <span>
                                  Prepare Now
                                  <i className={"fa-solid fa-arrow-right"}></i>
      </span>
      </a>
      </div>
      </div>
      </div>
      {/* RIGHT SIDE */}
      <aside className={"dashboard-sidebar"}>
      {/* PROFILE */}
      <div className={"profile-card"}>
      <div className={"profile-icon"}>
      <i className={"fa-solid fa-user"}></i>
      </div>
      <h2 id={"profileName"}>Guest Student</h2>
      <p id={"profileDetails"}>
                          Demo Mode — Sign in to save your profile
                      </p>
      <a className={"profile-btn"} href={"resume.html"}>
      <i className={"fa-solid fa-file-lines"}></i>
      
                          View Resume
      
                      </a>
      </div>
      {/* TODAY */}
      <div className={"dashboard-card today-card"}>
      <span className={"section-label"}>
                          TODAY'S GOAL
                      </span>
      <h2>
                          Keep The Streak Alive 🔥
                      </h2>
      <p>
                          Complete at least 3 coding
                          problems today.
                      </p>
      <div className={"goal-progress"}>
      <div>
      <span>
                                  Daily Progress
                              </span>
      <strong>
                                  2 / 3
                              </strong>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} style={{width: "66%"}}></div>
      </div>
      </div>
      <a className={"goal-btn"} href={"coding.html"}>
      
                          Complete Goal
      
                          <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      {/* UPCOMING */}
      <div className={"dashboard-card upcoming"}>
      <span className={"section-label"}>
                          UPCOMING
                      </span>
      <h2>
                          Placement Preparation
                      </h2>
      <div className={"upcoming-item"}>
      <div className={"upcoming-icon"}>
      <i className={"fa-solid fa-building"}></i>
      </div>
      <div>
      <strong>
                                  Company Preparation
                              </strong>
      <span>
                                  Explore hiring patterns
                              </span>
      </div>
      </div>
      <div className={"upcoming-item"}>
      <div className={"upcoming-icon"}>
      <i className={"fa-solid fa-file-lines"}></i>
      </div>
      <div>
      <strong>
                                  Resume Review
                              </strong>
      <span>
                                  Improve your resume
                              </span>
      </div>
      </div>
      </div>
      </aside>
      </div>
      </section>
      {/* ================= ROADMAP CTA ================= */}
      <section className={"dashboard-cta"}>
      <div>
      <span>
                  NEED A CLEAR ROADMAP?
              </span>
      <h2>
                  Follow Your Placement Journey Step-by-Step.
              </h2>
      <p>
                  Explore our university placement roadmaps
                  and understand exactly what you should
                  focus on at every stage.
              </p>
      </div>
      <a className={"cta-btn"} href={"resources.html"}>
      
              Explore Roadmaps
      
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
      <h3>Quick Links</h3>
      <ul>
      <li>
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"dashboard.html"}>Dashboard</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact Us</a>
      </li>
      <li>
      <a href={"logout.html"}>Logout</a>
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
      <h3>Follow Us</h3>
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
